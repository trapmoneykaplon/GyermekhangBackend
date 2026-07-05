import { useState, useEffect } from 'react';
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Calendar,
  Clock,
  MapPin,
  Video,
  X,
  AlertTriangle,
  Heart,
  Users,
  LayoutDashboard,
  ListChecks,
  Download,
  ChevronDown,
  Mail,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Event, EventInsert, Subscriber } from '../lib/types';

// ─── Helpers ────────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ─── Login ───────────────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const email = `${username.trim().toLowerCase()}@gyermekhang.hu`;
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError('Hibás felhasználónév vagy jelszó.');
    } else {
      onLogin();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-orange-200 flex items-center justify-center px-4">
      <div className="bg-violet-600 border border-violet-500 rounded-3xl shadow-2xl w-full max-w-md p-10">
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-full bg-violet-500 border-2 border-violet-400 flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="font-black text-xl text-white">Gyermekhang</span>
        </div>
        <h1 className="text-2xl font-black text-white mb-1">Admin belépés</h1>
        <p className="text-violet-300 text-sm mb-8">Csak jogosult személyeknek.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-violet-200 mb-1.5">Felhasználónév</label>
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-violet-200 mb-1.5">Jelszó</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-900/50 border border-red-500 text-red-200 text-sm px-4 py-3 rounded-xl">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-white font-bold py-3 rounded-full transition-colors mt-2"
          >
            {loading ? 'Belépés...' : 'Belépés'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Event Form Modal ────────────────────────────────────────────────────────────

const EMPTY_FORM: EventInsert = {
  title: '',
  date: '',
  time: '',
  location: '',
  is_online: false,
  online_link: '',
  description: '',
};

interface EventFormModalProps {
  initial: EventInsert | null;
  onSave: (data: EventInsert) => Promise<void>;
  onClose: () => void;
}

function EventFormModal({ initial, onSave, onClose }: EventFormModalProps) {
  const [form, setForm] = useState<EventInsert>(initial ?? EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof EventInsert, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave(form);
      onClose();
    } catch {
      setError('Hiba történt a mentés során. Kérjük, próbálja újra.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-violet-950/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-violet-600 border border-violet-500 rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-violet-500">
          <h2 className="text-xl font-bold text-white">
            {initial ? 'Esemény szerkesztése' : 'Új esemény hozzáadása'}
          </h2>
          <button onClick={onClose} className="text-violet-300 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-violet-200 mb-1.5">Cím *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Pl. Szülői workshop – érzelmi nevelés"
              className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-violet-200 mb-1.5">Dátum *</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-violet-200 mb-1.5">Időpont *</label>
              <input
                type="time"
                required
                value={form.time}
                onChange={(e) => set('time', e.target.value)}
                className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 bg-violet-700 border border-violet-500 rounded-xl px-4 py-3">
            <input
              type="checkbox"
              id="is_online"
              checked={form.is_online}
              onChange={(e) => set('is_online', e.target.checked)}
              className="w-4 h-4 accent-orange-400 cursor-pointer"
            />
            <label htmlFor="is_online" className="text-sm font-medium text-violet-200 cursor-pointer">
              Online esemény
            </label>
          </div>

          {form.is_online ? (
            <div>
              <label className="block text-sm font-medium text-violet-200 mb-1.5">Online link</label>
              <input
                type="url"
                value={form.online_link ?? ''}
                onChange={(e) => set('online_link', e.target.value)}
                placeholder="https://zoom.us/j/..."
                className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-violet-200 mb-1.5">Helyszín *</label>
              <input
                type="text"
                required={!form.is_online}
                value={form.location}
                onChange={(e) => set('location', e.target.value)}
                placeholder="Pl. Budapest, Váci út 12."
                className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-violet-200 mb-1.5">Rövid leírás *</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Az esemény rövid leírása..."
              className="w-full bg-violet-700 border border-violet-500 rounded-xl px-4 py-3 text-sm text-white placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-900/50 border border-red-500 text-red-200 text-sm px-4 py-3 rounded-xl">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-violet-400 text-violet-200 font-semibold py-3 rounded-full hover:bg-violet-500 transition-colors text-sm">
              Mégse
            </button>
            <button type="submit" disabled={saving} className="flex-1 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-white font-bold py-3 rounded-full transition-colors text-sm">
              {saving ? 'Mentés...' : 'Mentés'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Delete Confirm ──────────────────────────────────────────────────────────────

function DeleteConfirm({ event, onConfirm, onClose }: { event: Event; onConfirm: () => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-violet-950/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-violet-600 border border-violet-500 rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="w-14 h-14 bg-red-900/50 border border-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 className="w-6 h-6 text-red-300" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">Esemény törlése</h3>
        <p className="text-violet-200 text-sm mb-6">
          Biztosan törölni szeretnéd: <strong className="text-white">"{event.title}"</strong>?<br />
          <span className="text-violet-300 text-xs mt-1 block">Ez törli az összes feliratkozót is.</span>
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 border border-violet-400 text-violet-200 font-semibold py-2.5 rounded-full hover:bg-violet-500 transition-colors text-sm">
            Mégse
          </button>
          <button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-400 text-white font-bold py-2.5 rounded-full transition-colors text-sm">
            Törlés
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Subscribers Modal ───────────────────────────────────────────────────────────

function SubscribersModal({ event, subscribers, onClose }: { event: Event; subscribers: Subscriber[]; onClose: () => void }) {
  const eventSubs = subscribers.filter((s) => s.event_id === event.id);

  const downloadCsv = () => {
    const header = 'Név,E-mail,Feliratkozás dátuma';
    const rows = eventSubs.map((s) =>
      `"${s.name}","${s.email}","${formatDateTime(s.subscribed_at)}"`
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `feliratkozok-${event.title.replace(/\s+/g, '-').toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-violet-950/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-violet-600 border border-violet-500 rounded-3xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-violet-500 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-white">Feliratkozók</h2>
            <p className="text-violet-300 text-sm mt-0.5 truncate max-w-xs">{event.title}</p>
          </div>
          <div className="flex items-center gap-2">
            {eventSubs.length > 0 && (
              <button onClick={downloadCsv} className="flex items-center gap-1.5 text-violet-200 hover:text-white text-xs font-medium border border-violet-400 hover:border-violet-300 px-3 py-1.5 rounded-full transition-colors">
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            )}
            <button onClick={onClose} className="text-violet-300 hover:text-white transition-colors ml-1">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 px-8 py-4">
          {eventSubs.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="w-10 h-10 text-violet-400 mx-auto mb-3" />
              <p className="text-violet-300 text-sm">Még nincs feliratkozó erre az eseményre.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {eventSubs.map((s) => (
                <div key={s.id} className="bg-violet-700 rounded-2xl px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{s.name}</div>
                    <div className="text-violet-300 text-xs truncate">{s.email}</div>
                  </div>
                  <div className="text-violet-400 text-xs shrink-0">{formatDateTime(s.subscribed_at)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-8 py-5 border-t border-violet-500 shrink-0">
          <p className="text-violet-300 text-xs text-center">Összesen: {eventSubs.length} feliratkozó</p>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────────

type View = 'dashboard' | 'events' | 'subscribers';

interface SidebarProps {
  view: View;
  onView: (v: View) => void;
  onLogout: () => void;
  totalSubscribers: number;
}

function Sidebar({ view, onView, onLogout, totalSubscribers }: SidebarProps) {
  const items: { id: View; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'dashboard', label: 'Irányítópult', icon: LayoutDashboard },
    { id: 'events', label: 'Események', icon: Calendar },
    { id: 'subscribers', label: 'Feliratkozók', icon: Users, badge: totalSubscribers },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-violet-600 border-r border-violet-500 p-6 shrink-0 min-h-screen">
      <div className="flex items-center gap-2.5 mb-10">
        <div className="w-8 h-8 rounded-full bg-violet-500 border-2 border-violet-400 flex items-center justify-center">
          <Heart className="w-4 h-4 text-white" />
        </div>
        <span className="font-black text-white">Gyermekhang</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {items.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            onClick={() => onView(id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors w-full text-left ${
              view === id
                ? 'bg-violet-500 text-white'
                : 'text-violet-300 hover:bg-violet-500/50 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1">{label}</span>
            {badge !== undefined && badge > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="flex items-center gap-2.5 text-violet-300 hover:text-red-300 text-sm font-medium transition-colors mt-4"
      >
        <LogOut className="w-4 h-4" />
        Kijelentkezés
      </button>
    </aside>
  );
}

// ─── Dashboard View ──────────────────────────────────────────────────────────────

function DashboardView({
  events,
  subscribers,
  onNewEvent,
  onView,
}: {
  events: Event[];
  subscribers: Subscriber[];
  onNewEvent: () => void;
  onView: (v: View) => void;
}) {
  const today = new Date().toISOString().split('T')[0];
  const upcoming = events.filter((e) => e.date >= today);
  const past = events.filter((e) => e.date < today);

  const stats = [
    { label: 'Összes esemény', value: events.length, color: 'bg-violet-500', action: () => onView('events') },
    { label: 'Közelgő', value: upcoming.length, color: 'bg-orange-500', action: () => onView('events') },
    { label: 'Lezajlott', value: past.length, color: 'bg-violet-400', action: () => onView('events') },
    { label: 'Feliratkozók', value: subscribers.length, color: 'bg-orange-400', action: () => onView('subscribers') },
  ];

  const nextEvents = upcoming.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-violet-950">Irányítópult</h1>
          <p className="text-violet-700 text-sm mt-1">Jó napot! Íme a legfrissebb áttekintés.</p>
        </div>
        <button
          onClick={onNewEvent}
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow-lg text-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Új esemény</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <button
            key={s.label}
            onClick={s.action}
            className="bg-violet-600 hover:bg-violet-500 rounded-2xl border border-violet-500 p-5 text-left transition-colors group"
          >
            <div className={`w-2 h-2 rounded-full ${s.color} mb-3`} />
            <div className="text-3xl font-black text-white">{s.value}</div>
            <div className="text-violet-300 text-sm mt-0.5 group-hover:text-violet-200 transition-colors">{s.label}</div>
          </button>
        ))}
      </div>

      <div className="bg-violet-600 rounded-3xl border border-violet-500 overflow-hidden">
        <div className="px-7 py-5 border-b border-violet-500 flex items-center justify-between">
          <h2 className="font-bold text-white">Közelgő események</h2>
          <button onClick={() => onView('events')} className="text-violet-300 hover:text-white text-xs font-medium transition-colors">
            Összes megtekintése →
          </button>
        </div>
        {nextEvents.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-8 h-8 text-violet-400 mx-auto mb-3" />
            <p className="text-violet-300 text-sm">Nincs közelgő esemény.</p>
            <button onClick={onNewEvent} className="mt-4 text-orange-300 hover:text-orange-200 text-sm font-medium transition-colors">
              + Hozz létre egyet
            </button>
          </div>
        ) : (
          <div className="divide-y divide-violet-500">
            {nextEvents.map((event) => {
              const subCount = subscribers.filter((s) => s.event_id === event.id).length;
              return (
                <div key={event.id} className="flex items-center gap-4 px-7 py-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center shrink-0">
                    {event.is_online ? <Video className="w-4 h-4 text-white" /> : <MapPin className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{event.title}</div>
                    <div className="text-violet-300 text-xs flex items-center gap-2 mt-0.5">
                      <Calendar className="w-3 h-3" /> {formatDate(event.date)}
                      <Clock className="w-3 h-3 ml-1" /> {event.time.slice(0, 5)}
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 bg-violet-500 rounded-full px-3 py-1 text-xs text-violet-200">
                    <Users className="w-3 h-3" /> {subCount}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Events View ─────────────────────────────────────────────────────────────────

function EventsView({
  events,
  subscribers,
  loading,
  onNew,
  onEdit,
  onDelete,
  onShowSubs,
}: {
  events: Event[];
  subscribers: Subscriber[];
  loading: boolean;
  onNew: () => void;
  onEdit: (e: Event) => void;
  onDelete: (e: Event) => void;
  onShowSubs: (e: Event) => void;
}) {
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-violet-950">Események</h1>
          <p className="text-violet-700 text-sm mt-1">{events.length} esemény összesen</p>
        </div>
        <button
          onClick={onNew}
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow-lg text-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Új esemény</span>
        </button>
      </div>

      <div className="bg-violet-600 rounded-3xl border border-violet-500 overflow-hidden">
        <div className="px-7 py-5 border-b border-violet-500 flex items-center justify-between">
          <h2 className="font-bold text-white">Összes esemény</h2>
          <span className="text-violet-300 text-sm">{events.length} db</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-violet-500 border-t-orange-400 rounded-full animate-spin" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-10 h-10 text-violet-400 mx-auto mb-3" />
            <p className="text-violet-300 text-sm">Még nincsenek események.</p>
            <button onClick={onNew} className="mt-4 text-orange-300 hover:text-orange-200 text-sm font-medium transition-colors">
              + Hozz létre egyet
            </button>
          </div>
        ) : (
          <div className="divide-y divide-violet-500">
            {events.map((event) => {
              const isPast = event.date < today;
              const subCount = subscribers.filter((s) => s.event_id === event.id).length;
              return (
                <div
                  key={event.id}
                  className={`flex items-center gap-4 px-7 py-4 hover:bg-violet-500/50 transition-colors ${isPast ? 'opacity-60' : ''}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center shrink-0">
                    {event.is_online ? <Video className="w-4 h-4 text-white" /> : <MapPin className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-white text-sm">{event.title}</span>
                      {isPast && (
                        <span className="bg-violet-500/50 text-violet-300 text-xs font-medium px-2 py-0.5 rounded-full">Lezajlott</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-violet-300 text-xs mt-0.5">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(event.date)}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time.slice(0, 5)}</span>
                      <span className="hidden sm:flex items-center gap-1">
                        {event.is_online ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                        {event.is_online ? 'Online' : event.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onShowSubs(event)}
                      className="flex items-center gap-1.5 bg-violet-500 hover:bg-violet-400 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                      title="Feliratkozók"
                    >
                      <Users className="w-3.5 h-3.5" /> {subCount}
                    </button>
                    <button
                      onClick={() => onEdit(event)}
                      className="w-8 h-8 flex items-center justify-center rounded-xl bg-violet-500 hover:bg-violet-400 text-white transition-colors"
                      title="Szerkesztés"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(event)}
                      className="w-8 h-8 flex items-center justify-center rounded-xl bg-red-900/50 hover:bg-red-500 text-red-300 hover:text-white transition-colors"
                      title="Törlés"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Subscribers View ────────────────────────────────────────────────────────────

function SubscribersView({
  events,
  subscribers,
  loading,
}: {
  events: Event[];
  subscribers: Subscriber[];
  loading: boolean;
}) {
  const [filterEventId, setFilterEventId] = useState<string>('all');

  const filtered = filterEventId === 'all'
    ? subscribers
    : subscribers.filter((s) => s.event_id === filterEventId);

  const downloadCsv = () => {
    const header = 'Név,E-mail,Esemény,Feliratkozás dátuma';
    const rows = filtered.map((s) => {
      const ev = events.find((e) => e.id === s.event_id);
      return `"${s.name}","${s.email}","${ev?.title ?? ''}","${formatDateTime(s.subscribed_at)}"`;
    });
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'feliratkozok.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-violet-950">Feliratkozók</h1>
          <p className="text-violet-700 text-sm mt-1">{subscribers.length} feliratkozó összesen</p>
        </div>
        {filtered.length > 0 && (
          <button
            onClick={downloadCsv}
            className="inline-flex items-center gap-2 border border-violet-400 text-violet-700 hover:bg-violet-100 font-semibold px-5 py-2.5 rounded-full transition-all text-sm"
          >
            <Download className="w-4 h-4" /> CSV export
          </button>
        )}
      </div>

      <div className="bg-violet-600 rounded-3xl border border-violet-500 overflow-hidden">
        <div className="px-7 py-5 border-b border-violet-500 flex items-center gap-4 flex-wrap">
          <h2 className="font-bold text-white flex-1">Feliratkozók listája</h2>
          <div className="relative">
            <select
              value={filterEventId}
              onChange={(e) => setFilterEventId(e.target.value)}
              className="appearance-none bg-violet-700 border border-violet-500 text-white text-sm rounded-xl pl-4 pr-9 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
            >
              <option value="all">Összes esemény</option>
              {events.map((e) => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-violet-300 pointer-events-none" />
          </div>
          <span className="text-violet-300 text-sm">{filtered.length} db</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-violet-500 border-t-orange-400 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-10 h-10 text-violet-400 mx-auto mb-3" />
            <p className="text-violet-300 text-sm">Nincs feliratkozó{filterEventId !== 'all' ? ' erre az eseményre' : ''}.</p>
          </div>
        ) : (
          <div className="divide-y divide-violet-500">
            {filtered.map((sub) => {
              const ev = events.find((e) => e.id === sub.event_id);
              return (
                <div key={sub.id} className="flex items-center gap-4 px-7 py-4 hover:bg-violet-500/50 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-violet-500 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">{sub.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white text-sm">{sub.name}</div>
                    <div className="text-violet-300 text-xs truncate">{sub.email}</div>
                  </div>
                  <div className="text-right shrink-0">
                    {filterEventId === 'all' && ev && (
                      <div className="text-violet-200 text-xs font-medium mb-0.5 truncate max-w-32">{ev.title}</div>
                    )}
                    <div className="text-violet-400 text-xs">{formatDateTime(sub.subscribed_at)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────────────────────

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<View>('dashboard');
  const [events, setEvents] = useState<Event[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Event | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null);
  const [subsTarget, setSubsTarget] = useState<Event | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchAll = async () => {
    const [evRes, subRes] = await Promise.all([
      supabase.from('events').select('*').order('date', { ascending: true }),
      supabase.from('subscribers').select('*').order('subscribed_at', { ascending: false }),
    ]);
    setEvents(evRes.data ?? []);
    setSubscribers(subRes.data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleCreate = async (data: EventInsert) => {
    await supabase.from('events').insert(data);
    await fetchAll();
  };

  const handleUpdate = async (data: EventInsert) => {
    if (!editTarget) return;
    await supabase.from('events').update(data).eq('id', editTarget.id);
    setEditTarget(null);
    await fetchAll();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from('events').delete().eq('id', deleteTarget.id);
    setDeleteTarget(null);
    await fetchAll();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const mobileNavItems: { id: View; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Irányítópult', icon: LayoutDashboard },
    { id: 'events', label: 'Események', icon: Calendar },
    { id: 'subscribers', label: 'Feliratkozók', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-orange-200">
      <div className="flex min-h-screen">
        <Sidebar
          view={view}
          onView={setView}
          onLogout={handleLogout}
          totalSubscribers={subscribers.length}
        />

        <main className="flex-1 flex flex-col overflow-x-hidden">
          {/* Mobile header */}
          <div className="md:hidden flex items-center justify-between px-5 py-4 bg-violet-600 border-b border-violet-500">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-white" />
              <span className="font-black text-white text-sm">Gyermekhang Admin</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-violet-200 hover:text-white transition-colors"
            >
              <ListChecks className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile nav dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-violet-600 border-b border-violet-500 px-5 pb-4 flex flex-col gap-1">
              {mobileNavItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => { setView(id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    view === id ? 'bg-violet-500 text-white' : 'text-violet-300'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-violet-300 hover:text-red-300 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Kijelentkezés
              </button>
            </div>
          )}

          <div className="flex-1 p-6 md:p-10">
            {view === 'dashboard' && (
              <DashboardView
                events={events}
                subscribers={subscribers}
                onNewEvent={() => setShowForm(true)}
                onView={setView}
              />
            )}
            {view === 'events' && (
              <EventsView
                events={events}
                subscribers={subscribers}
                loading={loading}
                onNew={() => setShowForm(true)}
                onEdit={(e) => setEditTarget(e)}
                onDelete={(e) => setDeleteTarget(e)}
                onShowSubs={(e) => setSubsTarget(e)}
              />
            )}
            {view === 'subscribers' && (
              <SubscribersView
                events={events}
                subscribers={subscribers}
                loading={loading}
              />
            )}
          </div>
        </main>
      </div>

      {showForm && <EventFormModal initial={null} onSave={handleCreate} onClose={() => setShowForm(false)} />}
      {editTarget && <EventFormModal initial={editTarget} onSave={handleUpdate} onClose={() => setEditTarget(null)} />}
      {deleteTarget && <DeleteConfirm event={deleteTarget} onConfirm={handleDelete} onClose={() => setDeleteTarget(null)} />}
      {subsTarget && <SubscribersModal event={subsTarget} subscribers={subscribers} onClose={() => setSubsTarget(null)} />}
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [session, setSession] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(!!s);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (session === null) {
    return (
      <div className="min-h-screen bg-orange-200 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-violet-500 border-t-orange-400 rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) return <LoginPage onLogin={() => setSession(true)} />;
  return <Dashboard onLogout={() => setSession(false)} />;
}
