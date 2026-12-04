import { redirect } from "next/navigation";
// Legacy coordinator URLs now use the verified network dashboard.
export default function LegacyCoordinatorLayout(){redirect("/network-dashboard");}
