import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Download, 
  Store, 
  ArrowRight, 
  Leaf, 
  ShoppingBag, 
  Clock, 
  CheckCircle2,
  Sparkles,
  Zap
} from 'lucide-react';

// --- Constants ---
const WEBP_ANIMATION_URL = "https://levbkqcpcdjqptlltuja.supabase.co/storage/v1/object/sign/animacion/7b3c4b0a-72c2-4a8b-98f0-fcf85ea92513-ezgif.com-video-to-webp-converter.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80ODA0NTdkZi1mNWNkLTQ5YjItYWQyZi0wM2ZiYTU5OTM1MjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJhbmltYWNpb24vN2IzYzRiMGEtNzJjMi00YThiLTk4ZjAtZmNmODVlYTkyNTEzLWV6Z2lmLmNvbS12aWRlby10by13ZWJwLWNvbnZlcnRlci53ZWJwIiwiaWF0IjoxNzc1MTk2Nzc1LCJleHAiOjE4MDY3MzI3NzV9.2FY3elcBvvyQhWLfceQynKKT4FaMkunzhsjtWG0DdMo";

// --- Components ---

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-secondary"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter text-white">
          Zerapp
        </h1>
        <motion.div 
          className="absolute -bottom-4 left-0 h-2 bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-12 -right-12 text-primary"
        >
          <Sparkles size={48} fill="currentColor" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Registra tu empresa', href: 'https://forms.gle/ZerappBusinessRegistration', external: true },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-secondary/90 backdrop-blur-xl py-4 border-b border-white/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-3xl font-display font-black tracking-tighter text-white hover:text-primary transition-colors">
          Zerapp
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-[13px] font-bold text-white/90 hover:text-primary transition-colors uppercase tracking-tight"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#descarga" 
            className="bg-primary text-secondary px-8 py-3 rounded-full text-[13px] font-black hover:scale-105 transition-all duration-300 uppercase tracking-tighter shadow-lg shadow-primary/20"
          >
            Descargar App
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 py-8 md:hidden"
          >
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#descarga" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-white px-8 py-3 rounded-full font-bold"
              >
                Descargar APP
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax and scroll-controlled effects
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[200vh] w-full bg-black overflow-hidden">
      {/* Sticky Background Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div 
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={WEBP_ANIMATION_URL} 
            alt="Zerapp Cinematic Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Overlay gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="max-w-4xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6"
            >
              Zero Desperdicios
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-8xl md:text-[12rem] font-display font-black tracking-tighter mb-6 leading-[0.8]"
            >
              Zerapp
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-xl md:text-3xl font-bold text-secondary max-w-2xl mx-auto mb-12 leading-tight uppercase italic"
            >
              SALVA BUENA COMIDA DEL DESPERDICIO
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a 
                href="#descarga" 
                className="w-full sm:w-auto px-12 py-5 bg-primary text-secondary rounded-full font-black text-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(163,230,53,0.3)]"
              >
                Descargar APP
                <Zap size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href="#como-usar" 
                className="w-full sm:w-auto px-12 py-5 bg-transparent border-4 border-white text-white rounded-full font-black text-xl hover:bg-white hover:text-secondary transition-all duration-300 flex items-center justify-center gap-2"
              >
                Saber más
                <ArrowRight size={24} />
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Scroll para explorar</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }: { title: string, subtitle: string, centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-6xl font-display font-bold tracking-tight"
    >
      {title}
    </motion.h2>
  </div>
);

const HowItWorks = () => {
  const steps = [
    {
      icon: <ShoppingBag className="text-secondary" size={32} />,
      title: "Explora bolsas",
      description: "Encuentra bolsas de productos frescos y deliciosos cerca de ti a una fracción del precio original."
    },
    {
      icon: <Clock className="text-secondary" size={32} />,
      title: "Reserva y paga",
      description: "Reserva tu bolsa sorpresa directamente desde la app en segundos. Pago seguro y rápido."
    },
    {
      icon: <Store className="text-secondary" size={32} />,
      title: "Recoge en tienda",
      description: "Pásate por el establecimiento a la hora indicada, muestra tu recibo digital y disfruta."
    },
    {
      icon: <Leaf className="text-secondary" size={32} />,
      title: "Salva el planeta",
      description: "Cada bolsa que rescatas evita que comida en perfecto estado termine en la basura."
    }
  ];

  return (
    <section id="como-usar" className="py-32 px-6 bg-secondary relative overflow-hidden">
      {/* Brand Kit Blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -ml-48 -mb-48" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading title="Cómo funciona Zerapp" subtitle="El proceso" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-white border-4 border-primary hover:rotate-2 transition-all duration-500 group shadow-[10px_10px_0_rgba(163,230,53,1)]"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black text-secondary mb-4 uppercase tracking-tighter">{step.title}</h3>
              <p className="text-secondary/70 font-medium leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const RegisterBusiness = () => {
  return (
    <section id="registra-empresa" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading title="Haz que tu negocio sea sostenible" subtitle="Para empresas" centered={false} />
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Únete a miles de establecimientos que ya están reduciendo su desperdicio y atrayendo nuevos clientes.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Reduce pérdidas económicas",
                "Atrae nuevos clientes a tu local",
                "Mejora tu imagen de marca sostenible",
                "Gestión sencilla desde nuestra plataforma"
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <CheckCircle2 size={20} className="text-primary" />
                  {item}
                </motion.li>
              ))}
            </ul>
            
            <a 
              href="https://forms.gle/ZerappBusinessRegistration"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-primary text-secondary rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/20"
            >
              Registrar mi negocio
            </a>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden border border-white/10 aspect-square lg:aspect-video"
          >
            <img 
              src="https://levbkqcpcdjqptlltuja.supabase.co/storage/v1/object/sign/CERVETECA/ezgif.com-animated-gif-maker%20(1).gif?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80ODA0NTdkZi1mNWNkLTQ5YjItYWQyZi0wM2ZiYTU5OTM1MjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJDRVJWRVRFQ0EvZXpnaWYuY29tLWFuaW1hdGVkLWdpZi1tYWtlciAoMSkuZ2lmIiwiaWF0IjoxNzc1MjAwNjYyLCJleHAiOjE4MDY3MzY2NjJ9.uPfmfLax4ekeq6Gq_k3EJvhwLfd_-shxg0RIfxJ4tD0" 
              alt="La Cerveteca - Negocio sostenible" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-10">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <p className="text-white font-medium italic">"Zerapp nos ha ayudado a vender el excedente del día y optimizar nuestro espacio de almacen de forma increíblemente fácil."</p>
                <p className="text-white/60 text-sm mt-2">— La Cerveteca</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const DownloadApp = () => {
  return (
    <section id="descarga" className="py-32 px-6 bg-primary text-secondary rounded-[4rem] mx-4 my-8 relative overflow-hidden">
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 text-secondary/10"
      >
        <Sparkles size={300} fill="currentColor" />
      </motion.div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-secondary font-black tracking-[0.3em] uppercase text-sm mb-6 block"
        >
          Únete a la revolución
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-display font-black tracking-tighter mb-8 uppercase italic"
        >
          Descarga Zerapp
        </motion.h2>
        <p className="text-2xl text-secondary/80 font-bold max-w-2xl mx-auto mb-12">
          Disponible para iOS y Android. Empieza a salvar comida y ahorrar dinero hoy mismo.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto flex items-center justify-center gap-4 bg-secondary text-white px-10 py-5 rounded-[2rem] hover:scale-105 transition-transform duration-300 shadow-2xl">
            <div className="text-left">
              <p className="text-[10px] uppercase font-black opacity-60">Download on the</p>
              <p className="text-2xl font-black leading-none">App Store</p>
            </div>
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-4 bg-secondary text-white px-10 py-5 rounded-[2rem] hover:scale-105 transition-transform duration-300 shadow-2xl">
            <div className="text-left">
              <p className="text-[10px] uppercase font-black opacity-60">Get it on</p>
              <p className="text-2xl font-black leading-none">Google Play</p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 bg-secondary border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="text-5xl font-display font-black tracking-tighter text-white mb-6 block">
              Zerapp
            </a>
            <p className="text-white/60 max-w-sm leading-relaxed font-medium text-lg">
              Liderando el cambio hacia un futuro sin desperdicio de alimentos. Tecnología premium para un impacto real.
            </p>
          </div>
          
          <div>
            <h4 className="font-black text-primary uppercase tracking-widest mb-6">Navegación</h4>
            <ul className="space-y-4 text-white/70 font-bold">
              <li><a href="https://forms.gle/ZerappBusinessRegistration" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Registra tu empresa</a></li>
              <li><a href="#descarga" className="hover:text-primary transition-colors">Descarga la app</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div id="login">
            <h4 className="font-black text-primary uppercase tracking-widest mb-6">Cuenta</h4>
            <ul className="space-y-4 text-white/70 font-bold">
              <li><a href="#" className="hover:text-primary transition-colors">Centro de ayuda</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Términos</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-white/40 text-sm font-bold">
          <p>© 2026 Zerapp. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <main>
            <Hero />
            <HowItWorks />
            <RegisterBusiness />
            <DownloadApp />
          </main>
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
