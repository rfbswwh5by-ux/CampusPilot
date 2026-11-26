const modules:Record<string,{title:string;description:string;items:string[]}> = {
  academics:{title:"Academic Command Center",description:"Keep classes, assignments, exams, and semester dates organized.",items:["Add and manage classes","Track assignment due dates","Record exams and important dates","Attach course syllabus files (planned)"]},
  wallet:{title:"StudentWallet",description:"Understand your money and plan your spending throughout the semester.",items:["Set a monthly spending budget","Track income and expenses","Organize recurring bills","Set savings goals"]},
  grades:{title:"GradeTracker",description:"Track course grades and understand your academic progress.",items:["Enter course grades","Calculate GPA using course credits","Set a target GPA","Estimate scores needed on future work"]},
  daily:{title:"DailyPilot",description:"Turn your priorities into a manageable daily plan.",items:["Create daily tasks","Set due dates and priorities","Build study blocks","Review weekly progress"]},
  career:{title:"CareerPilot",description:"Keep your career preparation and applications in one place.",items:["Save job and internship opportunities","Track application status","Record interview dates","Organize resume versions"]},
  "campus-life":{title:"CampusLife",description:"Organize the practical details of living and studying at college.",items:["Track housing and roommate expenses","Create grocery lists","Store important campus dates","Prepare semester checklists"]}
};
export default async function ModulePage({params}:{params:Promise<{module:string}>}) {
  const {module}=await params; const data=modules[module];
  if(!data) return <main className="content"><h1>Page not found</h1></main>;
  return <main className="content"><div className="eyebrow">CAMPUSPILOT MODULE</div><h1>{data.title}</h1><p className="sub">{data.description}</p><div className="card" style={{marginTop:24}}><h2 className="section-title">Planned workspace</h2><p className="sub">This module is part of the product roadmap. Its data-entry forms and connected database workflows are the next implementation step.</p>{data.items.map(x=><p key={x} className="sub">• {x}</p>)}</div></main>;
}
