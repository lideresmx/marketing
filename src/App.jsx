import React, { useState } from 'react'

const phone = '529511729304'
const navItems = [['Inicio', '#inicio'], ['Servicios', '#servicios'], ['Portafolio', '#portafolio'], ['Acerca de', '#acerca'], ['Contacto', '#contacto']]

const services = [
  { icon: 'fa-bullseye', title: 'Marca y posicionamiento', desc: 'Construimos una identidad clara y una propuesta que ayude a tu negocio a distinguirse y comunicar lo que lo hace valioso.' },
  { icon: 'fa-hashtag', title: 'Redes sociales', desc: 'Planeamos y administramos la presencia de tu marca con publicaciones, historias y una comunicación constante.' },
  { icon: 'fa-photo-film', title: 'Contenido y diseño', desc: 'Creamos piezas gráficas y videos cortos que presentan tus servicios de forma atractiva, clara y profesional.' },
  { icon: 'fa-bullhorn', title: 'Publicidad digital', desc: 'Preparamos campañas en plataformas digitales, damos seguimiento y presentamos resultados para tomar mejores decisiones.' },
  { icon: 'fa-chart-line', title: 'Captación y consultoría', desc: 'Revisamos tu presencia digital, identificamos oportunidades y facilitamos el contacto con personas interesadas.' },
  { icon: 'fa-laptop-code', title: 'Páginas web', desc: 'Diseñamos sitios adaptables a celulares y computadoras, con información organizada, formularios y acceso directo a WhatsApp.' },
]

const projects = [
  { tag: 'Gastronomía', title: 'Menú digital para restaurante', desc: 'Una experiencia sencilla para consultar platillos, precios y realizar pedidos.', img: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1000', href: 'https://menu-rho-lyart.vercel.app/' },
  { tag: 'Hospitalidad', title: 'Página web para hotel', desc: 'Presentación de habitaciones, instalaciones y medios de reservación.', img: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1000', href: 'https://hotelsantodomingo.com.mx/' },
  { tag: 'Salud dental', title: 'Tienda virtual para clínica odontológica', desc: 'Catálogo de servicios y productos con navegación clara y contacto directo.', img: 'https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { tag: 'Salud', title: 'Página web para médicos', desc: 'Perfil profesional, información de consulta y solicitud de citas.', img: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { tag: 'Odontología', title: 'Página web para odontólogo', desc: 'Una presencia digital profesional para comunicar tratamientos y ubicación.', img: 'https://images.pexels.com/photos/19976580/pexels-photo-19976580.jpeg?auto=compress&cs=tinysrgb&w=1000'.replace('photos/ dentist-chair/', 'photos/') },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', business: '', service: 'Redes sociales y contenido', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const sendWhatsApp = (e) => {
    e.preventDefault()
    const message = `Hola, quiero solicitar una cotización.\nNombre: ${form.name}\nNegocio: ${form.business || 'No especificado'}\nServicio de interés: ${form.service}\nDetalles: ${form.message || 'Me gustaría recibir información.'}`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <div className="min-h-screen overflow-hidden bg-white text-slate-700">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#inicio" aria-label="LMDi Marketing Digital, inicio" className="flex items-center">
          <img src="/logo.webp" alt="LMDi Marketing Digital" className="h-12 w-auto max-w-[190px] object-contain" />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {navItems.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
        </nav>
        <a href="#contacto" className="hidden rounded-full bg-navy px-6 py-3 text-sm font-bold text-white shadow-lg shadow-navy/15 transition hover:-translate-y-0.5 hover:bg-blue lg:inline-flex">Cotizar <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-xs" /></a>
        <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`} /></button>
      </div>
      {menuOpen && <nav className="mobile-menu px-5 pb-5 lg:hidden" aria-label="Navegación móvil">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="mobile-cta" href="#contacto" onClick={() => setMenuOpen(false)}>Cotizar <i className="fa-solid fa-arrow-right ml-2" /></a></nav>}
    </header>

    <main>
      <section id="inicio" className="hero-section relative flex min-h-[760px] items-center pt-24">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-blue"><span className="h-2 w-2 rounded-full bg-cyan" /> Marketing con dirección y propósito</div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-6xl lg:text-[68px]">Tu marca merece <span className="gradient-text">destacar.</span><br />Hagamos que suceda.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">Estrategia, creatividad y tecnología para que tu negocio comunique mejor, se diferencie y conecte con más personas.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#contacto" className="primary-btn">Quiero impulsar mi negocio <i className="fa-solid fa-arrow-right ml-3" /></a><a href="#servicios" className="secondary-btn">Conoce nuestros servicios</a></div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200/80 pt-7 text-sm text-slate-500"><span><i className="fa-solid fa-location-dot mr-2 text-cyan" /> Oaxaca, México</span><span><i className="fa-solid fa-lightbulb mr-2 text-cyan" /> Ideas con estrategia</span><span><i className="fa-solid fa-chart-simple mr-2 text-cyan" /> Enfoque en resultados</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="hero-image-wrap"><img src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Equipo creativo trabajando en una estrategia de marketing" className="h-[440px] w-full object-cover sm:h-[520px]" /><div className="image-overlay" /></div>
            <div className="floating-card floating-top"><span className="icon-circle"><i className="fa-solid fa-bolt" /></span><div><strong>Ideas que conectan</strong><small>Creatividad + estrategia</small></div></div>
            <div className="floating-card floating-bottom"><div className="flex -space-x-2"><span className="mini-dot bg-cyan" /><span className="mini-dot bg-blue" /><span className="mini-dot bg-navy" /></div><div><strong>Tu negocio, en movimiento</strong><small>Presencia digital con intención</small></div></div>
            <div className="decorative-ring" />
          </div>
        </div>
      </section>

      <section id="servicios" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="section-heading"><span className="eyebrow">Lo que hacemos</span><h2>Soluciones digitales para <span className="gradient-text">hacer crecer tu marca.</span></h2><p>Integramos los elementos que tu negocio necesita para comunicar con claridad y construir una presencia digital consistente.</p></div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((s, i) => <article className="service-card" key={s.title}><div className="service-icon"><i className={`fa-solid ${s.icon}`} /></div><span className="service-number">0{i + 1}</span><h3>{s.title}</h3><p>{s.desc}</p><a href="#contacto" className="text-link">Solicitar información <i className="fa-solid fa-arrow-right ml-2" /></a></article>)}</div>
        </div>
      </section>

      <section id="portafolio" className="section-pad portfolio-bg">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="section-heading"><span className="eyebrow">Ideas en acción</span><h2>Proyectos que dan forma <span className="gradient-text">a nuevas experiencias.</span></h2><p>Una muestra de soluciones digitales que podemos desarrollar para distintos tipos de negocio.</p></div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p, i) => <article className="project-card" key={p.title}><div className="project-image"><img src={p.img} alt={p.title} loading="lazy" /><span className="project-index">0{i + 1}</span></div><div className="p-6"><span className="project-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p>{p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-link">Ver proyecto <i className="fa-solid fa-arrow-up-right-from-square ml-2" /></a> : <a href="#contacto" className="text-link">Quiero un proyecto así <i className="fa-solid fa-arrow-right ml-2" /></a>}</div></article>)}</div>
          <p className="mt-7 text-center text-xs text-slate-500">Ideas que conectan, estrategias que transforman.</p>
        </div>
      </section>

      <section id="acerca" className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div className="about-visual"><img src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Profesionales colaborando en una reunión" loading="lazy" /><div className="about-stamp"><i className="fa-solid fa-compass" /><span>Estrategia<br />con propósito</span></div></div>
          <div><span className="eyebrow">Conócenos</span><h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-navy sm:text-5xl">No se trata solo de estar en internet. <span className="gradient-text">Se trata de conectar.</span></h2><p className="mt-6 leading-8 text-slate-600">En LMXDi creemos que cada negocio tiene algo valioso que comunicar. Nuestro trabajo es ayudarte a expresarlo con claridad, construir una marca confiable y acercarte a las personas que necesitan conocer tus servicios.</p><div className="mt-8 space-y-5">{[['Responsabilidad','Comunicamos con información comprobable y respetamos las reglas aplicables.'],['Confianza','Cuidamos la información de nuestros clientes y de las personas que se ponen en contacto.'],['Claridad','Explicamos alcances, precios, tiempos y resultados sin promesas engañosas.'],['Servicio y calidad','Escuchamos, damos seguimiento y revisamos cada entrega para mejorar su utilidad.'],['Ética','No exageramos beneficios ni presentamos resultados que no estén demostrados.']].map(([t,d]) => <div className="value-row" key={t}><span><i className="fa-solid fa-check" /></span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div>
        </div>
      </section>

      <section className="cta-band"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-14 md:flex-row md:items-center lg:px-8"><div><span className="text-xs font-bold uppercase tracking-[.2em] text-ice">El siguiente paso empieza aquí</span><h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl">Hablemos de lo que tu negocio puede lograr.</h2></div><a href="#contacto" className="cta-white">Solicitar cotización <i className="fa-solid fa-arrow-right ml-3" /></a></div></section>

      <section id="contacto" className="section-pad contact-bg">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="section-heading"><span className="eyebrow">Contacto</span><h2>Cuéntanos tu idea. <span className="gradient-text">Nosotros te escuchamos.</span></h2><p>Comparte lo que necesitas y continuaremos la conversación por WhatsApp.</p></div>
          <div className="mt-14 grid overflow-hidden rounded-[28px] bg-white shadow-xl shadow-navy/5 lg:grid-cols-[.85fr_1.15fr]">
            <div className="contact-info"><span className="text-xs font-bold uppercase tracking-[.2em] text-ice">Estamos para ayudarte</span><h3>Conectemos y hagamos crecer tu proyecto.</h3><p>Recibe atención directa para conocer tus necesidades y preparar una propuesta de acuerdo con el alcance de tu negocio.</p><div className="mt-10 space-y-6"><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="contact-detail"><span><i className="fa-brands fa-whatsapp" /></span><div><small>WhatsApp</small><strong>951 172 9304</strong></div></a><div className="contact-detail"><span><i className="fa-solid fa-location-dot" /></span><div><small>Ubicación</small><strong>Oaxaca de Juárez, Oaxaca, México</strong></div></div><div className="contact-detail"><span><i className="fa-regular fa-clock" /></span><div><small>Atención</small><strong>Con cita y por medios digitales</strong></div></div></div><div className="mt-12 flex gap-3"><a className="social-link" href="https://www.facebook.com/impulsanegocios" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a><a className="social-link" href="https://www.instagram.com/pixel.metrica/" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a><a className="social-link" href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok"><i className="fa-brands fa-tiktok" /></a></div></div>
            <div className="p-7 sm:p-10 lg:p-12"><h3 className="font-display text-2xl font-extrabold text-navy">Solicita una cotización</h3><p className="mt-2 text-sm text-slate-500">Completa los datos y se abrirá WhatsApp con tu mensaje listo para enviar.</p><form onSubmit={sendWhatsApp} className="mt-8 space-y-5"><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Nombre *<input required name="name" value={form.name} onChange={update} placeholder="¿Cómo te llamas?" className="form-field" /></label><label className="field-label">Nombre del negocio<input name="business" value={form.business} onChange={update} placeholder="Nombre de tu empresa" className="form-field" /></label></div><label className="field-label">Servicio que te interesa *<select required name="service" value={form.service} onChange={update} className="form-field"><option>Redes sociales y contenido</option><option>Marca y posicionamiento</option><option>Publicidad digital</option><option>Captación y consultoría</option><option>Página web</option><option>Tienda virtual o menú digital</option><option>Solución integral</option></select></label><label className="field-label">Cuéntanos un poco más<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="¿Qué necesitas lograr?" className="form-field resize-none" /></label><p className="text-xs leading-5 text-slate-500">No compartas expedientes, diagnósticos ni información de salud de pacientes. Consulta nuestro <a className="font-semibold text-blue underline" href="/legal/aviso-de-privacidad.html" target="_blank" rel="noreferrer">Aviso de Privacidad</a> para conocer cómo se tratarán tus datos.</p><label className="flex items-start gap-3 text-xs leading-5 text-slate-600"><input required type="checkbox" className="mt-1 accent-blue" /> <span>He leído el Aviso de Privacidad y autorizo el uso de mis datos para atender esta solicitud de cotización.</span></label><button type="submit" className="primary-btn w-full justify-center">Enviar mensaje <i className="fa-brands fa-whatsapp ml-2 text-lg" /></button></form></div>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8"><div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-3"><div><a href="#inicio"><img src="/logo_2.png" alt="LMDi Marketing Digital" className="h-14 w-auto max-w-[220px] object-contain" /></a><p className="mt-5 max-w-xs text-sm leading-5 text-white/65">Estrategia, creatividad y tecnología para conectar marcas con personas.</p></div><div><h3 className="footer-title">Enlaces</h3><div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">{navItems.map(([t,h]) => <a className="footer-link" href={h} key={h}>{t}</a>)}</div></div><div><h3 className="footer-title">Legal</h3><div className="mt-5 space-y-3"><a className="footer-link" href="/legal/aviso-de-privacidad.html">Aviso de privacidad</a><a className="footer-link" href="/legal/politica-de-ventas.html">Política de ventas</a><a className="footer-link" href="/legal/terminos-y-condiciones.html">Términos y condiciones</a><a className="footer-link" href="/legal/politica-de-cookies.html">Manejo de cookies</a></div></div></div><div className="pt-7 text-center text-xs tracking-wide text-white/55">© 2026 LMDi Marketing Digital. Todos los derechos reservados.</div></div></footer>
    <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero información sobre sus servicios de marketing digital.')}`} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp" className="whatsapp-float"><i className="fa-brands fa-whatsapp" /></a>
  </div>
}

export default App
