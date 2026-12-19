'use client';

import { useEffect, useRef, type JSX, type ReactNode } from 'react';
import { X, Activity, Network, Globe, Bell, Terminal, BarChart3, ShieldAlert } from 'lucide-react';
import { DEMO_ALERTS, DEMO_LOG_LINES, SOC_SCREENS, type ScreenId } from '@/lib/soc/soc-screens';

/**
 * Vue détaillée HTML des écrans du SOC — accessible sans WebGL,
 * clavier, lisible, avec badge DEMO sur chaque jeu de données.
 */

const ICONS: Record<ScreenId, typeof Activity> = {
  dashboard: Activity,
  network: Network,
  threat: Globe,
  alerts: Bell,
  terminal: Terminal,
  analytics: BarChart3,
};

const LEVEL_STYLES: Record<string, string> = {
  INFO: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  WARNING: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  CRITICAL: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
};

function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
      <ShieldAlert className="mr-1.5 inline h-3.5 w-3.5" aria-hidden />
      {children}
    </p>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`mt-1 font-mono text-xl font-bold ${tone}`}>{value}</p>
    </div>
  );
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-24 shrink-0 text-muted-foreground">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
        <span
          className="block h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: color }}
        />
      </span>
      <span className="w-10 text-right font-mono text-xs text-foreground/80">{value}%</span>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-4">
      <DemoNote>Tous les indicateurs ci-dessous sont des données simulées à des fins d’illustration.</DemoNote>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Kpi label="État système" value="OPTIMAL" tone="text-emerald-400" />
        <Kpi label="Événements/min" value="214" tone="text-cyan-300" />
        <Kpi label="Alertes ouvertes" value="5" tone="text-amber-300" />
        <Kpi label="Disponibilité" value="99.95%" tone="text-sky-300" />
      </div>
      <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Répartition des catégories (demo)
        </p>
        <Bar label="Réseau" value={78} color="#22d3ee" />
        <Bar label="Identité" value={55} color="#38bdf8" />
        <Bar label="Malware" value={32} color="#f43f5e" />
        <Bar label="Applicatif" value={62} color="#34e39a" />
      </div>
      <p className="text-xs text-muted-foreground">
        Tendance simulée sur 24 h — courbe générée pour la démonstration, sans collecte de données.
      </p>
    </div>
  );
}

function NetworkView() {
  const nodes: { label: string; role: string; status: string }[] = [
    { label: 'RTR-01', role: 'Routeur', status: 'UP' },
    { label: 'FW-01', role: 'Pare-feu', status: 'UP' },
    { label: 'WEB-01', role: 'Serveur web', status: 'UP' },
    { label: 'DB-01', role: 'Base de données', status: 'UP' },
    { label: 'API-01', role: 'API applicative', status: 'UP' },
    { label: 'WKS-07 / 12 / 21', role: 'Postes clients', status: 'UP' },
    { label: 'IOT-03', role: 'Objet connecté', status: 'WATCH' },
  ];
  return (
    <div className="space-y-4">
      <DemoNote>Topologie fictive : aucun scan ni sonde n’est effectué sur le réseau du visiteur.</DemoNote>
      <div className="grid gap-2 sm:grid-cols-2">
        {nodes.map((n) => (
          <div
            key={n.label}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <div>
              <p className="font-mono text-sm font-semibold text-foreground">{n.label}</p>
              <p className="text-xs text-muted-foreground">{n.role}</p>
            </div>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                n.status === 'UP'
                  ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-400/30 bg-amber-500/15 text-amber-300'
              }`}
            >
              {n.status}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Les points lumineux de la visualisation représentent des paquets fictifs circulant entre les nœuds.
      </p>
    </div>
  );
}

function ThreatView() {
  const iocs = [
    { ip: '198.51.100.24', verdict: 'Scan', tone: 'text-rose-300' },
    { ip: '203.0.113.78', verdict: 'Phishing', tone: 'text-amber-300' },
    { ip: '198.51.100.11', verdict: 'C2 suspect', tone: 'text-rose-300' },
    { ip: '203.0.113.44', verdict: 'Bénin', tone: 'text-emerald-300' },
  ];
  return (
    <div className="space-y-4">
      <DemoNote>
        Indices de compromission fictifs — adresses de documentation (RFC 5737), aucune correspondance réelle.
      </DemoNote>
      <div className="overflow-hidden rounded-lg border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/[0.05] text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Adresse IP</th>
              <th className="px-3 py-2">Verdict</th>
              <th className="px-3 py-2">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-white/[0.02]">
            {iocs.map((r) => (
              <tr key={r.ip}>
                <td className="px-3 py-2 font-mono text-xs">{r.ip}</td>
                <td className={`px-3 py-2 ${r.tone}`}>{r.verdict}</td>
                <td className="px-3 py-2 text-xs text-muted-foreground">simulation locale</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Réputation de domaines (demo)
        </p>
        <Bar label="portal-demo.tg" value={96} color="#34e39a" />
        <Bar label="secure-bank.tg" value={74} color="#fbbf24" />
        <Bar label="promo-check.top" value={18} color="#f43f5e" />
      </div>
    </div>
  );
}

function AlertsView() {
  return (
    <div className="space-y-4">
      <DemoNote>Alertes d’exemple — elles illustrent un flux SOC sans refléter aucun incident réel.</DemoNote>
      <ul className="space-y-2">
        {DEMO_ALERTS.map((a) => (
          <li key={a.title} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <span
              className={`mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${LEVEL_STYLES[a.level]}`}
            >
              {a.level}
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{a.title}</p>
              <p className="font-mono text-xs text-muted-foreground">{a.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TerminalView() {
  const tone: Record<string, string> = { INFO: 'text-sky-300', WARNING: 'text-amber-300', ERROR: 'text-rose-400' };
  return (
    <div className="space-y-4">
      <DemoNote>Logs simulés : horodatages, hôtes et événements sont fictifs.</DemoNote>
      <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/50 p-4">
        <pre className="space-y-1 font-mono text-[11px] leading-relaxed sm:text-xs">
          {DEMO_LOG_LINES.map((l, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-zinc-600">
                09:{String(12 + i).padStart(2, '0')}:0{i % 10}
              </span>
              <span className={`font-bold ${tone[l.level]}`}>{l.level.padEnd(7)}</span>
              <span className="text-zinc-300">{l.text}</span>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <span className="text-emerald-400">analyst@soc-demo:~$</span>
            <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400/80" aria-hidden />
          </div>
        </pre>
      </div>
    </div>
  );
}

function AnalyticsView() {
  const bars = [42, 58, 35, 72, 64, 80, 55, 90, 68, 74, 60, 85];
  return (
    <div className="space-y-4">
      <DemoNote>Statistiques fictives — visualisation de démonstration uniquement.</DemoNote>
      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Évolution des événements (demo)
        </p>
        <div
          className="flex h-28 items-end gap-1.5"
          role="img"
          aria-label="Histogramme simulé d’évolution des événements"
        >
          {bars.map((v, i) => (
            <span
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-cyan-600/70 to-cyan-300/90 transition-all duration-500"
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <span
            className="h-16 w-16 shrink-0 rounded-full"
            style={{ background: 'conic-gradient(#f43f5e 0 42%, #fbbf24 42% 75%, #22d3ee 75% 100%)' }}
            role="img"
            aria-label="Répartition simulée : 42 % critiques, 33 % avertissements, 25 % infos"
          />
          <div className="text-xs text-muted-foreground">
            <p className="mb-1 font-semibold uppercase tracking-wider">Alertes / 24 h</p>
            <p>42 % critiques · 33 % warnings · 25 % infos</p>
          </div>
        </div>
        <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Surveillance</p>
          <Bar label="Couverture" value={92} color="#34e39a" />
          <Bar label="Recouvrement" value={67} color="#38bdf8" />
          <Bar label="Temps de tri" value={48} color="#fbbf24" />
        </div>
      </div>
    </div>
  );
}

const VIEWS: Record<ScreenId, () => JSX.Element> = {
  dashboard: DashboardView,
  network: NetworkView,
  threat: ThreatView,
  alerts: AlertsView,
  terminal: TerminalView,
  analytics: AnalyticsView,
};

export function SocScreenModal({ id, onClose }: { id: ScreenId | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        // piège de focus minimal
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 30);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [id, onClose]);

  if (!id) return null;
  const def = SOC_SCREENS.find((s) => s.id === id)!;
  const Icon = ICONS[id];
  const View = VIEWS[id];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="soc-modal-title"
        className="soc-modal-panel max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/25 bg-[#0a1017]/95 shadow-[0_0_60px_rgba(34,211,238,0.12)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-[#0a1017]/95 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 id="soc-modal-title" className="font-display text-lg font-bold text-foreground">
                {def.title}
              </h2>
              <p className="text-xs text-muted-foreground">Vue détaillée · accès sans WebGL</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
              DEMO
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fermer la vue détaillée"
              className="rounded-lg border border-white/15 p-2 text-muted-foreground transition hover:border-cyan-400/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
        <div className="px-5 py-5">
          <p className="mb-4 text-sm text-muted-foreground">{def.description}</p>
          <View />
        </div>
      </div>
    </div>
  );
}
