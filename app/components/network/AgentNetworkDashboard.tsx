// "use client";

// import Link from "next/link";
// import ZonalCoordinatorDashboard from "./ZonalCoordinatorDashboard";
// import AgentAccountSettings from "./AgentAccountSettings";
// import { useEffect, useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   BadgeCheck,
//   Banknote,
//   BarChart3,
//   Building2,
//   CheckCircle2,
//   ChevronRight,
//   CircleDollarSign,
//   ClipboardCheck,
//   ExternalLink,
//   FileCheck2,
//   Landmark,
//   LayoutDashboard,
//   MapPinned,
//   Megaphone,
//   Network,
//   RefreshCcw,
//   Route,
//   ShieldCheck,
//   ShoppingBag,
//   Store,
//   Target,
//   UserCog,
//   Users,
//   WalletCards,
// } from "lucide-react";

// import {
//   DashboardSection,
//   NetworkRole,
//   ROLE_CAPABILITIES,
//   ROLE_LABELS,
//   ROLE_SHORT_LABELS,
//   SECTION_LABELS,
// } from "@/app/lib/agent-network";
// import { useAgentSession } from "@/app/hooks/useAgentSession";
// import {
//   fetchNetworkDashboard,
//   NetworkDashboardPayload,
//   NetworkMember,
//   VerificationItem,
// } from "@/app/utils/networkApi";

// const EMPTY_DATA: NetworkDashboardPayload = {
//   summary: {},
//   team: [],
//   verifications: [],
//   earnings: [],
//   buyers: [],
//   enterprise: [],
//   requests: [],
//   sourceStatus: {},
// };

// const sectionIcons: Record<DashboardSection, React.ComponentType<{ size?: number; className?: string }>> = {
//   overview: LayoutDashboard,
//   network: Network,
//   verifications: ClipboardCheck,
//   buyers: ShoppingBag,
//   enterprise: Building2,
//   earnings: WalletCards,
//   performance: BarChart3,
//   requests: Route,
//   profile: UserCog,
// };

// function currency(amount?: number) {
//   if (typeof amount !== "number" || !Number.isFinite(amount)) return "—";
//   return new Intl.NumberFormat("en-NG", {
//     style: "currency",
//     currency: "NGN",
//     maximumFractionDigits: 0,
//   }).format(amount);
// }

// function displayName(member?: NetworkMember | null) {
//   if (!member) return "Unassigned";
//   return (
//     member.fullName ||
//     `${member.firstName || ""} ${member.lastName || ""}`.trim() ||
//     member.email ||
//     "Unnamed member"
//   );
// }

// function StatusPill({ value }: { value?: string | boolean }) {
//   const text = typeof value === "boolean" ? (value ? "Active" : "Inactive") : value || "Pending";
//   const ok = ["active", "approved", "completed", "paid", "verified", "live"].includes(text.toLowerCase());
//   return (
//     <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${ok ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
//       {text}
//     </span>
//   );
// }

// function EmptyState({ title, detail }: { title: string; detail: string }) {
//   return (
//     <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center">
//       <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen">
//         <ShieldCheck size={24} />
//       </div>
//       <h3 className="font-extrabold text-gray-900">{title}</h3>
//       <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-gray-500">{detail}</p>
//     </div>
//   );
// }

// function MetricCard({
//   label,
//   value,
//   helper,
//   icon: Icon,
// }: {
//   label: string;
//   value: string | number;
//   helper?: string;
//   icon: React.ComponentType<{ size?: number; className?: string }>;
// }) {
//   return (
//     <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//       <div className="flex items-start justify-between gap-4">
//         <div>
//           <p className="text-xs font-bold uppercase tracking-[0.12em] text-gray-400">{label}</p>
//           <p className="mt-2 text-2xl font-black tracking-tight text-gray-900">{value}</p>
//           {helper && <p className="mt-1 text-xs leading-5 text-gray-500">{helper}</p>}
//         </div>
//         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen">
//           <Icon size={21} />
//         </div>
//       </div>
//     </div>
//   );
// }

// function ProgressBar({ value, max, label }: { value: number | undefined; max: number; label: string }) {
//   const percent = Math.min(100, Math.max(0, max > 0 ? ((value ?? 0) / max) * 100 : 0));
//   return (
//     <div>
//       <div className="mb-2 flex items-center justify-between text-sm">
//         <span className="font-semibold text-gray-700">{label}</span>
//         <span className="font-bold text-majorgreen">{value === undefined ? "—" : `${value}/${max}`}</span>
//       </div>
//       <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
//         <div className="h-full rounded-full bg-majorgreen transition-all" style={{ width: `${percent}%` }} />
//       </div>
//     </div>
//   );
// }

// function CompensationPanel({ role }: { role: NetworkRole }) {
//   const items = ROLE_CAPABILITIES[role].compensation;
//   if (!items.length) return null;
//   return (
//     <div className="rounded-3xl border border-majorgreen/10 bg-superlightgreen p-5">
//       <div className="mb-4 flex items-center gap-3">
//         <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-majorgreen text-white">
//           <CircleDollarSign size={21} />
//         </div>
//         <div>
//           <p className="font-extrabold text-gray-900">Compensation rules</p>
//           <p className="text-xs text-gray-500">Role-specific rules from the current engagement terms.</p>
//         </div>
//       </div>
//       <div className="space-y-3">
//         {items.map((item) => (
//           <div key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
//             <CheckCircle2 className="mt-1 shrink-0 text-majorgreen" size={16} />
//             <span>{item}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function CommandChain({ role, profile, team }: { role: NetworkRole; profile: any; team: NetworkMember[] }) {
//   const levels: Array<{ role: NetworkRole; name?: string; note: string }> = [
//     { role: "hq", name: "Naijazone HQ Operations", note: "National compliance, finance and executive operations" },
//     {
//       role: "zonal-coordinator",
//       name: role === "zonal-coordinator" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
//       note: "Owns geopolitical-zone performance and supervises State Representatives",
//     },
//     {
//       role: "state-representative",
//       name: role === "state-representative" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
//       note: "Owns state growth, Field Agent productivity and buyer acquisition",
//     },
//     {
//       role: "field-agent",
//       name: role === "field-agent" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
//       note: "Performs physical vendor scouting, verification evidence capture and onboarding",
//     },
//   ];

//   return (
//     <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
//       <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//         <div className="mb-5 flex items-center justify-between gap-3">
//           <div>
//             <h3 className="font-extrabold text-gray-900">Chain of command</h3>
//             <p className="mt-1 text-sm text-gray-500">Authority flows downward; accountability and reporting flow upward.</p>
//           </div>
//           <Network className="text-majorgreen" />
//         </div>
//         <div className="space-y-2">
//           {levels.map((level, index) => {
//             const active = level.role === role;
//             return (
//               <div key={level.role}>
//                 <div className={`rounded-2xl border p-4 ${active ? "border-majorgreen bg-superlightgreen" : "border-gray-100 bg-gray-50"}`}>
//                   <div className="flex items-center justify-between gap-4">
//                     <div>
//                       <p className={`text-xs font-black uppercase tracking-[0.12em] ${active ? "text-majorgreen" : "text-gray-400"}`}>
//                         Level {index + 1}
//                       </p>
//                       <p className="mt-1 font-extrabold text-gray-900">{ROLE_LABELS[level.role]}</p>
//                       {level.name && <p className="mt-1 text-sm font-semibold text-gray-600">{level.name}</p>}
//                       <p className="mt-1 text-xs leading-5 text-gray-500">{level.note}</p>
//                     </div>
//                     {active && <BadgeCheck className="shrink-0 text-majorgreen" />}
//                   </div>
//                 </div>
//                 {index < levels.length - 1 && <div className="mx-auto h-5 w-px bg-gray-200" />}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//         <h3 className="font-extrabold text-gray-900">Direct reporting view</h3>
//         <p className="mt-1 text-sm text-gray-500">
//           {ROLE_CAPABILITIES[role].directReportRole
//             ? `People directly accountable to this ${ROLE_SHORT_LABELS[role]} account.`
//             : "Field Agents have no subordinate agent level."}
//         </p>
//         <div className="mt-4 space-y-3">
//           {team.slice(0, 8).map((member) => (
//             <div key={member._id || member.id || member.email || displayName(member)} className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 p-3">
//               <div className="min-w-0">
//                 <p className="truncate font-bold text-gray-900">{displayName(member)}</p>
//                 <p className="truncate text-xs text-gray-500">{member.state || member.zone || member.email || "Territory not supplied"}</p>
//               </div>
//               <StatusPill value={member.isActive} />
//             </div>
//           ))}
//           {!team.length && (
//             <EmptyState
//               title="No reporting data yet"
//               detail="Once the backend exposes the network team endpoint, direct reports will appear here without changing this dashboard."
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function VerificationTable({ items, role }: { items: VerificationItem[]; role: NetworkRole }) {
//   if (!items.length) {
//     return (
//       <EmptyState
//         title="No verification records returned"
//         detail={
//           role === "zonal-coordinator"
//             ? "Zonal review should surface paid vendor submissions, GPS/store media checks, NIN/CAC checks and approval status here."
//             : "No vendor verification records are available for your assigned network."
//         }
//       />
//     );
//   }

//   return (
//     <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
//       <div className="overflow-x-auto">
//         <table className="min-w-full text-left text-sm">
//           <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
//             <tr>
//               <th className="px-5 py-4">Business</th>
//               <th className="px-5 py-4">Territory</th>
//               <th className="px-5 py-4">Payment</th>
//               <th className="px-5 py-4">Evidence</th>
//               <th className="px-5 py-4">Status</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-100">
//             {items.map((item) => (
//               <tr key={item._id || item.id || `${item.businessName}-${item.createdAt}`}>
//                 <td className="px-5 py-4">
//                   <p className="font-bold text-gray-900">{item.businessName || "Unnamed business"}</p>
//                   <p className="text-xs text-gray-500">{item.agentName || item.ownerName || "Agent not supplied"}</p>
//                 </td>
//                 <td className="px-5 py-4 text-gray-600">{item.state || "—"}</td>
//                 <td className="px-5 py-4">
//                   <p className="font-semibold text-gray-900">{currency(item.verificationFee)}</p>
//                   <p className="text-xs text-gray-500">{item.paymentStatus || "Unknown payment state"}</p>
//                 </td>
//                 <td className="px-5 py-4">
//                   <div className="flex flex-wrap gap-1.5 text-xs">
//                     <span className={`rounded-full px-2 py-1 ${item.gpsVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>GPS: {item.gpsVerified === true ? "Yes" : item.gpsVerified === false ? "No" : "—"}</span>
//                     <span className={`rounded-full px-2 py-1 ${item.ninVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>NIN: {item.ninVerified === true ? "Yes" : item.ninVerified === false ? "No" : "—"}</span>
//                     <span className={`rounded-full px-2 py-1 ${item.cacVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>CAC: {item.cacVerified === true ? "Yes" : item.cacVerified === false ? "No" : "—"}</span>
//                   </div>
//                 </td>
//                 <td className="px-5 py-4"><StatusPill value={item.status} /></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default function AgentNetworkDashboard({ forceRole }: { forceRole?: NetworkRole }) {
//   const { profile, role: sessionRole, loading: sessionLoading, error: sessionError, refreshSession } = useAgentSession();
//   const role = forceRole && forceRole !== sessionRole ? "unknown" : sessionRole;
//   const capability = ROLE_CAPABILITIES[role];
//   const [activeSection, setActiveSection] = useState<DashboardSection>("overview");
//   const [data, setData] = useState<NetworkDashboardPayload>(EMPTY_DATA);
//   const [loading, setLoading] = useState(true);

//   const load = async () => {
//     setLoading(true);
//     try {
//       setData(await fetchNetworkDashboard(role));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!sessionLoading && role !== "unknown" && role !== "zonal-coordinator") void load();
//   }, [sessionLoading, role]);

//   useEffect(() => {
//     if (!capability.sections.includes(activeSection)) setActiveSection("overview");
//   }, [role, activeSection, capability.sections]);

//   const unavailableCount = useMemo(
//     () => Object.values(data.sourceStatus).filter((value) => value === "unavailable").length,
//     [data.sourceStatus]
//   );

//   const fullName = `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || "Naijazone Agent";
//   const territory = profile?.assignedZone || profile?.zone || profile?.state || capability.scope;

//   const monthVendors = data.summary.monthlyVendorCount;
//   const buyerOrders = data.summary.monthlyBuyerOrders;

//   const metrics = role === "zonal-coordinator"
//     ? [
//         ["State representatives", data.summary.activeRepresentatives ?? "—", "Direct state leadership", Users],
//         ["States covered", data.summary.statesCovered ?? "—", "Inside assigned geopolitical zone", MapPinned],
//         ["Verified vendors", data.summary.verifiedVendors ?? "—", "Approved across the zone", Store],
//         ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Available/recorded network earnings", WalletCards],
//       ] as const
//     : role === "state-representative"
//       ? [
//           ["Active field agents", data.summary.activeAgents ?? "—", "Agents reporting through your state", Users],
//           ["Verified vendors", data.summary.verifiedVendors ?? "—", "Produced by your field network", Store],
//           ["Buyer orders", data.summary.buyerOrders ?? "—", "Completed orders attributed to your link/code", ShoppingBag],
//           ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Overrides, sales commissions and bounties", WalletCards],
//         ] as const
//       : [
//           ["Verified vendors", data.summary.verifiedVendors ?? "—", "Approved vendor onboardings", Store],
//           ["Pending checks", data.summary.pendingVerifications ?? "—", "Submitted vendor verification records", ClipboardCheck],
//           ["Monthly output", monthVendors ?? "—", "Currently verified, fee-paid vendors registered this month", Target],
//           ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Eligible agent earnings", WalletCards],
//         ] as const;

//   if (sessionLoading) {
//     return (
//       <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-white">
//         <div className="flex items-center gap-3 font-bold text-majorgreen"><RefreshCcw className="animate-spin" /> Loading agent network…</div>
//       </div>
//     );
//   }

//   if (role === "unknown" || !profile) return <main className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50 p-5"><div className="max-w-lg rounded-3xl border bg-white p-8"><h1 className="text-2xl font-bold">Account access needs attention</h1><p className="mt-3 text-gray-600">{sessionError || "This account is not authorized for this workspace."}</p><div className="mt-5 flex gap-4"><button className="rounded-xl bg-[#073b26] px-4 py-2 text-white" onClick={refreshSession}>Retry profile</button><Link className="rounded-xl border px-4 py-2" href="/login">Sign in</Link></div></div></main>;
//   if (role === "zonal-coordinator") return <ZonalCoordinatorDashboard profile={profile} refreshSession={refreshSession} />;
//   return (
//     <main className={`fixed inset-0 z-40 min-h-[100dvh] overflow-y-auto bg-[#f7f9f8] text-gray-900 ${forceRole ? "pb-24" : ""}`}>
//       <div className="mx-auto min-h-screen max-w-[1500px] lg:grid lg:grid-cols-[280px_1fr]">
//         <aside className="hidden border-r border-gray-100 bg-[#073b26] p-5 text-white lg:flex lg:min-h-screen lg:flex-col">
//           <div className="mb-8 rounded-3xl bg-white/10 p-4">
//             <p className="text-xs font-black uppercase tracking-[0.2em] text-green-200">Naijazone</p>
//             <p className="mt-1 text-xl font-black">Agent Network</p>
//             <p className="mt-2 text-xs leading-5 text-green-100/80">Structured command, verification and performance operations.</p>
//           </div>
//           <nav className="space-y-1.5">
//             {capability.sections.map((section) => {
//               const Icon = sectionIcons[section];
//               const active = activeSection === section;
//               return (
//                 <button key={section} onClick={() => setActiveSection(section)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${active ? "bg-white text-majorgreen" : "text-green-50 hover:bg-white/10"}`}>
//                   <Icon size={19} /> {SECTION_LABELS[section]}
//                 </button>
//               );
//             })}
//           </nav>
//           <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
//             <p className="text-xs font-bold uppercase tracking-wider text-green-200">Signed in as</p>
//             <p className="mt-2 font-extrabold">{fullName}</p>
//             <p className="mt-1 text-xs leading-5 text-green-100/80">{ROLE_LABELS[role]}</p>
//           </div>
//         </aside>

//         <section className="min-w-0 pb-28 lg:pb-10">
//           <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
//             <div className="flex items-center justify-between gap-4">
//               <div className="min-w-0">
//                 <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-majorgreen">
//                   <ShieldCheck size={15} /> {ROLE_SHORT_LABELS[role]}
//                 </div>
//                 <h1 className="mt-1 truncate text-xl font-black sm:text-2xl">{SECTION_LABELS[activeSection]}</h1>
//                 <p className="mt-1 truncate text-xs text-gray-500">{territory}</p>
//               </div>
//               <button onClick={() => { void refreshSession(); }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-majorgreen shadow-sm" aria-label="Refresh dashboard">
//                 <RefreshCcw size={19} className={loading ? "animate-spin" : ""} />
//               </button>
//             </div>
//           </header>

//           <div className="space-y-6 p-4 sm:p-6 lg:p-8">
//             {unavailableCount > 0 && (
//               <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
//                 <strong>Some data could not be loaded.</strong> {Object.entries(data.sourceStatus).filter(([,v]) => v === "unavailable").map(([k]) => k).join(", ")}. Retry the dashboard or check your session. Missing figures are not treated as actual zero values.
//               </div>
//             )}

//             {activeSection === "overview" && (
//               <>
//                 <div className="overflow-hidden rounded-[2rem] bg-[#073b26] p-6 text-white shadow-lg sm:p-8">
//                   <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//                     <div>
//                       <p className="text-xs font-black uppercase tracking-[0.18em] text-green-200">Operational command dashboard</p>
//                       <h2 className="mt-2 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Welcome, {fullName}</h2>
//                       <p className="mt-3 max-w-2xl text-sm leading-6 text-green-50/80">You are operating as {ROLE_LABELS[role]}. Your authority is limited to {capability.scope.toLowerCase()} and the reporting structure assigned to your account.</p>
//                     </div>
//                     <div className="rounded-2xl bg-white/10 px-4 py-3">
//                       <p className="text-xs uppercase tracking-wider text-green-200">Territory</p>
//                       <p className="mt-1 font-extrabold">{territory}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//                   {metrics.map(([label, value, helper, Icon]) => <MetricCard key={label} label={label} value={value} helper={helper} icon={Icon} />)}
//                 </div>

//                 <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
//                   <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                     <div className="mb-5 flex items-center justify-between gap-4">
//                       <div>
//                         <h3 className="font-extrabold">Current target position</h3>
//                         <p className="mt-1 text-sm text-gray-500">Targets are calculated against the engagement rules for this role.</p>
//                       </div>
//                       <Target className="text-majororange" />
//                     </div>
//                     <div className="space-y-5">
//                       {role === "field-agent" && <ProgressBar value={monthVendors} max={20} label="Monthly registered cohort, now verified (Tier 3 target)" />}
//                       {role === "state-representative" && (
//                         <>
//                           <ProgressBar value={data.summary.productiveAgents} max={5} label="Active producing Field Agents" />
//                           <ProgressBar value={buyerOrders} max={20} label="Currently delivered orders placed this month" />
//                         </>
//                       )}
//                       {role === "zonal-coordinator" && (
//                         <>
//                           <ProgressBar value={monthVendors} max={12} label="Monthly registered cohort, now verified and paid" />
//                           <ProgressBar value={data.summary.quarterlyVendorCount} max={500} label="Quarterly activated vendors (Super Achiever)" />
//                         </>
//                       )}
//                     </div>
//                   </div>
//                   <CompensationPanel role={role} />
//                 </div>

//                 {role === "field-agent" && (
//                   <div className="grid gap-4 sm:grid-cols-3">
//                     <Link href="/sales-agent-dashboard/vendor" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
//                       <Store className="text-majorgreen" />
//                       <p className="mt-4 font-extrabold">Field vendor workspace</p>
//                       <p className="mt-1 text-sm text-gray-500">Continue using the existing working vendor onboarding dashboard.</p>
//                     </Link>
//                     <Link href="/sales-agent-dashboard/transactions" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
//                       <Banknote className="text-majorgreen" />
//                       <p className="mt-4 font-extrabold">Transactions</p>
//                       <p className="mt-1 text-sm text-gray-500">Review verification commissions and withdrawal records.</p>
//                     </Link>
//                     <Link href="/sales-agent-dashboard/settings" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
//                       <UserCog className="text-majorgreen" />
//                       <p className="mt-4 font-extrabold">Profile & wallet</p>
//                       <p className="mt-1 text-sm text-gray-500">Open the existing settings and profile workspace.</p>
//                     </Link>
//                   </div>
//                 )}
//               </>
//             )}

//             {activeSection === "network" && <CommandChain role={role} profile={profile} team={data.team} />}

//             {activeSection === "verifications" && (
//               <>
//                 <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                   <div className="flex items-start gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen"><FileCheck2 /></div>
//                     <div>
//                       <h3 className="font-extrabold">Verification control</h3>
//                       <p className="mt-1 text-sm leading-6 text-gray-500">
//                         {role === "zonal-coordinator"
//                           ? "Final zonal review must confirm vendor identity details, authentic GPS-stamped store evidence and completed platform payment before escalation/approval."
//                           : role === "state-representative"
//                             ? "Monitor verification production from agents in your state and investigate incomplete or non-compliant submissions."
//                             : "Track the vendor submissions created through your field work and their approval status."}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//                 <VerificationTable items={data.verifications} role={role} />
//               </>
//             )}

//             {activeSection === "buyers" && (
//               <div className="space-y-4">
//                 <div className="grid gap-4 sm:grid-cols-3">
//                   <MetricCard label="Buyer orders" value={data.summary.buyerOrders ?? "—"} helper="Completed delivered orders" icon={ShoppingBag} />
//                   <MetricCard label="Sales commission" value="2.5%" helper="On final retail value of eligible delivered orders" icon={CircleDollarSign} />
//                   <MetricCard label="First purchase bounty" value="₦500" helper="Per new shopper after first delivered purchase" icon={Megaphone} />
//                 </div>
//                 {data.buyers.length ? (
//                   <div className="grid gap-3">
//                     {data.buyers.map((buyer) => (
//                       <div key={buyer._id || buyer.id || `${buyer.customerName}-${buyer.createdAt}`} className="flex flex-col justify-between gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
//                         <div><p className="font-extrabold">{buyer.customerName || buyer.id || "Attributed order"}</p><p className="mt-1 text-sm text-gray-500">{buyer.firstPurchase === true ? "First purchase recorded" : buyer.firstPurchase === false ? "Repeat purchase recorded" : "First-purchase status not reported"}</p></div>
//                         <div className="flex items-center gap-3"><span className="font-black">{currency(buyer.orderValue)}</span><StatusPill value={buyer.status} /></div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : <EmptyState title="No buyer attribution returned" detail="No orders are attributed to your referral accounts or HQ attribution records." />}
//               </div>
//             )}

//             {activeSection === "enterprise" && (
//               <div className="space-y-4">
//                 <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                   <div className="flex items-start gap-4"><Landmark className="text-majorgreen" /><div><h3 className="font-extrabold">Large-scale indigenous manufacturer pipeline</h3><p className="mt-1 text-sm leading-6 text-gray-500">Use this pipeline for factories, industrial manufacturers and other high-scale Nigerian producers targeted directly at zonal level.</p></div></div>
//                 </div>
//                 {data.enterprise.length ? data.enterprise.map((lead) => (
//                   <div key={lead._id || lead.id || lead.businessName} className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                     <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="font-extrabold">{lead.businessName || "Enterprise prospect"}</p><p className="mt-1 text-sm text-gray-500">{lead.state || "State not supplied"} · {lead.contactName || "Contact not supplied"}</p></div><div className="flex items-center gap-3"><span className="font-black">{currency(lead.estimatedVerificationFee)}</span><StatusPill value={lead.stage} /></div></div>
//                   </div>
//                 )) : <EmptyState title="No enterprise pipeline returned" detail="The Zonal Coordinator contract requires direct targeting of large-scale manufacturers. Connect the enterprise pipeline endpoint to manage those opportunities here." />}
//               </div>
//             )}

//             {activeSection === "earnings" && (
//               <div className="space-y-5">
//                 <div className="grid gap-4 sm:grid-cols-3">
//                   <MetricCard label="Wallet balance" value={currency(data.summary.walletBalance ?? profile?.balance)} helper="Current reported balance" icon={WalletCards} />
//                   <MetricCard label="Total earned" value={currency(data.summary.totalEarned ?? profile?.totalEarned)} helper="Cumulative recorded earnings" icon={CircleDollarSign} />
//                   <MetricCard label="Stipend earned" value={currency(data.summary.stipendEarned)} helper="Current period operational stipend" icon={Banknote} />
//                 </div>
//                 <CompensationPanel role={role} />
//                 {data.earnings.length ? (
//                   <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
//                     <div className="divide-y divide-gray-100">
//                       {data.earnings.map((item) => (
//                         <div key={item._id || item.id || `${item.description}-${item.createdAt}`} className="flex items-center justify-between gap-4 p-5"><div><p className="font-bold">{item.description || item.type || "Network earning"}</p><p className="mt-1 text-xs text-gray-500">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Date unavailable"}</p></div><div className="text-right"><p className="font-black">{currency(item.amount)}</p><StatusPill value={item.status} /></div></div>
//                       ))}
//                     </div>
//                   </div>
//                 ) : <EmptyState title="No leadership earnings ledger returned" detail="No commission ledger entries are available for your account." />}
//               </div>
//             )}

//             {activeSection === "performance" && (
//               <div className="grid gap-6 xl:grid-cols-2">
//                 <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                   <h3 className="font-extrabold">Monthly production</h3>
//                   <div className="mt-5 space-y-5">
//                     {role === "field-agent" && <ProgressBar value={monthVendors} max={20} label="Registered cohort, now verified and fee-paid" />}
//                     {role === "state-representative" && <><ProgressBar value={data.summary.productiveAgents} max={5} label="Active producing agents" /><ProgressBar value={buyerOrders} max={20} label="Currently delivered orders placed this month" /></>}
//                     {role === "zonal-coordinator" && <ProgressBar value={monthVendors} max={12} label="Zone vendor quota" />}
//                   </div>
//                 </div>
//                 <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
//                   <h3 className="font-extrabold">Performance interpretation</h3>
//                   <p className="mt-3 text-sm leading-7 text-gray-600">
//                     {role === "field-agent" && "A minimum of 5 verified fee-paid vendors is required for any monthly stipend. The stipend scales upward at 10 and 20 vendors while direct 20% verification commission remains separate."}
//                     {role === "state-representative" && "The full monthly stipend depends on both sides of the role: a productive Field Agent network and delivered buyer orders. Earned overrides and buyer commissions remain separate from stipend performance."}
//                     {role === "zonal-coordinator" && "The monthly base stipend is reduced by ₦2,500 for each vendor below the 12-vendor threshold. Quarterly activated-vendor totals independently determine the performance bonus tier."}
//                   </p>
//                 </div>
//               </div>
//             )}

//             {activeSection === "requests" && (
//               <div className="space-y-4">
//                 <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-start gap-4"><Route className="text-majorgreen" /><div><h3 className="font-extrabold">Inter-state travel & special financial assistance</h3><p className="mt-1 text-sm leading-6 text-gray-500">Requests should capture itinerary, target markets/manufacturers, concrete deliverables and an itemized expense projection before HQ review. Post-trip receipts and a mission report belong to the same record.</p></div></div></div>
//                 {data.requests.length ? data.requests.map((request) => (
//                   <div key={request._id || request.id || `${request.destination}-${request.travelDate}`} className="flex flex-col justify-between gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center"><div><p className="font-extrabold">{request.destination || "Travel request"}</p><p className="mt-1 text-sm text-gray-500">{request.purpose || "Purpose not supplied"}</p></div><div className="flex items-center gap-3"><span className="font-black">{currency(request.amount)}</span><StatusPill value={request.status} /></div></div>
//                 )) : <EmptyState title="No travel requests returned" detail="Connect the travel-request endpoint to submit and monitor zonal operational assistance requests through HQ." />}
//               </div>
//             )}

//             {activeSection === "profile" && (
//               <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
//                 <div className="xl:col-span-2"><AgentAccountSettings profile={profile} refresh={refreshSession}/></div>
//                 <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
//                   <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-majorgreen text-2xl font-black text-white">{(profile?.firstName || "N").slice(0, 1).toUpperCase()}</div>
//                   <h3 className="mt-5 text-2xl font-black">{fullName}</h3>
//                   <p className="mt-1 text-sm font-bold text-majorgreen">{ROLE_LABELS[role]}</p>
//                   <div className="mt-5 space-y-3 text-sm text-gray-600"><p><strong>Email:</strong> {profile?.email || "Not returned"}</p><p><strong>Phone:</strong> {profile?.phone || "Not returned"}</p><p><strong>Territory:</strong> {territory}</p><p><strong>Referral code:</strong> {profile?.referralCode || "Not returned"}</p></div>
//                 </div>
//                 <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
//                   <h3 className="font-extrabold">Authority boundary</h3>
//                   <p className="mt-2 text-sm leading-7 text-gray-600">This account is configured for <strong>{capability.scope}</strong>. It reports to <strong>{capability.parentRole ? ROLE_LABELS[capability.parentRole] : "the Board/HQ structure"}</strong>{capability.directReportRole ? <> and directly supervises <strong>{ROLE_LABELS[capability.directReportRole]}</strong>.</> : "."}</p>
//                   <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-700"><strong>Zero-cash control:</strong> vendor verification payments and shopper purchases must remain inside the official platform gateway. Personal collection channels should never be represented as approved settlement methods.</div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </section>
//       </div>

//       <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-100 bg-white/95 px-2 py-2 shadow-[0_-8px_30px_rgba(0,0,0,.06)] backdrop-blur lg:hidden">
//         <div className="mx-auto flex max-w-3xl gap-1 overflow-x-auto">
//           {capability.sections.map((section) => {
//             const Icon = sectionIcons[section];
//             const active = activeSection === section;
//             return (
//               <button key={section} onClick={() => setActiveSection(section)} className={`flex min-w-[74px] flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-bold ${active ? "bg-superlightgreen text-majorgreen" : "text-gray-500"}`}>
//                 <Icon size={18} /> <span className="whitespace-nowrap">{SECTION_LABELS[section]}</span>
//               </button>
//             );
//           })}
//         </div>
//       </nav>
//     </main>
//   );
// }
"use client";

import Link from "next/link";
import ZonalCoordinatorDashboard from "./ZonalCoordinatorDashboard";
import AgentAccountSettings from "./AgentAccountSettings";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Banknote,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  Landmark,
  LayoutDashboard,
  MapPinned,
  Megaphone,
  Network,
  RefreshCcw,
  Route,
  ShieldCheck,
  ShoppingBag,
  Store,
  Target,
  UserCog,
  Users,
  WalletCards,
} from "lucide-react";

import {
  DashboardSection,
  NetworkRole,
  ROLE_CAPABILITIES,
  ROLE_LABELS,
  ROLE_SHORT_LABELS,
  SECTION_LABELS,
} from "@/app/lib/agent-network";
import { useAgentSession } from "@/app/hooks/useAgentSession";
import {
  fetchNetworkDashboard,
  NetworkDashboardPayload,
  NetworkMember,
  VerificationItem,
} from "@/app/utils/networkApi";

const EMPTY_DATA: NetworkDashboardPayload = {
  summary: {},
  team: [],
  verifications: [],
  earnings: [],
  buyers: [],
  enterprise: [],
  requests: [],
  sourceStatus: {},
};

const sectionIcons: Record<DashboardSection, React.ComponentType<{ size?: number; className?: string }>> = {
  overview: LayoutDashboard,
  network: Network,
  verifications: ClipboardCheck,
  buyers: ShoppingBag,
  enterprise: Building2,
  earnings: WalletCards,
  performance: BarChart3,
  requests: Route,
  profile: UserCog,
};

function currency(amount?: number) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return "—";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

function displayName(member?: NetworkMember | null) {
  if (!member) return "Unassigned";
  return (
    member.fullName ||
    `${member.firstName || ""} ${member.lastName || ""}`.trim() ||
    member.email ||
    "Unnamed member"
  );
}

function StatusPill({ value }: { value?: string | boolean }) {
  const text = typeof value === "boolean" ? (value ? "Active" : "Inactive") : value || "Pending";
  const ok = ["active", "approved", "completed", "paid", "verified", "live"].includes(text.toLowerCase());
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${ok ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
      {text}
    </span>
  );
}

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen">
        <ShieldCheck size={24} />
      </div>
      <h3 className="font-extrabold text-gray-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-gray-500">{detail}</p>
    </div>
  );
}

function MetricCard({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  helper?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-gray-400">{label}</p>
          <p className="mt-2 text-2xl font-black tracking-tight text-gray-900">{value}</p>
          {helper && <p className="mt-1 text-xs leading-5 text-gray-500">{helper}</p>}
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ value, max, label }: { value: number | undefined; max: number; label: string }) {
  const percent = Math.min(100, Math.max(0, max > 0 ? ((value ?? 0) / max) * 100 : 0));
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-gray-700">{label}</span>
        <span className="font-bold text-majorgreen">{value === undefined ? "—" : `${value}/${max}`}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
        <div className="h-full rounded-full bg-majorgreen transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function CompensationPanel({ role }: { role: NetworkRole }) {
  const items = ROLE_CAPABILITIES[role].compensation;
  if (!items.length) return null;
  return (
    <div className="rounded-3xl border border-majorgreen/10 bg-superlightgreen p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-majorgreen text-white">
          <CircleDollarSign size={21} />
        </div>
        <div>
          <p className="font-extrabold text-gray-900">Compensation rules</p>
          <p className="text-xs text-gray-500">Role-specific rules from the current engagement terms.</p>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
            <CheckCircle2 className="mt-1 shrink-0 text-majorgreen" size={16} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommandChain({ role, profile, team }: { role: NetworkRole; profile: any; team: NetworkMember[] }) {
  const levels: Array<{ role: NetworkRole; name?: string; note: string }> = [
    { role: "hq", name: "Naijazone HQ Operations", note: "National compliance, finance and executive operations" },
    {
      role: "zonal-coordinator",
      name: role === "zonal-coordinator" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
      note: "Owns geopolitical-zone performance and supervises State Representatives",
    },
    {
      role: "state-representative",
      name: role === "state-representative" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
      note: "Owns state growth, Field Agent productivity and buyer acquisition",
    },
    {
      role: "field-agent",
      name: role === "field-agent" ? `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() : undefined,
      note: "Performs physical vendor scouting, verification evidence capture and onboarding",
    },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
      <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-gray-900">Chain of command</h3>
            <p className="mt-1 text-sm text-gray-500">Authority flows downward; accountability and reporting flow upward.</p>
          </div>
          <Network className="text-majorgreen" />
        </div>
        <div className="space-y-2">
          {levels.map((level, index) => {
            const active = level.role === role;
            return (
              <div key={level.role}>
                <div className={`rounded-2xl border p-4 ${active ? "border-majorgreen bg-superlightgreen" : "border-gray-100 bg-gray-50"}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className={`text-xs font-black uppercase tracking-[0.12em] ${active ? "text-majorgreen" : "text-gray-400"}`}>
                        Level {index + 1}
                      </p>
                      <p className="mt-1 font-extrabold text-gray-900">{ROLE_LABELS[level.role]}</p>
                      {level.name && <p className="mt-1 text-sm font-semibold text-gray-600">{level.name}</p>}
                      <p className="mt-1 text-xs leading-5 text-gray-500">{level.note}</p>
                    </div>
                    {active && <BadgeCheck className="shrink-0 text-majorgreen" />}
                  </div>
                </div>
                {index < levels.length - 1 && <div className="mx-auto h-5 w-px bg-gray-200" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
        <h3 className="font-extrabold text-gray-900">Direct reporting view</h3>
        <p className="mt-1 text-sm text-gray-500">
          {ROLE_CAPABILITIES[role].directReportRole
            ? `People directly accountable to this ${ROLE_SHORT_LABELS[role]} account.`
            : "Field Agents have no subordinate agent level."}
        </p>
        <div className="mt-4 space-y-3">
          {team.slice(0, 8).map((member) => (
            <div key={member._id || member.id || member.email || displayName(member)} className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 p-3">
              <div className="min-w-0">
                <p className="truncate font-bold text-gray-900">{displayName(member)}</p>
                <p className="truncate text-xs text-gray-500">{member.state || member.zone || member.email || "Territory not supplied"}</p>
              </div>
              <StatusPill value={member.isActive} />
            </div>
          ))}
          {!team.length && (
            <EmptyState
              title="No reporting data yet"
              detail="Once the backend exposes the network team endpoint, direct reports will appear here without changing this dashboard."
            />
          )}
        </div>
      </div>
    </div>
  );
}

function VerificationTable({ items, role }: { items: VerificationItem[]; role: NetworkRole }) {
  if (!items.length) {
    return (
      <EmptyState
        title="No verification records returned"
        detail={
          role === "zonal-coordinator"
            ? "Zonal review should surface paid vendor submissions, GPS/store media checks, NIN/CAC checks and approval status here."
            : "No vendor verification records are available for your assigned network."
        }
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-4">Business</th>
              <th className="px-5 py-4">Territory</th>
              <th className="px-5 py-4">Payment</th>
              <th className="px-5 py-4">Evidence</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item) => (
              <tr key={item._id || item.id || `${item.businessName}-${item.createdAt}`}>
                <td className="px-5 py-4">
                  <p className="font-bold text-gray-900">{item.businessName || "Unnamed business"}</p>
                  <p className="text-xs text-gray-500">{item.agentName || item.ownerName || "Agent not supplied"}</p>
                </td>
                <td className="px-5 py-4 text-gray-600">{item.state || "—"}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-gray-900">{currency(item.verificationFee)}</p>
                  <p className="text-xs text-gray-500">{item.paymentStatus || "Unknown payment state"}</p>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className={`rounded-full px-2 py-1 ${item.gpsVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>GPS: {item.gpsVerified === true ? "Yes" : item.gpsVerified === false ? "No" : "—"}</span>
                    <span className={`rounded-full px-2 py-1 ${item.ninVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>NIN: {item.ninVerified === true ? "Yes" : item.ninVerified === false ? "No" : "—"}</span>
                    <span className={`rounded-full px-2 py-1 ${item.cacVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>CAC: {item.cacVerified === true ? "Yes" : item.cacVerified === false ? "No" : "—"}</span>
                  </div>
                </td>
                <td className="px-5 py-4"><StatusPill value={item.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AgentNetworkDashboard({ forceRole }: { forceRole?: NetworkRole }) {
  const { profile, role: sessionRole, loading: sessionLoading, error: sessionError, refreshSession } = useAgentSession();
  const role = forceRole && forceRole !== sessionRole ? "unknown" : sessionRole;
  const capability = ROLE_CAPABILITIES[role];
  const [activeSection, setActiveSection] = useState<DashboardSection>("overview");
  const [data, setData] = useState<NetworkDashboardPayload>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setData(await fetchNetworkDashboard(role));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!sessionLoading && role !== "unknown" && role !== "zonal-coordinator") void load();
  }, [sessionLoading, role]);

  useEffect(() => {
    if (!capability.sections.includes(activeSection)) setActiveSection("overview");
  }, [role, activeSection, capability.sections]);

  const unavailableCount = useMemo(
    () => Object.values(data.sourceStatus).filter((value) => value === "unavailable").length,
    [data.sourceStatus]
  );

  const fullName = `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || "Naijazone Agent";
  const territory = profile?.assignedZone || profile?.zone || profile?.state || capability.scope;

  const monthVendors = data.summary.monthlyVendorCount;
  const buyerOrders = data.summary.monthlyBuyerOrders;

  const metrics = role === "zonal-coordinator"
    ? [
        ["State representatives", data.summary.activeRepresentatives ?? "—", "Direct state leadership", Users],
        ["States covered", data.summary.statesCovered ?? "—", "Inside assigned geopolitical zone", MapPinned],
        ["Verified vendors", data.summary.verifiedVendors ?? "—", "Approved across the zone", Store],
        ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Available/recorded network earnings", WalletCards],
      ] as const
    : role === "state-representative"
      ? [
          ["Active field agents", data.summary.activeAgents ?? "—", "Agents reporting through your state", Users],
          ["Verified vendors", data.summary.verifiedVendors ?? "—", "Produced by your field network", Store],
          ["Buyer orders", data.summary.buyerOrders ?? "—", "Completed orders attributed to your link/code", ShoppingBag],
          ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Overrides, sales commissions and bounties", WalletCards],
        ] as const
      : [
          ["Verified vendors", data.summary.verifiedVendors ?? "—", "Approved vendor onboardings", Store],
          ["Pending checks", data.summary.pendingVerifications ?? "—", "Submitted vendor verification records", ClipboardCheck],
          ["Monthly output", monthVendors ?? "—", "Currently verified, fee-paid vendors registered this month", Target],
          ["Wallet", currency(data.summary.walletBalance ?? profile?.balance), "Eligible agent earnings", WalletCards],
        ] as const;

  if (sessionLoading) {
    return (
      <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-white">
        <div className="flex items-center gap-3 font-bold text-majorgreen"><RefreshCcw className="animate-spin" /> Loading agent network…</div>
      </div>
    );
  }

  if (role === "unknown" || !profile) return <main className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50 p-5"><div className="max-w-lg rounded-3xl border bg-white p-8"><h1 className="text-2xl font-bold">Account access needs attention</h1><p className="mt-3 text-gray-600">{sessionError || "This account is not authorized for this workspace."}</p><div className="mt-5 flex gap-4"><button className="rounded-xl bg-[#073b26] px-4 py-2 text-white" onClick={refreshSession}>Retry profile</button><Link className="rounded-xl border px-4 py-2" href="/login">Sign in</Link></div></div></main>;
  if (role === "zonal-coordinator") return <ZonalCoordinatorDashboard profile={profile} refreshSession={refreshSession} />;
  return (
    <main className={`fixed inset-0 z-40 min-h-[100dvh] overflow-y-auto bg-[#f7f9f8] text-gray-900 ${forceRole ? "pb-24" : ""}`}>
      <div className="mx-auto min-h-screen max-w-[1500px] lg:grid lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-gray-100 bg-[#073b26] p-5 text-white lg:flex lg:min-h-screen lg:flex-col">
          <div className="mb-8 rounded-3xl bg-white/10 p-4">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-200">Naijazone</p>
            <p className="mt-1 text-xl font-black">Agent Network</p>
            <p className="mt-2 text-xs leading-5 text-green-100/80">Structured command, verification and performance operations.</p>
          </div>
          <nav className="space-y-1.5">
            {capability.sections.map((section) => {
              const Icon = sectionIcons[section];
              const active = activeSection === section;
              return (
                <button key={section} onClick={() => setActiveSection(section)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${active ? "bg-white text-majorgreen" : "text-green-50 hover:bg-white/10"}`}>
                  <Icon size={19} /> {SECTION_LABELS[section]}
                </button>
              );
            })}
          </nav>
          <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-green-200">Signed in as</p>
            <p className="mt-2 font-extrabold">{fullName}</p>
            <p className="mt-1 text-xs leading-5 text-green-100/80">{ROLE_LABELS[role]}</p>
          </div>
        </aside>

        <section className="min-w-0 pb-28 lg:pb-10">
          <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-majorgreen">
                  <ShieldCheck size={15} /> {ROLE_SHORT_LABELS[role]}
                </div>
                <h1 className="mt-1 truncate text-xl font-black sm:text-2xl">{SECTION_LABELS[activeSection]}</h1>
                <p className="mt-1 truncate text-xs text-gray-500">{territory}</p>
              </div>
              <button onClick={() => { void refreshSession(); }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-majorgreen shadow-sm" aria-label="Refresh dashboard">
                <RefreshCcw size={19} className={loading ? "animate-spin" : ""} />
              </button>
            </div>
          </header>

          <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            {unavailableCount > 0 && (
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                <strong>Some data could not be loaded.</strong> {Object.entries(data.sourceStatus).filter(([,v]) => v === "unavailable").map(([k]) => k).join(", ")}. Retry the dashboard or check your session. Missing figures are not treated as actual zero values.
              </div>
            )}

            {activeSection === "overview" && (
              <>
                <div className="overflow-hidden rounded-[2rem] bg-[#073b26] p-6 text-white shadow-lg sm:p-8">
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-green-200">Operational command dashboard</p>
                      <h2 className="mt-2 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Welcome, {fullName}</h2>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-green-50/80">You are operating as {ROLE_LABELS[role]}. Your authority is limited to {capability.scope.toLowerCase()} and the reporting structure assigned to your account.</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 px-4 py-3">
                      <p className="text-xs uppercase tracking-wider text-green-200">Territory</p>
                      <p className="mt-1 font-extrabold">{territory}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {metrics.map(([label, value, helper, Icon]) => <MetricCard key={label} label={label} value={value} helper={helper} icon={Icon} />)}
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
                  <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-extrabold">Current target position</h3>
                        <p className="mt-1 text-sm text-gray-500">Targets are calculated against the engagement rules for this role.</p>
                      </div>
                      <Target className="text-majororange" />
                    </div>
                    <div className="space-y-5">
                      {role === "field-agent" && <ProgressBar value={monthVendors} max={20} label="Monthly registered cohort, now verified (Tier 3 target)" />}
                      {role === "state-representative" && (
                        <>
                          <ProgressBar value={data.summary.productiveAgents} max={5} label="Active producing Field Agents" />
                          <ProgressBar value={buyerOrders} max={20} label="Currently delivered orders placed this month" />
                        </>
                      )}
                    </div>
                  </div>
                  <CompensationPanel role={role} />
                </div>

                {role === "field-agent" && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Link href="/sales-agent-dashboard/vendor" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
                      <Store className="text-majorgreen" />
                      <p className="mt-4 font-extrabold">Field vendor workspace</p>
                      <p className="mt-1 text-sm text-gray-500">Continue using the existing working vendor onboarding dashboard.</p>
                    </Link>
                    <Link href="/sales-agent-dashboard/transactions" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
                      <Banknote className="text-majorgreen" />
                      <p className="mt-4 font-extrabold">Transactions</p>
                      <p className="mt-1 text-sm text-gray-500">Review verification commissions and withdrawal records.</p>
                    </Link>
                    <Link href="/sales-agent-dashboard/settings" className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
                      <UserCog className="text-majorgreen" />
                      <p className="mt-4 font-extrabold">Profile & wallet</p>
                      <p className="mt-1 text-sm text-gray-500">Open the existing settings and profile workspace.</p>
                    </Link>
                  </div>
                )}
              </>
            )}

            {activeSection === "network" && <CommandChain role={role} profile={profile} team={data.team} />}

            {activeSection === "verifications" && (
              <>
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-superlightgreen text-majorgreen"><FileCheck2 /></div>
                    <div>
                      <h3 className="font-extrabold">Verification control</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        {role === "state-representative"
                          ? "Monitor verification production from agents in your state and investigate incomplete or non-compliant submissions."
                          : "Track the vendor submissions created through your field work and their approval status."}
                      </p>
                    </div>
                  </div>
                </div>
                <VerificationTable items={data.verifications} role={role} />
              </>
            )}

            {activeSection === "buyers" && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <MetricCard label="Buyer orders" value={data.summary.buyerOrders ?? "—"} helper="Completed delivered orders" icon={ShoppingBag} />
                  <MetricCard label="Sales commission" value="2.5%" helper="On final retail value of eligible delivered orders" icon={CircleDollarSign} />
                  <MetricCard label="First purchase bounty" value="₦500" helper="Per new shopper after first delivered purchase" icon={Megaphone} />
                </div>
                {data.buyers.length ? (
                  <div className="grid gap-3">
                    {data.buyers.map((buyer) => (
                      <div key={buyer._id || buyer.id || `${buyer.customerName}-${buyer.createdAt}`} className="flex flex-col justify-between gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                        <div><p className="font-extrabold">{buyer.customerName || buyer.id || "Attributed order"}</p><p className="mt-1 text-sm text-gray-500">{buyer.firstPurchase === true ? "First purchase recorded" : buyer.firstPurchase === false ? "Repeat purchase recorded" : "First-purchase status not reported"}</p></div>
                        <div className="flex items-center gap-3"><span className="font-black">{currency(buyer.orderValue)}</span><StatusPill value={buyer.status} /></div>
                      </div>
                    ))}
                  </div>
                ) : <EmptyState title="No buyer attribution returned" detail="No orders are attributed to your referral accounts or HQ attribution records." />}
              </div>
            )}

            {activeSection === "enterprise" && (
              <div className="space-y-4">
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4"><Landmark className="text-majorgreen" /><div><h3 className="font-extrabold">Large-scale indigenous manufacturer pipeline</h3><p className="mt-1 text-sm leading-6 text-gray-500">Use this pipeline for factories, industrial manufacturers and other high-scale Nigerian producers targeted directly at zonal level.</p></div></div>
                </div>
                {data.enterprise.length ? data.enterprise.map((lead) => (
                  <div key={lead._id || lead.id || lead.businessName} className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="font-extrabold">{lead.businessName || "Enterprise prospect"}</p><p className="mt-1 text-sm text-gray-500">{lead.state || "State not supplied"} · {lead.contactName || "Contact not supplied"}</p></div><div className="flex items-center gap-3"><span className="font-black">{currency(lead.estimatedVerificationFee)}</span><StatusPill value={lead.stage} /></div></div>
                  </div>
                )) : <EmptyState title="No enterprise pipeline returned" detail="The Zonal Coordinator contract requires direct targeting of large-scale manufacturers. Connect the enterprise pipeline endpoint to manage those opportunities here." />}
              </div>
            )}

            {activeSection === "earnings" && (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  <MetricCard label="Wallet balance" value={currency(data.summary.walletBalance ?? profile?.balance)} helper="Current reported balance" icon={WalletCards} />
                  <MetricCard label="Total earned" value={currency(data.summary.totalEarned ?? profile?.totalEarned)} helper="Cumulative recorded earnings" icon={CircleDollarSign} />
                  <MetricCard label="Stipend earned" value={currency(data.summary.stipendEarned)} helper="Current period operational stipend" icon={Banknote} />
                </div>
                <CompensationPanel role={role} />
                {data.earnings.length ? (
                  <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                    <div className="divide-y divide-gray-100">
                      {data.earnings.map((item) => (
                        <div key={item._id || item.id || `${item.description}-${item.createdAt}`} className="flex items-center justify-between gap-4 p-5"><div><p className="font-bold">{item.description || item.type || "Network earning"}</p><p className="mt-1 text-xs text-gray-500">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Date unavailable"}</p></div><div className="text-right"><p className="font-black">{currency(item.amount)}</p><StatusPill value={item.status} /></div></div>
                      ))}
                    </div>
                  </div>
                ) : <EmptyState title="No leadership earnings ledger returned" detail="No commission ledger entries are available for your account." />}
              </div>
            )}

            {activeSection === "performance" && (
              <div className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="font-extrabold">Monthly production</h3>
                  <div className="mt-5 space-y-5">
                    {role === "field-agent" && <ProgressBar value={monthVendors} max={20} label="Registered cohort, now verified and fee-paid" />}
                    {role === "state-representative" && <><ProgressBar value={data.summary.productiveAgents} max={5} label="Active producing agents" /><ProgressBar value={buyerOrders} max={20} label="Currently delivered orders placed this month" /></>}
                  </div>
                </div>
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="font-extrabold">Performance interpretation</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {role === "field-agent" && "A minimum of 5 verified fee-paid vendors is required for any monthly stipend. The stipend scales upward at 10 and 20 vendors while direct 20% verification commission remains separate."}
                    {role === "state-representative" && "The full monthly stipend depends on both sides of the role: a productive Field Agent network and delivered buyer orders. Earned overrides and buyer commissions remain separate from stipend performance."}
                  </p>
                </div>
              </div>
            )}

            {activeSection === "requests" && (
              <div className="space-y-4">
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-start gap-4"><Route className="text-majorgreen" /><div><h3 className="font-extrabold">Inter-state travel & special financial assistance</h3><p className="mt-1 text-sm leading-6 text-gray-500">Requests should capture itinerary, target markets/manufacturers, concrete deliverables and an itemized expense projection before HQ review. Post-trip receipts and a mission report belong to the same record.</p></div></div></div>
                {data.requests.length ? data.requests.map((request) => (
                  <div key={request._id || request.id || `${request.destination}-${request.travelDate}`} className="flex flex-col justify-between gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center"><div><p className="font-extrabold">{request.destination || "Travel request"}</p><p className="mt-1 text-sm text-gray-500">{request.purpose || "Purpose not supplied"}</p></div><div className="flex items-center gap-3"><span className="font-black">{currency(request.amount)}</span><StatusPill value={request.status} /></div></div>
                )) : <EmptyState title="No travel requests returned" detail="Connect the travel-request endpoint to submit and monitor zonal operational assistance requests through HQ." />}
              </div>
            )}

            {activeSection === "profile" && (
              <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
                <div className="xl:col-span-2"><AgentAccountSettings profile={profile} refresh={refreshSession}/></div>
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-majorgreen text-2xl font-black text-white">{(profile?.firstName || "N").slice(0, 1).toUpperCase()}</div>
                  <h3 className="mt-5 text-2xl font-black">{fullName}</h3>
                  <p className="mt-1 text-sm font-bold text-majorgreen">{ROLE_LABELS[role]}</p>
                  <div className="mt-5 space-y-3 text-sm text-gray-600"><p><strong>Email:</strong> {profile?.email || "Not returned"}</p><p><strong>Phone:</strong> {profile?.phone || "Not returned"}</p><p><strong>Territory:</strong> {territory}</p><p><strong>Referral code:</strong> {profile?.referralCode || "Not returned"}</p></div>
                </div>
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                  <h3 className="font-extrabold">Authority boundary</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">This account is configured for <strong>{capability.scope}</strong>. It reports to <strong>{capability.parentRole ? ROLE_LABELS[capability.parentRole] : "the Board/HQ structure"}</strong>{capability.directReportRole ? <> and directly supervises <strong>{ROLE_LABELS[capability.directReportRole]}</strong>.</> : "."}</p>
                  <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-700"><strong>Zero-cash control:</strong> vendor verification payments and shopper purchases must remain inside the official platform gateway. Personal collection channels should never be represented as approved settlement methods.</div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-100 bg-white/95 px-2 py-2 shadow-[0_-8px_30px_rgba(0,0,0,.06)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-3xl gap-1 overflow-x-auto">
          {capability.sections.map((section) => {
            const Icon = sectionIcons[section];
            const active = activeSection === section;
            return (
              <button key={section} onClick={() => setActiveSection(section)} className={`flex min-w-[74px] flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-bold ${active ? "bg-superlightgreen text-majorgreen" : "text-gray-500"}`}>
                <Icon size={18} /> <span className="whitespace-nowrap">{SECTION_LABELS[section]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </main>
  );
}