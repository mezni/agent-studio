import { useState } from "react";
import type { GitHubConfig, ViewMode } from "@/types/spec";
import { StudioShell } from "@/components/layout/StudioShell";

export function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("canvas");
  const [github] = useState<GitHubConfig>({
    owner: "mezni",
    repo: "billing-support-agent",
    defaultBranch: "main",
    privateRepo: true,
  });

  return (
    <StudioShell
      projectName="billing-support-agent"
      github={github}
      evalCount={1}
      viewMode={viewMode}
      onChangeViewMode={setViewMode}
      onOpenGithub={() => {
        /* Wired in Step 4 */
      }}
      onOpenEvals={() => {
        /* Wired in Step 4 */
      }}
      palette={
        <div className="p-4 text-xs text-slate-400">
          <p className="font-semibold uppercase tracking-wider text-slate-300">
            Nodes
          </p>
          <p className="mt-2">Node palette lands in Step 3.</p>
        </div>
      }
      workspace={
        <div className="flex h-full items-center justify-center p-6 text-sm text-slate-400">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-6 py-4 text-center">
            <p className="font-medium text-slate-200">
              agentstudio Studio Shell Ready
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Active view: <span className="font-mono text-emerald-400">{viewMode}</span>
            </p>
          </div>
        </div>
      }
      inspector={
        <div className="p-4 text-xs text-slate-400">
          <p className="font-semibold uppercase tracking-wider text-slate-300">
            Inspector
          </p>
          <p className="mt-2">Select a node or edge to configure.</p>
        </div>
      }
    />
  );
}

export default App;
