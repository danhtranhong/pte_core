import { motion } from 'framer-motion';
// import instructorPhoto from '../../../images/instructor.jpg'; local files only for testing 

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Structural lines */}
      <div className="absolute top-0 left-[20%] w-px h-full bg-border/40 hidden lg:block" />
      <div className="absolute top-0 left-[80%] w-px h-full bg-border/40 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center py-20 lg:py-0">
        {/* Text block */}
        <div className="order-2 lg:order-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-sans text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
              PTE Core Instructor
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] text-foreground">
              Precision.<br />
              Fluency.<br />
              <span className="text-primary">Core.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-sans text-lg text-muted-foreground max-w-md leading-relaxed"
          >
            Master the PTE Core examination with a proven methodology built on 
            cognitive precision, strategic fluency, and personalized coaching.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center font-sans text-sm font-semibold px-8 py-4 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 min-h-[48px]"
            >
              Book a Consultation
            </a>
            <a
              href="#results"
              className="inline-flex items-center font-sans text-sm font-semibold px-8 py-4 border-2 border-foreground text-foreground rounded-full hover:bg-foreground hover:text-background transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 min-h-[48px]"
            >
              View Results
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-12 pt-6 border-t border-border"
          >
            <div>
              <p className="font-serif text-4xl text-foreground">200+</p>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mt-1">Students Coached</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-primary">95%</p>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mt-1">Success Rate</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-foreground">5+</p>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mt-1">Years Experience</p>
            </div>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="order-1 lg:order-2 relative"
        >
          <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none overflow-hidden rounded-2xl">
            <img
              src={'https://drive.google.com/thumbnail?id=1Kt2Fyn0YBA3lMs5U2uq78a5IKFwF7uWT&sz=w2000'}
              alt="Anna Nguyen — PTE Core Instructor, editorial portrait"
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 lg:left-auto lg:-right-4 bg-card border border-border rounded-xl px-5 py-3 shadow-lg">
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">Certified</p>
            <p className="font-serif text-xl text-foreground">PTE Core Expert</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
