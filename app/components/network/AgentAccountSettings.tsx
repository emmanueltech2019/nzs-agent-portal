'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import agentAxios, {agentError} from '../../utils/agentAxios';
import type {AgentProfile} from '../../hooks/useAgentSession';
const input='w-full rounded-xl border border-gray-300 bg-white p-3 text-sm';
const button='rounded-xl bg-[#087443] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50';
export default function AgentAccountSettings({profile,refresh}:{profile:AgentProfile;refresh:()=>Promise<void>}){
 const router=useRouter();
 const [contact,setContact]=useState({phone:profile.phone??'',whatsapp:profile.whatsapp??'',description:profile.description??''});
 const [bank,setBank]=useState({bankName:profile.paymentDetails?.bankName??'',accountName:profile.paymentDetails?.accountName??'',accountNumber:profile.paymentDetails?.accountNumber??''});
 const [busy,setBusy]=useState('');const [message,setMessage]=useState('');const [failed,setFailed]=useState(false);
 useEffect(()=>{setContact({phone:profile.phone??'',whatsapp:profile.whatsapp??'',description:profile.description??''});setBank({bankName:profile.paymentDetails?.bankName??'',accountName:profile.paymentDetails?.accountName??'',accountNumber:profile.paymentDetails?.accountNumber??''});},[profile]);
 async function save(kind:string){if(busy)return;setBusy(kind);setMessage('');setFailed(false);try{await agentAxios.put(kind==='contact'?'/agents/profile':'/agents/payment-details',kind==='contact'?contact:bank);setMessage('Saved successfully.');await refresh();}catch(e){setFailed(true);setMessage(agentError(e));}finally{setBusy('');}}
 function logout(){for(const k of ['token','user','agentId','agentRole','agentProfile'])localStorage.removeItem(k);router.replace('/login');}
 return <div className="space-y-5"><section className="rounded-2xl border bg-white p-5"><h2 className="text-xl font-bold">{[profile.firstName,profile.lastName].filter(Boolean).join(' ')}</h2><p className="text-sm text-gray-600">{profile.email} · {profile.state||profile.zone||'Territory unassigned'}</p><p className="mt-2 text-sm">Referral code: <strong>{profile.referralCode||'—'}</strong></p></section>
 {message&&<p role="status" className={`rounded-xl p-3 text-sm ${failed?'bg-red-50 text-red-700':'bg-green-50 text-green-800'}`}>{message}</p>}
 <form className="space-y-3 rounded-2xl border bg-white p-5" onSubmit={e=>{e.preventDefault();void save('contact');}}><h3 className="font-bold">Contact and profile</h3><label className="block text-sm">Phone<input className={input} required value={contact.phone} onChange={e=>setContact({...contact,phone:e.target.value})}/></label><label className="block text-sm">WhatsApp<input className={input} required value={contact.whatsapp} onChange={e=>setContact({...contact,whatsapp:e.target.value})}/></label><label className="block text-sm">About me<textarea className={input} value={contact.description} onChange={e=>setContact({...contact,description:e.target.value})}/></label><button className={button} disabled={!!busy}>Save profile</button></form>
 <form className="space-y-3 rounded-2xl border bg-white p-5" onSubmit={e=>{e.preventDefault();void save('bank');}}><h3 className="font-bold">Payment details</h3><label className="block text-sm">Bank name<input className={input} required value={bank.bankName} onChange={e=>setBank({...bank,bankName:e.target.value})}/></label><label className="block text-sm">Account name<input className={input} required value={bank.accountName} onChange={e=>setBank({...bank,accountName:e.target.value})}/></label><label className="block text-sm">Account number<input className={input} inputMode="numeric" pattern="[0-9]{10}" required value={bank.accountNumber} onChange={e=>setBank({...bank,accountNumber:e.target.value})}/></label><button className={button} disabled={!!busy}>Save payment details</button></form>
 <button className="rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-700" onClick={logout}>Sign out</button></div>;
}
