'use client';
import {useEffect,type ReactNode} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import Link from 'next/link';
import {LayoutGrid,Network,Settings,Store} from 'lucide-react';
import {useAgentSession} from '../hooks/useAgentSession';
const tabs=[['vendor','Vendors',Store],['transactions','Transactions',LayoutGrid],['network','Network',Network],['settings','Settings',Settings]] as const;
export default function AgentLayout({children}:{children:ReactNode}){
 const pathname=usePathname();const router=useRouter();const {role,loading,error,refreshSession}=useAgentSession();
 useEffect(()=>{if(!loading&&(role==='state-representative'||role==='zonal-coordinator'))router.replace('/network-dashboard');},[loading,role,router]);
 if(loading)return <main className="p-8 text-center">Verifying agent session…</main>;
 if(role!=='field-agent')return <main className="space-y-3 p-8 text-center"><p>{error||'This workspace is reserved for field agents.'}</p><button onClick={()=>void refreshSession()} className="rounded-xl border p-3">Retry</button><Link href="/login" className="ml-3 underline">Sign in</Link></main>;
 return <div className="min-h-screen w-full">{children}<nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around bg-[#073b26] p-3 text-white" aria-label="Agent dashboard">{tabs.map(([path,label,Icon])=><Link key={path} href={`/sales-agent-dashboard/${path}`} className={`flex flex-col items-center gap-1 text-xs ${pathname===`/sales-agent-dashboard/${path}`?'text-orange-300':'text-white'}`}><Icon size={24}/>{label}</Link>)}</nav></div>;
}
