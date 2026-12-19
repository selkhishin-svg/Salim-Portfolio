"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Moon,
  Sun,
  Plus,
  TrendingUp,
  Users,
  GraduationCap,
  ChartNoAxesCombined,
  Mail,
  Minus,
} from "lucide-react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { projects, skills } from "./content";

const links = [
  ["home", "Home"],
  ["projects", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
];

export function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    function update() {
      const sections = document.querySelectorAll<HTMLElement>("[data-section]");
      let current = sections[0]?.id;
      for (const s of sections)
        if (s.getBoundingClientRect().top < window.innerHeight * 0.36)
          current = s.id;
      setActive(current);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [pathname, open]);
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
  return (
    <header>
      <div className="wrap header-inner flex items-center justify-between">
        <a
          href="/#home"
          className="brand flex items-center"
          onClick={() => setOpen(false)}
        >
          <img src="/mark.svg" alt="" width="38" height="35" /> Salim El Khishin
        </a>
        <nav id="navigation" aria-label="Main" className={open ? "opened" : ""}>
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"/#" + id}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="mobile-contact"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </nav>
        <div className="utilities flex items-center">
          <button
            className="round theme"
            onClick={toggle}
            aria-label={dark ? "Use light mode" : "Use dark mode"}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            className="button talk"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <Mail size={17} />
          </a>
          <button
            ref={menuButton}
            className="round hamburger"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

const stats = [
  {
    icon: TrendingUp,
    value: 825,
    prefix: "$",
    suffix: "K+",
    label: "Qualified pipeline generated",
    detail: "From leads I sourced and qualified",
    timeframe: "In 7 months",
  },
  {
    icon: Users,
    value: 300,
    prefix: "$",
    suffix: "K+",
    label: "Qualified pipeline generated",
    detail: "By a rep I recruited and trained",
    timeframe: "In 1.5 months",
  },
  {
    icon: ChartNoAxesCombined,
    value: 100,
    prefix: "",
    suffix: "+",
    label: "Companies analyzed",
    detail: "Across business coursework",
  },
  {
    icon: GraduationCap,
    value: 3.97,
    prefix: "",
    suffix: "",
    label: "GPA at UC San Diego",
    detail: "International Business & Psychology",
  },
];

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced) return;
    const playback = animate(0, value, {
      duration: 0.82,
      ease: "easeOut",
      onUpdate(n) {
        if (ref.current) ref.current.textContent = n.toFixed(value % 1 ? 2 : 0);
      },
    });
    return () => {
      playback.stop();
      if (ref.current) ref.current.textContent = String(value);
    };
  }, [seen, value, reduced]);
  return <span ref={ref}>{value}</span>;
}

export function Metrics() {
  return (
    <section className="metrics" aria-label="Results that matter">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, prefix, suffix, label, detail, timeframe }) => (
          <div key={value} className="stat">
            <div className="flex items-center stat-top">
              <Icon strokeWidth={1.8} aria-hidden />
              <strong aria-label={prefix + value + suffix}>
                <span aria-hidden>
                  {prefix}
                  <Count value={value} />
                  {suffix}
                </span>
              </strong>
            </div>
            <h2>{label}</h2>
            <p>{detail}</p>
            {timeframe && <p className="timeframe">{timeframe}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [choice, setChoice] = useState(0);
  const project = projects[choice];
  return (
    <section className="wrap block-section" data-section id="projects">
      <div className="kicker">Selected work</div>
      <h2 className="title">How I create value.</h2>
      <div className="work-grid grid md:grid-cols-2">
        {projects.map((item, i) => (
          <article key={item.title} className="project">
            <div className="body">
              <div className="meta">
                {item.org} <span>·</span> {item.role}
              </div>
              <h3>{item.title}</h3>
              <p>{item.result}</p>
              <button
                aria-label={"Read case study — " + item.title}
                onClick={() => {
                  setChoice(i);
                  dialog.current?.showModal();
                  dialog.current?.scrollTo(0, 0);
                }}
              >
                Read case study <Plus size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="case-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-body">
          <div className="flex justify-between items-center">
            <div className="kicker">{project.org}</div>
            <button
              className="round"
              aria-label="Close case study"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <h2 id="case-title">{project.title}</h2>
          <strong>{project.role}</strong>
          <p className="result">{project.result}</p>
          <ul className="case-points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="takeaway">{project.takeaway}</p>
        </div>
      </dialog>
    </section>
  );
}

export function Skills() {
  const [current, setCurrent] = useState(-1);
  return (
    <div className="skills">
      {skills.map(([label, body], i) => (
        <div key={label}>
          <button
            aria-expanded={i === current}
            aria-controls={"skill-" + i}
            onClick={() => setCurrent(i === current ? -1 : i)}
          >
            {label}
            {i === current ? <Minus /> : <Plus />}
          </button>
          <p id={"skill-" + i} hidden={i !== current}>
            {body}
          </p>
        </div>
      ))}
    </div>
  );
}
