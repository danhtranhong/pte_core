import { motion } from 'framer-motion';

export default function ReviewCard({ review, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index % 3 * 0.1 }}
      className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 text-card-foreground"
    >
      <header className="flex items-center gap-3">
        <img src={review.photo} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover" />
        <div className="flex-1">
          <h3 className="font-serif text-xl">{review.name}</h3>
          <p className="text-sm text-muted-foreground">{review.course}</p>
        </div>
        <p className="text-center">
          <span className="block font-serif text-3xl text-primary">{review.score}</span>
          <span className="text-xs text-muted-foreground">Overall</span>
        </p>
      </header>
      <dl className="grid grid-cols-4 gap-2 border-y border-border py-3 text-center">
        {review.breakdown.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      {review.resultImage && (
        <a href={review.resultImage} target="_blank" rel="noreferrer" aria-label={`View ${review.name}'s test result in a new tab`}>
          <img
            src={review.resultImage}
            alt={`PTE Core score report for ${review.name}`}
            loading="lazy"
            className="h-auto w-full rounded-md border border-border"
          />
        </a>
      )}
      <blockquote className="text-sm">{review.testimonial}</blockquote>
      <p className="mt-auto text-sm text-muted-foreground">
        <span className="font-semibold">Anna&rsquo;s feedback</span>
        <span className="block">{review.annaFeedback}</span>
      </p>
    </motion.article>
  );
}
