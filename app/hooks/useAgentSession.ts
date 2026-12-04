"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchAgentProfile } from "../utils/networkApi";
import { NetworkRole, resolveNetworkRole } from "../lib/agent-network";
export type AgentProfile = {
  _id?: string; id?: string; firstName?: string; lastName?: string; email?: string; phone?: string;
  state?: string; zone?: string; assignedZone?: string; assignedGeopoliticalZone?: string; role?: string; agentRoleType?: string; networkRole?: string;
  referralCode?: string; balance?: number; totalEarned?: number; isActive?: boolean; profilePicture?: string;
  fullName?: string; appointmentDate?: string; description?: string; whatsapp?: string; paymentDetails?: {bankName?:string;accountName?:string;accountNumber?:string}; applicationStatus?:string; interests?:string[];
};
export function useAgentSession() {
  const [profile, setProfile] = useState<AgentProfile | null>(null);
  const [role, setRole] = useState<NetworkRole>("unknown");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const generation = useRef(0);
  const hydrate = useCallback(async () => {
    const current = ++generation.current;
    setLoading(true); setRole("unknown"); setProfile(null); setError("");
    try {
      if (!localStorage.getItem("token")) { setError("Sign in to access your agent dashboard."); return; }
      const live = await fetchAgentProfile();
      if (current !== generation.current) return;
      if (!live || typeof live !== "object" || Array.isArray(live)) { setError("Could not verify your account with the server. Retry or sign in again."); return; }
      const normalized = resolveNetworkRole(live);
      const valid = live.isActive !== false && normalized !== "hq" && (!live.applicationStatus || live.applicationStatus === "approved") ? normalized : "unknown";
      setProfile(live); setRole(valid);
      if (valid === "unknown") setError("Your server profile does not contain an active, recognized, unambiguous agent role. Contact HQ to correct the account assignment.");
      localStorage.setItem("agentProfile", JSON.stringify({id:live._id||live.id,firstName:live.firstName,lastName:live.lastName,role:valid,referralCode:live.referralCode}));
      localStorage.setItem("agentRole", valid);
    } catch { if (current === generation.current) setError("Unable to verify your account. Please retry."); }
    finally { if (current === generation.current) setLoading(false); }
  }, []);
  useEffect(() => { void hydrate(); return () => { generation.current++; }; }, [hydrate]);
  return { profile, role, loading, error, refreshSession: hydrate };
}
