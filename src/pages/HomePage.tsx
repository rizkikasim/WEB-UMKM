import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCmsCollections, useCmsPage } from '../cms/useCms'
import { ProductCard } from '../components/ProductCard'
import { ArticleCard } from '../components/ArticleCard'
import { Photo, SectionTitle, WhatsAppLink } from '../components/shared'

function HeroSection() {
  const content = useCmsPage('home')
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">{content.heroEyebrow}</span>
        <h1>{content.heroTitle}</h1>
        <p>{content.heroText}</p>
        <div className="hero-actions">
          <Link className="button button-green" to="/products">Jelajahi produk</Link>
          <Link className="text-link" to="/about">Kenali cerita kami</Link>
        </div>
        <div className="hero-note">
          <span className="hero-note-line" />
          <p>{content.heroNote}</p>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame">
          <Photo
            src={content.heroImage}
            alt="Kerajinan keramik bernuansa bumi di atas meja"
            className="hero-image"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="hero-caption">
          <span>01 / 04</span>
          <p>Jejak tangan, cerita yang tinggal.</p>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>LOKAL</span>
          <span>DENGAN</span>
          <b>HATI</b>
        </div>
      </div>
    </section>
  )
}

export function BusinessFacts() {
  const content = useCmsPage('home')
  const { businessFacts, products } = useCmsCollections()
  const facts = [
    ...businessFacts.map(({ label, value }) => ({ label, value })),
    { label: 'Produk contoh di katalog', value: `${products.length} item` },
  ]
  return (
    <section className="facts-section" aria-labelledby="facts-heading">
      <div className="facts-lead">
        <span className="eyebrow">{content.factsEyebrow}</span>
        <h2 id="facts-heading">{content.factsTitle}</h2>
      </div>
      <div className="facts-list">
        {facts.map(({ label, value }) => (
          <div className="fact" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function CategorySection() {
  const content = useCmsPage('home')
  const { categories } = useCmsCollections()
  return (
    <section className="section-wrap category-section">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow={content.categoryEyebrow}
          title={content.categoryTitle}
          text={content.categoryText}
        />
        <Link className="text-link" to="/products">Lihat semua produk</Link>
      </div>
      {categories.length ? (
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to={`/products?category=${category.id}`}
              className={`category-card category-card-${index + 1}`}
              key={category.id}
            >
              <Photo src={category.image} alt={category.name} />
              <span className="category-index">0{index + 1}</span>
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <p>{category.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : <p className="empty-content-note">Kategori akan ditampilkan setelah ditambahkan di CMS.</p>}
    </section>
  )
}

function FeaturedProducts() {
  const content = useCmsPage('home')
  const { products } = useCmsCollections()
  const featured = products.slice(0, 4)
  return (
    <section className="section-wrap featured-section">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow={content.productsEyebrow}
          title={content.productsTitle}
          text={content.productsText}
        />
        <Link className="text-link" to="/products">Buka katalog</Link>
      </div>
      {featured.length ? (
        <div className="product-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : <p className="empty-content-note">Produk akan ditampilkan setelah ditambahkan di CMS.</p>}
    </section>
  )
}

function AboutPreview() {
  const content = useCmsPage('home')
  return (
    <section className="about-preview">
      <div className="about-preview-image">
        <Photo
          src={content.aboutImage}
          alt="Kerajinan dan material alami di ruang kerja"
        />
        <span className="image-caption">Ruang untuk karya dan keseharian</span>
      </div>
      <div className="about-preview-copy">
        <SectionTitle
          eyebrow={content.aboutEyebrow}
          title={content.aboutTitle}
        />
        <p>{content.aboutText}</p>
        <p className="muted-copy">{content.aboutNote}</p>
        <Link className="button button-outline" to="/about">Baca tentang kami</Link>
      </div>
    </section>
  )
}

function ValueSection() {
  const content = useCmsPage('home')
  const { homeValues } = useCmsCollections()
  return (
    <section className="values-section">
      <div className="section-wrap values-inner">
        <div className="values-heading">
          <SectionTitle
            eyebrow={content.valuesEyebrow}
            title={content.valuesTitle}
            text={content.valuesText}
          />
        </div>
        {homeValues.length ? (
          <div className="values-list">
            {homeValues.map((value, index) => (
              <article className="value-row" key={value.id}>
                <span>{value.number ?? `0${index + 1}`}</span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
                <ChevronRight size={19} aria-hidden="true" />
              </article>
            ))}
          </div>
        ) : <p className="empty-content-note">Prinsip usaha akan ditampilkan setelah ditambahkan di CMS.</p>}
      </div>
    </section>
  )
}

function PromoSection() {
  const content = useCmsPage('home')
  return (
    <section className="promo-section">
      <div className="promo-copy">
        <span className="eyebrow">{content.promoEyebrow}</span>
        <h2>{content.promoTitle}</h2>
        <p>{content.promoText}</p>
        <WhatsAppLink className="button button-cream" message="Halo NUSANTARA GOODS, saya ingin meracik paket hadiah.">
          Bicarakan paket hadiah
        </WhatsAppLink>
      </div>
      <div className="promo-image">
        <Photo
          src={content.promoImage}
          alt="Bingkisan dan alat tulis untuk hadiah"
        />
        <span className="promo-image-note">Pilihan yang diracik bersama</span>
      </div>
    </section>
  )
}

function ServicesPreview() {
  const content = useCmsPage('home')
  const { services } = useCmsCollections()
  return (
    <section className="section-wrap services-preview">
      <div className="services-intro">
        <SectionTitle
          eyebrow={content.servicesEyebrow}
          title={content.servicesTitle}
          text={content.servicesText}
        />
        <Link className="text-link" to="/services">Lihat layanan lengkap</Link>
      </div>
      <div className="service-teasers">
        {services.slice(0, 3).map((service, index) => (
          <Link className="service-teaser" to="/services" key={service.id}>
            <span>0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
        {!services.length && <p className="empty-content-note">Layanan akan ditampilkan setelah ditambahkan di CMS.</p>}
      </div>
    </section>
  )
}

function OrderSteps() {
  const content = useCmsPage('home')
  const { orderSteps } = useCmsCollections()
  return (
    <section className="order-section">
      <div className="section-wrap">
        <div className="order-heading">
          <SectionTitle
            eyebrow={content.orderEyebrow}
            title={content.orderTitle}
            text={content.orderText}
          />
          <Link className="button button-outline" to="/products">Mulai dari katalog</Link>
        </div>
        {orderSteps.length ? <ol className="order-steps">
          {orderSteps.map((step, index) => (
            <li key={step.id}>
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol> : <p className="empty-content-note">Langkah pemesanan akan ditampilkan setelah ditambahkan di CMS.</p>}
      </div>
    </section>
  )
}

function GalleryPreview() {
  const content = useCmsPage('home')
  const { gallery } = useCmsCollections()
  return (
    <section className="section-wrap gallery-preview">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow={content.galleryEyebrow}
          title={content.galleryTitle}
          text={content.galleryText}
        />
        <Link className="text-link" to="/gallery">Lihat galeri</Link>
      </div>
      {gallery.length ? <div className="gallery-strip">
        {gallery.slice(0, 3).map((image) => (
          <Link className="gallery-teaser-image" to="/gallery" key={image.src}>
            <Photo src={image.src} alt={image.alt} />
          </Link>
        ))}
      </div> : <p className="empty-content-note">Foto akan ditampilkan setelah ditambahkan di CMS.</p>}
      <p className="asset-note">Foto ilustrasi stok, bukan dokumentasi produk atau tempat usaha.</p>
    </section>
  )
}

function TestimonialsPlaceholder() {
  const content = useCmsPage('home')
  return (
    <section className="testimonial-placeholder">
      <span className="eyebrow">{content.testimonialEyebrow}</span>
      <h2>{content.testimonialTitle}</h2>
      <p>{content.testimonialText}</p>
      <WhatsAppLink className="text-link" message="Halo, saya ingin bertanya tentang NUSANTARA GOODS.">
        Tanya langsung melalui WhatsApp
      </WhatsAppLink>
    </section>
  )
}

function BlogPreview() {
  const content = useCmsPage('home')
  const { articles } = useCmsCollections()
  return (
    <section className="section-wrap blog-preview">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow={content.blogEyebrow}
          title={content.blogTitle}
          text={content.blogText}
        />
        <Link className="text-link" to="/blog">Baca semua tulisan</Link>
      </div>
      {articles.length ? (
        <div className="article-grid">
          {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      ) : <p className="empty-content-note">Artikel akan ditampilkan setelah ditambahkan di CMS.</p>}
    </section>
  )
}

function FAQSection() {
  const content = useCmsPage('home')
  const { faqItems } = useCmsCollections()
  return (
    <section className="faq-section">
      <div className="section-wrap faq-inner">
        <div className="faq-intro">
          <SectionTitle
            eyebrow={content.faqEyebrow}
            title={content.faqTitle}
            text={content.faqText}
          />
          <WhatsAppLink className="text-link" message="Halo, saya punya pertanyaan sebelum memesan.">
            Masih ada yang ingin ditanyakan?
          </WhatsAppLink>
        </div>
        {faqItems.length ? <div className="faq-list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.id} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div> : <p className="empty-content-note">Pertanyaan umum akan ditampilkan setelah ditambahkan di CMS.</p>}
      </div>
    </section>
  )
}

export function ContactStrip() {
  const content = useCmsPage('home')
  return (
    <section className="contact-strip">
      <div>
        <span className="eyebrow">{content.contactEyebrow}</span>
        <h2>{content.contactTitle}</h2>
        <p>{content.contactText}</p>
      </div>
      <WhatsAppLink className="button button-cream">Hubungi melalui WhatsApp</WhatsAppLink>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BusinessFacts />
      <CategorySection />
      <FeaturedProducts />
      <AboutPreview />
      <ValueSection />
      <PromoSection />
      <ServicesPreview />
      <OrderSteps />
      <GalleryPreview />
      <TestimonialsPlaceholder />
      <BlogPreview />
      <FAQSection />
      <ContactStrip />
    </>
  )
}
