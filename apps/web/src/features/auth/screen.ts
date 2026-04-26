export interface AuthScreenModel {
  featureKey: "auth";
  title: "Authentication";
  description: string;
}

export function createAuthScreenModel(): AuthScreenModel {
  return {
    featureKey: "auth",
    title: "Authentication",
    description: "Placeholder entry for login, invite, and password reset flows.",
  };
}
