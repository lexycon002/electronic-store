import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  createdAt: string;
}

const filePath = path.join(process.cwd(), "data", "users.json");
console.log('Full file path:', filePath); // Log the full path

function ensureFileExists() {
  try {
    const dir = path.dirname(filePath);
    console.log('Directory path:', dir); // Log directory path
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log('Created directory:', dir);
    }
    
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, "[]", "utf-8");
      console.log('Created users.json file:', filePath);
    } else {
      console.log('File already exists:', filePath);
      // Try to read the current content
      const currentContent = fs.readFileSync(filePath, 'utf-8');
      console.log('Current file content:', currentContent);
    }
  } catch (error) {
    console.error('Error ensuring file exists:', error);
    throw new Error('Failed to create or access users file');
  }
}

export function getUsers(): User[] {
  ensureFileExists();
  const data = fs.readFileSync(filePath, "utf-8");
  return data ? JSON.parse(data) : [];
}

export async function addUser(username: string, email: string, password: string) {
  try {
    console.log('Starting addUser process...');
    ensureFileExists();
    
    // Read current users
    console.log('Reading current users...');
    const users = getUsers();
    console.log('Current users array:', JSON.stringify(users));
    console.log('Current users count:', users.length);

    // Check for existing user
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) throw new Error("Email already registered.");

    // Create new user
    console.log('Creating new user...');
    const hashed = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: Date.now(),
      username,
      email: email.toLowerCase(), // Store email in lowercase
      password: hashed,
      createdAt: new Date().toISOString(),
    };
    console.log('New user object created:', { ...newUser, password: '[HIDDEN]' });

    // Add user and save
    users.push(newUser);
    console.log('User added to array. New length:', users.length);
    
    try {
      const jsonData = JSON.stringify(users, null, 2);
      console.log('JSON data prepared:', jsonData.length, 'characters');
      console.log('Attempting to write to:', filePath);
      
      // Force create a new file each time
      fs.writeFileSync(filePath, jsonData, { encoding: 'utf-8', flag: 'w' });
      
      // Verify the write
      const written = fs.readFileSync(filePath, 'utf-8');
      console.log('Verification - file content length:', written.length);
      console.log('New user saved and verified successfully:', email);
    } catch (writeError) {
      console.error('Error writing to file:', writeError);
      throw new Error('Failed to save user data');
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  } catch (error) {
    console.error('Error adding user:', error);
    throw error instanceof Error ? error : new Error('Failed to add user');
  }
}
