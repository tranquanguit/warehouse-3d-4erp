export interface ApiAppConfig {
  appName: string;
  environment: string;
}

export function getApiAppConfig(): ApiAppConfig {
  return {
    appName: "sapwm3d-api",
    environment: "development",
  };
}
