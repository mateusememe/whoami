/** The WebMCP entry point (`document.modelContext`), or null in browsers without it. */
export interface ModelContext {
  registerTool: (tool: unknown, options?: { signal?: AbortSignal }) => unknown;
}

export function modelContext(): ModelContext | null {
  if (typeof document === "undefined") return null;
  const candidates = [
    (document as unknown as { modelContext?: ModelContext }).modelContext,
    (navigator as unknown as { modelContext?: ModelContext }).modelContext,
  ];
  return candidates.find((candidate) => candidate && typeof candidate.registerTool === "function") ?? null;
}
