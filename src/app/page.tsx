import Link from "next/link";

const features = [
  ["Academic Command Center", "Classes, assignments, exams, syllabi, and semester deadlines."],
  ["StudentWallet", "Budgets, paychecks, bills, and savings goals."],
  ["GradeTracker", "Track grades, calculate GPA, and plan academic targets."],
  ["DailyPilot", "Tasks, routines, study plans, and personal organization."],
  ["CareerPilot", "Keep internship and job applications organized."],
  ["CampusLife", "Housing, roommate expenses, groceries, and college essentials."]
];

export default function Home() {
  return <main>
    <header style={{background:"#101c35",color:"white",padding:"22px max(6vw,22px)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div className="brand">Campus<span>Pilot</span></div>
      <Link href="/login" style={{background:"#3978e8",padding:"10px 16px",borderRadius:9,fontWeight:700,fontSize:13}}>Sign in</Link>
    </header>
    <section style={{background:"linear-gradient(135deg,#101c35,#1d3761)",color:"white",padding:"90px 22px 100px",textAlign:"center"}}>
      <div className="eyebrow" style={{color:"#9fc1ff"}}>A smarter way through college</div>
      <h1 style={{fontSize:"clamp(38px,6vw,66px)",maxWidth:850,margin:"18px auto",lineHeight:1.05}}>Your entire college life.<br/><span style={{color:"#8fb5ff"}}>One place.</span></h1>
      <p style={{color:"#d1dced",maxWidth:620,margin:"0 auto 28px",lineHeight:1.7}}>Bring your classes, deadlines, grades, budget, and goals together in one simple student dashboard.</p>
      <Link href="/signup" className="btn" style={{display:"inline-block",padding:"14px 22px"}}>Get started</Link>
      <p style={{fontSize:11,color:"#aebed5",marginTop:16}}>Plan your semester. Stay on top of your money. Move forward with confidence.</p>
    </section>
    <section style={{maxWidth:1120,margin:"auto",padding:"65px 22px"}}>
      <div style={{textAlign:"center",marginBottom:30}}><div className="eyebrow">One connected workspace</div><h1>Everything students need to stay organized</h1><p className="sub">Six connected tools. One account.</p></div>
      <div className="quick-grid">{features.map(([title,desc])=><div className="quick" key={title}><span className="pill">CAMPUSPILOT</span><strong>{title}</strong><p>{desc}</p></div>)}</div>
    </section>
    <footer style={{padding:28,textAlign:"center",color:"#68758a",fontSize:12}}>© {new Date().getFullYear()} CampusPilot. All rights reserved.</footer>
  </main>;
}
