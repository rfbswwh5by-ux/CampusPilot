"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  const router=useRouter();
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    const {error}=await createClient().auth.signInWithPassword({email,password});
    setBusy(false); if(error){setMessage(error.message);return;} router.push("/dashboard"); router.refresh();
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}>
    <Link href="/" className="brand" style={{color:"#101c35"}}>Campus<span>Pilot</span></Link>
    <h1 style={{fontSize:25,marginTop:28}}>Welcome back</h1><p className="sub">Sign in to your student dashboard.</p>
    <label>Email</label><input className="field" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
    <label>Password</label><input className="field" type="password" required value={password} onChange={e=>setPassword(e.target.value)} />
    <button className="btn" disabled={busy} style={{width:"100%"}}>{busy?"Signing in...":"Sign in"}</button>
    {message&&<p className="notice">{message}</p>}
    <p className="notice">New to CampusPilot? <Link href="/signup" style={{color:"#3978e8"}}>Create an account</Link></p>
  </form></main>;
}
