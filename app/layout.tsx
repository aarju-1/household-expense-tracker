import "./globals.css";
import type { Metadata } from "next";
export const metadata:Metadata={title:"HomeLedger",description:"Shared household expense tracker"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
