import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  const firstName=(user?.user_metadata?.full_name||"Student").split(" ")[0];
  return <main className="content">
    <div className="eyebrow">YOUR COLLEGE COMMAND CENTER</div>
    <h1>Welcome back, {firstName}.</h1><p className="sub">A clearer view of what&apos;s ahead starts here...</p>
    <section className="grid">
      {[["0","Upcoming assignments"],["0","Classes this semester"],["—","Current GPA"],["$0","Monthly budget remaining"]].map(([v,l])=><div className="card" key={l}><div className="metric">{v}</div><div className="metric-label">{l}</div></div>)}
    </section>
    <div className="card" style={{marginBottom:22}}><h2 className="section-title">Your workspace is ready</h2><p className="sub">Start by adding your classes, semester dates, and first assignments. Your dashboard will become more useful as you add information.</p><span className="pill">SETUP CHECKLIST</span><p className="sub" style={{marginTop:14}}>□ Add your university and semester<br/>□ Create your first class<br/>□ Add an assignment or exam<br/>□ Set up your monthly student budget</p></div>
    <h2 className="section-title">Your tools</h2>
    <div className="quick-grid">{[["Academics","Organize classes, assignments, and exams."],["StudentWallet","Build a budget and track bills."],["GradeTracker","Calculate your GPA and grade targets."],["DailyPilot","Plan your day and weekly priorities."],["CareerPilot","Track internships and job applications."],["CampusLife","Organize housing and everyday essentials."]].map(([t,d])=><div className="quick" key={t}><strong>{t}</strong><p>{d}</p></div>)}</div>
  </main>;
}
