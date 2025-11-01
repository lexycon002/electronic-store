export const runtime = "nodejs";

import { addUser } from "@/_lib/server/Userstore";
import { NextResponse } from "next/server";



export async function POST(request: Request) {
  try {
    const { username, email, password } = await request.json();
    if (!username || !email || !password)
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });

    const user = await addUser(username, email, password);
    console.log("Registered:", user.email);

    return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
    console.error("Signup error:", errorMessage);
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}
