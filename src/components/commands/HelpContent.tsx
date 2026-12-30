import { helpLines } from "@/lib/content";

type Section = { title: string; rows: { cmd: string; desc: string }[] };

// helpLines is plain text: a heading line, then "  cmd   description" rows.
function parseHelp(lines: string[]): Section[] {
  const sections: Section[] = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    if (!line.startsWith(" ")) {
      sections.push({ title: line.trim(), rows: [] });
      continue;
    }
    const [cmd, ...rest] = line.trim().split(/\s{2,}/);
    if (!sections.length) sections.push({ title: "", rows: [] });
    sections[sections.length - 1].rows.push({ cmd, desc: rest.join(" ") });
  }
  return sections;
}

export function HelpContent() {
  const sections = parseHelp(helpLines);
  return (
    <div className="space-y-4 whitespace-normal">
      {sections.map((section) => (
        <div key={section.title}>
          {section.title && <div className="mb-1.5">{section.title}</div>}
          <dl className="grid grid-cols-1 sm:grid-cols-[calc(15ch_+_1rem)_1fr] sm:gap-x-6 gap-y-2 sm:gap-y-1">
            {section.rows.map(({ cmd, desc }) => (
              <div key={cmd} className="contents">
                <dt className="text-[var(--fg)] font-medium sm:pl-4">{cmd}</dt>
                <dd className="text-[var(--dim)] text-sm sm:text-base pl-4 sm:pl-0 -mt-1.5 sm:mt-0 leading-snug sm:leading-normal">
                  {desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
