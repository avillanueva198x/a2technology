import { useEffect } from "react";
import { Link } from "react-router";
import {
  ClipboardList,
  Shuffle,
  CalendarClock,
  Timer,
  Gavel,
  Wallet,
  IdCard,
  Globe,
  Trophy,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola A2 Technology, quiero una demo de Haytay para mi campeonato."
);
const WHATSAPP_URL = `https://wa.me/51931871964?text=${WHATSAPP_MESSAGE}`;

const FUNCIONES = [
  {
    icon: ClipboardList,
    name: "Inscripción de equipos",
    text: "Inscripción en línea desde el celular. Con un enlace privado, cada delegado completa la lista de sus jugadores sin crear cuenta.",
  },
  {
    icon: Shuffle,
    name: "Sorteo y fixture",
    text: "Sortea grupos, genera el calendario y arma las llaves eliminatorias.",
  },
  {
    icon: CalendarClock,
    name: "Horarios y canchas",
    text: "Programa cada partido en su cancha y hora, con aviso de choques.",
  },
  {
    icon: Timer,
    name: "Mesa de control",
    text: "Anota goles, tarjetas y W.O. junto a la cancha e imprime la planilla del partido.",
  },
  {
    icon: Gavel,
    name: "Disciplina y reclamos",
    text: "Lleva las sanciones de los jugadores y registra cada reclamo con su respuesta.",
  },
  {
    icon: Wallet,
    name: "Pagos de inscripción",
    text: "Controla cuánto debe cada equipo, revisa los comprobantes enviados e imprime la liquidación.",
  },
  {
    icon: IdCard,
    name: "Carnés con QR",
    text: "Imprime el carné de cada jugador con un código QR para verificarlo en la cancha.",
  },
  {
    icon: Globe,
    name: "Página del campeonato",
    text: "Partidos, posiciones, goleadores, noticias y auspiciadores, para compartir por WhatsApp sin que el público inicie sesión.",
  },
];

const PLAN_ITEMS = [
  "Equipos, jugadores y fixture",
  "Resultados y tabla de posiciones",
  "Página pública del campeonato",
  "Acompañamiento de A2 para comenzar",
];

const FAQS = [
  {
    q: "¿Para qué campeonatos sirve?",
    a: "Para campeonatos amateur de promociones, colegios, universidades, municipalidades y clubes. Cuéntanos tu deporte y formato y lo revisamos en la demo.",
  },
  {
    q: "¿Los delegados necesitan crear una cuenta?",
    a: "Para completar la lista de sus jugadores no: basta el enlace privado que les envía el organizador.",
  },
  {
    q: "¿Haytay cobra las inscripciones en línea?",
    a: "No procesa pagos. Tus equipos pagan por Yape, Plin, transferencia o efectivo, y en Haytay queda el registro y el control de lo que falta.",
  },
  {
    q: "¿El público necesita instalar algo para ver los resultados?",
    a: "No. La página del campeonato se abre desde el navegador del celular, con el enlace que compartes.",
  },
  {
    q: "¿Se puede imprimir la planilla del partido?",
    a: "Sí, además de los carnés y la liquidación de pagos.",
  },
  {
    q: "¿Qué soporte tengo?",
    a: "WhatsApp directo con quien construyó el sistema, con respuesta el mismo día hábil. No es soporte 24/7.",
  },
];

const Haytay = () => {
  useEffect(() => {
    document.title = "Haytay Sys | Software para campeonatos deportivos";
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="section-padding pt-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-a2tech-teal/5 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <Badge variant="secondary" className="bg-a2tech-teal/10 text-a2tech-teal border-a2tech-teal/30 font-mono mb-4">
            Haytay Sys
          </Badge>
          <h1 className="section-title">
            Tu campeonato ordenado, desde la inscripción hasta la tabla final.
          </h1>
          <p className="section-subtitle">
            Sistema web para organizar campeonatos deportivos: equipos,
            partidos, resultados y pagos en un solo lugar, en un sistema que
            creamos y atendemos nosotros mismos.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-a2tech-teal hover:bg-a2tech-teal/90 text-a2tech-dark font-semibold text-sm h-11 px-6 shadow-[0_0_20px_rgba(47,224,199,0.3)] transition-all"
            >
              Pedir una demo de 15 minutos
            </a>
            <a
              href="#planes"
              className="inline-flex items-center gap-2 rounded-xl bg-a2tech-surface border border-border hover:border-a2tech-teal/50 text-foreground font-semibold text-sm h-11 px-6 transition-all"
            >
              Ver planes
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* FUNCIONES */}
      <section className="section-padding bg-a2tech-surface/30 border-y border-border/50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="section-title">Todo lo que Haytay hace por tu campeonato</h2>
            <p className="section-subtitle mb-0">
              Pensado para comités de promociones, colegios, universidades,
              municipalidades y clubes que hoy se organizan con Excel,
              formularios y grupos de WhatsApp.
            </p>
          </div>
          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FUNCIONES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.name}
                  className="rounded-2xl bg-background border border-border p-5 flex flex-col gap-3"
                >
                  <div className="p-2 rounded-lg bg-a2tech-teal/10 border border-a2tech-teal/20 w-fit">
                    <Icon className="h-5 w-5 text-a2tech-teal" />
                  </div>
                  <h3 className="font-display font-semibold text-white">{f.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
                </div>
              );
            })}
          </Reveal>
          <p className="text-center text-xs text-muted-foreground mt-8 max-w-2xl mx-auto">
            Designa árbitros a cada partido y da a cada persona solo los
            permisos que necesita. Las funciones disponibles dependen del plan.
          </p>
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="section-title">Planes</h2>
            <p className="section-subtitle mb-0">
              El plan se define según el tamaño de tu campeonato.
            </p>
          </div>
          <Reveal className="max-w-md mx-auto">
            <div className="rounded-2xl bg-a2tech-surface border border-border p-6">
              <div className="font-display text-xl text-white mb-2">Para tu campeonato</div>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                {PLAN_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="text-center mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-a2tech-teal hover:bg-a2tech-teal/90 text-a2tech-dark font-semibold text-sm h-11 px-6 shadow-[0_0_20px_rgba(47,224,199,0.3)] transition-all"
            >
              Consultar por WhatsApp
            </a>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            El alta incluye la configuración de tu campeonato, usuarios y
            permisos, y una capacitación remota.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-a2tech-surface/30 border-y border-border/50">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="section-title">Preguntas frecuentes</h2>
          </div>
          <Reveal>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`}>
                  <AccordionTrigger className="text-left text-sm font-semibold text-white">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-2xl text-center">
          <h2 className="section-title">
            Te muestro Haytay con tu campeonato en 15 minutos.
          </h2>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-a2tech-teal hover:bg-a2tech-teal/90 text-a2tech-dark font-semibold text-sm h-11 px-6 shadow-[0_0_20px_rgba(47,224,199,0.3)] transition-all"
          >
            <Trophy className="h-4 w-4" />
            Pedir una demo por WhatsApp
          </a>
          <p className="text-xs text-muted-foreground mt-2.5">
            <Link to="/privacidad" className="inline-flex min-h-11 items-center hover:text-a2tech-teal transition-colors">
              Política de Privacidad
            </Link>
            {" · "}
            <Link to="/terminos" className="inline-flex min-h-11 items-center hover:text-a2tech-teal transition-colors">
              Términos y Condiciones
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Haytay;
