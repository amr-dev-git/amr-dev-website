import type { Metadata } from "next";
import "./globals.css";
const siteUrl="https://amr-dev-website.vercel.app";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:"AMR DEV — Build. Automate. Innovate.",description:"AI development, automation, open-source projects and developer tools by Amir Hossain.",applicationName:"AMR DEV",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg",apple:"/apple-touch-icon.png"},openGraph:{title:"AMR DEV — Build. Automate. Innovate.",description:"Independent developer portfolio and AI tools hub.",url:siteUrl,siteName:"AMR DEV",type:"website",images:[{url:"/og-image.png",width:1200,height:630}]},twitter:{card:"summary_large_image",title:"AMR DEV — Build. Automate. Innovate.",images:["/og-image.png"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
