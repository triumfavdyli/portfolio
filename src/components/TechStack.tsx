import {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  Layers,
  Palette,
  ServerCog,
  Table2,
  Terminal,
  Wind,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal, SectionHeading } from './shared';

interface StackItem {
  name: string;
  icon: LucideIcon;
}

interface StackGroup {
  title: string;
  index: string;
  items: StackItem[];
}

const groups: StackGroup[] = [
  {
    title: 'Frontend Development',
    index: '01',
    items: [
      { name: 'JavaScript', icon: Braces },
      { name: 'TypeScript', icon: FileCode2 },
      { name: 'React', icon: Atom },
      { name: 'Next.js', icon: Atom },
    ],
  },
  {
    title: 'Backend Development',
    index: '02',
    items: [
      { name: 'Node.js', icon: ServerCog },
      { name: 'Express.js', icon: Layers },
      { name: 'Python', icon: Wind },
      { name: 'C#', icon: Terminal },
    ],
  },
  {
    title: 'Databases',
    index: '03',
    items: [
      { name: 'SQL', icon: Table2 },
      { name: 'MySQL / MariaDB', icon: Database },
      { name: 'Sequelize ORM', icon: Layers },
    ],
  },
  {
    title: 'Tools & Workflow',
    index: '04',
    items: [
      { name: 'Git & GitHub', icon: GitBranch },
      { name: 'Docker', icon: Workflow },
      { name: 'REST Client', icon: Code2 },
      { name: 'Render', icon: GitCommitHorizontal },
    ],
  },
];

function GroupBlock({ group }: { group: StackGroup }) {
  return (
    <Reveal className="border-t border-ink-800/70 pt-8">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-lg font-medium text-ink-100">{group.title}</h3>
        <span className="font-mono text-xs text-ink-500">{group.index}</span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {group.items.map((item) => (
          <li key={item.name}>
            <div className="group flex items-center gap-3 rounded-xl border border-ink-800/70 bg-ink-900/50 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-ink-850">
              <item.icon
                size={18}
                strokeWidth={1.5}
                className="shrink-0 text-ink-400 transition-colors duration-200 group-hover:text-accent"
              />
              <span className="text-sm text-ink-200">{item.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="section-border relative">
      <div className="container-px mx-auto max-w-6xl py-24 md:py-36">
        <SectionHeading index="02" title="Tech stack" />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-400">
            The technologies I work with day to day, organized by where they sit in the
            stack.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {groups.map((group) => (
            <GroupBlock key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
