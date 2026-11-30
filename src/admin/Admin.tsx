import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import {
  mergeContent,
  slugify,
  type DiaryEntry,
  type GalleryImage,
  type Activity,
  type Announcement,
  type Initiative,
  type SiteContent,
  type Stat,
} from "../content";
import { api, type Submission } from "./api";
import {
  AddButton,
  Field,
  ImagePicker,
  ItemCard,
  SelectInput,
  TextArea,
  TextInput,
} from "./ui";

type Tab =
  | "hero"
  | "activities"
  | "projects"
  | "gallery"
  | "diary"
  | "popup"
  | "impact"
  | "story"
  | "inbox"
  | "subscribers"
  | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "activities", label: "Activities" },
  { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" },
  { id: "diary", label: "Diary" },
  { id: "popup", label: "Pop-up" },
  { id: "impact", label: "Impact Numbers" },
  { id: "story", label: "Featured Story" },
  { id: "inbox", label: "Inbox" },
  { id: "subscribers", label: "Subscribers" },
  { id: "settings", label: "Settings" },
];

export default function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    api
      .me()
      .then((r) => setAuthed(r.authenticated))
      .catch(() => setAuthed(false));
  }, []);

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-cream">
        <p className="text-sm text-brand-charcoal/65">Loading…</p>
      </div>
    );
  }

  return authed ? (
    <Dashboard onLogout={() => setAuthed(false)} />
  ) : (
    <Login onSuccess={() => setAuthed(true)} />
  );
}

/* ------------------------------ login ------------------------------- */

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.login(username, password);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-cream px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <form
          onSubmit={submit}
          className="rounded-3xl border border-brand-charcoal/5 bg-white p-8 shadow-[0_24px_60px_rgba(74,74,72,0.1)]"
        >
          <h1 className="font-display text-2xl font-semibold text-brand-charcoal">
            Content Manager
          </h1>
          <p className="mt-1 text-sm text-brand-charcoal/70">
            Sign in to update the website.
          </p>
          <div className="mt-6 space-y-4">
            <Field label="Username">
              <TextInput
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </Field>
            <Field label="Password">
              <TextInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </Field>
          </div>
          {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/" className="text-brand-charcoal/65 hover:text-brand-charcoal">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ---------------------------- dashboard ----------------------------- */

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("hero");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    api
      .getContent()
      .then((data) => setContent(mergeContent(data)))
      .catch(() => setNotice({ kind: "error", text: "Could not load content from the server." }));
  }, []);

  const update = (patch: Partial<SiteContent>) => {
    setContent((c) => (c ? { ...c, ...patch } : c));
    setDirty(true);
    setNotice(null);
  };

  const save = async () => {
    if (!content) return;
    setSaving(true);
    try {
      await api.saveContent(content);
      setDirty(false);
      setNotice({ kind: "ok", text: "Saved. The website is updated." });
    } catch (err) {
      setNotice({
        kind: "error",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } finally {
      onLogout();
    }
  };

  const isContentTab = tab !== "subscribers" && tab !== "settings" && tab !== "inbox";

  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-brand-charcoal/10 bg-white/95 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo showText={false} />
            <div className="leading-tight">
              <p className="text-sm font-bold text-brand-charcoal">Content Manager</p>
              <p className="text-[11px] text-brand-charcoal/65">Sithuwillata Athwelak</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-brand-charcoal/80 hover:text-brand-charcoal sm:block"
            >
              View website
            </Link>
            {isContentTab && (
              <button
                onClick={save}
                disabled={!dirty || saving}
                className="btn-primary !px-5 !py-2 text-xs disabled:opacity-40 disabled:shadow-none"
              >
                {saving ? "Saving…" : dirty ? "Save changes" : "Saved"}
              </button>
            )}
            <button
              onClick={logout}
              className="rounded-full border border-brand-charcoal/15 px-4 py-2 text-xs font-semibold text-brand-charcoal hover:bg-brand-cream"
            >
              Sign out
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="container-x -mb-px flex gap-1 overflow-x-auto pb-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                tab === t.id
                  ? "border-brand-charcoal text-brand-charcoal"
                  : "border-transparent text-brand-charcoal/65 hover:text-brand-charcoal"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="container-x max-w-4xl py-10">
        {notice && (
          <div
            className={`mb-6 rounded-2xl px-5 py-3 text-sm font-medium ${
              notice.kind === "ok"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {notice.text}
          </div>
        )}

        {!content && isContentTab ? (
          <p className="text-sm text-brand-charcoal/65">Loading content…</p>
        ) : (
          <>
            {tab === "hero" && content && (
              <HeroEditor hero={content.hero} onChange={(hero) => update({ hero })} />
            )}
            {tab === "activities" && content && (
              <ActivitiesEditor activities={content.activities} onChange={(activities) => update({ activities })} />
            )}
            {tab === "projects" && content && (
              <InitiativesEditor items={content.initiatives} onChange={(initiatives) => update({ initiatives })} />
            )}
            {tab === "popup" && content && (
              <AnnouncementEditor value={content.announcement} onChange={(announcement) => update({ announcement })} />
            )}
            {tab === "gallery" && content && (
              <GalleryEditor gallery={content.gallery} onChange={(gallery) => update({ gallery })} />
            )}
            {tab === "diary" && content && (
              <DiaryEditor diary={content.diary} onChange={(diary) => update({ diary })} />
            )}
            {tab === "impact" && content && (
              <StatsEditor stats={content.stats} onChange={(stats) => update({ stats })} />
            )}
            {tab === "story" && content && (
              <StoryEditor story={content.story} onChange={(story) => update({ story })} />
            )}
            {tab === "inbox" && <InboxPanel />}
            {tab === "subscribers" && <SubscribersPanel />}
            {tab === "settings" && <SettingsPanel />}
          </>
        )}
      </main>
    </div>
  );
}

function SectionIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-2xl font-semibold text-brand-charcoal">{title}</h2>
      <p className="mt-1 text-sm text-brand-charcoal/70">{text}</p>
    </div>
  );
}

/* ----------------------------- editors ------------------------------ */

function HeroEditor({
  hero,
  onChange,
}: {
  hero: SiteContent["hero"];
  onChange: (h: SiteContent["hero"]) => void;
}) {
  const set = (patch: Partial<SiteContent["hero"]>) => onChange({ ...hero, ...patch });
  return (
    <div>
      <SectionIntro
        title="Home hero"
        text="The big headline on the home page. Wrap a phrase in **double asterisks** in the subtitle to bold it."
      />
      <div className="space-y-4 rounded-2xl border border-brand-charcoal/10 bg-white p-6">
        <Field label="Badge (small pill above the headline)">
          <TextInput value={hero.badge} onChange={(e) => set({ badge: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <Field label="Headline">
            <TextInput value={hero.titlePre} onChange={(e) => set({ titlePre: e.target.value })} />
          </Field>
          <Field label="Highlighted phrase (accent)">
            <TextInput
              value={hero.titleAccent}
              onChange={(e) => set({ titleAccent: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <TextArea value={hero.subtitle} onChange={(e) => set({ subtitle: e.target.value })} />
        </Field>
      </div>
    </div>
  );
}

function ActivitiesEditor({
  activities,
  onChange,
}: {
  activities: Activity[];
  onChange: (a: Activity[]) => void;
}) {
  const setItem = (i: number, patch: Partial<Activity>) =>
    onChange(activities.map((a, idx) => (idx === i ? { ...a, ...patch } : a)));
  const move = (i: number, dir: -1 | 1) => {
    const next = [...activities];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };
  return (
    <div>
      <SectionIntro
        title="Activities"
        text="The routine work shown on the Activities page, numbered in this order. The first three also appear on the home page."
      />
      <div className="space-y-4">
        {activities.map((a, i) => (
          <ItemCard
            key={i}
            title={a.title}
            index={i}
            total={activities.length}
            onMove={(dir) => move(i, dir)}
            onDelete={() => onChange(activities.filter((_, idx) => idx !== i))}
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title">
                  <TextInput value={a.title} onChange={(e) => setItem(i, { title: e.target.value })} />
                </Field>
                <Field label="Location">
                  <TextInput value={a.place} onChange={(e) => setItem(i, { place: e.target.value })} />
                </Field>
              </div>
              <Field label="Description">
                <TextArea value={a.text} onChange={(e) => setItem(i, { text: e.target.value })} />
              </Field>
              <Field label="Photo">
                <ImagePicker value={a.image} onChange={(image) => setItem(i, { image })} />
              </Field>
            </div>
          </ItemCard>
        ))}
        <AddButton onClick={() => onChange([...activities, { title: "", place: "", text: "", image: "" }])}>
          Add activity
        </AddButton>
      </div>
    </div>
  );
}

function InitiativesEditor({
  items,
  onChange,
}: {
  items: Initiative[];
  onChange: (p: Initiative[]) => void;
}) {
  const setItem = (i: number, patch: Partial<Initiative>) =>
    onChange(items.map((p, idx) => (idx === i ? { ...p, ...patch } : p)));
  const move = (i: number, dir: -1 | 1) => {
    const next = [...items];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };
  return (
    <div>
      <SectionIntro
        title="Projects"
        text="Numbered projects and seminar series, each with its own page and photos. Only items marked “Show on website” appear; leave the others as drafts until they're filled in."
      />
      <div className="space-y-4">
        {items.map((p, i) => (
          <ItemCard
            key={i}
            title={`${[p.kind, p.number].filter(Boolean).join(" ")}${p.title ? `: ${p.title}` : ""}${p.published ? "" : " (draft)"}`}
            index={i}
            total={items.length}
            onMove={(dir) => move(i, dir)}
            onDelete={() => onChange(items.filter((_, idx) => idx !== i))}
          >
            <div className="space-y-4">
              <label className="flex items-center gap-3 rounded-xl bg-brand-cream px-4 py-3 text-sm font-semibold text-brand-charcoal">
                <input
                  type="checkbox"
                  checked={p.published}
                  onChange={(e) => setItem(i, { published: e.target.checked })}
                  className="h-4 w-4 accent-brand-charcoal"
                />
                Show on website
              </label>
              <div className="grid gap-4 sm:grid-cols-[1fr_6rem_1fr]">
                <Field label="Type">
                  <SelectInput value={p.kind} onChange={(e) => setItem(i, { kind: e.target.value })}>
                    <option>Project</option>
                    <option>Seminar Series</option>
                  </SelectInput>
                </Field>
                <Field label="Number">
                  <TextInput value={p.number} onChange={(e) => setItem(i, { number: e.target.value })} />
                </Field>
                <Field label="Date (e.g. October 2024)">
                  <TextInput value={p.date} onChange={(e) => setItem(i, { date: e.target.value })} />
                </Field>
              </div>
              <Field label="Title">
                <TextInput value={p.title} onChange={(e) => setItem(i, { title: e.target.value })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="School or place">
                  <TextInput value={p.place} onChange={(e) => setItem(i, { place: e.target.value })} />
                </Field>
                <Field label="Web address">
                  <TextInput
                    value={p.slug}
                    placeholder={slugify(`${p.kind} ${p.number}`)}
                    // Light clean-up while typing; the site normalises it fully.
                    onChange={(e) =>
                      setItem(i, { slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })
                    }
                  />
                </Field>
              </div>
              <Field label="Short summary (shown on the card)">
                <TextArea value={p.summary} onChange={(e) => setItem(i, { summary: e.target.value })} />
              </Field>
              <Field label="Full write-up (blank line between paragraphs)">
                <TextArea rows={8} value={p.body} onChange={(e) => setItem(i, { body: e.target.value })} />
              </Field>
              <Field label="Cover photo">
                <ImagePicker value={p.cover} onChange={(cover) => setItem(i, { cover })} />
              </Field>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-charcoal/65">
                  Photos from the day ({p.photos.length})
                </p>
                <div className="space-y-3">
                  {p.photos.map((src, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <ImagePicker
                          value={src}
                          onChange={(next) =>
                            setItem(i, { photos: p.photos.map((ph, k) => (k === j ? next : ph)) })
                          }
                        />
                      </div>
                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() => setItem(i, { photos: p.photos.filter((_, k) => k !== j) })}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-sm font-semibold text-red-600 hover:bg-red-100"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <AddButton onClick={() => setItem(i, { photos: [...p.photos, ""] })}>Add photo</AddButton>
                </div>
              </div>
            </div>
          </ItemCard>
        ))}
        <AddButton
          onClick={() =>
            onChange([
              ...items,
              {
                slug: "",
                kind: "Project",
                number: String(items.filter((x) => x.kind === "Project").length + 1).padStart(2, "0"),
                title: "",
                date: "",
                place: "",
                summary: "",
                body: "",
                cover: "",
                photos: [],
                published: false,
              },
            ])
          }
        >
          Add project
        </AddButton>
      </div>
    </div>
  );
}

function AnnouncementEditor({
  value,
  onChange,
}: {
  value: Announcement;
  onChange: (a: Announcement) => void;
}) {
  const set = (patch: Partial<Announcement>) => onChange({ ...value, ...patch });
  return (
    <div>
      <SectionIntro
        title="Arrival pop-up"
        text="Shown shortly after someone opens the website, once per visit, with a short Refer a School form. Referrals are emailed to the team and appear in the Inbox."
      />
      <div className="space-y-4 rounded-2xl border border-brand-charcoal/10 bg-white p-6">
        <label className="flex items-center gap-3 rounded-xl bg-brand-cream px-4 py-3 text-sm font-semibold text-brand-charcoal">
          <input
            type="checkbox"
            checked={value.enabled}
            onChange={(e) => set({ enabled: e.target.checked })}
            className="h-4 w-4 accent-brand-charcoal"
          />
          Show the pop-up
        </label>
        <Field label="Small label (e.g. Coming this December)">
          <TextInput value={value.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} />
        </Field>
        <Field label="Headline">
          <TextInput value={value.title} onChange={(e) => set({ title: e.target.value })} />
        </Field>
        <Field label="Message">
          <TextArea value={value.body} onChange={(e) => set({ body: e.target.value })} />
        </Field>
        <Field label="Photo">
          <ImagePicker value={value.image} onChange={(image) => set({ image })} />
        </Field>
      </div>
    </div>
  );
}

function GalleryEditor({
  gallery,
  onChange,
}: {
  gallery: GalleryImage[];
  onChange: (g: GalleryImage[]) => void;
}) {
  const setItem = (i: number, patch: Partial<GalleryImage>) =>
    onChange(gallery.map((g, idx) => (idx === i ? { ...g, ...patch } : g)));
  const move = (i: number, dir: -1 | 1) => {
    const next = [...gallery];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };
  return (
    <div>
      <SectionIntro
        title="Gallery"
        text="Photos shown in the gallery on the Projects page, in this order. Upload new photos and give each a short caption."
      />
      <div className="space-y-4">
        {gallery.map((g, i) => (
          <ItemCard
            key={i}
            title={g.caption}
            index={i}
            total={gallery.length}
            onMove={(dir) => move(i, dir)}
            onDelete={() => onChange(gallery.filter((_, idx) => idx !== i))}
          >
            <div className="space-y-4">
              <Field label="Photo">
                <ImagePicker value={g.src} onChange={(src) => setItem(i, { src })} />
              </Field>
              <Field label="Caption">
                <TextInput value={g.caption} onChange={(e) => setItem(i, { caption: e.target.value })} />
              </Field>
            </div>
          </ItemCard>
        ))}
        <AddButton onClick={() => onChange([...gallery, { src: "", caption: "" }])}>
          Add photo
        </AddButton>
      </div>
    </div>
  );
}

function DiaryEditor({
  diary,
  onChange,
}: {
  diary: DiaryEntry[];
  onChange: (d: DiaryEntry[]) => void;
}) {
  const setItem = (i: number, patch: Partial<DiaryEntry>) =>
    onChange(diary.map((d, idx) => (idx === i ? { ...d, ...patch } : d)));
  const move = (i: number, dir: -1 | 1) => {
    const next = [...diary];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };
  return (
    <div>
      <SectionIntro
        title="Diary"
        text="Entries on the Diary page. The first entry is shown largest, so keep the newest at the top. Separate paragraphs with a blank line; wrap a phrase in **double asterisks** to bold it."
      />
      <div className="space-y-4">
        {diary.map((d, i) => (
          <ItemCard
            key={i}
            title={d.title}
            index={i}
            total={diary.length}
            onMove={(dir) => move(i, dir)}
            onDelete={() => onChange(diary.filter((_, idx) => idx !== i))}
          >
            <div className="space-y-4">
              <Field label="Title">
                <TextInput value={d.title} onChange={(e) => setItem(i, { title: e.target.value })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Date (e.g. March 2025)">
                  <TextInput value={d.date} onChange={(e) => setItem(i, { date: e.target.value })} />
                </Field>
                <Field label="Written by">
                  <TextInput value={d.author} onChange={(e) => setItem(i, { author: e.target.value })} />
                </Field>
                <Field label="Web address">
                  <TextInput
                    value={d.slug}
                    placeholder={slugify(d.title) || "made-from-the-title"}
                    // Light clean-up while typing; the site normalises it fully.
                    onChange={(e) =>
                      setItem(i, { slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })
                    }
                  />
                </Field>
              </div>
              <Field label="Short summary (shown on the card)">
                <TextArea value={d.excerpt} onChange={(e) => setItem(i, { excerpt: e.target.value })} />
              </Field>
              <Field label="Entry">
                <TextArea rows={10} value={d.body} onChange={(e) => setItem(i, { body: e.target.value })} />
              </Field>
              <Field label="Cover photo">
                <ImagePicker value={d.cover} onChange={(cover) => setItem(i, { cover })} />
              </Field>
            </div>
          </ItemCard>
        ))}
        <AddButton
          onClick={() =>
            onChange([
              { slug: "", title: "", date: "", author: "The volunteer team", excerpt: "", cover: "", body: "" },
              ...diary,
            ])
          }
        >
          Add entry (at the top)
        </AddButton>
      </div>
    </div>
  );
}

function StatsEditor({ stats, onChange }: { stats: Stat[]; onChange: (s: Stat[]) => void }) {
  const setItem = (i: number, patch: Partial<Stat>) =>
    onChange(stats.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  const move = (i: number, dir: -1 | 1) => {
    const next = [...stats];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };
  return (
    <div>
      <SectionIntro
        title="Impact numbers"
        text="The animated counters on the Impact page. Value is the number counted up to; suffix is shown after it (e.g. +)."
      />
      <div className="space-y-4">
        {stats.map((s, i) => (
          <ItemCard
            key={i}
            title={s.label}
            index={i}
            total={stats.length}
            onMove={(dir) => move(i, dir)}
            onDelete={() => onChange(stats.filter((_, idx) => idx !== i))}
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-[1fr_5rem_2fr]">
                <Field label="Value">
                  <TextInput
                    type="number"
                    value={s.value}
                    onChange={(e) => setItem(i, { value: Number(e.target.value) || 0 })}
                  />
                </Field>
                <Field label="Suffix">
                  <TextInput value={s.suffix} onChange={(e) => setItem(i, { suffix: e.target.value })} />
                </Field>
                <Field label="Label">
                  <TextInput value={s.label} onChange={(e) => setItem(i, { label: e.target.value })} />
                </Field>
              </div>
              <Field label="Background photo">
                <ImagePicker value={s.image} onChange={(image) => setItem(i, { image })} />
              </Field>
            </div>
          </ItemCard>
        ))}
        <AddButton
          onClick={() => onChange([...stats, { value: 0, suffix: "+", label: "", image: "" }])}
        >
          Add stat
        </AddButton>
      </div>
    </div>
  );
}

function StoryEditor({
  story,
  onChange,
}: {
  story: SiteContent["story"];
  onChange: (s: SiteContent["story"]) => void;
}) {
  const set = (patch: Partial<SiteContent["story"]>) => onChange({ ...story, ...patch });
  return (
    <div>
      <SectionIntro
        title="Featured story"
        text="The quote and photo shown on the Impact page."
      />
      <div className="space-y-4 rounded-2xl border border-brand-charcoal/10 bg-white p-6">
        <Field label="Quote">
          <TextArea value={story.quote} onChange={(e) => set({ quote: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <TextInput value={story.name} onChange={(e) => set({ name: e.target.value })} />
          </Field>
          <Field label="Place">
            <TextInput value={story.place} onChange={(e) => set({ place: e.target.value })} />
          </Field>
        </div>
        <Field label="Body text">
          <TextArea value={story.body} onChange={(e) => set({ body: e.target.value })} />
        </Field>
        <Field label="Badge on photo">
          <TextInput value={story.badge} onChange={(e) => set({ badge: e.target.value })} />
        </Field>
        <Field label="Photo">
          <ImagePicker value={story.image} onChange={(image) => set({ image })} />
        </Field>
      </div>
    </div>
  );
}

/* ----------------------------- inbox panel --------------------------- */

const SUBMISSION_LABELS: Record<Submission["type"], string> = {
  refer: "Pop-up referral",
  volunteer: "Volunteer application",
  recommend: "Refer a School",
};

function InboxPanel() {
  const [items, setItems] = useState<Submission[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | Submission["type"]>("all");

  useEffect(() => {
    api
      .submissions()
      .then(setItems)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, []);

  const shown = items?.filter((s) => filter === "all" || s.type === filter) ?? [];

  return (
    <div>
      <SectionIntro
        title="Inbox"
        text="Every volunteer application and area recommendation sent from the website, newest first. Each one is also emailed to the team; anything marked “Not emailed” only reached this inbox."
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {(["all", "refer", "recommend", "volunteer"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filter === f
                ? "bg-brand-charcoal text-white"
                : "bg-white text-brand-charcoal ring-1 ring-brand-charcoal/15 hover:ring-brand-charcoal/35"
            }`}
          >
            {f === "all" ? "All" : SUBMISSION_LABELS[f]}
          </button>
        ))}
      </div>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      {!items && !error && <p className="text-sm text-brand-charcoal/65">Loading…</p>}
      {items && shown.length === 0 && (
        <p className="rounded-2xl border border-brand-charcoal/10 bg-white p-6 text-sm text-brand-charcoal/70">
          Nothing here yet.
        </p>
      )}
      <div className="space-y-4">
        {shown.map((s) => (
          <details key={s.id} className="group rounded-2xl border border-brand-charcoal/10 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-brand-ochre">
                  {SUBMISSION_LABELS[s.type] ?? s.type}
                </span>
                <span className="mt-1 block truncate text-sm font-semibold text-brand-charcoal">
                  {s.type === "recommend" || s.type === "refer"
                    ? `${s.values.schoolName}, ${s.values.district}`
                    : s.values.fullName}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                {!s.emailed && (
                  <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600">
                    Not emailed
                  </span>
                )}
                <span className="text-xs text-brand-charcoal/60">
                  {new Date(s.date).toLocaleDateString("en-GB")}
                </span>
              </span>
            </summary>
            <dl className="grid gap-4 border-t border-brand-charcoal/5 p-5 sm:grid-cols-2">
              {Object.entries(s.values).map(([key, value]) => (
                <div key={key} className={value.length > 80 ? "sm:col-span-2" : ""}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal/55">
                    {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                  </dt>
                  <dd className="mt-1 whitespace-pre-wrap text-sm text-brand-charcoal">
                    {key === "email" ? (
                      <a href={`mailto:${value}`} className="underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ------------------------- subscribers panel ------------------------ */

function SubscribersPanel() {
  const [subs, setSubs] = useState<{ firstName: string; email: string; date: string }[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .subscribers()
      .then(setSubs)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, []);

  return (
    <div>
      <SectionIntro
        title="Newsletter subscribers"
        text="People who signed up through the “Follow Our Journey” form on the home page."
      />
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      {!subs && !error && <p className="text-sm text-brand-charcoal/65">Loading…</p>}
      {subs && subs.length === 0 && (
        <p className="rounded-2xl border border-brand-charcoal/10 bg-white p-6 text-sm text-brand-charcoal/70">
          No subscribers yet.
        </p>
      )}
      {subs && subs.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-brand-charcoal/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-cream text-xs uppercase tracking-wider text-brand-charcoal/65">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s, i) => (
                <tr key={i} className="border-t border-brand-charcoal/5">
                  <td className="px-5 py-3">{s.firstName || "-"}</td>
                  <td className="px-5 py-3">{s.email}</td>
                  <td className="px-5 py-3 text-brand-charcoal/70">
                    {new Date(s.date).toLocaleDateString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* --------------------------- settings panel ------------------------- */

function SettingsPanel() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (next !== confirm) {
      setMsg({ kind: "error", text: "New passwords do not match." });
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      await api.changePassword(current, next);
      setMsg({ kind: "ok", text: "Password updated." });
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      setMsg({ kind: "error", text: err instanceof Error ? err.message : "Failed" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <SectionIntro title="Settings" text="Change the password you use to sign in here." />
      <form onSubmit={submit} className="max-w-md space-y-4 rounded-2xl border border-brand-charcoal/10 bg-white p-6">
        <Field label="Current password">
          <TextInput
            type="password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            autoComplete="current-password"
            required
          />
        </Field>
        <Field label="New password (min. 8 characters)">
          <TextInput
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            autoComplete="new-password"
            minLength={8}
            required
          />
        </Field>
        <Field label="Confirm new password">
          <TextInput
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
          />
        </Field>
        {msg && (
          <p
            className={`text-sm font-medium ${
              msg.kind === "ok" ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {msg.text}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn-dark w-full disabled:opacity-60">
          {busy ? "Updating…" : "Update password"}
        </button>
      </form>
    </div>
  );
}
