"use client";

import LayoutShell from "@/components/layout-shell";

export default function WoundsPage() {
  return (
    <LayoutShell
      title="Wound image assistant"
      subtitle="Future extension: upload images and get AI help with documentation."
    >
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg p-4 md:p-6 space-y-4">
        <p className="text-sm text-slate-300">
          This is a placeholder for the wound image feature.
        </p>
        <p className="text-xs text-slate-400">
          In a full implementation, clinicians would be able to upload wound
          photos, and the backend would send them to a vision model (e.g.,
          Gemini or another medical imaging model) to:
        </p>
        <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
          <li>Describe the wound appearance in clinical language</li>
          <li>Suggest structured fields (size, depth, exudate, etc.)</li>
          <li>Auto-populate parts of the progress note</li>
        </ul>
        <p className="text-[11px] text-slate-500">
          For now, this page just documents the planned feature and can be
          mentioned in your report as future work.
        </p>
      </div>
    </LayoutShell>
  );
}
