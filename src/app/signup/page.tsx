"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    const {error}=await createClient().auth.signUp({email,password,options:{data:{full_name:name},emailRedirectTo:`${window.location.origin}/auth/callback`}});
    setBusy(false); setMessage(error?error.message:"Check your email to confirm your account, then sign in.");
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}>
    <Link href="/" className="brand" style={{color:"#101c35"}}>Campus<span>Pilot</span></Link>
    <h1 style={{fontSize:25,marginTop:28}}>Create your account</h1><p className="sub">Your college command center starts here.</p>
    <label>Full name</label><input className="field" required value={name} onChange={e=>setName(e.target.value)} />
    <label>College email or personal email</label><input className="field" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
    <label>Password (at least 8 characters)</label><input className="field" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} />
    <button className="btn" disabled={busy} style={{width:"100%"}}>{busy?"Creating...":"Create account"}</button>
    {message&&<p className="notice">{message}</p>}
    <p className="notice">Already registered? <Link href="/login" style={{color:"#3978e8"}}>Sign in</Link></p>
  </form></main>;
}
