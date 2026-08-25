import { useEffect, useState } from 'react'

const slides = [
  {
    eyebrow: 'End of season sale',
    title: 'Up to 70% off',
    description: 'The styles you love, now at prices you will love more.',
    action: 'Shop sale',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=82',
    alt: 'Woman in a flowing summer outfit',
  },
  {
    eyebrow: 'New arrivals',
    title: 'Fresh fits for every mood',
    description: 'Step into the season with new looks from the brands you love.',
    action: 'Explore new in',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1800&q=82',
    alt: 'Fashion model in a bright modern outfit',
  },
  {
    eyebrow: 'Beauty edit',
    title: 'Your glow, your rules',
    description: 'Skincare, makeup and fragrance picks made for your routine.',
    action: 'Shop beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=82',
    alt: 'Beauty products arranged on a table',
  },
]

function PromoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeSlide = slides[activeIndex]

  useEffect(() => {
    if (isPaused) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [isPaused])

  const showSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length)
  }

  return (
    <div
      className="promo-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured promotions"
    >
      <div className="promo-slide" key={activeSlide.title}>
        <img
          src={activeSlide.image}
          alt={activeSlide.alt}
          fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
        />
        <div className="promo-overlay" />
        <div className="promo-copy">
          <p className="eyebrow">{activeSlide.eyebrow}</p>
          <h1>{activeSlide.title}</h1>
          <p>{activeSlide.description}</p>
          <a className="hero-button" href="#shop">{activeSlide.action} <span aria-hidden="true">↗</span></a>
        </div>
        <span className="image-note">{String(activeIndex + 1).padStart(2, '0')} / 03</span>
      </div>
      <button className="carousel-arrow carousel-arrow-prev" type="button" onClick={() => showSlide(activeIndex - 1)} aria-label="Previous promotion">‹</button>
      <button className="carousel-arrow carousel-arrow-next" type="button" onClick={() => showSlide(activeIndex + 1)} aria-label="Next promotion">›</button>
      <div className="carousel-dots" role="tablist" aria-label="Choose promotion">
        {slides.map((slide, index) => (
          <button
            className={index === activeIndex ? 'carousel-dot active' : 'carousel-dot'}
            key={slide.title}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show promotion ${index + 1}`}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default PromoCarousel
