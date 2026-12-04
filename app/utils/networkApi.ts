import axios from "./agentAxios";
import type { NetworkRole } from "../lib/agent-network";

export type NetworkSummary = {
  verifiedVendors?: number;
  pendingVerifications?: number;
  activeAgents?: number;
  productiveAgents?: number;
  activeRepresentatives?: number;
  statesCovered?: number;
  buyerOrders?: number;
  walletBalance?: number;
  totalEarned?: number;
  monthlyVendorCount?: number;
  monthlyBuyerOrders?: number;
  quarterlyVendorCount?: number;
  stipendEarned?: number;
};

export type NetworkMember = {
  _id?: string;
  id?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  role?: string;
  agentRoleType?: string;
  state?: string;
  zone?: string;
  isActive?: boolean;
  verifiedVendors?: number;
  buyerOrders?: number;
  referralCode?: string;
  email?: string;
  phone?: string;
};

export type VerificationItem = {
  _id?: string;
  id?: string;
  businessName?: string;
  ownerName?: string;
  state?: string;
  agentName?: string;
  verificationFee?: number;
  paymentStatus?: string;
  status?: string;
  createdAt?: string;
  gpsVerified?: boolean;
  ninVerified?: boolean;
  cacVerified?: boolean;
};

export type EarningsItem = {
  _id?: string;
  id?: string;
  type?: string;
  description?: string;
  amount?: number;
  status?: string;
  createdAt?: string;
};

export type BuyerActivity = {
  _id?: string;
  id?: string;
  customerName?: string;
  orderValue?: number;
  status?: string;
  firstPurchase?: boolean;
  createdAt?: string;
};

export type EnterpriseLead = {
  _id?: string;
  id?: string;
  businessName?: string;
  state?: string;
  contactName?: string;
  estimatedVerificationFee?: number;
  stage?: string;
  updatedAt?: string;
};

export type TravelRequest = {
  _id?: string;
  id?: string;
  destination?: string;
  purpose?: string;
  amount?: number;
  status?: string;
  travelDate?: string;
};

export type NetworkDashboardPayload = {
  summary: NetworkSummary;
  team: NetworkMember[];
  verifications: VerificationItem[];
  earnings: EarningsItem[];
  buyers: BuyerActivity[];
  enterprise: EnterpriseLead[];
  requests: TravelRequest[];
  sourceStatus: Record<string, "live" | "unavailable">;
};

const EMPTY: NetworkDashboardPayload = {
  summary: {},
  team: [],
  verifications: [],
  earnings: [],
  buyers: [],
  enterprise: [],
  requests: [],
  sourceStatus: {},
};

function authHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function safeGet<T>(url: string): Promise<{ data: T | null; live: boolean }> {
  try {
    const response = await axios.get(url, { headers: authHeaders(), timeout: 15000 });
    const payload = response?.data?.data ?? response?.data;
    if (payload == null || typeof payload !== "object" || response?.data?.success === false) return { data: null, live: false };
    return { data: payload as T, live: true };
  } catch (error) {
    // Higher-level network endpoints are new. Do not break the dashboard while
    // the backend is being upgraded; surface an explicit unavailable state.
    // Do not log authenticated request details.
    return { data: null, live: false };
  }
}

function asArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (value && typeof value === "object") {
    const candidate = value as Record<string, unknown>;
    for (const key of ["items", "results", "members", "team", "data", "transactions", "vendors"]) {
      if (Array.isArray(candidate[key])) return candidate[key] as T[];
    }
  }
  return [];
}

export async function fetchNetworkDashboard(role: NetworkRole): Promise<NetworkDashboardPayload> {
  const endpoints = {
    summary: "/agents/network/summary",
    team: "/agents/network/team",
    verifications: "/agents/network/verifications",
    earnings: "/agents/network/earnings",
    buyers: "/agents/network/buyers",
    enterprise: "/agents/network/enterprise",
    requests: "/agents/network/travel-requests",
  } as const;

  const entries = await Promise.all(
    Object.entries(endpoints).filter(([key]) => !["buyers", "enterprise", "requests"].includes(key) || (key === "buyers" && role === "state-representative") || (role === "zonal-coordinator")).map(async ([key, url]) => {
      const result = await safeGet<unknown>(url);
      return [key, result] as const;
    })
  );

  const result = structuredClone(EMPTY);

  for (const [key, response] of entries) {
    result.sourceStatus[key] = response.live ? "live" : "unavailable";
    if (!response.data) continue;

    if (key === "summary") result.summary = response.data as NetworkSummary;
    if (key === "team") result.team = asArray<NetworkMember>(response.data);
    if (key === "verifications") result.verifications = asArray<VerificationItem>(response.data);
    if (key === "earnings") result.earnings = asArray<EarningsItem>(response.data);
    if (key === "buyers") result.buyers = asArray<BuyerActivity>(response.data);
    if (key === "enterprise") result.enterprise = asArray<EnterpriseLead>(response.data);
    if (key === "requests") result.requests = asArray<TravelRequest>(response.data);
  }

  return result;
}

export async function fetchAgentProfile() {
  const result = await safeGet<any>("/agents/profile");
  const payload = result.data;
  return payload?.agent ?? payload?.profile ?? payload;
}

export const AGENT_NETWORK_BACKEND_CONTRACT = {
  summary: "GET /agents/network/summary",
  team: "GET /agents/network/team",
  verifications: "GET /agents/network/verifications",
  earnings: "GET /agents/network/earnings",
  buyers: "GET /agents/network/buyers",
  enterprise: "GET /agents/network/enterprise",
  requests: "GET /agents/network/travel-requests",
};
