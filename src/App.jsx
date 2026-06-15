import React from 'react';

const NAV_LINKS = [
  { label: 'Over ons', href: '#about' },
  { label: 'Dranken', href: '#services' },
  { label: 'Sfeer', href: '#sfeer' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  { icon: '🍺', name: 'Bieren op tap', desc: 'Vers getapt, koud geserveerd — de klassieker.' },
  { icon: '🍹', name: 'Cocktails', desc: 'Vakkundig gemixte drankjes voor elk moment.' },
  { icon: '🥤', name: 'Zachte dranken', desc: 'Voor wie het rustig houdt — even lekker.' },
  { icon: '🎉', name: 'Gezelschapsavonden', desc: 'Vier het samen, groot of klein.' },
  { icon: '📅', name: 'Lokale evenementen', desc: 'Het kloppend hart van Oostende.' },
  { icon: '☀️', name: 'Terras', desc: 'Buiten zitten met zicht op de stad.' },
];

const TESTIMONIALS = [
  { name: 'Lien V.', stars: 5, text: 'De warmste kroeg van Oostende. Je bent er thuis voor je het weet.' },
  { name: 'Thomas D.', stars: 4, text: 'Goed bier, goed volk. Meer heb je niet nodig.' },
  { name: 'Sofie M.', stars: 5, text: 'Elke keer opnieuw het gevoel alsof je er al jaren komt.' },
  { name: 'Rik B.', stars: 4, text: 'Gezellig terras, vriendelijk personeel. Absolute aanrader.' },
];

const HOURS = [
  { day: 'Ma', time: 'Gesloten' },
  { day: 'Di', time: '16:00–01:00' },
  { day: 'Woe', time: '16:00–01:00' },
  { day: 'Do', time: '16:00–01:00' },
  { day: 'Vr', time: '15:00–02:00' },
  { day: 'Za', time: '14:00–02:00' },
  { day: 'Zo', time: '14:00–00:00' },
];

const HopDivider = () => (
  <div className="flex items-center gap-4 my-2 opacity-30">
    <div className="flex-1 h-px bg-[#C8860A]" />
    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
      <path d="M20 18 C20 18 10 12 10 6 C10 2 14 0 17 3 C18 4 19 5 20 5 C21 5 22 4 23 3 C26 0 30 2 30 6 C30 12 20 18 20 18Z" stroke="#C8860A" strokeWidth="1" fill="none"/>
      <path d="M20 5 L20 18" stroke="#C8860A" strokeWidth="1"/>
      <line x1="2" y1="10" x2="10" y2="10" stroke="#C8860A" strokeWidth="1"/>
      <line x1="30" y1="10" x2="38" y2="10" stroke="#C8860A" strokeWidth="1"/>
    </svg>
    <div className="flex-1 h-px bg-[#C8860A]" />
  </div>
);

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const today = ['Zo','Ma','Di','Woe','Do','Vr','Za'][new Date().getDay()];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[#1A1208] text-[#F5EDD8]" style={{ fontFamily: "'Lato', sans-serif" }}>
      {/* Google Fonts */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Lato:wght@300;400;700&display=swap');`}</style>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#1A1208]/95 backdrop-blur shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl italic font-bold text-[#E8C97A]">De Volksbond</a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="text-xs uppercase tracking-widest text-[#A89070] hover:text-[#E8C97A] transition-colors duration-300">{l.label}</a>
            ))}
            <a href="#contact" className="bg-[#C8860A] hover:bg-[#E8C97A] text-[#1A1208] font-bold text-xs tracking-widest uppercase py-3 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-500/30">Kom langs</a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
            <span className={`block w-6 h-0.5 bg-[#E8C97A] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#E8C97A] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#E8C97A] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#1A1208]/98 px-6 py-6 flex flex-col gap-6 border-t border-[#C8860A]/20">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-[#A89070]">{l.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-[#C8860A] text-[#1A1208] font-bold text-xs tracking-widest uppercase py-3 px-6 rounded-full text-center">Kom langs</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1920&q=85" alt="Bar sfeer" className="absolute inset-0 w-full h-full object-cover rounded-none"/>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#1A1208]/90"/>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-5xl md:text-7xl font-bold italic text-[#F5EDD8] mb-6 leading-tight">Thuis in het hart van Oostende</h1>
          <p className="text-lg md:text-xl text-[#A89070] mb-10 max-w-2xl mx-auto leading-relaxed">Bij De Volksbond hoef je geen reden te hebben om binnen te stappen — een goed glas en goed gezelschap zijn genoeg.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-[#C8860A] hover:bg-[#E8C97A] text-[#1A1208] font-bold text-sm tracking-widest uppercase py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-500/30">Kom langs</a>
            <a href="#services" className="border border-[#C8860A] text-[#E8C97A] hover:bg-[#C8860A]/10 font-semibold text-sm tracking-widest uppercase py-4 px-8 rounded-full transition-all duration-300">Bekijk onze dranken</a>
          </div>
        </div>
        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C8860A] animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-none overflow-hidden border-2 border-[#C8860A]/40">
            <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85" alt="Café sfeer" className="w-full h-96 md:h-full object-cover sepia-[.25]"/>
          </div>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm italic text-[#C8860A] tracking-wider mb-3">Wie we zijn</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8] mb-4 leading-snug">De huiskamer van Oostende</h2>
            <HopDivider />
            <p className="text-[#A89070] leading-relaxed mt-4 mb-8">De Volksbond is geen gewone kroeg. Het is de plek waar Oostende samenkomt — na het werk, na het strand, na een lange dag. Hier zijn de bieren koud, de gesprekken warm en de deuren altijd open voor wie binnenstapt.</p>
            <blockquote className="border-l-4 border-[#C8860A] pl-5 py-1">
              <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#E8C97A] italic text-lg leading-relaxed">"Het gevoel van thuiskomen in een café dat je nog nooit eerder bezocht hebt — dat is De Volksbond."</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6 bg-[#2B1F0E]/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm italic text-[#C8860A] mb-2">Wat we aanbieden</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8]">Een glas voor elk moment</h2>
            <HopDivider />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(s => (
              <div key={s.name} className="bg-[#2B1F0E] border border-[#C8860A]/20 rounded-lg p-6 hover:border-[#C8860A]/60 transition-all duration-300 shadow-md hover:-translate-y-1">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold text-[#E8C97A] mb-2">{s.name}</h3>
                <p className="text-[#A89070] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BILJART BANNER */}
      <section className="py-24 px-6 bg-[#2B1F0E] border-y border-[#C8860A]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => <div key={i} className="absolute" style={{ left: `${(i*7)%100}%`, top: `${(i*13)%100}%`, fontSize: '40px', color: '#C8860A' }}>🌾</div>)}
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm italic text-[#C8860A] mb-3">Meer dan alleen drinken</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-bold text-[#F5EDD8] mb-4">Biljart & gezelschapsspellen</h2>
          <p className="text-[#A89070] mb-8 text-lg">Een avond biljarten met vrienden, een spel kaarten bij een pint — bij De Volksbond vul je de tijd zoals jij dat wilt.</p>
          <a href="#contact" className="bg-[#C8860A] hover:bg-[#E8C97A] text-[#1A1208] font-bold text-sm tracking-widest uppercase py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-500/30">Reserveer een avond</a>
        </div>
      </section>

      {/* SFEER */}
      <section id="sfeer" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8]">De sfeer van De Volksbond</h2>
          <HopDivider />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1543007631-283050bb3e8c?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=600&q=80',
          ].map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-lg ${i === 0 ? 'col-span-2 row-span-2' : ''}`} style={{ height: i === 0 ? '340px' : '160px' }}>
              <img src={src} alt="Sfeer" className="w-full h-full object-cover sepia-[.25] hover:scale-105 transition-transform duration-500"/>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 bg-[#2B1F0E]/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-[#C8860A] text-2xl">★★★★★</span>
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#F5EDD8] text-xl font-semibold">4.4/5</span>
              <span className="text-[#A89070] text-sm">· 167 Google reviews</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8]">Wat onze gasten zeggen</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-[#2B1F0E] border border-[#C8860A]/20 rounded-lg p-8 hover:border-[#C8860A]/60 transition-all duration-300 shadow-md">
                <div className="text-[#C8860A] mb-3 text-sm">{'★'.repeat(t.stars)}</div>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#F5EDD8] italic mb-4 leading-relaxed">"{t.text}"</p>
                <p className="text-[#A89070] text-xs uppercase tracking-widest">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPENINGSUREN */}
      <section id="openingsuren" className="py-20 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8]">Openingsuren</h2>
          <HopDivider />
        </div>
        <div className="bg-[#2B1F0E] border border-[#C8860A]/20 rounded-lg p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
            {HOURS.map(h => (
              <div key={h.day} className={`text-center p-3 rounded-lg transition-all duration-300 ${h.day === today ? 'bg-[#C8860A]/20 border border-[#C8860A]' : ''}`}>
                <p className={`text-xs uppercase tracking-widest font-bold mb-1 ${h.day === today ? 'text-[#E8C97A]' : 'text-[#A89070]'}`}>{h.day}</p>
                <p className={`text-sm ${h.time === 'Gesloten' ? 'text-[#A89070]/60' : h.day === today ? 'text-[#E8C97A]' : 'text-[#F5EDD8]'}`}>{h.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 bg-[#2B1F0E]/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#F5EDD8]">Vind ons in Oostende</h2>
            <HopDivider />
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-6 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-[#C8860A] mt-1">📍</span>
                  <p className="text-[#A89070]">Kanunnik Dr. Louis Colensstraat 7<br/>8400 Oostende, België</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#C8860A]">📞</span>
                  <a href="tel:0475212204" className="text-[#E8C97A] hover:text-[#C8860A] transition-colors">0475 21 22 04</a>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden border border-[#C8860A]/20 h-64">
                <iframe
                  title="Café De Volksbond"
                  src="https://maps.google.com/maps?q=Kanunnik+Dr.+Louis+Colensstraat+7,+8400+Oostende&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
            <form onSubmit={e => { e.preventDefault(); alert('Bericht verstuurd!'); }} className="space-y-4">
              <input
                type="text" placeholder="Jouw naam"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="bg-[#2B1F0E] border border-[#A89070]/40 text-[#F5EDD8] placeholder-[#A89070] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C8860A] transition-colors duration-200 w-full"
              />
              <input
                type="email" placeholder="E-mailadres"
                value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                className="bg-[#2B1F0E] border border-[#A89070]/40 text-[#F5EDD8] placeholder-[#A89070] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C8860A] transition-colors duration-200 w-full"
              />
              <textarea
                rows={5} placeholder="Jouw bericht..."
                value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                className="bg-[#2B1F0E] border border-[#A89070]/40 text-[#F5EDD8] placeholder-[#A89070] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C8860A] transition-colors duration-200 w-full resize-none"
              />
              <button type="submit" className="w-full bg-[#C8860A] hover:bg-[#E8C97A] text-[#1A1208] font-bold text-sm tracking-widest uppercase py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-500/30">Stuur een bericht</button>
            </form>
          </div>
        </div>
        <div className="mt-16 bg-[#C8860A]/10 border-t border-b border-[#C8860A]/30 py-8 text-center">
          <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl md:text-4xl text-[#C8860A] font-semibold">Kanunnik Dr. Louis Colensstraat 7 · 8400 Oostende</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A1208] border-t border-[#C8860A]/20 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <a href="#hero" style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl italic font-bold text-[#E8C97A]">De Volksbond</a>
            <div className="flex flex-wrap gap-6 justify-center">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} className="text-xs uppercase tracking-widest text-[#A89070] hover:text-[#E8C97A] transition-colors duration-300">{l.label}</a>
              ))}
            </div>
            <div className="flex gap-4">
              {['f', 'in', '▶'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-[#C8860A]/30 flex items-center justify-center text-[#A89070] hover:border-[#C8860A] hover:text-[#E8C97A] transition-all duration-300 text-sm font-bold">{icon}</a>
              ))}
            </div>
          </div>
          <div className="border-t border-[#C8860A]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#A89070]/60">
            <span>© {new Date().getFullYear()} Café De Volksbond · Alle rechten voorbehouden</span>
            <span>Website door Studio Lokaal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}