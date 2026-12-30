"use client";

export default function Header() {
  return (
    <header className="h-10 md:h-12 shrink-0 flex items-center justify-between gap-3 px-3 sm:px-4 md:px-6 border-b border-[var(--border)] bg-black/80 backdrop-blur-sm relative z-20">
      <div className="flex items-center gap-3 min-w-0">
        <span className="truncate text-base sm:text-lg md:text-xl font-extrabold tracking-tight text-[var(--header-fg)]">
          Pratyaksha Shastri
        </span>
        <span className="hidden md:inline text-[10px] uppercase tracking-widest text-[var(--dim)] whitespace-nowrap">
          AI Engineer | Full Stack Developer
        </span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg)] animate-pulse" />
        <span className="text-[10px] md:text-xs text-[var(--fg)] font-medium whitespace-nowrap">
          Available<span className="hidden sm:inline"> for Hire</span>
        </span>
      </div>
    </header>
  );
}
