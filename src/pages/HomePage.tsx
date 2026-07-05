import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Flame, Sparkles, Users, Heart, Star, Zap, Eye, BookOpen } from 'lucide-react';

export default function HomePage() {
  const tools = [
    {
      icon: Eye,
      title: 'Önismeret',
      desc: 'Minden változás ott kezdődik, hogy megismerjük magunkat. Segítünk a gyermekeknek felismerni belső világukat — érzéseiket, vágyaikat, erősségeiket.',
    },
    {
      icon: Zap,
      title: 'Érzelmi eszköztár',
      desc: 'Az érzelmek nem ellenségeink — erőforrásaink. Megtanítjuk a gyermekeknek, hogyan dolgozzanak az érzéseikkel ahelyett, hogy azok ellen küzdenének.',
    },
    {
      icon: Users,
      title: 'Közösségi megerősítés',
      desc: 'A hasonló úton járó gyermekek egymást erősítik. Csoportjainkban mindenki megéli, hogy nem egyedül megy ezen az úton.',
    },
    {
      icon: BookOpen,
      title: 'Szülői társ',
      desc: 'A gyermek útja az otthonban folytatódik. A szülők megkapják azokat az eszközöket, amelyek segítik ezt a fejlődést a mindennapokban is.',
    },
  ];

  const testimonials = [
    {
      name: 'Kiss Anna',
      role: 'Két gyermek édesanyja',
      text: 'A fiam nem változott — kibontakozott. Megtalálta azt a magabiztosságot, ami mindig is benne volt, csak nem tudott hozzáférni.',
      stars: 5,
    },
    {
      name: 'Tóth Péter',
      role: 'Pedagógus',
      text: 'Évek óta ajánlom a szülőknek. Nem javítanak a gyerekeken — megmutatják nekik, hogy nem szorulnak javításra.',
      stars: 5,
    },
    {
      name: 'Varga Éva',
      role: 'Gyermekorvos',
      text: 'Az önszeretet megalapozása gyermekkorban az egyik legjobb befektetés, amit egy szülő tehet. Ez a csapat érti ezt.',
      stars: 5,
    },
  ];

  const visions = [
    { emoji: '🧠', label: 'Aki ismeri magát' },
    { emoji: '💪', label: 'Aki hisz magában' },
    { emoji: '🌱', label: 'Aki mer növekedni' },
    { emoji: '🔥', label: 'Aki tudja, mit akar' },
    { emoji: '🤝', label: 'Aki kapcsolódni tud' },
    { emoji: '✨', label: 'Aki szereti magát' },
  ];

  return (
    <div className="bg-orange-50 min-h-screen">

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-orange-200/60 rounded-full blur-3xl" />
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-violet-400/10 rounded-full blur-2xl" />
        </div>
        <div className="max-w-4xl mx-auto relative text-center">
          <div className="inline-flex items-center gap-2 bg-violet-100 border border-violet-200 text-violet-700 text-sm font-semibold px-4 py-2 rounded-full mb-10">
            <Sparkles className="w-4 h-4" />
            Megerősítés, nem segítség
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-violet-950 leading-[1.05] mb-6 tracking-tight">
            Kivé akarsz
            <br />
            <span className="text-violet-600">válni?</span>
          </h1>
          <p className="text-violet-700 text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
            Nem mi tudjuk, ki lehetsz. Te tudod.
          </p>
          <p className="text-violet-500 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
            A Gyermekhang nem megjavítja a gyerekeket — megadja nekik az eszközöket,
            hogy azzá váljanak, akik lenni akarnak.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/esemenyek"
              className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-bold px-9 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-violet-500/30 group text-base"
            >
              Kezdd el az utad
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#filozofia"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-orange-100 text-violet-900 font-semibold px-9 py-4 rounded-full border border-violet-200 transition-all duration-200 text-base"
            >
              A mi megközelítésünk
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar — reframed */}
      <section className="py-10 px-6 bg-violet-600 border-y border-violet-500">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '1200+', label: 'Gyermek, aki megismerte magát' },
            { value: '8 év', label: 'Tapasztalat' },
            { value: '98%', label: 'Elégedett família' },
            { value: '40+', label: 'Program évente' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-black text-orange-300 mb-1">{s.value}</div>
              <div className="text-sm text-violet-200">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section id="filozofia" className="py-24 px-6 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase">A mi megközelítésünk</span>
              <h2 className="text-4xl font-black text-violet-950 mt-3 mb-6 leading-tight">
                Nem segíteni akarunk —<br />
                <span className="text-violet-600">megerősíteni.</span>
              </h2>
              <p className="text-violet-800 text-lg leading-relaxed mb-5">
                A legtöbb fejlesztő program abból indul ki, hogy a gyermeknek valamije hiányzik,
                amit majd a felnőttek megadnak neki.
              </p>
              <p className="text-violet-600 leading-relaxed mb-5">
                Mi másképp gondolkodunk. Minden gyermek magában hordozza azt, amivé válni akar.
                A mi dolgunk az, hogy ezt a belső tüzet ne oltsuk el — hanem tápláljuk.
              </p>
              <p className="text-violet-600 leading-relaxed">
                Az önszeretet nem büszkeség. Az önszeretet az az alap, amelyről el lehet indulni.
                Aki szereti magát, az mer kísérletezni, mer hibázni, mer növekedni.
              </p>
            </div>
            <div className="bg-violet-600 rounded-3xl p-10 shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold text-lg">A mi hitünk</span>
              </div>
              <div className="space-y-5">
                {[
                  'A gyermek nem javításra szorul — kibontakozásra.',
                  'Az önismeret az önszeretet alapja.',
                  'A jövőkép motivál — ha a gyermek is érdekelt benne.',
                  'A szülő és a gyermek útja egyidejűleg zajlik.',
                ].map((belief, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>
                    <p className="text-violet-100 leading-relaxed">{belief}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who do you want to become */}
      <section className="py-24 px-6 bg-orange-100/60">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase">Jövőkép</span>
          <h2 className="text-4xl font-black text-violet-950 mt-3 mb-4">
            Valaki, aki...
          </h2>
          <p className="text-violet-600 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Nem egy programhoz csatlakozol — egy verzióhoz önmagadból, akivé válni szeretnél.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {visions.map((v) => (
              <div
                key={v.label}
                className="bg-white hover:bg-violet-600 group border border-violet-100 hover:border-violet-500 rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 cursor-default shadow-sm hover:shadow-lg hover:-translate-y-1"
              >
                <span className="text-4xl">{v.emoji}</span>
                <span className="font-bold text-violet-800 group-hover:text-white text-sm transition-colors">{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section id="eszkozok" className="py-24 px-6 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase">Eszközök</span>
            <h2 className="text-4xl font-black text-violet-950 mt-3 mb-4">Az eszközök, amiket kínálunk</h2>
            <p className="text-violet-600 max-w-lg mx-auto leading-relaxed">
              Nem receptet adunk — eszköztárat. Minden gyermek máshogyan és máshova tart,
              ehhez mérjük amit nyújtunk.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((t) => (
              <div
                key={t.title}
                className="bg-white hover:bg-violet-600 group border border-violet-100 hover:border-violet-500 rounded-3xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-violet-100 group-hover:bg-white/20 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <t.icon className="w-6 h-6 text-violet-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-violet-950 group-hover:text-white mb-3 transition-colors duration-300">{t.title}</h3>
                <p className="text-violet-500 group-hover:text-violet-200 leading-relaxed text-sm transition-colors duration-300">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The path — a visual journey */}
      <section className="py-24 px-6 bg-violet-600">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-orange-300 text-sm font-semibold tracking-widest uppercase">Az út</span>
          <h2 className="text-4xl font-black text-white mt-3 mb-14 leading-tight">
            Hogyan néz ki ez a folyamat?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-violet-400" />
            {[
              {
                icon: Eye,
                step: '01',
                title: 'Megismered magad',
                desc: 'Mi vagy te? Mit érzel? Mit akarsz? Innen indul minden.',
              },
              {
                icon: Flame,
                step: '02',
                title: 'Megtalálod az irányod',
                desc: 'Nem mi mondjuk meg, hova tarts. Segítünk megtalálni, mi az, ami téged éltet.',
              },
              {
                icon: Zap,
                step: '03',
                title: 'Megkapod az eszközöket',
                desc: 'Programjaink konkrét készségeket adnak az általad választott irányhoz.',
              },
            ].map((p) => (
              <div key={p.step} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-orange-400 flex items-center justify-center mb-5 shadow-lg">
                  <p.icon className="w-9 h-9 text-white" />
                </div>
                <div className="text-orange-300 text-xs font-bold tracking-widest mb-2">{p.step}</div>
                <h3 className="text-white font-bold text-lg mb-3">{p.title}</h3>
                <p className="text-violet-200 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="visszajelzesek" className="py-24 px-6 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase">Visszajelzések</span>
            <h2 className="text-4xl font-black text-violet-950 mt-3">Amit a szülők mondanak</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-violet-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <p className="text-violet-700 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="border-t border-violet-100 pt-4">
                  <div className="font-bold text-violet-950 text-sm">{t.name}</div>
                  <div className="text-violet-400 text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-orange-400">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-8">
            <Heart className="w-4 h-4" />
            Az első lépés a legfontosabb
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Te mit akarsz<br />a gyermekednek?
          </h2>
          <p className="text-orange-100 text-lg mb-10 leading-relaxed">
            Nem boldogságot — hanem azt, hogy tudja, ő maga képes elérni azt.
            Csatlakozz közösségünkhöz és adjuk meg neki az eszközöket.
          </p>
          <Link
            to="/esemenyek"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-5 rounded-full transition-colors shadow-xl text-base"
          >
            Nézd meg a programjainkat <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section id="kapcsolat" className="py-24 px-6 bg-orange-50">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase">Kapcsolat</span>
          <h2 className="text-4xl font-black text-violet-950 mt-3 mb-5">Kérdésed van?</h2>
          <p className="text-violet-600 mb-10 leading-relaxed">
            Szívesen segítünk eligazodni, melyik program illik a leginkább a gyermekedhez.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@gyermekhang.hu"
              className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-sm"
            >
              hello@gyermekhang.hu
            </a>
            <a
              href="tel:+3612345678"
              className="bg-white border border-violet-200 hover:border-violet-400 text-violet-800 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              +36 1 234 5678
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-orange-200 bg-orange-50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-violet-900 font-bold">
            <div className="w-6 h-6 rounded-full bg-violet-100 border border-violet-300 flex items-center justify-center">
              <Heart className="w-3 h-3 text-violet-500 fill-violet-200" />
            </div>
            Gyermekhang
          </div>
          <p className="text-violet-400 text-sm">© 2026 Gyermekhang. Minden jog fenntartva.</p>
        </div>
      </footer>
    </div>
  );
}
