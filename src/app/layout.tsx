import React from 'react'
import "./globals.css"
import { CartProvider } from '../context/CartContext'
import PageShell from '../components/PageShell'
import ToastClient from '../components/ToastClient'

export const metadata = {
    title: 'ElectroMart - Your One-Stop Electronics Shop',
    description: 'A simple Next.js application with a custom layout.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) { 
    return (
        <html lang="en">
            <body suppressHydrationWarning style={{ backgroundColor: "#f7fbfc" }}>
                <CartProvider>
                    <PageShell>{children}</PageShell>
                    <ToastClient />
                </CartProvider>
            </body>
        </html>
    )
}
