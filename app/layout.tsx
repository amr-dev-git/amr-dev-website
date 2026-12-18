import type { Metadata } from "next";
import "./globals.css";
const siteUrl="https://amr-dev-website.vercel.app";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:"AMR DEV — Build. Automate. Innovate.",description:"AI development, automation, open-source projects and developer tools by Amir Hossain.",applicationName:"AMR DEV",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"},openGraph:{title:"AMR DEV — Build. Automate. Innovate.",description:"Independent developer portfolio and AI tools hub.",url:siteUrl,siteName:"AMR DEV",type:"website"},twitter:{card:"summary",title:"AMR DEV — Build. Automate. Innovate."}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
