"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  PenSquare,
  Settings,
  LogOut,
  Upload,
  Copy,
  Trash2,
  Plus,
  Rocket,
  CheckCircle2,
  Lock,
  TrendingUp,
  Eye,
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Activity,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  defaultPages,
  defaultPosts,
  defaultMedia,
  defaultSettings,
  CmsPage,
  CmsPost,
  CmsMedia,
  CmsSettings,
} from "@/lib/cms";

type TabId = "overview" | "pages" | "media" | "blog" | "settings";

interface PageBlock {
  id: string;
  type: "heading" | "paragraph" | "image" | "cta";
  value: string;
}

interface ExtendedMedia extends CmsMedia {
  targetPage?: string;
  targetSection?: string;
  category?: string;
  title?: string;
}

interface RealAnalytics {
  totalViews: number;
  byPage: Record<string, number>;
  byDay: Record<string, number>;
  recent: { path: string; time: string }[];
}

export default function AdminDashboardPage() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState<"Admin" | "Editor">("Admin");
  const [email, setEmail] = useState("admin@theroyalens.in");
  const [pin, setPin] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const [analytics, setAnalytics] = useState<RealAnalytics>({
    totalViews: 0,
    byPage: {},
    byDay: {},
    recent: [],
  });

  const [pages, setPages] = useState<CmsPage[]>(defaultPages);
  const [selectedPageId, setSelectedPageId] = useState("home");
  const [pageBlocks, setPageBlocks] = useState<Record<string, PageBlock[]>>({});

  const [posts, setPosts] = useState<CmsPost[]>(defaultPosts);
  const [editingPost, setEditingPost] = useState<CmsPost | null>(null);

  const [media, setMedia] = useState<ExtendedMedia[]>(
    defaultMedia.map((m) => ({ ...m, targetPage: "Home", targetSection: "Hero / Suites" }))
  );
  const [uploadPage, setUploadPage] = useState("Home");
  const [uploadSection, setUploadSection] = useState("Hero");

  const [settings, setSettings] = useState<CmsSettings & { favicon?: string; footerText?: string }>({
    ...defaultSettings,
    favicon: "/favicon.ico",
    footerText: "© 2026 The Royalens Suites & Service Apartments. All rights reserved.",
  });

  useEffect(() => {
    try {
      const sess = localStorage.getItem("royalens_admin_session");
      if (sess) {
        const parsed = JSON.parse(sess);
        if (parsed.authed) {
          setAuthed(true);
          if (parsed.role) setRole(parsed.role);
        }
      }
      const a = localStorage.getItem("royalens_real_analytics_v1");
      if (a) setAnalytics(JSON.parse(a));
      const p = localStorage.getItem("royalens_cms_pages");
      if (p) setPages(JSON.parse(p));
      const pb = localStorage.getItem("royalens_cms_blocks");
      if (pb) setPageBlocks(JSON.parse(pb));
      const b = localStorage.getItem("royalens_cms_posts");
      if (b) setPosts(JSON.parse(b));
      const m = localStorage.getItem("royalens_cms_media_v3");
      if (m) setMedia(JSON.parse(m));
      const s = localStorage.getItem("royalens_cms_settings");
      if (s) setSettings((prev) => ({ ...prev, ...JSON.parse(s) }));
    } catch {}
  }, []);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (pin === "Royalens@121" || pin === "editor2026") {
      const nextRole = pin === "Royalens@121" ? "Admin" : "Editor";
      setRole(nextRole);
      setAuthed(true);
      setAuthError("");
      localStorage.setItem("royalens_admin_session", JSON.stringify({ authed: true, role: nextRole }));
    } else {
      setAuthError("Invalid PIN / Password.");
    }
  }

  async function triggerDeployHook() {
    if (!settings.vercelDeployHook) {
      notify("Saved! Add Vercel Deploy Hook in Settings for auto-rebuilds.");
      return;
    }
    setPublishing(true);
    try {
      await fetch(settings.vercelDeployHook, { method: "POST" });
      notify("Vercel Deploy Hook triggered!");
    } catch {
      notify("Saved locally.");
    } finally {
      setPublishing(false);
    }
  }

  function savePages(next: CmsPage[]) {
    setPages(next);
    localStorage.setItem("royalens_cms_pages", JSON.stringify(next));
    notify("Page saved!");
  }

  function saveBlocks(pageId: string, blocks: PageBlock[]) {
    const next = { ...pageBlocks, [pageId]: blocks };
    setPageBlocks(next);
    localStorage.setItem("royalens_cms_blocks", JSON.stringify(next));
    notify("Page blocks updated!");
  }

  function savePosts(next: CmsPost[]) {
    setPosts(next);
    localStorage.setItem("royalens_cms_posts", JSON.stringify(next));
    notify("Post saved!");
  }

  function saveMedia(next: ExtendedMedia[]) {
    setMedia(next);
    localStorage.setItem("royalens_cms_media_v3", JSON.stringify(next));
  }

  function handleFileUpload(files: FileList | null) {
    if (!files || !files[0]) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const item: ExtendedMedia = {
        id: `m-${Date.now()}`,
        name: file.name,
        url: String(reader.result),
        alt: file.name.replace(/\.[^.]+$/, ""),
        sizeLabel: `${Math.round(file.size / 1024)} KB`,
        targetPage: uploadPage,
        targetSection: uploadSection,
        createdAt: new Date().toISOString(),
      };
      saveMedia([item, ...media]);
      notify(`Uploaded to ${uploadPage} → ${uploadSection}`);
    };
    reader.readAsDataURL(file);
  }

  const glassCard = "rounded-2xl border border-white/15 bg-black/45 backdrop-blur-2xl shadow-2xl";

  if (!authed) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/images/royalens-hero.png')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`relative z-10 w-full max-w-md p-8 text-white ${glassCard}`}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 border border-white/20 text-[#F5B971]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-center text-2xl font-bold">The Royalens CMS</h1>
          <p className="mt-1 text-center text-xs text-white/60">Sign in to manage www.theroyalens.in</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white focus:border-[#F5B971] focus:outline-none"
            />
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter Admin Password"
              required
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 focus:border-[#F5B971] focus:outline-none"
            />
            {authError && <p className="text-xs text-red-400">{authError}</p>}
            <button type="submit" className="w-full rounded-xl bg-[#A8653E] py-3 text-sm font-semibold text-white hover:bg-[#B8734B] transition">
              Unlock Glassy CMS
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const activePage = pages.find((p) => p.id === selectedPageId) || pages[0];
  const currentBlocks = pageBlocks[activePage.id] || [];
  const pageChartData = Object.entries(analytics.byPage).map(([page, views]) => ({ page, views }));

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "pages", label: "Pages & Blocks", icon: FileText },
    { id: "media", label: "Media", icon: ImageIcon },
    { id: "blog", label: "Blog", icon: PenSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed text-white relative"
      style={{ backgroundImage: "url('/images/royalens-hero.png')" }}
    >
      <div className="fixed inset-0 bg-black/55 backdrop-blur-md z-0" />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-white/20 bg-black/80 backdrop-blur-xl px-4 py-3 text-xs font-semibold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <header className={`${glassCard} px-5 py-3 flex flex-wrap items-center justify-between gap-4`}>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 border border-white/20 font-bold text-[#F5B971]">R</div>
            <div>
              <p className="text-sm font-bold tracking-wide">THE ROYALENS</p>
              <p className="text-[10px] text-white/60 uppercase tracking-widest">{role} • Live CMS</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white/5 p-1 border border-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active ? "bg-white text-[#1C1A17] shadow-sm" : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a href="/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition">
              Live Site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button type="button" onClick={triggerDeployHook} disabled={publishing} className="inline-flex items-center gap-1.5 rounded-xl bg-[#A8653E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B8734B] disabled:opacity-50 transition">
              <Rocket className="h-3.5 w-3.5" />
              {publishing ? "Publishing..." : "Save & Publish"}
            </button>
            <button type="button" onClick={() => { setAuthed(false); localStorage.removeItem("royalens_admin_session"); }} aria-label="Sign Out" className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/70 hover:text-white">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
          {tab === "overview" && (
            <>
              <div>
                <p className="text-xs text-white/60">100% Real Tracked Data (No Demo Numbers)</p>
                <h1 className="text-2xl sm:text-3xl font-bold mt-0.5">Real-Time Traffic Overview</h1>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Total Real Page Views", value: String(analytics.totalViews), icon: Eye },
                  { label: "Pages Tracked", value: String(Object.keys(analytics.byPage).length), icon: TrendingUp },
                  { label: "Published Posts", value: String(posts.filter((p) => p.status === "published").length), icon: PenSquare },
                  { label: "Media Assets", value: String(media.length), icon: ImageIcon },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <motion.div key={kpi.label} whileHover={{ y: -5 }} className={`${glassCard} p-6`}>
                      <div className="flex items-center justify-between text-white/60">
                        <span className="text-xs font-medium">{kpi.label}</span>
                        <Icon className="h-4 w-4 text-[#F5B971]" />
                      </div>
                      <p className="mt-3 text-3xl font-bold text-white">{kpi.value}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className={`lg:col-span-8 p-6 ${glassCard}`}>
                  <h2 className="text-base font-bold mb-4">Real Views by Page</h2>
                  {pageChartData.length === 0 ? (
                    <p className="text-xs text-white/60 py-16 text-center">Visit pages on www.theroyalens.in to see real traffic bars appear here.</p>
                  ) : (
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={pageChartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis dataKey="page" stroke="rgba(255,255,255,0.6)" tick={{ fontSize: 12 }} />
                          <YAxis stroke="rgba(255,255,255,0.6)" tick={{ fontSize: 12 }} />
                          <Tooltip contentStyle={{ backgroundColor: "rgba(20,20,20,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "12px", color: "#fff" }} />
                          <Bar dataKey="views" fill="#F5B971" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

                <div className={`lg:col-span-4 p-6 ${glassCard}`}>
                  <h2 className="text-base font-bold mb-4 flex items-center gap-2"><Activity className="h-4 w-4 text-[#F5B971]" /> Recent Real Visits</h2>
                  <div className="space-y-2.5 text-xs">
                    {analytics.recent.length === 0 ? (
                      <p className="text-white/50">No visits recorded yet.</p>
                    ) : (
                      analytics.recent.slice(0, 7).map((r, i) => (
                        <div key={i} className="flex justify-between border-b border-white/10 pb-2">
                          <span className="font-mono text-[#F5B971]">{r.path}</span>
                          <span className="text-white/60">{r.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "pages" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-2.5">
                {pages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPageId(p.id)}
                    className={`w-full text-left rounded-2xl border p-4 transition-all ${
                      p.id === selectedPageId ? "border-[#F5B971] bg-white/15" : "border-white/10 bg-black/40 hover:bg-white/10"
                    }`}
                  >
                    <p className="text-sm font-bold">{p.title}</p>
                    <p className="text-xs text-white/60 mt-0.5">{p.slug}</p>
                  </button>
                ))}
              </div>

              <div className={`lg:col-span-8 p-6 space-y-5 ${glassCard}`}>
                <h2 className="text-lg font-bold">WordPress Block Editor: {activePage.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/60 uppercase mb-1">Hero Heading (H1)</label>
                    <input type="text" value={activePage.h1} onChange={(e) => savePages(pages.map((p) => (p.id === activePage.id ? { ...p, h1: e.target.value } : p)))} className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white" />
                  </div>
                  <div>
                    <label className="block text-xs text-white/60 uppercase mb-1">CTA Button Label</label>
                    <input type="text" value={activePage.ctaLabel} onChange={(e) => savePages(pages.map((p) => (p.id === activePage.id ? { ...p, ctaLabel: e.target.value } : p)))} className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/60 uppercase mb-1">Subtitle</label>
                  <input type="text" value={activePage.subtitle} onChange={(e) => savePages(pages.map((p) => (p.id === activePage.id ? { ...p, subtitle: e.target.value } : p)))} className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white" />
                </div>

                {/* Custom Content Blocks */}
                <div className="border-t border-white/15 pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase text-[#F5B971]">Custom Page Blocks</p>
                    <div className="flex gap-2">
                      {(["heading", "paragraph", "image", "cta"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => saveBlocks(activePage.id, [...currentBlocks, { id: `blk-${Date.now()}`, type, value: `New ${type} block` }])}
                          className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20"
                        >
                          + {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  {currentBlocks.map((blk, idx) => (
                    <div key={blk.id} className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5">
                      <span className="text-[10px] uppercase font-bold text-[#F5B971] w-16">{blk.type}</span>
                      <input
                        type="text"
                        value={blk.value}
                        onChange={(e) => saveBlocks(activePage.id, currentBlocks.map((b) => (b.id === blk.id ? { ...b, value: e.target.value } : b)))}
                        className="flex-1 bg-transparent text-xs text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (idx === 0) return;
                          const copy = [...currentBlocks];
                          [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                          saveBlocks(activePage.id, copy);
                        }}
                        className="p-1 text-white/60 hover:text-white"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (idx === currentBlocks.length - 1) return;
                          const copy = [...currentBlocks];
                          [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                          saveBlocks(activePage.id, copy);
                        }}
                        className="p-1 text-white/60 hover:text-white"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => saveBlocks(activePage.id, currentBlocks.filter((b) => b.id !== blk.id))}
                        className="p-1 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "media" && (
            <div className="space-y-5">
              <div className={`${glassCard} p-5 flex flex-wrap items-center justify-between gap-4`}>
                <div className="flex flex-wrap items-center gap-3">
                  <select value={uploadPage} onChange={(e) => setUploadPage(e.target.value)} className="rounded-xl border border-white/15 bg-[#1C1A17] px-3 py-2 text-xs text-white">
                    <option value="Home">Home</option>
                    <option value="Gallery & Suites">Gallery &amp; Suites</option>
                    <option value="Suites Tariff">Suites Tariff</option>
                    <option value="About & Care">About &amp; Care</option>
                    <option value="Blog">Blog</option>
                    <option value="All">All Pages</option>
                  </select>
                  <select value={uploadSection} onChange={(e) => setUploadSection(e.target.value)} className="rounded-xl border border-white/15 bg-[#1C1A17] px-3 py-2 text-xs text-white">
                    <option>Hero</option><option>Property Features</option><option>Residence Features</option><option>Gallery Grid</option>
                  </select>
                </div>
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-[#A8653E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B8734B]">
                  <Upload className="h-4 w-4" /> Upload Image
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e.target.files)} />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {(() => {
                  const filtered = media.filter((m) => uploadPage === "All" || (m.targetPage || "Home") === uploadPage);
                  const list = filtered.length > 0 ? filtered : defaultMedia.filter((m) => uploadPage === "All" || (m.targetPage || "Home") === uploadPage);
                  return list.map((m) => (
                  <motion.div key={m.id} whileHover={{ y: -4 }} className={`${glassCard} overflow-hidden`}>
                    <div className="aspect-[4/3] bg-black/30">
                      <img src={m.url} alt={m.alt} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-3.5 space-y-2">
                      <p className="text-[10px] font-bold uppercase text-[#F5B971]">{m.targetPage || "Home"} • {m.targetSection || "Hero"}</p>
                      <input
                        type="text"
                        value={m.category ?? "Property"}
                        onChange={(e) => saveMedia(media.map((x) => (x.id === m.id ? { ...x, category: e.target.value } : x)))}
                        placeholder="Category (e.g. Suites, Property)"
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={m.title ?? m.name}
                        onChange={(e) => saveMedia(media.map((x) => (x.id === m.id ? { ...x, title: e.target.value } : x)))}
                        placeholder="Display Title"
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={m.alt}
                        onChange={(e) => saveMedia(media.map((x) => (x.id === m.id ? { ...x, alt: e.target.value } : x)))}
                        placeholder="SEO Alt Text (for Google)"
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-white"
                      />
                      <div className="flex gap-2">
                        <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1 rounded-lg border border-[#F5B971]/40 bg-[#F5B971]/15 py-1.5 text-[11px] font-semibold text-[#F5B971] hover:bg-[#F5B971]/25">
                          <Upload className="h-3 w-3" /> Replace
                          <input
                            type="file"
                            accept="image/*,video/mp4,video/webm"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const reader = new FileReader();
                              reader.onload = () => {
                                saveMedia(media.map((x) => (x.id === m.id ? { ...x, url: String(reader.result) } : x)));
                                notify(`Replaced ${m.name}`);
                              };
                              reader.readAsDataURL(file);
                            }}
                          />
                        </label>
                        <button type="button" onClick={() => { navigator.clipboard.writeText(m.url); notify("URL copied!"); }} className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/10 py-1.5 text-[11px] font-semibold hover:bg-white/20">
                          <Copy className="h-3 w-3" /> Copy
                        </button>
                        <button type="button" onClick={() => saveMedia(media.filter((x) => x.id !== m.id))} className="rounded-lg border border-red-400/30 bg-red-500/20 p-1.5 text-red-300">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                  ));
                })()}
              </div>
            </div>
          )}

          {tab === "blog" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Blog / Post Manager</h2>
                <button
                  type="button"
                  onClick={() => setEditingPost({ id: `post-${Date.now()}`, title: "New Corporate Stay Article", slug: `post-${Date.now()}`, category: "Corporate Stays", status: "published", featuredImage: "/images/royalens/royalens-2.png", featuredAlt: "", content: "", metaTitle: "", metaDescription: "", updatedAt: new Date().toISOString() })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#A8653E] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-4 w-4" /> New Post
                </button>
              </div>
              {editingPost ? (
                <div className={`${glassCard} p-6 space-y-4`}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Post Title</label>
                      <input type="text" value={editingPost.title} onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })} placeholder="Post Title" className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Status</label>
                      <select value={editingPost.status} onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value as "published" | "draft" })} className="w-full rounded-xl border border-white/15 bg-[#1C1A17] px-3.5 py-2.5 text-sm text-white">
                        <option value="published">Published</option><option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Category</label>
                      <input type="text" value={editingPost.category} onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })} placeholder="e.g. Corporate Stays, Sector 51 Guide" className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Meta Title (SEO)</label>
                      <input type="text" value={editingPost.metaTitle} onChange={(e) => setEditingPost({ ...editingPost, metaTitle: e.target.value })} placeholder="SEO Meta Title" className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Description / Meta Description</label>
                    <input type="text" value={editingPost.metaDescription} onChange={(e) => setEditingPost({ ...editingPost, metaDescription: e.target.value })} placeholder="Short summary & SEO meta description..." className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    <div className="space-y-2">
                      <label className="block text-[11px] uppercase tracking-wider text-white/60">Featured Image Upload</label>
                      <label className="inline-flex items-center gap-2 cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/20">
                        <Upload className="h-4 w-4 text-[#F5B971]" /> Upload Image from Computer
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              setEditingPost({ ...editingPost, featuredImage: String(reader.result) });
                              notify("Blog image uploaded!");
                            };
                            reader.readAsDataURL(file);
                          }}
                        />
                      </label>
                      <input type="text" value={editingPost.featuredImage} onChange={(e) => setEditingPost({ ...editingPost, featuredImage: e.target.value })} placeholder="Or paste Image URL" className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white" />
                      <input type="text" value={editingPost.featuredAlt || ""} onChange={(e) => setEditingPost({ ...editingPost, featuredAlt: e.target.value })} placeholder="Image Alt Text (for Google SEO)" className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white" />
                    </div>
                    {editingPost.featuredImage && (
                      <div className="rounded-xl overflow-hidden border border-white/15 bg-black/30 h-36">
                        <img src={editingPost.featuredImage} alt={editingPost.featuredAlt || editingPost.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1">Article Content</label>
                    <textarea rows={6} value={editingPost.content} onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })} placeholder="Write full blog article content..." className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = { ...editingPost, updatedAt: new Date().toISOString() };
                        const exists = posts.some((p) => p.id === updated.id);
                        savePosts(exists ? posts.map((p) => (p.id === updated.id ? updated : p)) : [updated, ...posts]);
                        setEditingPost(null);
                        notify(updated.status === "published" ? "Blog post published to live site!" : "Blog post saved as draft.");
                      }}
                      className="rounded-xl bg-[#A8653E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b8744b]"
                    >
                      Save &amp; Publish
                    </button>
                    <button type="button" onClick={() => setEditingPost(null)} className="rounded-xl border border-white/20 px-5 py-2.5 text-xs">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className={`${glassCard} overflow-hidden`}>
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/10 uppercase text-white/70"><tr><th className="p-3.5">Title</th><th className="p-3.5">Category</th><th className="p-3.5">Status</th><th className="p-3.5">Actions</th></tr></thead>
                    <tbody className="divide-y divide-white/10">
                      {posts.map((p) => (
                        <tr key={p.id}>
                          <td className="p-3.5 font-semibold">{p.title}</td>
                          <td className="p-3.5 text-white/70">{p.category}</td>
                          <td className="p-3.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.status === "published" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}`}>{p.status}</span></td>
                          <td className="p-3.5 flex gap-2">
                            <button type="button" onClick={() => setEditingPost(p)} className="rounded-lg border border-white/20 px-2.5 py-1 hover:bg-white/10">Edit</button>
                            <button type="button" onClick={() => savePosts(posts.filter((x) => x.id !== p.id))} className="rounded-lg border border-red-400/30 px-2.5 py-1 text-red-300 hover:bg-red-500/20">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "settings" && (
            <div className={`${glassCard} p-6 space-y-4`}>
              <h2 className="text-xl font-bold">Global Site Settings (Logo, Favicon, Footer &amp; SEO)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} placeholder="Brand / Logo Name" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.favicon || ""} onChange={(e) => setSettings({ ...settings, favicon: e.target.value })} placeholder="Favicon URL" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} placeholder="Phone" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} placeholder="WhatsApp URL" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.metaTitle} onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })} placeholder="Global Meta Title" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.metaDescription} onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })} placeholder="Global Meta Description" className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.footerText || ""} onChange={(e) => setSettings({ ...settings, footerText: e.target.value })} placeholder="Footer Copyright Text" className="sm:col-span-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
                <input type="text" value={settings.vercelDeployHook} onChange={(e) => setSettings({ ...settings, vercelDeployHook: e.target.value })} placeholder="Vercel Deploy Hook URL" className="sm:col-span-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white" />
              </div>
              <button type="button" onClick={() => { localStorage.setItem("royalens_cms_settings", JSON.stringify(settings)); notify("All Site Settings saved!"); }} disabled={role !== "Admin"} className="rounded-xl bg-[#A8653E] px-6 py-2.5 text-xs font-semibold text-white disabled:opacity-50">
                Save All Settings
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
