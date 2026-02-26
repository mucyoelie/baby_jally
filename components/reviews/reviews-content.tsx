"use client"

import { Star, Quote, ArrowRight } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { InteractiveImage } from "@/components/interactive-image"

const reviews = [
  {
    rating: 5,
    quote: "Very effective for diaper rash. It works fast and keeps my baby comfortable.",
    author: "Maria T.",
    role: "Mother of 2",
  },
  {
    rating: 5,
    quote: "Keeps my baby's skin soft all day. I love it!",
    author: "Kevin N.",
    role: "First-time Dad",
  },
  {
    rating: 5,
    quote: "Affordable and high quality. I recommend it to every parent.",
    author: "Linda A.",
    role: "Mother of 3",
  },
  {
    rating: 5,
    quote: "My baby had terrible dryness until we started using Frankline's. Now her skin is so smooth!",
    author: "Sarah M.",
    role: "Mother of 1",
  },
  {
    rating: 5,
    quote: "I use it for the whole family. It's gentle enough for my newborn and effective for me too.",
    author: "David K.",
    role: "Father of 2",
  },
  {
    rating: 4,
    quote: "Great product with a pleasant texture. It doesn't feel greasy at all.",
    author: "Grace O.",
    role: "Nanny",
  },
]

export function ReviewsContent() {
  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)

  return (
    <>
      {/* Page Header */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
              Reviews
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
              What Parents Are Saying
            </h1>
            <div className="mt-6 flex items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-lg font-bold text-foreground">{avgRating}</span>
              <span className="text-sm text-muted-foreground">
                ({reviews.length} reviews)
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What Is Frankline's Baby Jelly? */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="left">
              <div>
                <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
                  About the Product
                </span>
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
                  {"What Is Frankline's Baby Jelly?"}
                </h2>
                <div className="mt-6 flex flex-col gap-4 text-muted-foreground leading-relaxed">
                  <p>
                    {"Frankline's Baby Jelly is a premium petroleum-based skincare product specially formulated for your baby's delicate skin. It creates a gentle, protective barrier that locks in natural moisture while shielding against dryness, chafing, and irritation."}
                  </p>
                  <p>
                    {"Made with medical-grade, triple-purified petroleum jelly, it's free from harsh chemicals, fragrances, and dyes \u2014 making it safe for even the most sensitive newborn skin. Parents trust it to soothe diaper rash, heal cracked skin, protect against windburn, and keep their baby's skin soft and supple all day long."}
                  </p>
                  <p>
                    {"Whether you're a first-time parent or a seasoned pro, Frankline's Baby Jelly is the one product every nursery needs. It's gentle enough for daily use and powerful enough to deliver visible results."}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Hypoallergenic", "Fragrance-Free", "Pediatrician Tested", "Triple-Purified"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <InteractiveImage
                src="/images/product-main.jpg"
                alt="Frankline's Baby Jelly product"
                width={600}
                height={500}
                caption="Frankline's Baby Jelly \u2014 Pure protection for delicate skin"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
                Real Results
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
                See the Difference
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">
                {"Frankline's Baby Jelly works to restore your baby's skin from dry and irritated to soft and healthy. See the visible transformation below."}
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="mx-auto max-w-5xl">
              {/* Side-by-side images */}
              <div className="grid gap-8 md:grid-cols-2">
                {/* Before */}
                <div className="flex flex-col items-center">
                  <div className="mb-4">
                    <span className="rounded-full bg-card px-5 py-2 text-sm font-bold uppercase tracking-wider text-foreground shadow-sm border border-border">
                      Before
                    </span>
                  </div>
                  <InteractiveImage
                    src="/images/baby-before.jpg"
                    alt="Baby skin before using Frankline's Baby Jelly - dry and irritated"
                    width={600}
                    height={450}
                    className="rounded-2xl"
                  />
                  <div className="mt-6 rounded-xl border border-border bg-card p-5 text-center">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"Dry, irritated skin with visible redness and rough patches. Baby may feel uncomfortable with itching and flakiness \u2014 a common issue that worries parents."}
                    </p>
                  </div>
                </div>

                {/* Arrow divider (visible on md+) */}

                {/* After */}
                <div className="flex flex-col items-center">
                  <div className="mb-4">
                    <span className="rounded-full bg-primary px-5 py-2 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/20">
                      After
                    </span>
                  </div>
                  <InteractiveImage
                    src="/images/baby-after.jpg"
                    alt="Baby skin after using Frankline's Baby Jelly - soft and healthy"
                    width={600}
                    height={450}
                    className="rounded-2xl"
                  />
                  <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5 text-center">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"Smooth, soft, and visibly healthier skin after regular use of Frankline's Baby Jelly. The protective barrier locks in moisture and lets baby's natural glow shine through."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow between on mobile */}
              <div className="my-8 flex items-center justify-center md:hidden">
                <div className="flex items-center gap-3 text-primary">
                  <div className="h-px w-12 bg-primary/30" />
                  <ArrowRight className="h-6 w-6" />
                  <div className="h-px w-12 bg-primary/30" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-primary">
                Testimonials
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
                Trusted by Parents Everywhere
              </h2>
            </div>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <FadeIn key={review.author} delay={i * 100}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, idx) => (
                        <Star
                          key={`empty-${idx}`}
                          className="h-4 w-4 text-border"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-primary/30 transition-colors group-hover:text-primary/60" />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground italic">
                    {`"${review.quote}"`}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {review.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
