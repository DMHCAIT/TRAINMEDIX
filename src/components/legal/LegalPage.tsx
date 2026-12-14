import Link from 'next/link';
import {
  BookOpen,
  Building2,
  Check,
  CircleHelp,
  CreditCard,
  Database,
  Eye,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  RefreshCw,
  Scale,
  ShieldCheck,
  Stethoscope,
  Target,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { LegalPage as LegalPageContent } from '../../data/legalPages';

type ContentBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

type DocumentSection = {
  title?: string;
  blocks: ContentBlock[];
};

function parseContent(content: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length) {
      blocks.push({ type: 'list', items: list });
      list = [];
    }
  };

  for (const line of content.split(/\r?\n/)) {
    const heading = /^(##|###) (.+)$/.exec(line);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({
        type: 'heading',
        level: heading[1] === '##' ? 2 : 3,
        text: heading[2],
      });
    } else if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2));
    } else if (line.trim()) {
      flushList();
      paragraph.push(line.trim());
    } else {
      flushParagraph();
      flushList();
    }
  }

  flushParagraph();
  flushList();
  return blocks;
}

function groupSections(blocks: ContentBlock[]): DocumentSection[] {
  const sections: DocumentSection[] = [];
  let current: DocumentSection = { blocks: [] };

  for (const block of blocks) {
    if (block.type === 'heading' && block.level === 2) {
      if (current.blocks.length || current.title) {
        sections.push(current);
      }
      current = { title: block.text, blocks: [] };
    } else {
      current.blocks.push(block);
    }
  }

  if (current.blocks.length || current.title) {
    sections.push(current);
  }

  return sections;
}

function getPageIcon(title: string): LucideIcon {
  if (title.startsWith('About Us')) return GraduationCap;
  if (title.startsWith('Privacy')) return ShieldCheck;
  if (title.startsWith('Terms')) return FileText;
  if (title.startsWith('Refund')) return CreditCard;
  return Info;
}

function getSectionIcon(title: string): LucideIcon {
  const heading = title.toLowerCase();
  if (heading.includes('mission')) return Target;
  if (heading.includes('vision')) return Eye;
  if (heading.includes('benefit')) return Users;
  if (heading.includes('commitment')) return ShieldCheck;
  if (heading.includes('begin your')) return GraduationCap;
  if (heading.includes('why choose')) return Check;
  if (heading.includes('contact')) return Phone;
  if (heading.includes('eligibility')) return Check;
  if (heading.includes('account') || heading.includes('registration')) return UserRound;
  if (heading.includes('information collected')) return Database;
  if (heading.includes('mail')) return Megaphone;
  if (heading.includes('third-party') || heading.includes('external links')) return Globe;
  if (heading.includes('governing law')) return Scale;
  if (heading.includes('changes') || heading.includes('updates')) return RefreshCw;
  if (heading.includes('fee') || heading.includes('refund') || heading.includes('payment')) return CreditCard;
  if (heading.includes('document')) return FileCheck2;
  if (heading.includes('hospital')) return Building2;
  if (heading.includes('training') || heading.includes('clinical')) return Stethoscope;
  if (heading.includes('participant') || heading.includes('user responsibility')) return Users;
  if (heading.includes('programme')) return BookOpen;
  if (heading.includes('overview')) return BookOpen;
  if (heading.includes('disclaimer') || heading.includes('responsibility')) return ShieldCheck;
  return CircleHelp;
}

function contactIcon(label: string): LucideIcon {
  if (label === 'Email') return Mail;
  if (label === 'Phone' || label === 'Contact Number') return Phone;
  if (label === 'Location' || label === 'Address') return MapPin;
  return Globe;
}

function renderParagraph(text: string, key: string) {
  const contact = /^(Website|Email|Contact Number|Phone|Address|Location):\s*(.*)$/.exec(text);
  if (contact) {
    const Icon = contactIcon(contact[1]);
    return (
      <div
        key={key}
        className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E6F4F6] bg-[#F7FCFC] p-3.5"
      >
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F4F6] text-[#3597A4]">
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
        <p className="break-words pt-1 text-sm leading-6 text-slate-700">
          <span className="font-bold text-[#1F1C18]">{contact[1]}:</span> {contact[2]}
        </p>
      </div>
    );
  }

  if (text === 'Explore Departments | Find a Hospital | Book Your Clinical Rotation') {
    const actions = [
      { label: 'Explore Departments', href: '/departments' },
      { label: 'Find a Hospital', href: '/hospitals' },
      { label: 'Book Your Clinical Rotation', href: '/booking' },
    ];

    return (
      <div key={key} className="flex flex-wrap gap-2.5">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="inline-flex items-center gap-2 rounded-full bg-[#3597A4] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1F6F76]"
          >
            {action.label}
            <span aria-hidden="true" className="text-base leading-none">→</span>
          </Link>
        ))}
      </div>
    );
  }

  const emphasizedPrefix = /^(Personal Information|Technical Information|Participants must|Refund eligibility may depend on|Cancellation|Changes to Programmes|Changes to Terms|Governing Law):\s*/.exec(text);
  if (emphasizedPrefix) {
    return (
      <p key={key} className="break-words leading-7 text-slate-700">
        <strong className="font-bold text-[#1F1C18]">{emphasizedPrefix[1]}:</strong>{' '}
        {text.slice(emphasizedPrefix[0].length)}
      </p>
    );
  }

  return (
    <p key={key} className="break-words leading-7 text-slate-700">
      {text}
    </p>
  );
}

function renderBlocks(blocks: ContentBlock[], keyPrefix: string) {
  const rendered = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];
    const key = `${keyPrefix}-${index}`;

    if (block.type === 'heading') {
      const Heading = block.level === 3 ? 'h3' : 'h2';
      rendered.push(
        <Heading
          key={key}
          className="pt-3 font-heading text-lg font-bold text-[#1F1C18] sm:text-xl"
        >
          {block.text}
        </Heading>,
      );
    } else if (block.type === 'list') {
      rendered.push(
        <ul key={key} className="space-y-3">
          {block.items.map((item, itemIndex) => (
            <li
              key={`${key}-${itemIndex}`}
              className="flex items-start gap-3 rounded-xl bg-[#F7FCFC] px-4 py-3"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E6F4F6] text-[#3597A4]">
                <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="leading-6 text-slate-700">{item}</span>
            </li>
          ))}
        </ul>,
      );
    } else {
      rendered.push(renderParagraph(block.text, key));
    }
  }

  return rendered;
}

export function LegalPage({ page }: { page: LegalPageContent }) {
  const blocks = parseContent(page.content);
  const sections = groupSections(blocks);
  const PageIcon = getPageIcon(page.title);

  return (
    <article className="relative min-h-[65vh] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-white/80 via-white/35 to-transparent" />
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#3597A4]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <header className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#1F1C18] via-[#28251F] to-[#1F6F76] px-6 py-8 text-white shadow-xl shadow-[#1F1C18]/10 sm:mb-9 sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[32px] border-white/5" />
          <div className="relative flex items-start gap-4 sm:gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#9DE2E5] shadow-inner sm:h-16 sm:w-16">
              <PageIcon aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>
            <div className="min-w-0 pt-1">
              <h1 className="font-heading text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {page.title}
              </h1>
            </div>
          </div>
          <div className="relative mt-7 h-1 w-16 rounded-full bg-[#7BC0D4]" />
        </header>

        <div className="space-y-5 sm:space-y-6">
          {sections.map((section, index) => {
            const SectionIcon = section.title ? getSectionIcon(section.title) : null;
            const sectionId = section.title
              ?.toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '');
            const content = section.blocks;

            if (!section.title && content.length === 0) return null;

            return (
              <section
                key={sectionId ?? `intro-${index}`}
                id={sectionId}
                className="overflow-hidden rounded-2xl border border-[#D8ECEE] bg-white/95 shadow-lg shadow-[#1F1C18]/[0.04] backdrop-blur-sm"
              >
                {section.title && SectionIcon && (
                  <div className="flex items-center gap-3 border-b border-[#E6F4F6] bg-gradient-to-r from-[#F5FBFB] to-white px-5 py-4 sm:px-7 sm:py-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F6] text-[#3597A4]">
                      <SectionIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h2 className="font-heading text-lg font-extrabold leading-snug text-[#1F1C18] sm:text-xl">
                      {section.title}
                    </h2>
                  </div>
                )}
                <div className="space-y-4 px-5 py-5 sm:space-y-5 sm:px-7 sm:py-6">
                  {renderBlocks(content, sectionId ?? `intro-${index}`)}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
