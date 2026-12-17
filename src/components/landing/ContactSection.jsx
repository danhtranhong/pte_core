import { motion } from 'framer-motion';
import { Mail, Facebook, Calendar } from 'lucide-react';

const LINKS = [
  {
    icon: Facebook,
    label: 'Facebook Fanpage',
    description: 'Join our community for tips, updates, and free resources.',
    href: 'https://facebook.com/annanguyen.pte',
    hoverBg: 'hover:bg-blue-50',
  },
  {
    icon: Mail,
    label: 'Email',
    description: 'Reach out directly for course enquiries and support.',
    href: 'mailto:anna.nguyen.pte@gmail.com',
    hoverBg: 'hover:bg-orange-50',
  },
  {
    icon: Calendar,
    label: 'Book Appointment',
    description: 'Schedule a free 15-minute consultation session.',
    href: 'https://calendly.com/trang-nuyn/ptecore30min-freeconsultation',
    hoverBg: 'hover:bg-emerald-50',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 relative">
      {/* Structural line */}
      <div className="absolute top-0 left-1/2 w-px h-24 bg-border" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — CTA text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-4">
              The Connectivity Node
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[0.95] mb-6">
              Let's Begin<br />Your Journey
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-md leading-relaxed mb-8">
              Whether you're starting fresh or retaking the PTE Core, every success story begins with a single conversation. 
              Reach out today and let's craft your path to the score you deserve.
            </p>

            {/* Texture image */}
            <div className="hidden lg:block rounded-xl overflow-hidden aspect-video">
              <img
                src="https://media.base44.com/images/public/69cf772614dd20a429b57d9c/9a87e64ed_generated_ff7fa8a1.png"
                alt="Artistic ink texture representing precision and fluency"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right — Contact links */}
          <div className="space-y-4">
            {LINKS.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`group flex items-start gap-5 p-6 md:p-8 bg-card border border-border rounded-2xl transition-all duration-300 ${link.hoverBg} hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 min-h-[48px]`}
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <link.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground text-base mb-1 group-hover:text-primary transition-colors">
                    {link.label}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                    {link.description}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Quick info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 pt-8 border-t border-border"
            >
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Email</p>
                  <p className="font-sans text-sm text-foreground">anna.nguyen.pte@gmail.com</p>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Response Time</p>
                  <p className="font-sans text-sm text-foreground">Within 24 hours</p>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Location</p>
                  <p className="font-sans text-sm text-foreground">Online — Worldwide</p>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Languages</p>
                  <p className="font-sans text-sm text-foreground">English · Vietnamese</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}