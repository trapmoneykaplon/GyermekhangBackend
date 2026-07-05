import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Video, ArrowLeft, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Event } from '../lib/types';

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatTime(timeStr: string) {
  return timeStr.slice(0, 5);
}

interface SignupModalProps {
  event: Event;
  onClose: () => void;
}

function SignupModal({ event, onClose }: SignupModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: dbError } = await supabase.from('subscribers').insert({
      event_id: event.id,
      name,
      email,
    });
    setLoading(false);
    if (dbError) {
      setError('Hiba történt a jelentkezés során. Kérjük, próbáld újra.');
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-violet-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-violet-200 border border-violet-300 rounded-3xl shadow-2xl w-full max-w-md p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-violet-100 border border-violet-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-violet-600">✓</span>
            </div>
            <h3 className="text-xl font-bold text-violet-950 mb-2">Sikeres jelentkezés!</h3>
            <p className="text-violet-600 text-sm mb-6">
              Hamarosan küldünk visszaigazolást a(z) <strong className="text-violet-800">{email}</strong> címre.
            </p>
            <button
              onClick={onClose}
              className="bg-violet-600 text-white font-semibold px-6 py-2.5 rounded-full hover:bg-violet-700 transition-colors"
            >
              Bezárás
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold text-violet-950 mb-1">Jelentkezés</h3>
            <p className="text-violet-500 text-sm mb-6">{event.title}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-violet-700 mb-1.5">Teljes neve</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Pl. Kiss Anna"
                  className="w-full bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 text-sm text-violet-900 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-violet-700 mb-1.5">E-mail cím</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="pl. anna@email.hu"
                  className="w-full bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 text-sm text-violet-900 placeholder-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
              </div>
              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border border-orange-200 text-violet-700 font-semibold px-5 py-3 rounded-full hover:bg-orange-100 transition-colors text-sm"
                >
                  Mégse
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-violet-600 text-white font-semibold px-5 py-3 rounded-full hover:bg-violet-700 disabled:opacity-60 transition-colors text-sm"
                >
                  {loading ? 'Küldés...' : 'Jelentkezés'}
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-xs text-center">{error}</p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface EventCardProps {
  event: Event;
}

function EventCard({ event }: EventCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-violet-600 hover:bg-violet-500 rounded-3xl border border-violet-500 hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden group">
        <div className="bg-violet-700 px-7 pt-7 pb-5 border-b border-violet-500">
          <div className="flex items-center gap-2 mb-3">
            {event.is_online ? (
              <span className="inline-flex items-center gap-1.5 bg-violet-500 text-white text-xs font-semibold px-3 py-1 rounded-full border border-violet-400">
                <Video className="w-3 h-3" /> Online
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-orange-400 text-white text-xs font-semibold px-3 py-1 rounded-full">
                <MapPin className="w-3 h-3" /> Személyes
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-white leading-snug">{event.title}</h3>
        </div>

        <div className="px-7 py-5 flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2.5 text-violet-200 text-sm">
            <Calendar className="w-4 h-4 text-violet-300 shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2.5 text-violet-200 text-sm">
            <Clock className="w-4 h-4 text-violet-300 shrink-0" />
            <span>{formatTime(event.time)}</span>
          </div>
          <div className="flex items-start gap-2.5 text-violet-200 text-sm">
            {event.is_online ? (
              <Video className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
            ) : (
              <MapPin className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
            )}
            {event.is_online && event.online_link ? (
              <a
                href={event.online_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 hover:text-orange-200 hover:underline flex items-center gap-1"
              >
                Online esemény <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span>{event.location}</span>
            )}
          </div>
          <p className="text-violet-200 text-sm leading-relaxed mt-1">{event.description}</p>
        </div>

        <div className="px-7 pb-7">
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-full transition-all duration-200 text-sm shadow-sm hover:shadow-lg"
          >
            Jelentkezem erre a programra
          </button>
        </div>
      </div>

      {showModal && <SignupModal event={event} onClose={() => setShowModal(false)} />}
    </>
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from('events')
        .select('*')
        .gte('date', new Date().toISOString().split('T')[0])
        .order('date', { ascending: true });
      setEvents(data ?? []);
      setLoading(false);
    }
    fetchEvents();
  }, []);

  return (
    <div className="bg-orange-200 min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Vissza a főoldalra
          </Link>
        </div>

        <div className="text-center mb-14">
          <span className="text-violet-600 text-sm font-semibold tracking-widest uppercase">Programok</span>
          <h1 className="text-4xl md:text-5xl font-black text-violet-950 mt-2 mb-4">
            Válaszd ki az utad
          </h1>
          <p className="text-violet-600 text-lg max-w-xl mx-auto leading-relaxed">
            Minden program egy eszköz. Nézd meg, melyik illik ahhoz, akivé válni szeretnél — vagy szeretnéd, hogy gyermeked váljon.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-orange-200 border-t-violet-600 rounded-full animate-spin" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-violet-100 border border-violet-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-7 h-7 text-violet-500" />
            </div>
            <h3 className="text-xl font-bold text-violet-950 mb-2">Hamarosan új programok érkeznek</h3>
            <p className="text-violet-500 text-sm">Látogass vissza hamarosan, vagy kövesd oldalunkat!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
