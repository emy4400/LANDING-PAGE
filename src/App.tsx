import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  Globe2,
  Menu,
  MessageCircle,
  MessageSquareText,
  Minus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Ticket,
  Users,
  Wrench,
  X,
} from 'lucide-react';

const videoUrl =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4';

const discordInvite = 'https://discord.com/invite/XtMMfb5CRf';
const productName = 'BYLYXZ Shop Bot';
const basePrice = 50;
const extraPrice = 5;
const rates = {
  EUR: 1,
  USD: 1.1576,
  MXN: 19.75,
};

type Language = 'es' | 'en';
type Currency = 'EUR' | 'USD' | 'MXN';

function formatPrice(amount: number, currency: Currency) {
  const converted = amount * rates[currency];

  if (currency === 'EUR') return `${Math.round(converted)}€`;
  if (currency === 'USD') return `$${Math.round(converted)}`;
  return `MX$${Math.round(converted)}`;
}

function ShinyText({
  children,
  className = '',
}: {
  children: string;
  className?: string;
}) {
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(100deg, #ef4444 0%, #ef4444 38%, #ffffff 50%, #ef4444 62%, #ef4444 100%)',
        backgroundSize: '220% 100%',
        WebkitTextFillColor: 'transparent',
      }}
      animate={{ backgroundPosition: ['180% 0%', '-80% 0%'] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
    >
      {children}
    </motion.span>
  );
}

const content = {
  es: {
    nav: ['Inicio', 'Funciones', 'Demo', 'Incluye', 'FAQ'],
    cart: 'Carrito',
    topLeft:
      'Un bot completo de BYLYXZ Shop para tiendas de Discord que organiza soporte, ventas, reseñas, sorteos, moderación y automatización desde una experiencia profesional.',
    topRight: 'Paquete completo desde {price}, con extras opcionales para adaptar la entrega a cada cliente.',
    heroBadge: 'Bot avanzado para tiendas de Discord',
    heroLine1: 'Controla tu',
    heroLine2: 'tienda Discord.',
    heroText:
      'Tickets, sorteos, reseñas, sugerencias, autoroles, moderación, bienvenida, estadísticas y embeds listos para que tu comunidad se vea ordenada y profesional.',
    heroPrimary: 'Ver paquete',
    heroSecondary: 'Ver demo visual',
    functionsLabel: 'Funciones',
    functionsTitle: 'Todo lo necesario para operar una tienda dentro de Discord.',
    functionsText:
      'Un solo paquete completo, sin planes confusos. Los extras se agregan solo si el cliente los necesita.',
    demoLabel: 'Demo',
    demoTitle: 'Una experiencia que se ve lista desde el primer día.',
    demoText:
      'Paneles con botones, mensajes claros, controles para staff y comandos pensados para ventas, soporte y comunidad.',
    ticketText:
      'Abre un ticket para compra, garantía o soporte. Nuestro equipo revisará tu caso y te atenderá de forma privada.',
    ticketButtons: ['Comprar', 'Garantía', 'Soporte'],
    includesLabel: 'Incluye',
    includesTitle: 'Paquete completo por {price}.',
    includesText:
      'El hosting se maneja como servicio administrado trimestral. El precio queda pendiente y se confirma por Discord según la necesidad del cliente.',
    faqLabel: 'FAQ',
    contactLabel: 'Compra',
    contactTitle: 'Arma tu pedido desde el carrito.',
    contactText:
      'El bot queda seleccionado por defecto. Puedes añadir instalación, personalización o nuevas funciones. El hosting trimestral se confirma por Discord.',
    openCart: 'Abrir carrito',
    cartTitle: productName,
    baseName: 'Bot completo',
    baseDescription: 'Paquete base con todos los sistemas principales incluidos.',
    extrasLabel: 'Extras',
    hostingName: 'Hosting trimestral',
    hostingDescription: 'Servicio administrado por trimestre. Precio pendiente y confirmado por Discord antes del pago.',
    pending: 'Pendiente',
    selectedExtras: 'Extras seleccionados',
    estimatedTotal: 'Total estimado',
    checkoutNote:
      'El total es una estimación. La compra se confirma por Discord antes del pago para revisar hosting trimestral, instalación y personalización.',
    ratesNote:
      'Conversión aproximada usada hoy: 1 EUR = 1.1576 USD = 19.75 MXN. El cobro final se confirma por Discord.',
    continueDiscord: 'Continuar en Discord',
    copySummary: 'Copiar resumen del pedido',
    copied: 'Resumen copiado',
    language: 'Idioma',
    currency: 'Moneda',
    none: 'Ninguno',
  },
  en: {
    nav: ['Home', 'Features', 'Demo', 'Included', 'FAQ'],
    cart: 'Cart',
    topLeft:
      'A complete BYLYXZ Shop bot for Discord stores with support, sales, reviews, giveaways, moderation and automation through a professional customer experience.',
    topRight: 'Complete package from {price}, with optional extras to adapt delivery for each client.',
    heroBadge: 'Advanced bot for Discord stores',
    heroLine1: 'Run your',
    heroLine2: 'Discord store.',
    heroText:
      'Tickets, giveaways, reviews, suggestions, autoroles, moderation, welcomes, stats and embeds built to keep your community organized and professional.',
    heroPrimary: 'View package',
    heroSecondary: 'View visual demo',
    functionsLabel: 'Features',
    functionsTitle: 'Everything needed to operate a store inside Discord.',
    functionsText: 'One complete package with no confusing plans. Extras are added only when the client needs them.',
    demoLabel: 'Demo',
    demoTitle: 'An experience that looks ready from day one.',
    demoText: 'Panels with buttons, clear messages, staff controls and commands designed for sales, support and community.',
    ticketText: 'Open a ticket for purchase, warranty or support. The team will review your case privately.',
    ticketButtons: ['Buy', 'Warranty', 'Support'],
    includesLabel: 'Included',
    includesTitle: 'Complete package for {price}.',
    includesText:
      'Hosting is handled as quarterly managed service. Pricing is pending and confirmed on Discord based on the client needs.',
    faqLabel: 'FAQ',
    contactLabel: 'Purchase',
    contactTitle: 'Build your order from the cart.',
    contactText:
      'The bot is selected by default. You can add installation, customization or new features. Quarterly hosting is confirmed on Discord.',
    openCart: 'Open cart',
    cartTitle: productName,
    baseName: 'Complete bot',
    baseDescription: 'Base package with all main systems included.',
    extrasLabel: 'Extras',
    hostingName: 'Quarterly hosting',
    hostingDescription: 'Quarterly managed service. Price pending and confirmed on Discord before payment.',
    pending: 'Pending',
    selectedExtras: 'Selected extras',
    estimatedTotal: 'Estimated total',
    checkoutNote:
      'The total is an estimate. Purchase is confirmed on Discord before payment to review quarterly hosting, installation and customization.',
    ratesNote:
      'Approximate conversion used today: 1 EUR = 1.1576 USD = 19.75 MXN. Final charge is confirmed on Discord.',
    continueDiscord: 'Continue on Discord',
    copySummary: 'Copy order summary',
    copied: 'Summary copied',
    language: 'Language',
    currency: 'Currency',
    none: 'None',
  },
};

const featureItems = {
  es: [
    {
      icon: Ticket,
      title: 'Tickets profesionales',
      text: 'Canales privados para compra, garantía y soporte con roles, botones, cierre y transcripciones.',
    },
    {
      icon: Star,
      title: 'Reseñas avanzadas',
      text: 'Sistema visual con estrellas, puntuación y publicaciones listas para generar confianza.',
    },
    {
      icon: Gift,
      title: 'Sorteos atractivos',
      text: 'Crea sorteos con premio, duración, ganadores, menciones y canal desde formularios claros.',
    },
    {
      icon: ShieldCheck,
      title: 'Moderación y seguridad',
      text: 'Clear, ban, kick, timeout, reload, anticrash y logs para mantener el servidor controlado.',
    },
  ],
  en: [
    {
      icon: Ticket,
      title: 'Professional tickets',
      text: 'Private purchase, warranty and support channels with roles, buttons, closing flow and transcripts.',
    },
    {
      icon: Star,
      title: 'Advanced reviews',
      text: 'Visual star ratings and clean review posts designed to build trust.',
    },
    {
      icon: Gift,
      title: 'Attractive giveaways',
      text: 'Create giveaways with prize, duration, winners, mentions and destination channel using guided forms.',
    },
    {
      icon: ShieldCheck,
      title: 'Moderation and security',
      text: 'Clear, ban, kick, timeout, reload, anticrash and logs to keep the server controlled.',
    },
  ],
};

const includedItems = {
  es: [
    'Bienvenidas y despedidas configurables',
    'Autoroles por menú desplegable',
    'Sugerencias con votación y decisión del staff',
    'Embeds personalizados desde modal',
    'Redes sociales con botones',
    'Setup automático de servidor',
    'Contadores de miembros, clientes, activos y bots',
    'Guía de instalación y configuración',
  ],
  en: [
    'Configurable welcomes and farewells',
    'Dropdown autoroles',
    'Suggestions with voting and staff decisions',
    'Custom embeds through modal forms',
    'Social links with buttons',
    'Automatic server setup',
    'Member, client, active user and bot counters',
    'Installation and configuration guide',
  ],
};

const extraItems = {
  es: [
    {
      id: 'install',
      name: 'Instalación del bot',
      description: 'Configuración inicial en el servidor del cliente.',
      price: extraPrice,
    },
    {
      id: 'brand',
      name: 'Personalización de marca',
      description: 'Colores, logo, textos y estilo visual adaptados.',
      price: extraPrice,
    },
    {
      id: 'feature',
      name: 'Nuevas funciones a pedido',
      description: 'Ajustes o sistemas extra según lo que necesite la tienda.',
      price: extraPrice,
    },
  ],
  en: [
    {
      id: 'install',
      name: 'Bot installation',
      description: 'Initial setup on the client server.',
      price: extraPrice,
    },
    {
      id: 'brand',
      name: 'Brand customization',
      description: 'Colors, logo, text and visual style adapted to the store.',
      price: extraPrice,
    },
    {
      id: 'feature',
      name: 'Custom features on request',
      description: 'Extra systems or changes depending on what the store needs.',
      price: extraPrice,
    },
  ],
};

const faqItems = {
  es: [
    [
      '¿Incluye hosting?',
      'No viene incluido por defecto. Puede agregarse como hosting administrado trimestral para mantener el bot activo 24/7 sin entregar acceso al código. El precio se confirma por Discord según la carga, soporte y tiempo contratado.',
    ],
    ['¿Se puede personalizar?', 'Sí. Puedes agregar personalización de colores, logo y textos por 5 euros extra.'],
    [
      '¿Cómo se confirma la compra?',
      'Desde el carrito puedes copiar el resumen del pedido y continuar al Discord oficial. Ahí se revisan extras, hosting y método de pago antes de cerrar la compra.',
    ],
    [
      '¿Qué incluye el bot?',
      'Incluye tickets, sorteos, reseñas, sugerencias, autoroles, bienvenidas, moderación, redes y paneles.',
    ],
  ],
  en: [
    [
      'Is hosting included?',
      'Not by default. It can be added as quarterly managed hosting to keep the bot online 24/7 without sharing source-code access. Price is confirmed on Discord based on workload, support and term.',
    ],
    ['Can it be customized?', 'Yes. You can add color, logo and text customization for 5 euros extra.'],
    [
      'How is the purchase confirmed?',
      'The cart lets clients copy the order summary and continue to the official Discord. Extras, hosting and payment method are reviewed there before purchase.',
    ],
    ['What does the bot include?', 'It includes tickets, giveaways, reviews, suggestions, autoroles, welcomes, moderation, social links and panels.'],
  ],
};

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const copy = content[language];
  const extras = extraItems[language];
  const baseFormatted = formatPrice(basePrice, currency);
  const total = useMemo(() => basePrice + selectedExtras.length * extraPrice, [selectedExtras]);
  const totalFormatted = formatPrice(total, currency);

  const navItems = copy.nav.map((label, index) => ({
    label,
    href: ['#inicio', '#funciones', '#demo', '#incluye', '#faq'][index],
  }));

  const selectedNames = selectedExtras
    .map((id) => extras.find((extra) => extra.id === id)?.name)
    .filter(Boolean);

  const orderSummary = [
    productName,
    `${copy.language}: ${language.toUpperCase()}`,
    `${copy.currency}: ${currency}`,
    `${copy.baseName}: ${baseFormatted}`,
    `${copy.extrasLabel}: ${selectedNames.length ? selectedNames.join(', ') : copy.none}`,
    `${copy.hostingName}: ${copy.pending}`,
    `${copy.estimatedTotal}: ${totalFormatted}`,
    `Discord: ${discordInvite}`,
  ].join('\n');

  const toggleExtra = (id: string) => {
    setSelectedExtras((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setCartOpen(false);
  };

  const copySummary = async () => {
    await navigator.clipboard.writeText(orderSummary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section id="inicio" className="relative min-h-screen overflow-hidden bg-black">
        <video className="absolute inset-0 h-full w-full object-cover opacity-55" src={videoUrl} autoPlay loop muted playsInline />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(239,68,68,0.22),transparent_36%),linear-gradient(to_bottom,transparent_58%,#000_100%)]" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-6 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            <a href="#inicio" className="flex items-center gap-3" onClick={closeMenus}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white">
                <span className="h-4 w-4 rounded-full bg-white" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-white">{productName}</span>
            </a>

            <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2 py-2 backdrop-blur lg:flex">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white">
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="group flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
              >
                {copy.cart}
                <ShoppingCart className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
            </div>

            <button
              type="button"
              aria-label="Abrir menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="rounded-full border border-white/20 bg-black/30 p-3 text-white transition hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {mobileOpen && (
            <div className="mt-4 rounded-3xl border border-white/10 bg-black/80 p-3 backdrop-blur lg:hidden">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className="block rounded-2xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-white">
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCartOpen(true);
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 py-3 text-sm font-semibold text-white"
              >
                {copy.cart}
                <ShoppingCart className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/70">
            <label className="flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-2 backdrop-blur">
              <Globe2 className="h-4 w-4 text-red-300" />
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                className="bg-transparent text-white outline-none"
                aria-label="Seleccionar idioma"
              >
                <option className="bg-zinc-950" value="es">
                  Español
                </option>
                <option className="bg-zinc-950" value="en">
                  English
                </option>
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-2 backdrop-blur">
              <ShoppingCart className="h-4 w-4 text-red-300" />
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value as Currency)}
                className="bg-transparent text-white outline-none"
                aria-label="Seleccionar moneda"
              >
                <option className="bg-zinc-950" value="EUR">
                  € EUR
                </option>
                <option className="bg-zinc-950" value="USD">
                  $ USD
                </option>
                <option className="bg-zinc-950" value="MXN">
                  MX$ MXN
                </option>
              </select>
            </label>
          </div>

          <div className="mt-8 grid gap-6 text-sm text-white/80 md:text-base lg:grid-cols-2">
            <p className="max-w-xl">{copy.topLeft}</p>
            <p className="max-w-md lg:ml-auto lg:text-right">
              {copy.topRight.split('{price}')[0]}
              <span className="font-semibold text-white">{baseFormatted}</span>
              {copy.topRight.split('{price}')[1]}
            </p>
          </div>

          <div className="flex flex-1 items-center justify-center py-16 text-center">
            <div className="max-w-5xl">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-white/80 md:text-sm"
              >
                {copy.heroBadge}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl font-medium leading-[0.85] tracking-tighter text-white sm:text-6xl md:text-8xl xl:text-9xl"
              >
                {copy.heroLine1}
                <br />
                <ShinyText>{copy.heroLine2}</ShinyText>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7 }}
                className="mx-auto mt-8 max-w-2xl text-sm leading-6 text-white/80 md:text-base"
              >
                {copy.heroText}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.65 }}
                className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-red-500/25 transition hover:bg-red-400 md:px-8 md:py-4"
                >
                  {copy.heroPrimary}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
                <a href="#demo" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15 md:px-8 md:py-4">
                  {copy.heroSecondary}
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="funciones" className="bg-black px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-400">{copy.functionsLabel}</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">{copy.functionsTitle}</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/70 md:text-base">{copy.functionsText}</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featureItems[language].map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55 }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-red-400/50 hover:bg-white/[0.07]"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-red-500 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{feature.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="demo" className="bg-zinc-950 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-400">{copy.demoLabel}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">{copy.demoTitle}</h2>
            <p className="mt-5 text-sm leading-6 text-white/70 md:text-base">{copy.demoText}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-lg border border-white/10 bg-[#111214] p-4 shadow-2xl shadow-black/40"
          >
            <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-white/50"># tickets</span>
            </div>
            <div className="rounded-lg border border-red-500/30 bg-[#0b1220] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-white">{productName}</h3>
                    <span className="rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">BOT</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/75">{copy.ticketText}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {copy.ticketButtons.map((label) => (
                      <button key={label} className="rounded-md bg-red-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black">
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="incluye" className="bg-black px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-400">{copy.includesLabel}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                {copy.includesTitle.split('{price}')[0]}
                {baseFormatted}
                {copy.includesTitle.split('{price}')[1]}
              </h2>
              <p className="mt-5 text-sm leading-6 text-white/70 md:text-base">{copy.includesText}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {includedItems[language].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <CheckCircle2 className="h-5 w-5 flex-none text-red-400" />
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-zinc-950 px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-400">{copy.faqLabel}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {faqItems[language].map(([question, answer]) => (
              <article key={question} className="rounded-lg border border-white/10 bg-black/40 p-6">
                <h3 className="text-lg font-semibold text-white">{question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-black px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-lg border border-white/10 bg-white/[0.04] p-8 md:flex-row md:items-center">
          <div>
            <div className="mb-4 flex items-center gap-2 text-red-400">
              <Sparkles className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em]">{copy.contactLabel}</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{copy.contactTitle}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 md:text-base">{copy.contactText}</p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-red-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-400 md:w-auto"
          >
            {copy.openCart}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-5 py-8 text-center text-sm text-white/50 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <span>{productName}</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center gap-2">
              <MessageSquareText className="h-4 w-4" /> Tickets
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4" /> Comunidad
            </span>
            <span className="inline-flex items-center gap-2">
              <Wrench className="h-4 w-4" /> Configurable
            </span>
          </div>
        </div>
      </footer>

      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition ${
          cartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setCartOpen(false)}
      >
        <aside
          className={`ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/10 bg-zinc-950 p-5 shadow-2xl transition duration-300 sm:p-6 ${
            cartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(event) => event.stopPropagation()}
          aria-label="Carrito"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-400">{copy.cart}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{copy.cartTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Cerrar carrito"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <label className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <span className="mb-2 block text-xs text-white/45">{copy.language}</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                className="w-full bg-transparent text-sm font-semibold text-white outline-none"
              >
                <option className="bg-zinc-950" value="es">
                  Español
                </option>
                <option className="bg-zinc-950" value="en">
                  English
                </option>
              </select>
            </label>
            <label className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <span className="mb-2 block text-xs text-white/45">{copy.currency}</span>
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value as Currency)}
                className="w-full bg-transparent text-sm font-semibold text-white outline-none"
              >
                <option className="bg-zinc-950" value="EUR">
                  € EUR
                </option>
                <option className="bg-zinc-950" value="USD">
                  $ USD
                </option>
                <option className="bg-zinc-950" value="MXN">
                  MX$ MXN
                </option>
              </select>
            </label>
          </div>

          <div className="mt-5 rounded-lg border border-red-500/25 bg-red-500/10 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold text-white">{copy.baseName}</h4>
                <p className="mt-1 text-sm leading-5 text-white/65">{copy.baseDescription}</p>
              </div>
              <strong className="text-right text-white">{baseFormatted}</strong>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">{copy.extrasLabel}</p>
            <div className="mt-3 grid gap-3">
              {extras.map((extra) => {
                const checked = selectedExtras.includes(extra.id);
                return (
                  <button
                    key={extra.id}
                    type="button"
                    onClick={() => toggleExtra(extra.id)}
                    className={`flex items-start justify-between gap-4 rounded-lg border p-4 text-left transition ${
                      checked ? 'border-red-400 bg-red-500/10' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border ${
                          checked ? 'border-red-400 bg-red-500 text-white' : 'border-white/25'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span>
                        <span className="block font-semibold text-white">{extra.name}</span>
                        <span className="mt-1 block text-sm leading-5 text-white/60">{extra.description}</span>
                      </span>
                    </span>
                    <span className="text-right font-semibold text-white">+{formatPrice(extra.price, currency)}</span>
                  </button>
                );
              })}

              <div className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <span className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border border-white/25">
                    <Minus className="h-3.5 w-3.5 text-white/45" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{copy.hostingName}</span>
                    <span className="mt-1 block text-sm leading-5 text-white/60">{copy.hostingDescription}</span>
                  </span>
                </span>
                <span className="font-semibold text-white/70">{copy.pending}</span>
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>{copy.selectedExtras}</span>
              <span>{selectedExtras.length}</span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-4">
              <span className="text-white/70">{copy.estimatedTotal}</span>
              <strong className="text-right text-3xl tracking-tight text-white">{totalFormatted}</strong>
            </div>
            <p className="mt-3 text-xs leading-5 text-white/45">{copy.checkoutNote}</p>
            <p className="mt-2 text-[11px] leading-4 text-white/35">{copy.ratesNote}</p>

            <div className="mt-5 grid gap-3">
              <a
                href={discordInvite}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-red-400"
              >
                {copy.continueDiscord}
                <MessageCircle className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copySummary}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {copied ? copy.copied : copy.copySummary}
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
