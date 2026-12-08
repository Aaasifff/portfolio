/** Top-to-bottom flow built from "Name | detail" lines; an ordered list for screen readers. */
export default function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col items-stretch max-w-md">
      {steps.map((step, i) => {
        const [name, ...detail] = step.split('|').map((s) => s.trim());
        return (
          <li key={step} className="flex flex-col">
            {i > 0 && (
              <span aria-hidden="true" className="self-center py-1 text-accent-soft">
                ↓
              </span>
            )}
            <div className="card px-4 py-3 text-center">
              <div className="text-sm font-medium">{name}</div>
              {detail.length > 0 && <div className="mt-0.5 text-xs text-ink-faint">{detail.join(' | ')}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
