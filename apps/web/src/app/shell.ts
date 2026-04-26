import { appRoutes, type AppRouteDefinition } from "./routes";

export interface AppNavigationItem {
  label: string;
  path: string;
}

export interface WebAppShell {
  appName: string;
  defaultRoute: string;
  routes: AppRouteDefinition[];
  navigation: AppNavigationItem[];
}

export function createWebAppShell(): WebAppShell {
  return {
    appName: "sapwm3d-web",
    defaultRoute: "/dashboard",
    routes: appRoutes,
    navigation: appRoutes.map((route) => ({
      label: route.title,
      path: route.path,
    })),
  };
}
