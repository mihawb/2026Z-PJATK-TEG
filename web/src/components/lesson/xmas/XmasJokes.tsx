import { Panel } from "@/components/ui/Panel";

/** Dwa świąteczne żarty z zajęć: tryb bez pytania o zgodę i skill Mikołaja. */
export function XmasJokes() {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Panel className="overflow-hidden bg-ink-950/70 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-miss/80" />
          <span className="size-2.5 rounded-full bg-focus/80" />
          <span className="size-2.5 rounded-full bg-hit/80" />
          <span className="ml-2 font-mono text-xs text-fg-subtle">biegun-polnocny ~ zsh</span>
        </div>
        <pre className="overflow-x-auto px-4 py-3 font-mono text-[0.72rem] leading-relaxed text-fg-muted sm:text-[0.8rem]">
          <span className="text-hit">$</span> <span className="text-fg">claude &quot;rozdaj prezenty&quot; \</span>
          {"\n    "}<span className="text-focus">--dangerously-skip-permissions</span>
          {"\n"}<span className="text-hit">✓</span> nikt nie pytał o zgodę,
          {"\n  "}więc każdy dostał 3× więcej prezentów
        </pre>
      </Panel>

      <Panel className="overflow-hidden bg-ink-950/70 backdrop-blur-sm">
        <div className="border-b border-[var(--line)] px-4 py-2.5 font-mono text-xs text-fg-subtle">
          .claude/skills/rozdawanie-prezentow/SKILL.md
        </div>
        <pre className="overflow-x-auto px-4 py-3 font-mono text-[0.72rem] leading-relaxed text-fg-muted sm:text-[0.8rem]">
          <span className="text-fg-subtle">---</span>
          {"\n"}<span className="text-brand-300">name:</span> rozdawanie-prezentow
          {"\n"}<span className="text-brand-300">description:</span> Use when it is December 24th
          {"\n  "}and the child has been nice.
          {"\n"}<span className="text-fg-subtle">---</span>
                  </pre>
        <p className="border-t border-[var(--line)] px-4 py-3 text-sm text-fg">
          Czy w 2026 Mikołaj ma już skilla do rozdawania prezentów? <span className="text-fg-muted">Napiszecie mu go na skillathonie.</span>
        </p>
      </Panel>
    </div>
  );
}
