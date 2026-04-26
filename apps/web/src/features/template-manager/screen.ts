export interface TemplateManagerScreenModel {
  featureKey: "template-manager";
  title: "Template Manager";
  description: string;
}

export function createTemplateManagerScreenModel(): TemplateManagerScreenModel {
  return {
    featureKey: "template-manager",
    title: "Template Manager",
    description: "Placeholder entry for template listing, versioning, publish, and rollback.",
  };
}
