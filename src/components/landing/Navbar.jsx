import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        <a href="#hero" className="font-serif text-2xl text-foreground tracking-tight">
          Anna Nguyen
        </a>
        <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide">
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#results" className="text-muted-foreground hover:text-foreground transition-colors">Results</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </div>
        <a
          href="#contact"
          className="font-sans text-sm font-medium px-5 py-2.5 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Book Now
        </a>
      </div>
    </motion.nav>
  );
}