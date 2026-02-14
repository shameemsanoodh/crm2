import { useState, useRef, useCallback, useMemo } from "react";
import { crmData, type Company, type Project, type Team, type Member } from "./data";

// ======================== TYPES ========================
type ZoomPhase = "idle" | "leaving" | "entering";
type Direction = "forward" | "backward";
type Level = "ceo" | "company" | "project" | "team" | "member";

interface BreadcrumbItem {
  label: string;
  icon: string;
  path: string[];
}

// ======================== HELPERS ========================
function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
}

function getStatusColor(s: string) {
  if (s === "online") return "#22C55E";
  if (s === "busy") return "#EF4444";
  if (s === "away") return "#F59E0B";
  return "#6B7280";
}

function getStatusLabel(s: string) {
  if (s === "online") return "Online";
  if (s === "busy") return "Busy";
  if (s === "away") return "Away";
  return "Offline";
}

// ======================== STARFIELD ========================
function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 120 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        dur: Math.random() * 4 + 2,
        del: Math.random() * 5,
      })),
    []
  );
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            "--tw-dur": `${s.dur}s`,
            "--tw-del": `${s.del}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

// ======================== ORBIT RINGS ========================
function OrbitRings() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center opacity-[0.04]">
      {[300, 500, 700, 900].map((size, i) => (
        <div
          key={i}
          className="absolute border border-white rounded-full"
          style={{
            width: size,
            height: size,
            animation: `orbit ${20 + i * 10}s linear infinite`,
            animationDirection: i % 2 === 0 ? "normal" : "reverse",
          }}
        />
      ))}
    </div>
  );
}

// ======================== LEVEL DEPTH SIDEBAR ========================
function DepthIndicator({ level }: { level: Level }) {
  const levels: { key: Level; icon: string; label: string }[] = [
    { key: "ceo", icon: "🌌", label: "Universe" },
    { key: "company", icon: "🏢", label: "Galaxy" },
    { key: "project", icon: "📋", label: "Planet" },
    { key: "team", icon: "👥", label: "Continent" },
    { key: "member", icon: "⚛️", label: "Atom" },
  ];
  const currentIdx = levels.findIndex((l) => l.key === level);

  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3">
      {levels.map((l, i) => (
        <div key={l.key} className="flex items-center gap-2 group">
          <div
            className="absolute right-0 mr-12 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-white/60 whitespace-nowrap bg-black/60 px-2 py-1 rounded"
          >
            {l.label}
          </div>
          <div className="flex flex-col items-center">
            {i > 0 && (
              <div
                className="w-0.5 h-3 -mb-0.5 transition-colors duration-500"
                style={{ background: i <= currentIdx ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)" }}
              />
            )}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-500"
              style={{
                background: i === currentIdx ? "rgba(255,255,255,0.25)" : i < currentIdx ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
                border: i === currentIdx ? "2px solid rgba(255,255,255,0.5)" : "1px solid rgba(255,255,255,0.1)",
                transform: i === currentIdx ? "scale(1.2)" : "scale(1)",
              }}
            >
              {l.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ======================== BREADCRUMB ========================
function Breadcrumb({
  items,
  onNavigate,
}: {
  items: BreadcrumbItem[];
  onNavigate: (path: string[]) => void;
}) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      <button
        onClick={() => onNavigate([])}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 text-xs sm:text-sm transition-all whitespace-nowrap flex-shrink-0"
      >
        <span>🌌</span>
        <span className="hidden sm:inline">CEO Universe</span>
        <span className="sm:hidden">CEO</span>
      </button>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-1.5 flex-shrink-0">
          <svg className="w-3 h-3 text-white/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <button
            onClick={() => onNavigate(item.path)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all whitespace-nowrap ${
              idx === items.length - 1 ? "bg-white/20 text-white font-medium" : "bg-white/5 text-white/50 hover:bg-white/15 hover:text-white/80"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        </div>
      ))}
    </div>
  );
}

// ======================== STAT CARD ========================
function StatCard({ icon, value, label, delay }: { icon: string; value: string; label: string; delay: number }) {
  return (
    <div
      className="card-enter bg-white/[0.07] backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10 hover:bg-white/[0.12] hover:border-white/20 transition-all duration-300 group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">{icon}</div>
      <p className="text-xl sm:text-2xl font-bold text-white">{value}</p>
      <p className="text-white/50 text-xs sm:text-sm">{label}</p>
    </div>
  );
}

// ======================== CLICK CARD WRAPPER ========================
function ZoomCard({
  children,
  onClick,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  onClick: (e: React.MouseEvent) => void;
  delay: number;
  className?: string;
}) {
  return (
    <div
      onClick={onClick}
      className={`card-enter cursor-pointer group ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      role="button"
      tabIndex={0}
    >
      {children}
    </div>
  );
}

// ======================== PROGRESS BAR ========================
function ProgressBar({ value, color, height = "h-2" }: { value: number; color?: string; height?: string }) {
  return (
    <div className={`${height} bg-white/10 rounded-full overflow-hidden w-full`}>
      <div
        className={`${height} rounded-full progress-fill`}
        style={{ width: `${value}%`, background: color || "rgba(255,255,255,0.8)" }}
      />
    </div>
  );
}

// ======================== CEO VIEW ========================
function CEOView({ onCardClick }: { onCardClick: (id: string, e: React.MouseEvent) => void }) {
  const { ceo, companies } = crmData;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-8 sm:mb-12 card-enter">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/10 mb-4 sm:mb-6">
          <div className="w-2 h-2 rounded-full bg-green-400 status-online" />
          <span className="text-white/70 text-xs sm:text-sm">Welcome back, {ceo.name}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 tracking-tight">
          Your <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Universe</span>
        </h1>
        <p className="text-white/40 text-sm sm:text-lg max-w-2xl mx-auto px-4">
          Navigate your corporate cosmos. Click any galaxy to explore its planets, continents, and atoms.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12 px-1">
        <StatCard icon="🏢" value={String(companies.length)} label="Companies" delay={100} />
        <StatCard icon="📋" value={String(ceo.totalProjects)} label="Active Projects" delay={200} />
        <StatCard icon="👥" value={String(ceo.totalTeams)} label="Teams" delay={300} />
        <StatCard icon="👤" value={String(ceo.totalEmployees)} label="Employees" delay={400} />
      </div>

      {/* Meetings */}
      <div className="card-enter mb-8 sm:mb-12 px-1" style={{ animationDelay: "200ms" }}>
        <h2 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
          <span>📅</span> Today's Schedule
        </h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {ceo.meetings.map((m, i) => (
            <div key={i} className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center text-xs font-mono text-white/70 flex-shrink-0">
                {m.time.replace(" ", "\n").split("\n")[0]}
                <br />
                {m.time.split(" ")[1]}
              </div>
              <div className="min-w-0">
                <p className="text-white font-medium text-sm truncate">{m.title}</p>
                <p className="text-white/40 text-xs truncate">{m.with}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="card-enter mb-8 sm:mb-12 px-1" style={{ animationDelay: "300ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-white flex items-center gap-2">
              <span>💰</span> Revenue Overview
            </h2>
            <span className="text-xl sm:text-2xl font-bold text-white">{ceo.totalRevenue}</span>
          </div>
          <div className="space-y-3">
            {companies.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="text-lg flex-shrink-0">{c.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-xs sm:text-sm mb-1">
                    <span className="text-white/70 truncate">{c.name}</span>
                    <span className="text-white font-medium ml-2">{c.revenue}</span>
                  </div>
                  <ProgressBar value={parseInt(c.revenue.replace(/[^0-9.]/g, "")) / 0.48} color={c.accentColor} height="h-1.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Company Cards */}
      <div className="px-1">
        <h2 className="card-enter text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center gap-3" style={{ animationDelay: "350ms" }}>
          <span className="text-2xl sm:text-3xl">🌌</span> Corporate Galaxies
        </h2>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {companies.map((company, idx) => (
            <ZoomCard key={company.id} onClick={(e) => onCardClick(company.id, e)} delay={400 + idx * 100}>
              <div
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl border border-white/10 hover:border-white/20"
                style={{ background: company.gradient }}
              >
                {/* Decorative circle */}
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/[0.06]" />
                <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/[0.04]" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <span className="text-4xl sm:text-5xl">{company.icon}</span>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 text-white text-xs font-medium">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                      {company.growth}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{company.name}</h3>
                  <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-5">{company.industry} · {company.hq}</p>

                  <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                    <div className="bg-white/10 rounded-xl p-2.5 sm:p-3">
                      <p className="text-white/50 text-[10px] sm:text-xs">Revenue</p>
                      <p className="text-white font-bold text-sm sm:text-base">{company.revenue}</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-2.5 sm:p-3">
                      <p className="text-white/50 text-[10px] sm:text-xs">Employees</p>
                      <p className="text-white font-bold text-sm sm:text-base">{company.employees}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-white/15">
                    <p className="text-white/50 text-xs sm:text-sm">
                      {company.projects.length} Projects · {company.projects.reduce((a, p) => a + p.teams.length, 0)} Teams
                    </p>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </div>
                  </div>
                </div>

                {/* Hover explore text */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <span className="text-white/60 text-xs bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">Click to explore galaxy →</span>
                </div>
              </div>
            </ZoomCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ======================== COMPANY VIEW ========================
function CompanyView({
  company,
  onCardClick,
  onBack,
}: {
  company: Company;
  onCardClick: (id: string, e: React.MouseEvent) => void;
  onBack: (e: React.MouseEvent) => void;
}) {
  const totalMembers = company.projects.reduce((a, p) => a + p.teams.reduce((b, t) => b + t.members.length, 0), 0);
  const avgProgress = Math.round(company.projects.reduce((a, p) => a + p.progress, 0) / company.projects.length);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Company Header */}
      <div
        className="card-enter relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 border border-white/10"
        style={{ background: company.gradient }}
      >
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/[0.05]" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/[0.03]" />

        <div className="relative z-10">
          <button onClick={onBack} className="mb-4 sm:mb-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/15 hover:bg-white/25 rounded-full text-white text-xs sm:text-sm transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Universe
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mb-5 sm:mb-6">
            <span className="text-5xl sm:text-7xl">{company.icon}</span>
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold text-white">{company.name}</h2>
              <p className="text-white/60 text-sm sm:text-base">{company.description}</p>
              <p className="text-white/40 text-xs sm:text-sm mt-1">📍 {company.hq} · {company.industry}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
            {[
              { icon: "💰", label: "Revenue", value: company.revenue },
              { icon: "👤", label: "Employees", value: String(company.employees) },
              { icon: "📋", label: "Projects", value: String(company.projects.length) },
              { icon: "📊", label: "Avg Progress", value: `${avgProgress}%` },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 rounded-xl p-3 sm:p-4">
                <p className="text-white/50 text-[10px] sm:text-xs">{s.icon} {s.label}</p>
                <p className="text-white font-bold text-base sm:text-xl">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key People */}
      <div className="card-enter mb-6 sm:mb-8 px-1" style={{ animationDelay: "100ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span>👔</span> Key People
          </h3>
          <div className="flex flex-wrap gap-3">
            {company.projects.map((p) => (
              <div key={p.id} className="flex items-center gap-2 bg-white/[0.06] px-3 py-2 rounded-lg">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background: company.accentColor }}>
                  {getInitials(p.manager)}
                </div>
                <div>
                  <p className="text-white text-xs font-medium">{p.manager}</p>
                  <p className="text-white/40 text-[10px]">{p.name} Manager</p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 bg-white/[0.06] px-3 py-2 rounded-lg">
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-white/50">
                +{totalMembers}
              </div>
              <p className="text-white/40 text-xs">Total Members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Projects */}
      <h3 className="card-enter text-lg sm:text-xl font-bold text-white mb-4 sm:mb-5 flex items-center gap-2 px-1" style={{ animationDelay: "150ms" }}>
        <span>🪐</span> Planetary Projects
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 px-1">
        {company.projects.map((project, idx) => (
          <ZoomCard key={project.id} onClick={(e) => onCardClick(project.id, e)} delay={200 + idx * 100}>
            <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl border border-white/10 hover:border-white/20 bg-white/[0.07] backdrop-blur-sm">
              {/* Accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl" style={{ background: project.gradient }} />

              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl sm:text-4xl">{project.icon}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${
                  project.status === "Completed" ? "bg-green-500/20 text-green-400" :
                  project.status === "In Progress" ? "bg-blue-500/20 text-blue-400" :
                  project.status === "Planning" ? "bg-amber-500/20 text-amber-400" :
                  "bg-gray-500/20 text-gray-400"
                }`}>
                  {project.status}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-white mb-1">{project.name}</h4>
              <p className="text-white/40 text-xs sm:text-sm mb-4">{project.description}</p>

              <div className="mb-4">
                <div className="flex justify-between text-xs text-white/50 mb-1.5">
                  <span>Progress</span>
                  <span className="text-white font-medium">{project.progress}%</span>
                </div>
                <ProgressBar value={project.progress} color={project.status === "Completed" ? "#22C55E" : undefined} />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div className="bg-white/[0.06] rounded-lg py-2">
                  <p className="text-white font-bold text-sm">{project.teams.length}</p>
                  <p className="text-white/40 text-[10px]">Teams</p>
                </div>
                <div className="bg-white/[0.06] rounded-lg py-2">
                  <p className="text-white font-bold text-sm">{project.budget}</p>
                  <p className="text-white/40 text-[10px]">Budget</p>
                </div>
                <div className="bg-white/[0.06] rounded-lg py-2">
                  <p className="text-white font-bold text-sm">{project.deadline}</p>
                  <p className="text-white/40 text-[10px]">Deadline</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ background: company.accentColor }}>
                    {getInitials(project.manager)}
                  </div>
                  <span className="text-white/50 text-xs">{project.manager}</span>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-all">
                  <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </div>
              </div>
            </div>
          </ZoomCard>
        ))}
      </div>
    </div>
  );
}

// ======================== PROJECT VIEW ========================
function ProjectView({
  project,
  company,
  onCardClick,
  onBack,
}: {
  project: Project;
  company: Company;
  onCardClick: (id: string, e: React.MouseEvent) => void;
  onBack: (e: React.MouseEvent) => void;
}) {
  const totalMembers = project.teams.reduce((a, t) => a + t.members.length, 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Project Header */}
      <div className="card-enter relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 border border-white/10 bg-white/[0.07] backdrop-blur-sm">
        <div className="absolute top-0 left-0 w-full h-1.5" style={{ background: project.gradient }} />
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full" style={{ background: project.gradient, opacity: 0.08 }} />

        <div className="relative z-10">
          <button onClick={onBack} className="mb-4 sm:mb-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-xs sm:text-sm transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to {company.name}
          </button>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5 sm:mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-4xl sm:text-6xl">{project.icon}</span>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{project.name}</h2>
                <p className="text-white/50 text-sm">{project.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                project.status === "Completed" ? "bg-green-500/20 text-green-400 border border-green-500/30" :
                project.status === "In Progress" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" :
                project.status === "Planning" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" :
                "bg-gray-500/20 text-gray-400 border border-gray-500/30"
              }`}>
                {project.status}
              </span>
            </div>
          </div>

          {/* Big progress */}
          <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-white/50 text-sm">Overall Progress</span>
              <span className="text-3xl sm:text-4xl font-bold text-white">{project.progress}%</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full rounded-full progress-fill" style={{ width: `${project.progress}%`, background: project.gradient }} />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
            {[
              { icon: "👤", label: "Manager", value: project.manager },
              { icon: "📅", label: "Deadline", value: project.deadline },
              { icon: "💰", label: "Budget", value: project.budget },
              { icon: "💸", label: "Spent", value: project.spent },
              { icon: "👥", label: "Members", value: String(totalMembers) },
            ].map((s) => (
              <div key={s.label} className="bg-white/[0.06] rounded-xl p-2.5 sm:p-3">
                <p className="text-white/40 text-[10px] sm:text-xs">{s.icon} {s.label}</p>
                <p className="text-white font-semibold text-xs sm:text-sm truncate">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Teams */}
      <h3 className="card-enter text-lg sm:text-xl font-bold text-white mb-4 sm:mb-5 flex items-center gap-2 px-1" style={{ animationDelay: "100ms" }}>
        <span>🏔️</span> Continental Teams
      </h3>
      <div className="grid md:grid-cols-2 gap-4 sm:gap-5 px-1">
        {project.teams.map((team, idx) => (
          <ZoomCard key={team.id} onClick={(e) => onCardClick(team.id, e)} delay={150 + idx * 100}>
            <div
              className="relative overflow-hidden rounded-2xl p-5 sm:p-6 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl border border-white/10 hover:border-white/20"
              style={{ background: team.gradient }}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/[0.06]" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl sm:text-4xl">{team.icon}</span>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white">{team.name}</h4>
                      <p className="text-white/60 text-xs sm:text-sm">{team.members.length} Members · {team.sprint}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-white/60 mb-1.5">
                    <span>Sprint Progress</span>
                    <span className="text-white font-medium">{team.progress}%</span>
                  </div>
                  <ProgressBar value={team.progress} />
                </div>

                <div className="bg-white/10 rounded-xl p-3 mb-4">
                  <p className="text-white/50 text-[10px] sm:text-xs mb-1">🎯 Current Focus</p>
                  <p className="text-white text-xs sm:text-sm font-medium">{team.focus}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {team.members.slice(0, 4).map((m) => (
                        <div
                          key={m.id}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-[9px] sm:text-[10px] font-bold text-white"
                          title={m.name}
                        >
                          {getInitials(m.name)}
                        </div>
                      ))}
                    </div>
                    <span className="text-white/40 text-xs">Led by {team.lead}</span>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-all">
                    <svg className="w-5 h-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/15 text-xs text-white/40">
                  <span>📅 Next deadline: {team.nextDeadline}</span>
                </div>
              </div>
            </div>
          </ZoomCard>
        ))}
      </div>
    </div>
  );
}

// ======================== TEAM VIEW ========================
function TeamView({
  team,
  project,
  onCardClick,
  onBack,
}: {
  team: Team;
  project: Project;
  onCardClick: (id: string, e: React.MouseEvent) => void;
  onBack: (e: React.MouseEvent) => void;
}) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Team Header */}
      <div
        className="card-enter relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 border border-white/10"
        style={{ background: team.gradient }}
      >
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/[0.05]" />

        <div className="relative z-10">
          <button onClick={onBack} className="mb-4 sm:mb-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/15 hover:bg-white/25 rounded-full text-white text-xs sm:text-sm transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to {project.name}
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-4xl sm:text-6xl">{team.icon}</span>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{team.name}</h2>
                <p className="text-white/60 text-sm">Led by {team.lead} · {team.sprint}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl sm:text-5xl font-bold text-white">{team.progress}%</p>
              <p className="text-white/50 text-sm">Sprint Progress</p>
            </div>
          </div>

          <div className="h-3 bg-white/15 rounded-full overflow-hidden mb-5">
            <div className="h-full bg-white/80 rounded-full progress-fill" style={{ width: `${team.progress}%` }} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-white/50 text-xs">🎯 Focus</p>
              <p className="text-white text-xs sm:text-sm font-medium">{team.focus}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-white/50 text-xs">📅 Next Deadline</p>
              <p className="text-white text-xs sm:text-sm font-medium">{team.nextDeadline}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3 col-span-2 sm:col-span-1">
              <p className="text-white/50 text-xs">👥 Members</p>
              <p className="text-white text-xs sm:text-sm font-medium">{team.members.length} Active</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Overview */}
      <div className="card-enter mb-6 sm:mb-8 px-1" style={{ animationDelay: "100ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span>📊</span> Task Overview
          </h3>
          <div className="space-y-2">
            {team.members.map((m) => (
              <div key={m.id} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ background: getStatusColor(m.status) }}>
                  {getInitials(m.name)}
                </div>
                <span className="text-white/60 text-xs w-20 sm:w-28 truncate">{m.name.split(" ")[0]}</span>
                <div className="flex-1">
                  <ProgressBar value={(m.tasksCompleted / m.totalTasks) * 100} color={getStatusColor(m.status)} height="h-1.5" />
                </div>
                <span className="text-white/50 text-xs">{m.tasksCompleted}/{m.totalTasks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Members */}
      <h3 className="card-enter text-lg sm:text-xl font-bold text-white mb-4 sm:mb-5 flex items-center gap-2 px-1" style={{ animationDelay: "150ms" }}>
        <span>⚛️</span> Atomic Members
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 px-1">
        {team.members.map((member, idx) => (
          <ZoomCard key={member.id} onClick={(e) => onCardClick(member.id, e)} delay={200 + idx * 80}>
            <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl border border-white/10 hover:border-white/20 bg-white/[0.07] backdrop-blur-sm">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="relative">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-bold text-sm text-white"
                    style={{ background: team.gradient }}
                  >
                    {getInitials(member.name)}
                  </div>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-gray-900 ${member.status === "online" ? "status-online" : ""}`}
                    style={{ background: getStatusColor(member.status) }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-white font-bold text-sm sm:text-base truncate">{member.name}</h4>
                  <p className="text-white/40 text-xs sm:text-sm truncate">{member.role}</p>
                  <p className="text-xs mt-0.5" style={{ color: getStatusColor(member.status) }}>
                    {getStatusLabel(member.status)}
                  </p>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                  <span>Tasks</span>
                  <span className="text-white/70">{member.tasksCompleted}/{member.totalTasks}</span>
                </div>
                <ProgressBar value={(member.tasksCompleted / member.totalTasks) * 100} color={getStatusColor(member.status)} height="h-1.5" />
              </div>

              <div className="bg-white/[0.06] rounded-lg p-2.5 mb-3">
                <p className="text-white/40 text-[10px]">🔨 Current Task</p>
                <p className="text-white text-xs font-medium truncate">{member.currentTask}</p>
              </div>

              <div className="flex flex-wrap gap-1">
                {member.skills.slice(0, 3).map((s) => (
                  <span key={s} className="px-2 py-0.5 bg-white/[0.08] rounded-full text-[10px] text-white/50">{s}</span>
                ))}
              </div>

              <div className="absolute bottom-2 right-3 opacity-0 group-hover:opacity-100 transition-all text-[10px] text-white/30">
                View profile →
              </div>
            </div>
          </ZoomCard>
        ))}
      </div>
    </div>
  );
}

// ======================== MEMBER VIEW ========================
function MemberView({
  member,
  team,
  onBack,
}: {
  member: Member;
  team: Team;
  onBack: (e: React.MouseEvent) => void;
}) {
  const taskPercentage = Math.round((member.tasksCompleted / member.totalTasks) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Profile Card */}
      <div className="card-enter relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-6 sm:mb-8 border border-white/10 bg-white/[0.07] backdrop-blur-sm">
        <div className="absolute top-0 left-0 w-full h-1.5" style={{ background: team.gradient }} />
        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full" style={{ background: team.gradient, opacity: 0.06 }} />

        <div className="relative z-10">
          <button onClick={onBack} className="mb-6 sm:mb-8 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-xs sm:text-sm transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to {team.name}
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-8 mb-6 sm:mb-8">
            {/* Avatar */}
            <div className="relative">
              <div
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center font-bold text-2xl sm:text-3xl text-white shadow-2xl"
                style={{ background: team.gradient }}
              >
                {getInitials(member.name)}
              </div>
              <div
                className={`absolute bottom-1 right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-3 border-gray-900 ${member.status === "online" ? "status-online" : ""}`}
                style={{ background: getStatusColor(member.status) }}
              />
              {/* Orbit ring */}
              <div className="absolute inset-[-8px] rounded-full border border-white/10" style={{ animation: "orbit 10s linear infinite" }} />
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{member.name}</h2>
              <p className="text-white/50 text-base sm:text-lg mb-2">{member.role}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: getStatusColor(member.status) }} />
                <span className="text-sm" style={{ color: getStatusColor(member.status) }}>{getStatusLabel(member.status)}</span>
              </div>
              <p className="text-white/30 text-xs sm:text-sm mt-2">✉️ {member.email}</p>
            </div>
          </div>

          {/* Performance Ring */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
            <div className="bg-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{member.performance}%</p>
              <p className="text-white/40 text-xs">Performance</p>
            </div>
            <div className="bg-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{member.tasksCompleted}</p>
              <p className="text-white/40 text-xs">Completed</p>
            </div>
            <div className="bg-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{member.totalTasks - member.tasksCompleted}</p>
              <p className="text-white/40 text-xs">Remaining</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Task */}
      <div className="card-enter mb-6 px-1" style={{ animationDelay: "100ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span>🔨</span> Current Task
          </h3>
          <div className="rounded-xl p-4" style={{ background: team.gradient, opacity: 0.9 }}>
            <p className="text-white font-medium text-sm sm:text-base">{member.currentTask}</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-white/70 mb-1">
                <span>Task Progress</span>
                <span>{taskPercentage}%</span>
              </div>
              <ProgressBar value={taskPercentage} />
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="card-enter mb-6 px-1" style={{ animationDelay: "200ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span>🛠️</span> Skills & Expertise
          </h3>
          <div className="flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Activity */}
      <div className="card-enter mb-6 px-1" style={{ animationDelay: "300ms" }}>
        <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>📊</span> Task Completion
          </h3>
          <div className="space-y-3">
            {Array.from({ length: 5 }, (_, i) => {
              const completed = i < member.tasksCompleted % 5;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${completed ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white/30"}`}>
                    {completed ? "✓" : "○"}
                  </div>
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white/30 rounded-full" style={{ width: completed ? "100%" : `${Math.random() * 70}%` }} />
                  </div>
                  <span className="text-white/30 text-[10px]">Task #{member.tasksCompleted - (4 - i)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* This is the deepest level - atom reached */}
      <div className="card-enter text-center py-6 sm:py-8 px-1" style={{ animationDelay: "400ms" }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10">
          <span className="text-lg">⚛️</span>
          <span className="text-white/40 text-sm">You've reached the atomic level — the deepest view</span>
        </div>
      </div>
    </div>
  );
}

// ======================== MAIN APP ========================
export function App() {
  const [path, setPath] = useState<string[]>([]);
  const [zoomPhase, setZoomPhase] = useState<ZoomPhase>("idle");
  const [direction, setDirection] = useState<Direction>("forward");
  const [originX, setOriginX] = useState(50);
  const [originY, setOriginY] = useState(50);
  const transitioning = useRef(false);

  // ---- Resolve current level data ----
  const resolved = useMemo(() => {
    if (path.length === 0) {
      return { level: "ceo" as Level, company: null, project: null, team: null, member: null };
    }
    const company = crmData.companies.find((c) => c.id === path[0]) || null;
    if (path.length === 1) return { level: "company" as Level, company, project: null, team: null, member: null };

    const project = company?.projects.find((p) => p.id === path[1]) || null;
    if (path.length === 2) return { level: "project" as Level, company, project, team: null, member: null };

    const team = project?.teams.find((t) => t.id === path[2]) || null;
    if (path.length === 3) return { level: "team" as Level, company, project, team, member: null };

    const member = team?.members.find((m) => m.id === path[3]) || null;
    return { level: "member" as Level, company, project, team, member };
  }, [path]);

  // ---- Breadcrumb items ----
  const breadcrumbItems = useMemo(() => {
    const items: BreadcrumbItem[] = [];
    if (path.length >= 1) {
      const c = crmData.companies.find((c) => c.id === path[0]);
      if (c) items.push({ label: c.name, icon: c.icon, path: [path[0]] });
    }
    if (path.length >= 2) {
      const c = crmData.companies.find((c) => c.id === path[0]);
      const p = c?.projects.find((p) => p.id === path[1]);
      if (p) items.push({ label: p.name, icon: p.icon, path: [path[0], path[1]] });
    }
    if (path.length >= 3) {
      const c = crmData.companies.find((c) => c.id === path[0]);
      const p = c?.projects.find((p) => p.id === path[1]);
      const t = p?.teams.find((t) => t.id === path[2]);
      if (t) items.push({ label: t.name, icon: t.icon, path: [path[0], path[1], path[2]] });
    }
    if (path.length >= 4) {
      const c = crmData.companies.find((c) => c.id === path[0]);
      const p = c?.projects.find((p) => p.id === path[1]);
      const t = p?.teams.find((t) => t.id === path[2]);
      const m = t?.members.find((m) => m.id === path[3]);
      if (m) items.push({ label: m.name, icon: "⚛️", path: [path[0], path[1], path[2], path[3]] });
    }
    return items;
  }, [path]);

  // ---- Navigate forward (zoom in) ----
  const navigateForward = useCallback((id: string, e: React.MouseEvent) => {
    if (transitioning.current) return;
    transitioning.current = true;

    const rect = e.currentTarget.getBoundingClientRect();
    const ox = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const oy = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
    setOriginX(ox);
    setOriginY(oy);
    setDirection("forward");
    setZoomPhase("leaving");

    setTimeout(() => {
      setPath((prev) => [...prev, id]);
      setZoomPhase("entering");
      window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => {
        setZoomPhase("idle");
        transitioning.current = false;
      }, 950);
    }, 750);
  }, []);

  // ---- Navigate backward (zoom out) ----
  const navigateBack = useCallback(
    (_e: React.MouseEvent) => {
      if (transitioning.current || path.length === 0) return;
      transitioning.current = true;
      setDirection("backward");
      setZoomPhase("leaving");

      setTimeout(() => {
        setPath((prev) => prev.slice(0, -1));
        setZoomPhase("entering");
        window.scrollTo({ top: 0, behavior: "instant" });
        setTimeout(() => {
          setZoomPhase("idle");
          transitioning.current = false;
        }, 950);
      }, 750);
    },
    [path]
  );

  // ---- Navigate to specific breadcrumb ----
  const navigateToBreadcrumb = useCallback(
    (targetPath: string[]) => {
      if (transitioning.current) return;
      if (targetPath.length >= path.length) return;
      transitioning.current = true;
      setDirection("backward");
      setZoomPhase("leaving");

      setTimeout(() => {
        setPath(targetPath);
        setZoomPhase("entering");
        window.scrollTo({ top: 0, behavior: "instant" });
        setTimeout(() => {
          setZoomPhase("idle");
          transitioning.current = false;
        }, 950);
      }, 750);
    },
    [path]
  );

  // ---- Animation class ----
  const animClass =
    zoomPhase === "leaving"
      ? direction === "forward"
        ? "prezi-fly-in"
        : "prezi-shrink"
      : zoomPhase === "entering"
      ? direction === "forward"
        ? "prezi-arrive-forward"
        : "prezi-arrive-backward"
      : "";

  // ---- Background gradient ----
  const bgGradient = useMemo(() => {
    if (path.length === 0) return "radial-gradient(ellipse at 20% 30%, #1a1040 0%, #0a0a1a 50%, #0d1117 100%)";
    const cid = path[0];
    if (cid === "nextech") return "radial-gradient(ellipse at 30% 40%, #150e30 0%, #0a0a1a 50%, #0d0d20 100%)";
    if (cid === "greenleaf") return "radial-gradient(ellipse at 30% 40%, #0a201a 0%, #0a1a0f 50%, #0d170e 100%)";
    if (cid === "financeflow") return "radial-gradient(ellipse at 30% 40%, #201510 0%, #1a0f0a 50%, #170e0d 100%)";
    return "radial-gradient(ellipse at 20% 30%, #1a1040 0%, #0a0a1a 50%, #0d1117 100%)";
  }, [path]);

  // ---- Render current level ----
  const renderLevel = () => {
    const { level, company, project, team, member } = resolved;

    switch (level) {
      case "ceo":
        return <CEOView onCardClick={navigateForward} />;
      case "company":
        return company ? <CompanyView company={company} onCardClick={navigateForward} onBack={navigateBack} /> : null;
      case "project":
        return project && company ? <ProjectView project={project} company={company} onCardClick={navigateForward} onBack={navigateBack} /> : null;
      case "team":
        return team && project ? <TeamView team={team} project={project} onCardClick={navigateForward} onBack={navigateBack} /> : null;
      case "member":
        return member && team ? <MemberView member={member} team={team} onBack={navigateBack} /> : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Dynamic BG */}
      <div className="fixed inset-0 transition-all duration-1000 z-0" style={{ background: bgGradient }} />

      {/* Stars + Orbits */}
      <Starfield />
      <OrbitRings />

      {/* Depth indicator (desktop) */}
      <DepthIndicator level={resolved.level} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-lg sm:text-xl" style={{ background: "linear-gradient(135deg, #7C3AED, #4F46E5)" }}>
                🌌
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-bold text-white tracking-tight">CosmicCRM</h1>
                <p className="text-white/30 text-[10px] sm:text-xs hidden sm:block">Universe → Atom Navigator</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.06] text-white/40 text-xs">
                <span>🔔</span>
                <span>7</span>
              </div>
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg">
                AC
              </div>
            </div>
          </div>

          <Breadcrumb items={breadcrumbItems} onNavigate={navigateToBreadcrumb} />
        </div>
      </header>

      {/* Main Content with Prezi zoom */}
      <main
        className={`relative z-10 pt-24 sm:pt-28 pb-24 sm:pb-12 px-3 sm:px-6 min-h-screen ${animClass}`}
        style={
          {
            "--prezi-ox": `${originX}%`,
            "--prezi-oy": `${originY}%`,
          } as React.CSSProperties
        }
      >
        {renderLevel()}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-t border-white/[0.06] sm:hidden safe-bottom">
        <div className="flex justify-around py-2">
          {[
            { level: "ceo" as Level, icon: "🌌", label: "Universe", targetPath: [] as string[] },
            ...(resolved.company ? [{ level: "company" as Level, icon: "🏢", label: "Galaxy", targetPath: [path[0]] }] : []),
            ...(resolved.project ? [{ level: "project" as Level, icon: "📋", label: "Planet", targetPath: [path[0], path[1]] }] : []),
            ...(resolved.team ? [{ level: "team" as Level, icon: "👥", label: "Team", targetPath: [path[0], path[1], path[2]] }] : []),
            ...(resolved.member ? [{ level: "member" as Level, icon: "⚛️", label: "Atom", targetPath: [...path] }] : []),
          ].map((nav) => (
            <button
              key={nav.level}
              onClick={() => navigateToBreadcrumb(nav.targetPath)}
              disabled={nav.level === resolved.level}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                nav.level === resolved.level ? "text-white bg-white/15" : "text-white/40 hover:text-white/60"
              }`}
            >
              <span className="text-base">{nav.icon}</span>
              <span className="text-[10px]">{nav.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
