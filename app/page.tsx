"use client";

import { useState } from "react";
import {
  BookOpen,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  Download,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

// ─── TYPES ────────────────────────────────────────────────────────────────────

type PubType = "Journal" | "Conference" | "Workshop" | "Poster" | "Under Review";

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PubType;
  doi?: string;
  highlighted?: boolean;
}

interface Role {
  title: string;
  org: string;
  period: string;
  current?: boolean;
}

// ─── DATA ─────────────────────────────────────────────────────────────────────

const PUBLICATIONS: Publication[] = [
  {
    title: "A survey and evaluation of text-to-speech systems for the Tamil language",
    authors: "Mahaganapathy, A., & Sarveswaran, K.",
    venue: "Natural Language Processing Journal, 12, 100171",
    year: 2025,
    type: "Journal",
    doi: "https://doi.org/10.1016/j.nlp.2025.100171",
    highlighted: true,
  },
  {
    title: "Bridging Dialectal Variation: A Phonetic Transcription Tool for Tamil",
    authors: "Mahaganapathy, A., Karunakaran, S., Navakulan, K., & Sarveswaran, K.",
    venue: "13th Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial), EACL 2026",
    year: 2026,
    type: "Workshop",
    highlighted: true,
  },
  {
    title:
      "An ensemble machine learning approach for predicting flood based on meteorological and topographical features",
    authors:
      "Mahaganapathy, A., Jayasinghe, D., Rathnayaka, K. T., & Wickramaarachchi, W. U.",
    venue: "IRICT 2023 · Springer LNDECT vol. 211",
    year: 2024,
    type: "Conference",
    doi: "https://doi.org/10.1007/978-3-031-59707-7_15",
  },
  {
    title: "Building a Baseline TTS System for Tamil from Scratch",
    authors: "Mahaganapathy, A.",
    venue: "Under review",
    year: 2025,
    type: "Under Review",
  },
  {
    title: "Evaluation of Existing Text-to-Speech Systems for the Tamil Language",
    authors: "Mahaganapathy, A.",
    venue: "Google ExploreCSR Symposium",
    year: 2023,
    type: "Poster",
  },
];

const EXPERIENCE: Role[] = [
  {
    title: "Research Assistant",
    org: "University of Jaffna — Dept. of Computer Science",
    period: "Jul 2024 – Present",
    current: true,
  },
  {
    title: "Software Engineer",
    org: "Innodata Lanka (Pvt) Ltd",
    period: "Mar 2023 – Mar 2024",
  },
  {
    title: "Machine Learning Engineer Intern",
    org: "Elzian Agro (Pvt) Ltd",
    period: "Sep 2022 – Mar 2023",
  },
];

const INTERESTS = [
  "Prosody Modelling",
  "Text-to-Speech Synthesis",
  "Low-Resource NLP",
  "Tamil Language Technology",
  "Expressive Speech",
  "Dialectal Variation",
  "Digital Accessibility",
  "Computational Linguistics",
] as const;

const TALKS = [
  {
    badge: "Talk",
    text: '"LLMs for Language Processing" — Language Technology Summer School 2025, co-located with ICLLL-2025',
  },
  {
    badge: "Workshop",
    text: "Workshop Coordinator & Speaker — Bridging Linguistics and Technology: Second Language Technology Workshop",
  },
  {
    badge: "Service",
    text: "Volunteer — CHiPSAL 2025 @ COLING 2025 (virtual, Jan 2025)",
  },
  {
    badge: "Service",
    text: "SAC Awards & Recognition Sub-Committee Lead — IEEE Sri Lanka Section, Apr 2021 – Apr 2022",
  },
  {
    badge: "Award",
    text: "Top Performing Ambassador in Tasks — IEEEXtreme 15.0 Global Programming Competition",
  },
  {
    badge: "Service",
    text: "IEEEXtreme 13.0 & 15.0 Ambassador — Rajarata University of Sri Lanka",
  },
] as const;

// ─── BADGE STYLES ─────────────────────────────────────────────────────────────

const PUB_TYPE_CLASS: Record<PubType, string> = {
  Journal: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Conference: "bg-blue-50 text-blue-700 border-blue-200",
  Workshop: "bg-violet-50 text-violet-700 border-violet-200",
  Poster: "bg-amber-50 text-amber-700 border-amber-200",
  "Under Review": "bg-stone-100 text-stone-500 border-stone-200",
};

const PUB_FILTERS: Array<PubType | "All"> = [
  "All",
  "Journal",
  "Conference",
  "Workshop",
  "Poster",
  "Under Review",
];

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.14em] uppercase font-medium text-stone-400 mb-4">
      {children}
    </p>
  );
}

function Hr() {
  return <hr className="border-stone-100 my-8" />;
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [filter, setFilter] = useState<PubType | "All">("All");

  const pubs =
    filter === "All"
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.type === filter);

  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      <div className="max-w-2xl mx-auto px-6 py-16">

        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 leading-snug mb-1">
            Ahrane Mahaganapathy
          </h1>
          <p className="text-sm text-stone-500 mb-5">
            PhD Researcher — NLP &amp; Speech Synthesis · University of Jaffna,
            Sri Lanka
          </p>
          <p className="text-sm text-stone-600 leading-relaxed max-w-lg mb-7">
            I research prosody modelling and expressive text-to-speech synthesis
            for Tamil — a language spoken by 80 million people yet underserved by
            modern AI. My work bridges machine learning, linguistics, and digital
            accessibility.
          </p>

          <nav aria-label="External profiles" className="flex flex-wrap gap-2">
            {(
              [
                {
                  label: "Google Scholar",
                  href: "https://scholar.google.com",
                  icon: <BookOpen size={12} />,
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  icon: <Linkedin size={12} />,
                },
                {
                  label: "GitHub",
                  href: "https://github.com",
                  icon: <Github size={12} />,
                },
                {
                  label: "Email",
                  href: "mailto:ahrane@univ.jfn.ac.lk",
                  icon: <Mail size={12} />,
                },
                {
                  label: "Download CV",
                  href: "/cv.pdf",
                  icon: <Download size={12} />,
                },
              ] as const
            ).map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900 transition-colors"
              >
                {icon}
                {label}
              </a>
            ))}
          </nav>
        </section>

        <Hr />

        {/* ── RESEARCH INTERESTS ──────────────────────────────────────────── */}
        <section>
          <Label>Research Interests</Label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full border border-stone-200 bg-white text-stone-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <Hr />

        {/* ── PUBLICATIONS ────────────────────────────────────────────────── */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-y-3 mb-5">
            <Label>Publications</Label>
            <div className="flex flex-wrap gap-1.5 -mt-4">
              {PUB_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors ${
                    filter === f
                      ? "bg-stone-900 text-white border-stone-900"
                      : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {pubs.map((pub) => (
              <li
                key={pub.title}
                className={`bg-white rounded-xl border p-4 hover:border-stone-300 transition-colors ${
                  pub.highlighted ? "border-teal-200" : "border-stone-100"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                      PUB_TYPE_CLASS[pub.type]
                    }`}
                  >
                    {pub.type}
                  </span>
                  <span className="text-[11px] text-stone-400">{pub.year}</span>
                  {pub.highlighted && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border bg-teal-50 text-teal-600 border-teal-200">
                      Selected
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-medium text-stone-900 leading-snug mb-1">
                  {pub.title}
                </h3>
                <p className="text-xs text-stone-500 mb-0.5">{pub.authors}</p>
                <p className="text-xs italic text-stone-400 mb-3">{pub.venue}</p>
                {pub.doi && (
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-800 transition-colors"
                  >
                    <ExternalLink size={11} />
                    DOI / Paper
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <Hr />

        {/* ── EXPERIENCE ──────────────────────────────────────────────────── */}
        <section>
          <Label>Experience</Label>
          <ul className="divide-y divide-stone-100">
            {EXPERIENCE.map((role) => (
              <li
                key={role.title}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span
                  className={`mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    role.current ? "bg-teal-500" : "bg-stone-300"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-900">
                    {role.title}
                  </p>
                  <p className="text-xs text-stone-500">{role.org}</p>
                </div>
                <p className="text-xs text-stone-400 whitespace-nowrap flex-shrink-0 pt-0.5">
                  {role.period}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <Hr />

        {/* ── TALKS & SERVICE ─────────────────────────────────────────────── */}
        <section>
          <Label>Talks &amp; Service</Label>
          <ul className="flex flex-col gap-2.5">
            {TALKS.map(({ badge, text }) => (
              <li
                key={text}
                className="flex items-start gap-2 text-sm text-stone-600"
              >
                <span className="mt-0.5 flex-shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded bg-stone-100 text-stone-500">
                  {badge}
                </span>
                {text}
              </li>
            ))}
          </ul>
        </section>

        <Hr />

        {/* ── EDUCATION ───────────────────────────────────────────────────── */}
        <section>
          <Label>Education</Label>
          <ul className="flex flex-col gap-4">
            {(
              [
                {
                  degree: "Ph.D. in Computer Science",
                  school: "University of Jaffna",
                  detail: "2024 – Expected Jul 2027 · NLP & Speech Synthesis",
                  current: true,
                },
                {
                  degree: "B.Sc. (Hons) Information Technology",
                  school: "Rajarata University of Sri Lanka",
                  detail: "Completed Apr 2023 · GPA 3.65 / 4.0",
                  current: false,
                },
              ] as const
            ).map((edu) => (
              <li key={edu.degree} className="flex items-start gap-3">
                <GraduationCap
                  size={14}
                  className={`mt-0.5 flex-shrink-0 ${
                    edu.current ? "text-teal-500" : "text-stone-300"
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-stone-900">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-stone-500">{edu.school}</p>
                  <p className="text-xs text-stone-400">{edu.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Hr />

        {/* ── CONTACT ─────────────────────────────────────────────────────── */}
        <section>
          <Label>Contact</Label>
          <div className="flex flex-wrap gap-5">
            {(
              [
                { icon: <Mail size={13} />, label: "ahrane@univ.jfn.ac.lk", href: "mailto:ahrane@univ.jfn.ac.lk" },
                { icon: <MapPin size={13} />, label: "Jaffna, Sri Lanka", href: undefined },
                { icon: <Phone size={13} />, label: "+94 710 670 733", href: undefined },
              ] as { icon: React.ReactNode; label: string; href?: string }[]
            ).map(({ icon, label, href }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-stone-500">
                <span className="text-stone-400">{icon}</span>
                {href ? (
                  <a href={href} className="hover:text-stone-800 transition-colors">{label}</a>
                ) : (
                  <span>{label}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        <p className="mt-16 text-[11px] text-stone-300 text-center">
          © {new Date().getFullYear()} Ahrane Mahaganapathy · University of
          Jaffna
        </p>
      </div>
    </main>
  );
}
