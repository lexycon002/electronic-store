import React from 'react'
import "./globals.css"


export const metadata = {
    title: 'My Next.js App',
    description: 'A simple Next.js application with a custom layout.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) { 
    return (
        <html lang="en">
            <body style={{ backgroundColor: "#f7fbfc"}}>{children}</body> 
        </html>
    )
}
