import type {
  MappingIssue,
  MappingIssueType,
  MappingResult,
  ReconciliationResult,
} from "./mapping.types";

export interface MappingIssueSummary {
  issueType: MappingIssueType;
  count: number;
}

export function summarizeMappingIssues(
  issues: MappingIssue[],
): MappingIssueSummary[] {
  const counts = new Map<MappingIssueType, number>();

  for (const issue of issues) {
    counts.set(issue.type, (counts.get(issue.type) ?? 0) + 1);
  }

  return [...counts.entries()].map(([issueType, count]) => ({
    issueType,
    count,
  }));
}

export function hasBlockingMappingIssues(result: MappingResult): boolean {
  return result.issues.some(
    (issue) => issue.type === "unmapped" || issue.type === "mismatch",
  );
}

export function hasReconciliationChanges(
  result: ReconciliationResult,
): boolean {
  return result.deltas.length > 0 || result.issues.length > 0;
}
