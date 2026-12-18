import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/Button';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import Lightbox from '../components/Lightbox';
import ContactForm from '../components/ContactForm';
import siteConfig from '../config/site.config';
import { anchor, whatsappLink } from '../lib/helpers';
import { useCountUp, useInView } from '../lib/hooks';
import { bts, diferenciais, galpaoData, galpaoFeatures, galpoes, gallery, photos, video } from '../data/content';

const pad = (n) => String(n).padStart(2, '0');

const stats = [
  { value: 2, label: 'Galpões para locação' },
  { value: 1500, suffix: ' m²', label: 'Em cada galpão' },
  { value: 10, suffix: ' m', label: 'Pé-direito na área produtiva' },
  { value: 16, label: 'Terrenos Built to Suit' },
];

function Stat({ value, suffix = '', label }) {
  const [ref, inView] = useInView();
  const n = useCountUp(value, inView, 1800);
  return (
    <div ref={ref} className="px-6 py-8 md:py-10">
      <p className="text-4xl font-bold leading-none tracking-tight text-primary md:text-5xl" aria-label={`${value.toLocaleString('pt-BR')}${suffix} ${label}`}>
        <span aria-hidden="true">{n.toLocaleString('pt-BR')}{suffix}</span>
      </p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
    </div>
  );
}

function DataRows({ rows }) {
  return (
    <dl className="border-t border-primary/15">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-primary/15 py-3 text-sm">
          <dt className="text-muted">{r.label}</dt>
          <dd className="text-right font-bold text-primary">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Vídeo do hero: reproduz mudo em loop; com "reduzir movimento" fica só o pôster. */
function HeroVideo() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.pause();
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={video.src}
      poster={video.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}

/** Composição de 1.500 m²: térreo de 900 m² e duas lajes de 300 m², com cota de pé-direito. */
function Composicao() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const d = (ms) => ({ transitionDelay: inView ? `${ms}ms` : '0ms' });
  const block = `origin-bottom transition-transform duration-[900ms] ease-out ${inView ? 'scale-y-100' : 'scale-y-0'}`;
  return (
    <figure ref={ref} aria-label="Composição do galpão: térreo de 900 metros quadrados e duas lajes de 300 metros quadrados cada">
      <div className="relative ml-10 flex h-56 flex-col justify-end">
        <div className={`flex h-[26%] w-1/3 items-center justify-center bg-secondary/70 text-[0.7rem] font-bold uppercase tracking-wider text-white ${block}`} style={d(500)}>Laje 2</div>
        <div className={`mt-px flex h-[26%] w-1/3 items-center justify-center bg-secondary text-[0.7rem] font-bold uppercase tracking-wider text-white ${block}`} style={d(300)}>Laje 1</div>
        <div className={`mt-px flex h-[44%] w-full items-center justify-center bg-primary text-xs font-bold uppercase tracking-wider text-white ${block}`} style={d(100)}>Térreo</div>
        <div className={`absolute -left-8 bottom-0 flex h-[44%] items-center transition-opacity duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`} style={d(1100)} aria-hidden="true">
          <div className="relative h-full w-px bg-primary/50">
            <span className="absolute -left-1 top-0 h-px w-3 bg-primary/50" />
            <span className="absolute -left-1 bottom-0 h-px w-3 bg-primary/50" />
          </div>
          <span className="absolute -left-3 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-xs font-bold text-primary">10 m</span>
        </div>
      </div>
      <figcaption className="ml-10 mt-3 grid grid-cols-3 gap-2 text-xs text-muted">
        <span><b className="text-primary">900 m²</b> térreo</span>
        <span><b className="text-primary">300 m²</b> laje 1</span>
        <span><b className="text-primary">300 m²</b> laje 2</span>
      </figcaption>
    </figure>
  );
}

/** 16 terrenos que se preenchem em sequência ao entrar na tela. */
function LotsGrid() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <ul ref={ref} className="grid grid-cols-8 gap-1.5" aria-label={`${bts.lots} terrenos disponíveis`}>
      {Array.from({ length: bts.lots }, (_, i) => (
        <li
          key={i}
          style={{ transitionDelay: inView ? `${i * 60}ms` : '0ms' }}
          className={`flex aspect-square cursor-default items-center justify-center border text-xs font-bold transition-all duration-500 hover:!bg-white ${
            inView ? 'border-sand bg-sand text-primary' : 'border-sand/25 bg-transparent text-transparent'
          }`}
        >
          {pad(i + 1)}
        </li>
      ))}
    </ul>
  );
}

function Heading({ eyebrow, id, title, text, className = '' }) {
  return (
    <Reveal className={className}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="text-h2">{title}</h2>
      {text && <p className="mt-4 max-w-xl text-lead text-muted [.on-dark_&]:text-sand/80">{text}</p>}
    </Reveal>
  );
}

/** Foto com revelação por máscara e zoom suave. */
function Photo({ src, alt, className = '', children }) {
  return (
    <div className={`group relative overflow-hidden bg-paper ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
      {children}
    </div>
  );
}

export default function Home() {
  const { hero } = siteConfig.copy;
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <Seo
        description="Galpões prontos para locação de 1.500 m² e 16 terrenos para projetos Built to Suit, dentro de um parque tecnológico."
        path="/"
      />

      {/* 1. Hero: texto à esquerda, vídeo do empreendimento à direita */}
      <section className="on-dark relative bg-dark" aria-labelledby="hero-title">
        <div className="grid min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 order-2 flex flex-col justify-center px-5 pb-16 pt-14 sm:px-8 lg:order-1 lg:pb-24 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-16 lg:pt-32">
            <span className="eyebrow fade-up" style={{ '--d': '100ms' }}>{siteConfig.region}</span>
            <h1 id="hero-title" className="max-w-3xl text-display">
              <span className="mask"><span style={{ '--d': '200ms' }}>O espaço ideal</span></span>
              <span className="mask"><span style={{ '--d': '300ms' }}>para sua empresa</span></span>
              <span className="mask"><span style={{ '--d': '400ms' }}>crescer.</span></span>
            </h1>
            <p className="fade-up mt-8 max-w-lg text-lead text-sand/85" style={{ '--d': '650ms' }}>{hero.subtitle}</p>
            <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ '--d': '800ms' }}>
              <Button href={anchor('contato')} variant="light">
                Conheça as oportunidades <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button href={whatsappLink()} variant="outlineLight"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</Button>
            </div>
          </div>

          <div className="slide-in relative order-1 min-h-[62svh] bg-primary lg:order-2 lg:min-h-0" style={{ '--d': '150ms' }}>
            <HeroVideo />
            <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-transparent to-dark/40 lg:bg-gradient-to-r lg:from-dark/50 lg:via-transparent lg:to-transparent" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="border-b border-primary/10 bg-white" aria-label="O empreendimento em números">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => <li key={s.label} className="border-b border-r border-primary/10 even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"><Stat {...s} /></li>)}
        </ul>
      </section>

      {/* 2. Galpões para locação */}
      <section id="galpoes" className="section" aria-labelledby="galpoes-title">
        <div className="container-page">
          <div className="mb-14 grid items-end gap-6 lg:grid-cols-2">
            <Heading eyebrow="Locação" id="galpoes-title" title="Galpões disponíveis para locação" />
            <Reveal delay={100}>
              <p className="max-w-lg text-lead text-muted lg:ml-auto">
                Dois galpões de 1.500 m² cada, com área produtiva, escritórios e infraestrutura no mesmo prédio.
              </p>
            </Reveal>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Photo src={photos.fachada1} alt="Fachada dos galpões em concreto aparente sob céu azul" className="aspect-[4/5]">
                <span className="status-tag absolute left-0 top-0">Locação</span>
              </Photo>
            </Reveal>
            <div>
              <Composicao />
              <ul className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {galpaoFeatures.map((f, i) => (
                  <Reveal as="li" key={f.title} delay={(i % 2) * 80} className="group flex gap-4 border-t border-primary/15 pt-5">
                    <span className="mt-0.5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"><Icon name={f.icon} size={24} /></span>
                    <div>
                      <h3 className="text-base">{f.title}</h3>
                      <p className="mt-1 text-sm text-muted">{f.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>

          <ul className="mt-20 grid gap-8 md:grid-cols-2">
            {galpoes.map((g, i) => (
              <Reveal as="li" key={g.name} delay={i * 100}>
                <article className="group h-full border border-primary/15 bg-white transition duration-500 hover:border-primary">
                  <Photo src={g.image} alt={g.alt} className="aspect-[16/10]">
                    <span className="status-tag absolute left-0 top-0">{g.status}</span>
                  </Photo>
                  <div className="p-7">
                    <h3 className="text-h3">{g.name}</h3>
                    <div className="mt-4"><DataRows rows={galpaoData} /></div>
                    <Button href={whatsappLink(siteConfig.whatsappMessages.galpoes)} variant="secondary" className="mt-6 w-full">
                      Solicitar informações <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-8 border border-dashed border-primary/25 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="font-bold text-primary">Plantas e informações técnicas</p>
              <p className="mt-1 text-sm text-muted">Material técnico por galpão em breve. Solicite o que precisar pelo formulário.</p>
            </div>
            <Button href={anchor('contato')} variant="secondary" className="mt-4 sm:mt-0">Solicitar material</Button>
          </Reveal>
        </div>
      </section>

      {/* 3. Built to Suit */}
      <section id="built-to-suit" className="on-dark section bg-dark" aria-labelledby="bts-title">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <Photo src={photos.letreiro2} alt="Fachada com a identificação Caragi Empreendimentos" className="aspect-[4/5] lg:aspect-[3/4]">
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/85 to-transparent p-6 pt-24">
                <p className="text-5xl font-bold leading-none text-white">{bts.lots}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-sand/85">terrenos disponíveis</p>
              </div>
            </Photo>
          </Reveal>

          <div>
            <Heading eyebrow="Built to Suit" id="bts-title" title={bts.title} text={bts.text} />
            <Reveal delay={80}>
              <p className="mt-8 border-l-2 border-sand/60 pl-5 text-lg font-medium leading-relaxed text-sand">{bts.concept}</p>
            </Reveal>
            <Reveal delay={120} className="mt-10 max-w-md"><LotsGrid /></Reveal>
            <ol className="mt-12 grid gap-px bg-sand/15 sm:grid-cols-3">
              {bts.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 100} className="bg-dark p-5 sm:first:pl-0 sm:last:pr-0">
                  <span className="text-sm font-bold text-accent-light">{pad(i + 1)}</span>
                  <h3 className="mt-3 text-base">{s.title}</h3>
                  <p className="mt-2 text-sm text-sand/75">{s.text}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={150}>
              <Button href={whatsappLink(siteConfig.whatsappMessages.bts)} variant="light" className="mt-10">
                <MessageCircle size={18} aria-hidden="true" /> Conversar sobre um projeto
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Diferenciais */}
      <section id="diferenciais" className="section" aria-labelledby="dif-title">
        <div className="container-page">
          <Heading eyebrow="Diferenciais do empreendimento" id="dif-title" title="Um endereço pensado para a operação crescer" className="mb-14 max-w-2xl" />
          <ul className="grid border-l border-t border-primary/15 sm:grid-cols-2 lg:grid-cols-3">
            {diferenciais.map((d, i) => (
              <Reveal as="li" key={d.title} delay={(i % 3) * 80} className="group relative border-b border-r border-primary/15 p-8 transition-colors duration-500 hover:bg-white md:p-10">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.16em] text-muted">{pad(i + 1)}</span>
                <span className="mt-6 flex h-12 w-12 items-center justify-center border border-primary/25 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"><Icon name={d.icon} size={22} /></span>
                <h3 className="mt-6 text-h3">{d.title}</h3>
                <p className="mt-2 text-muted">{d.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Galeria */}
      <section id="galeria" className="section bg-paper/60" aria-labelledby="galeria-title">
        <div className="container-page">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Galeria" id="galeria-title" title="O empreendimento por dentro e por fora" text="Clique em uma foto para ampliar." />
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal as="li" key={g.title} delay={(i % 4) * 70}>
                <button type="button" onClick={() => setLightbox(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Ampliar foto: ${g.title}`}>
                  <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-dark/80 to-transparent p-4 pt-12 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {g.title} <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
          <Reveal className="on-dark mt-3 flex items-center gap-6 bg-primary p-7">
            <svg viewBox="0 0 100 100" className="spin-slow h-16 w-16 shrink-0 text-sand" aria-hidden="true">
              {[0, 60, 120].map((r) => <ellipse key={r} cx="50" cy="50" rx="46" ry="18" fill="none" stroke="currentColor" strokeWidth="2" transform={`rotate(${r} 50 50)`} />)}
            </svg>
            <div>
              <span className="status-tag !bg-white !text-primary">Em breve</span>
              <h3 className="mt-2 text-h3">Tour virtual 360°</h3>
              <p className="mt-1 text-sm text-sand/80">Visite os galpões sem sair da sua empresa.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <Lightbox images={gallery.map((g) => ({ src: g.src, alt: g.alt }))} index={lightbox} onChange={setLightbox} />

      {/* 6. Formulário de interesse */}
      <section id="contato" className="section" aria-labelledby="contato-title">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <Heading
              eyebrow="Contato"
              id="contato-title"
              title="Conheça as oportunidades"
              text="Informe o tipo de interesse e a nossa equipe retorna com os detalhes do galpão ou do terreno."
            />
            <Reveal delay={100}>
              <ul className="mt-8 space-y-3">
                {['Galpão pronto para locação', 'Terreno para projeto Built to Suit'].map((t) => (
                  <li key={t} className="flex gap-3 text-ink"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />{t}</li>
                ))}
              </ul>
              <Photo src={photos.letreiro3} alt="Fachada com a identificação Caragi Empreendimentos" className="mt-10 hidden aspect-[16/10] lg:block" />
              <p className="mt-8 text-sm text-muted">
                Seus dados são usados apenas para retorno deste contato. Saiba mais na{' '}
                <Link to="/politica-de-privacidade" className="font-bold text-primary underline">Política de Privacidade</Link>.
              </p>
            </Reveal>
          </div>
          <Reveal delay={100}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
