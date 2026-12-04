import React from "react";
import SalesAgent from "../components/SalesAgent";
import SalesCoordinator from "../components/SalesCoordinator";

type Params = Promise<{ role: string }>;

export default async function RoleApplicationPage({ params }: { params: Params }) {
  const { role } = await params;

  if (["field-agent", "sales-agent"].includes(role)) {
    return <SalesAgent />;
  }

  if (["state-representative", "sales-coordinator"].includes(role)) {
    return <SalesCoordinator applicationRole="State Representative & Buyer Marketer" />;
  }

  if (role === "zonal-coordinator") {
    return <SalesCoordinator applicationRole="Zonal Coordinator" />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-6 text-center">
      <div className="max-w-md rounded-3xl border border-gray-200 p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold">Unknown application role</h1>
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Return to the role selection page and choose Field Verification Agent,
          State Representative & Buyer Marketer, or Zonal Coordinator.
        </p>
      </div>
    </main>
  );
}
