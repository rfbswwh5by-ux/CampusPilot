import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const nav = [
  ["Overview","/dashboard"],["Academics","/dashboard/academics"],["StudentWallet","/dashboard/wallet"],
  ["GradeTracker","/dashboard/grades"],["DailyPilot","/dashboard/daily"],["CareerPilot","/dashboard/career"],["CampusLife","/dashboard/campus-life"]
];

export default async function DashboardLayout({children}:{children:React.ReactNode}) {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");
  return <div className="shell">
    <aside className="sidebar">
      <Link href="/dashboard" className="brand">Campus<span>Pilot</span></Link>
      <div><div className="nav-label">YOUR WORKSPACE</div><nav className="nav">{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav></div>
      <div style={{marginTop:"auto",fontSize:11,color:"#a9b8d0"}}>{user.email}<br/><Link href="/api/auth/signout" style={{display:"inline-block",marginTop:12,color:"#fff"}}>Sign out</Link></div>
    </aside>
    <div className="main"><header className="topbar"><strong>Student workspace</strong><span className="pill">FREE PLAN</span></header>{children}</div>
  </div>;
}
