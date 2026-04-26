export interface DashboardScreenModel {
  featureKey: "dashboard";
  title: "Dashboard";
  description: string;
}

export function createDashboardScreenModel(): DashboardScreenModel {
  return {
    featureKey: "dashboard",
    title: "Dashboard",
    description: "Placeholder entry for occupancy KPIs, issue counts, and zone summaries.",
  };
}
