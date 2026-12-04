'use client';
import AgentAccountSettings from '../../components/network/AgentAccountSettings';
import {useAgentSession} from '../../hooks/useAgentSession';
export default function SettingsPage(){const {profile,loading,error,refreshSession}=useAgentSession();return <main className="min-h-screen bg-gray-50 px-4 pb-32 pt-5 sm:p-8 sm:pb-32"><div className="mx-auto max-w-3xl space-y-5"><h1 className="text-2xl font-bold">Account settings</h1>{loading?<p>Loading account…</p>:profile?<AgentAccountSettings profile={profile} refresh={refreshSession}/>:<p role="alert">{error}</p>}</div></main>}
