import { apiModules } from "../../modules";
import { getApiAppConfig } from "./app-config";

export interface ApiBootstrapResult {
  appName: string;
  environment: string;
  moduleKeys: string[];
}

export async function bootstrapApiApplication(): Promise<ApiBootstrapResult> {
  const config = getApiAppConfig();

  const result: ApiBootstrapResult = {
    appName: config.appName,
    environment: config.environment,
    moduleKeys: apiModules.map((moduleDefinition) => moduleDefinition.key),
  };

  console.info(
    `[${result.appName}] bootstrapped ${result.moduleKeys.length} modules in ${result.environment}`,
  );

  return result;
}
