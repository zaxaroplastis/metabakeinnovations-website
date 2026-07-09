import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const products = [
  {
    id: 'chocolate-fudge-gyros',
    name: 'Chocolate Fudge Gyros',
    description:
      'A decadent twist on the classic street food — warm, flaky layers wrapped around rich chocolate fudge filling with a signature orange drizzle.',
    emoji: '🌯',
  },
  {
    id: 'dessert-burger',
    name: 'Dessert Burger',
    description:
      'Stacked layers of soft brioche buns, mousse patties, caramel sauce, and fresh fruit — a show-stopping dessert format for the modern food scene.',
    emoji: '🍔',
  },
  {
    id: 'dessert-hot-dog',
    name: 'Dessert Hot Dog',
    description:
      'A playful reinvention of a street-food classic — sweet brioche rolls filled with cream, fruit compote, and premium toppings.',
    emoji: '🌭',
  },
  {
    id: 'dessert-waffle',
    name: 'Dessert Waffle',
    description:
      'Crispy, golden waffles made from upcycled bakery surplus, served with artisan spreads, seasonal fruits, and indulgent sauces.',
    emoji: '🧇',
  },
  {
    id: 'sweet-taco',
    name: 'Sweet Taco',
    description:
      'A crunchy dessert shell cradling layers of whipped cream, chocolate, and bold fruit flavors — street food reimagined for the dessert era.',
    emoji: '🌮',
  },
]

const technologies = [
  {
    title: 'Upcycling',
    description:
      'Transforming bakery surplus and byproducts into premium, high-value dessert ingredients with zero quality compromise.',
    icon: '♻️',
  },
  {
    title: 'Circular Economy',
    description:
      'A closed-loop supply chain that eliminates food waste at every stage — from sourcing to production to distribution.',
    icon: '🔄',
  },
  {
    title: 'Frozen Distribution',
    description:
      'Scalable frozen-format products designed for consistent quality across international foodservice networks.',
    icon: '❄️',
  },
  {
    title: 'Fast Service',
    description:
      'Foodservice concepts engineered for speed — ready-to-serve formats ideal for QSR, kiosks, and ghost kitchens.',
    icon: '⚡',
  },
  {
    title: 'Low Waste',
    description:
      'Every product is designed from the ground up to minimize production waste and maximize ingredient utilization.',
    icon: '🌱',
  },
]

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between pl-5 pr-6 md:pl-5 md:pr-12 py-4 bg-black/80 backdrop-blur-md border-b border-white/10">
      <a href="#hero" className="flex items-center group">
        <img
          src="/metabake-logo.png"
          alt="MetaBake Innovations"
          className="h-[55px] md:h-[75px] w-auto max-w-none object-contain"
        />
      </a>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#products" className="hover:text-white transition-colors">My Way Platform</a>
        <a href="#technology" className="hover:text-white transition-colors">Technology</a>
        <a href="#investors" className="hover:text-white transition-colors">Investors</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <a href="#contact" className="btn-primary text-sm py-2 px-5">
        Get in Touch
      </a>
    </nav>
  )
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grain"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(242,140,40,0.12) 0%, transparent 70%), #000',
      }}
    >
      {/* Background geometric shapes */}
      <div
        className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: '#F28C28' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#F28C28' }}
      />

      {/* Hero image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 overflow-hidden">
          <img
            src="/chocolate-fudge-gyros-hero.jpg"
            alt="Chocolate Fudge Gyros"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="section-tag mb-6">Food Innovation · Zero Waste</div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-none tracking-tight text-white mb-4">
            From Waste
            <br />
            <span style={{ color: '#F28C28' }}>to Taste.</span>
          </h1>
          <h2 className="text-3xl md:text-5xl xl:text-6xl font-black leading-tight text-white/90 mb-8">
            The Zero Waste
            <br />
            Dessert Revolution.
          </h2>

          <div className="accent-line w-24 mb-8" />

          <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed mb-10">
            MetaBake Innovations transforms bakery surplus into premium dessert
            experiences and scalable foodservice concepts.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#products" className="btn-primary text-base">
              Explore My Way
            </a>
            <a href="#contact" className="btn-outline text-base">
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs tracking-widest uppercase text-white">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 md:px-12" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* About image */}
          <div className="order-2 md:order-1">
            <div
              className="relative aspect-[4/3] rounded-2xl border border-white/10 overflow-hidden"
            >
              <img
                src="/my-way-platform-about.png"
                alt="Complete My Way dessert platform on a wooden serving board"
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="section-tag mb-4">About Us</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              About MetaBake
              <br />
              <span style={{ color: '#F28C28' }}>Innovations</span>
            </h2>
            <div className="accent-line w-16 mb-8" />
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              MetaBake Innovations is a food innovation company focused on upcycling bakery surplus
              into high-value dessert products and scalable foodservice formats.
            </p>
            <p className="text-white/50 leading-relaxed">
              We sit at the intersection of sustainability and culinary creativity — proving that
              zero-waste can mean premium-quality. Our products are designed for the global foodservice
              market, from QSR chains to boutique dessert kiosks.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { value: '5+', label: 'Dessert Formats' },
                { value: '0%', label: 'Waste Mindset' },
                { value: '∞', label: 'Scale Potential' },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 pl-4" style={{ borderColor: '#F28C28' }}>
                  <div className="text-3xl font-black" style={{ color: '#F28C28' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/40 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductsSection() {
  return (
    <section id="products" className="py-28 px-6 md:px-12" style={{ background: '#000' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="section-tag mb-4">Product Platform</div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            My Way Dessert
            <span style={{ color: '#F28C28' }}> Platform</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Five iconic street-food formats reinvented as premium dessert experiences — each built
            on upcycled bakery surplus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group relative rounded-2xl p-px overflow-hidden transition-all duration-300 hover:scale-[1.02] ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{
                background:
                  'linear-gradient(135deg, rgba(242,140,40,0.3) 0%, rgba(255,255,255,0.05) 100%)',
              }}
            >
              <div
                className="rounded-2xl h-full p-6 flex flex-col"
                style={{ background: '#0d0d0d' }}
              >
                {/* Product image */}
                <div
                  className="aspect-[16/9] rounded-xl mb-5 border border-white/5 overflow-hidden relative"
                  style={{ background: '#080808' }}
                >
                  <img
                    src={
                      product.id === 'chocolate-fudge-gyros'
                        ? '/chocolate-fudge-gyros-card.jpg'
                        : '/red-velvet-fold-up-dessert.jpg'
                    }
                    alt={
                      product.id === 'chocolate-fudge-gyros'
                        ? 'Chocolate Fudge Gyros'
                        : 'Red Velvet Fold-Up Dessert'
                    }
                    className={`h-full w-full ${
                      product.id === 'chocolate-fudge-gyros' ? 'object-cover object-center' : 'object-contain'
                    }`}
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#F28C28] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{product.description}</p>
                </div>

                <div className="mt-5 pt-5 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-white/30 uppercase tracking-wider">My Way Series</span>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(242,140,40,0.15)' }}
                  >
                    <svg className="w-3.5 h-3.5" style={{ color: '#F28C28' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechnologySection() {
  return (
    <section
      id="technology"
      className="py-28 px-6 md:px-12 relative overflow-hidden"
      style={{ background: '#0a0a0a' }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#F28C28' }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mb-4">Our Approach</div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Powered by <span style={{ color: '#F28C28' }}>Innovation</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Our proprietary technology stack drives every product from surplus ingredient to
            premium consumer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {technologies.slice(0, 3).map((tech) => (
            <TechCard key={tech.title} tech={tech} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {technologies.slice(3).map((tech) => (
            <TechCard key={tech.title} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TechCard({ tech }: { tech: { title: string; description: string; icon: string } }) {
  return (
    <div
      className="group rounded-2xl p-6 border border-white/5 hover:border-[#F28C28]/30 transition-all duration-300"
      style={{ background: '#111' }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform"
        style={{ background: 'rgba(242,140,40,0.1)' }}
      >
        {tech.icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-3">{tech.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{tech.description}</p>
      <div
        className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
        style={{ background: 'linear-gradient(90deg, #F28C28, transparent)' }}
      />
    </div>
  )
}

function InvestorsSection() {
  return (
    <section
      id="investors"
      className="py-28 px-6 md:px-12 relative overflow-hidden"
      style={{ background: '#000' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(242,140,40,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-tag mb-6">Investors & Partners</div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Grow With Us
            <br />
            <span style={{ color: '#F28C28' }}>Globally.</span>
          </h2>
          <div className="accent-line w-16 mx-auto mb-8" />
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            Seeking strategic partners, distributors and investors for international expansion.
          </p>

          {/* Partner opportunity cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-12 text-left">
            {[
              {
                title: 'Strategic Partners',
                desc: 'Co-develop new dessert formats and regional concepts.',
                icon: '🤝',
              },
              {
                title: 'Distributors',
                desc: 'Bring My Way Platform products to foodservice markets worldwide.',
                icon: '🌍',
              },
              {
                title: 'Investors',
                desc: 'Fuel our international expansion and R&D pipeline.',
                icon: '📈',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-5 border border-white/10 hover:border-[#F28C28]/40 transition-colors"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary text-base">
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="py-28 px-6 md:px-12" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-tag mb-4">Contact</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Let's Build the
              <br />
              <span style={{ color: '#F28C28' }}>Future of Food.</span>
            </h2>
            <div className="accent-line w-16 mb-8" />
            <p className="text-white/60 leading-relaxed mb-10">
              Whether you're a potential partner, distributor, investor, or just want to learn more
              about MetaBake Innovations — we'd love to hear from you.
            </p>

            <a
              href="mailto:info@metabakeinnovations.com"
              className="group flex items-center gap-4 hover:opacity-80 transition-opacity"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(242,140,40,0.15)' }}
              >
                <svg
                  className="w-5 h-5"
                  style={{ color: '#F28C28' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-xs text-white/30 uppercase tracking-wider mb-0.5">Email</div>
                <div className="text-white font-medium group-hover:text-[#F28C28] transition-colors">
                  info@metabakeinnovations.com
                </div>
              </div>
            </a>
          </div>

          {/* Contact image placeholder */}
          <div>
            <div
              className="aspect-[4/3] rounded-2xl flex flex-col items-center justify-center gap-3 border border-white/10"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={0.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-xs tracking-widest uppercase text-white/20">Contact Image</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer
      className="px-6 md:px-12 py-12 border-t border-white/5"
      style={{ background: '#000' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#hero" className="flex items-center">
            <img
              src="/metabake-logo.png"
              alt="MetaBake Innovations"
              className="h-16 md:h-[4.2rem] w-auto max-w-[308px] object-contain"
            />
          </a>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/30">
            <a href="#about" className="hover:text-white/70 transition-colors">About</a>
            <a href="#products" className="hover:text-white/70 transition-colors">My Way Platform</a>
            <a href="#technology" className="hover:text-white/70 transition-colors">Technology</a>
            <a href="#investors" className="hover:text-white/70 transition-colors">Investors</a>
            <a href="#contact" className="hover:text-white/70 transition-colors">Contact</a>
          </div>

          <div className="text-white/20 text-sm">
            © {new Date().getFullYear()} MetaBake Innovations
          </div>
        </div>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <TechnologySection />
      <InvestorsSection />
      <ContactSection />
      <Footer />
    </>
  )
}
