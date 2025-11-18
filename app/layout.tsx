import React from "react"
import {Roboto_Mono} from "next/font/google";
import "./globals.css";

const robotoMono = Roboto_Mono({subsets: ["latin"]});

export default function RootLayout(
    {children,}:
    Readonly<{ children: React.ReactNode; }>
) {
    return (
        <html lang="en">
            <body  className={`${robotoMono.className} antialiased min-h-screen bg-gradient-to-b from-red-50 to-red-100`}>
                {children}
            </body>
        </html>
    )
}




