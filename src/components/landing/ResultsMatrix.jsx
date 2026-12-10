import { motion } from 'framer-motion';
import ReviewCard from './ReviewCard';

const REVIEWS = [
  {
    /* User reviews - avatar + test result */
    name: 'Danh Tran',
    photo: 'https://drive.google.com/thumbnail?id=1cOr-egFmx_qEb-NDWataQDBOmhQDSmoy&sz=w2000',
    course: 'PTE Core — Intensive 8 Weeks',
    score: '87',
    breakdown: [
      { label: 'Listen', value: 90 },
      { label: 'Read', value: 85 },
      { label: 'Speak', value: 88 },
      { label: 'Write', value: 84 },
    ],
    resultImage: 'https://drive.google.com/thumbnail?id=1Y7DYnse2Xql2VinaM-mLq-9KnSt7Mb5O&sz=w2000',
    testimonial: 'Anna completely transformed my approach to PTE. Her strategies for speaking were invaluable — I never imagined scoring this high.',
    annaFeedback: 'Minh showed incredible discipline. His fluency improved dramatically in just 3 weeks.',
  },
  {
    name: 'Huu Nguyen',
    photo: 'https://drive.google.com/thumbnail?id=1J7QeSnL-KnJxlyabX6raBIpxMxO8sbNP&sz=w2000',
    course: 'PTE Core — Full course',
    score: '38',
    breakdown: [
      { label: 'Listen', value: 38 },
      { label: 'Read', value: 37 },
      { label: 'Speak', value: 34 },
      { label: 'Write', value: 42 },
    ],
    resultImage: 'https://drive.google.com/thumbnail?id=1eB5V-6Wcby34Y6idkUhEZDnOdtrus0Hs&sz=w2000',
    testimonial: 'I took the PTE Core 3 times before finding Anna. She identified my weak spots instantly and within 6 weeks I achieved a perfect score.',
    annaFeedback: 'Huu is proof that targeted practice beats volume. Quality over quantity, always.',
  },
  {
    name: 'Thanh Viet',
    photo: 'https://drive.google.com/thumbnail?id=1ShuSk6ebKZ3B6Y-cWMXAvWO3e0jTY0JH&sz=w2000',
    course: 'PTE Core — Full course',
    score: '86',
    breakdown: [
      { label: 'Listen', value: 83 },
      { label: 'Read', value: 78 },
      { label: 'Speak', value: 84 },
      { label: 'Write', value: 90 },
    ],
    resultImage: 'https://drive.google.com/thumbnail?id=13jRW3eijLlvImNRDTdPHDVtNnggn_aYR&sz=w2000',
    testimonial: 'As a non-native speaker, I was terrified of the speaking section. Anna\'s fluency drills gave me confidence I didn\'t know I had.',
    annaFeedback: 'Thanh\'s pronunciation clarity improved by 40%. His dedication was remarkable.',
  },
  {
    name: 'Omar Hassan',
    photo: 'https://media.base44.com/images/public/69cf772614dd20a429b57d9c/8c5b7bd69_generated_3df4057e.png',
    course: 'PTE Core — Comprehensive',
    score: '85',
    breakdown: [
      { label: 'Listen', value: 87 },
      { label: 'Read', value: 83 },
      { label: 'Speak', value: 86 },
      { label: 'Write', value: 84 },
    ],
    testimonial: 'Anna doesn\'t just teach — she builds your confidence. Every session felt like levelling up in a game.',
    annaFeedback: 'Omar came in with strong fundamentals but needed strategy. Once we refined his approach, the scores followed.',
  },
  {
    name: 'Linh Pham',
    photo: 'https://media.base44.com/images/public/69cf772614dd20a429b57d9c/34902d9c8_generated_a4ea91a1.png',
    course: 'PTE Core — Intensive 6 Weeks',
    score: '88',
    breakdown: [
      { label: 'Listen', value: 90 },
      { label: 'Read', value: 86 },
      { label: 'Speak', value: 90 },
      { label: 'Write', value: 85 },
    ],
    testimonial: 'I needed a CLB 9 for immigration and Anna got me there on my first attempt. Forever grateful.',
    annaFeedback: 'Linh is one of the most dedicated students I\'ve coached. She never missed a single practice session.',
  },
  {
    name: 'Carlos Rivera',
    photo: 'https://media.base44.com/images/public/69cf772614dd20a429b57d9c/fe70b97ca_generated_59c14673.png',
    course: 'PTE Core — Quick Prep',
    score: '79',
    breakdown: [
      { label: 'Listen', value: 82 },
      { label: 'Read', value: 76 },
      { label: 'Speak', value: 80 },
      { label: 'Write', value: 78 },
    ],
    testimonial: 'Only had 2 weeks to prepare and Anna crafted a hyper-focused plan. I passed with scores I needed for my PR application.',
    annaFeedback: 'Carlos proved that even short prep works when you focus on high-impact areas. A true strategist.',
  },
];

const MARQUEE_NAMES = REVIEWS.map(r => r.name).concat(REVIEWS.map(r => r.name));

export default function ResultsMatrix() {
  return (
    <section id="results" className="py-24 md:py-32 relative">
      {/* Structural line */}
      <div className="absolute top-0 left-1/2 w-px h-24 bg-border" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-4">
            The Result Matrix
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[0.95]">
            Scores That<br />Speak Volumes
          </h2>
        </motion.div>

        {/* Marquee */}
        <div className="overflow-hidden py-6 mb-12 border-y border-border">
          <div className="flex animate-marquee whitespace-nowrap motion-reduce:animate-none">
            {MARQUEE_NAMES.map((name, i) => (
              <span
                key={i}
                className="font-serif text-2xl text-muted-foreground/30 mx-8 select-none"
              >
                {name} ·
              </span>
            ))}
          </div>
        </div>

        {/* Scorecard grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <ReviewCard key={review.name} review={review} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
