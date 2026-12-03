import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Info,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import { CartProvider } from './CartContext'
import { useCart } from './useCart'
import {
  articles,
  categories,
  categoryName,
  formatCurrency,
  galleryImages,
  products,
  whatsappUrl,
  type Article,
  type Product,
} from './data'

const waMessage = 'Halo NUSANTARA GOODS, saya ingin bertanya tentang produk.'
const currentYear = new Date().getFullYear()

// Icons are limited to shopping, navigation, and quantity actions so their meaning stays literal.
function Photo({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
}: {
  src?: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
}) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    src ? 'loading' : 'error',
  )

  if (!src || status === 'error') {
    return (
      <div className={`photo-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{src ? 'Foto stok tidak dapat dimuat' : 'Foto produk belum tersedia'}</span>
      </div>
    )
  }
  return (
    <span className="photo-frame" aria-busy={status === 'loading'}>
      {status === 'loading' && <span className="photo-loading" aria-hidden="true">Memuat foto...</span>}
      <img
        className={className}
        src={src}
        alt={alt}
        width="900"
        height="1100"
        loading={loading}
        fetchPriority={fetchPriority}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </span>
  )
}

function WhatsAppLink({
  children,
  className = 'button button-green',
  message = waMessage,
  label,
}: {
  children: ReactNode
  className?: string
  message?: string
  label?: string
}) {
  return (
    <a
      className={className}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  )
}

function AnnouncementBar() {
  return (
    <div className="announcement">
      <p>Gratis ongkir untuk area terpilih. Tanya ketentuannya lewat WhatsApp.</p>
      <WhatsAppLink className="announcement-link" label="Tanyakan promo melalui WhatsApp">
        Tanyakan promo
        <ArrowUpRight size={14} aria-hidden="true" />
      </WhatsAppLink>
    </div>
  )
}

const navLinks = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/about', label: 'Tentang' },
  { to: '/products', label: 'Produk' },
  { to: '/services', label: 'Layanan' },
  { to: '/gallery', label: 'Galeri' },
  { to: '/blog', label: 'Cerita' },
  { to: '/contact', label: 'Kontak' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" to="/" aria-label="NUSANTARA GOODS, beranda">
            <span className="brand-name">NUSANTARA <b>GOODS</b></span>
          </Link>
          <nav
            id="mobile-navigation"
            className={`main-nav ${open ? 'is-open' : ''}`}
            aria-label="Navigasi utama"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <WhatsAppLink className="button button-green nav-mobile-cta">
              Hubungi kami
            </WhatsAppLink>
          </nav>
          <div className="nav-actions">
            <Link className="icon-link search-link" to="/products" aria-label="Cari produk">
              <Search size={19} aria-hidden="true" />
            </Link>
            <Link className="icon-link cart-link" to="/cart" aria-label={`Keranjang, ${count} item`}>
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="cart-count" aria-live="polite">{count}</span>
            </Link>
            <WhatsAppLink className="button button-green nav-desktop-cta">
              Hubungi kami
            </WhatsAppLink>
            <button
              className="icon-link menu-toggle"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
            >
              {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-name">NUSANTARA <b>GOODS</b></span>
          </Link>
          <p>Etalase produk lokal dan karya tangan Indonesia, dikurasi untuk keseharian.</p>
          <WhatsAppLink className="footer-contact-link">Percakapan melalui WhatsApp</WhatsAppLink>
        </div>
        <div className="footer-links">
          <h2>Jelajahi</h2>
          <Link to="/about">Tentang kami</Link>
          <Link to="/products">Semua produk</Link>
          <Link to="/services">Layanan</Link>
          <Link to="/gallery">Galeri</Link>
          <Link to="/blog">Cerita & panduan</Link>
        </div>
        <div className="footer-links">
          <h2>Pilihan produk</h2>
          {categories.map((category) => (
            <Link key={category.id} to={`/products?category=${category.id}`}>
              {category.name}
            </Link>
          ))}
          <Link to="/cart">Keranjang belanja</Link>
        </div>
        <div className="footer-contact">
          <h2>Kontak usaha</h2>
          <p><span>Alamat</span><strong>[ALAMAT USAHA]</strong></p>
          <p><span>Email</span><strong>[EMAIL USAHA]</strong></p>
          <p><span>Jam layanan</span><strong>[JAM OPERASIONAL]</strong></p>
          <p><span>WhatsApp</span><strong>Nomor placeholder</strong></p>
          <p><span>Media sosial</span><strong>[TAUTAN SOSIAL USAHA]</strong></p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} NUSANTARA GOODS</span>
        <span>Identitas kontak dan data usaha menunggu konfirmasi pemilik.</span>
      </div>
    </footer>
  )
}

function Toast() {
  const { notice, setNotice } = useCart()
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 4200)
    return () => window.clearTimeout(timer)
  }, [notice, setNotice])
  if (!notice) return null
  return (
    <div className="toast" role="status">
      <Info size={17} aria-hidden="true" />
      <span>{notice}</span>
      <button type="button" onClick={() => setNotice(null)} aria-label="Tutup notifikasi">
        <X size={17} aria-hidden="true" />
      </button>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <Toast />
      <ScrollToTop />
    </>
  )
}

function SectionTitle({
  eyebrow,
  title,
  text,
  align = 'left',
}: {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-title ${align === 'center' ? 'centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string
  title: string
  description: string
}) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{kicker}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  )
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">Pilihan dari tangan-tangan lokal</span>
        <h1>Benda baik, dibuat dekat dan berarti.</h1>
        <p>
          Temukan kriya, tekstil, dan rasa Nusantara yang dirancang untuk menemani
          keseharian. Pilih dengan tenang, pesan langsung bersama kami.
        </p>
        <div className="hero-actions">
          <Link className="button button-green" to="/products">Jelajahi produk</Link>
          <Link className="text-link" to="/about">Kenali cerita kami</Link>
        </div>
        <div className="hero-note">
          <span className="hero-note-line" />
          <p>Produk lokal, sentuhan personal, cerita yang layak dibawa pulang.</p>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame">
          <Photo
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=88"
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

function BusinessFacts() {
  return (
    <section className="facts-section" aria-labelledby="facts-heading">
      <div className="facts-lead">
        <span className="eyebrow">Data usaha</span>
        <h2 id="facts-heading">Cerita kami akan lebih lengkap dengan angka yang nyata.</h2>
      </div>
      <div className="facts-list">
        {[
          ['Pelanggan', '[DATA NYATA]'],
          ['Produk terjual', '[DATA NYATA]'],
          ['Mitra lokal', '[DATA NYATA]'],
          ['Tahun berkarya', '[DATA NYATA]'],
          ['Kepuasan pelanggan', '[DATA NYATA]'],
          ['Produk contoh di katalog', `${products.length} item`],
        ].map(([label, value]) => (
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
  return (
    <section className="section-wrap category-section">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow="Ruang jelajah"
          title="Temukan yang terasa dekat."
          text="Mulai dari benda untuk rumah hingga teman untuk waktu rehat."
        />
        <Link className="text-link" to="/products">Lihat semua produk</Link>
      </div>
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
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`Detail ${product.name}`}>
        <Photo src={product.image} alt={product.name} />
        {product.label && <span className="product-label">{product.label}</span>}
      </Link>
      <div className="product-meta">
        <span>{categoryName(product.category)}</span>
        <span className="product-dot" aria-hidden="true">•</span>
        <span>Buatan lokal</span>
      </div>
      <div className="product-title-row">
        <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
        <button
          className="add-icon"
          type="button"
          onClick={() => add(product)}
          aria-label={`Tambahkan ${product.name} ke keranjang`}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
      <p className="product-description">{product.description}</p>
      <div className="price-line">
        <strong>{formatCurrency(product.price)}</strong>
        {product.previousPrice && <del>{formatCurrency(product.previousPrice)}</del>}
      </div>
      <button className="product-add" type="button" onClick={() => add(product)}>
        Tambah ke keranjang
      </button>
    </article>
  )
}

function FeaturedProducts() {
  const featured = products.slice(0, 4)
  return (
    <section className="section-wrap featured-section">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow="Pilihan minggu ini"
          title="Benda yang ingin dibawa pulang."
          text="Setiap produk di katalog ini adalah contoh pilihan lokal. Tanyakan detail stok sebelum memesan."
        />
        <Link className="text-link" to="/products">Buka katalog</Link>
      </div>
      <div className="product-grid">
        {featured.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="about-preview">
      <div className="about-preview-image">
        <Photo
          src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1100&q=85"
          alt="Kerajinan dan material alami di ruang kerja"
        />
        <span className="image-caption">Ruang untuk karya dan keseharian</span>
      </div>
      <div className="about-preview-copy">
        <SectionTitle
          eyebrow="Tentang Nusantara Goods"
          title="Karya lokal punya tempat di rumah kita."
        />
        <p>
          NUSANTARA GOODS adalah konsep etalase untuk produk lokal dan karya
          tangan Indonesia. Kami ingin membuat proses memilih terasa lebih
          personal, dengan informasi yang jelas dan percakapan yang mudah.
        </p>
        <p className="muted-copy">
          Profil usaha, lokasi, dan kisah para pembuat akan dilengkapi setelah
          data dari pemilik tersedia.
        </p>
        <Link className="button button-outline" to="/about">Baca tentang kami</Link>
      </div>
    </section>
  )
}

function ValueSection() {
  const values = [
    { number: '01', title: 'Pilihan yang cermat', text: 'Katalog dirancang untuk mempertemukan benda berguna dengan cerita pembuatnya.' },
    { number: '02', title: 'Harga yang jelas', text: 'Setiap harga ditampilkan terbuka, sebelum produk masuk ke keranjang.' },
    { number: '03', title: 'Percakapan personal', text: 'Tanyakan ukuran, stok, dan kebutuhan hadiah langsung melalui WhatsApp.' },
    { number: '04', title: 'Karya lokal', text: 'Ruang etalase ini berfokus pada produk lokal dan buatan tangan Indonesia.' },
  ]
  return (
    <section className="values-section">
      <div className="section-wrap values-inner">
        <div className="values-heading">
          <SectionTitle
            eyebrow="Cara kami memilih"
            title="Hal kecil yang membuat belanja terasa lebih baik."
            text="Empat prinsip ini menjadi arah kurasi dan layanan NUSANTARA GOODS."
          />
        </div>
        <div className="values-list">
          {values.map((value) => (
            <article className="value-row" key={value.number}>
              <span>{value.number}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
              <ChevronRight size={19} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PromoSection() {
  return (
    <section className="promo-section">
      <div className="promo-copy">
        <span className="eyebrow">Untuk momen memberi</span>
        <h2>Racik hadiah yang terasa personal.</h2>
        <p>
          Padukan produk pilihan menjadi bingkisan. Ceritakan momen dan anggaran
          Anda, lalu kami bantu cek pilihan serta ketersediaannya.
        </p>
        <WhatsAppLink className="button button-cream" message="Halo NUSANTARA GOODS, saya ingin meracik paket hadiah.">
          Bicarakan paket hadiah
        </WhatsAppLink>
      </div>
      <div className="promo-image">
        <Photo
          src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85"
          alt="Bingkisan dan alat tulis untuk hadiah"
        />
        <span className="promo-image-note">Pilihan yang diracik bersama</span>
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="section-wrap services-preview">
      <div className="services-intro">
        <SectionTitle
          eyebrow="Layanan"
          title="Ada kebutuhan khusus?"
          text="Kami menyiapkan beberapa cara untuk membantu pesanan Anda."
        />
        <Link className="text-link" to="/services">Lihat layanan lengkap</Link>
      </div>
      <div className="service-teasers">
        {[
          ['Pesanan khusus', 'Diskusikan ukuran, warna, atau susunan produk sebelum memesan.'],
          ['Kirim sebagai hadiah', 'Tanyakan pilihan kemasan dan pengiriman ke penerima.'],
          ['Pesanan jumlah banyak', 'Hubungi kami untuk ketersediaan dan penawaran grosir.'],
        ].map(([title, text], index) => (
          <Link className="service-teaser" to="/services" key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}

function OrderSteps() {
  const steps = [
    ['Pilih produk', 'Jelajahi katalog dan baca informasi setiap produk.'],
    ['Atur pilihan', 'Tambahkan barang ke keranjang, lalu sesuaikan jumlahnya.'],
    ['Periksa pesanan', 'Tinjau kembali daftar dan total sebelum melanjutkan.'],
    ['Lanjut ke WhatsApp', 'Kirim ringkasan pesanan untuk konfirmasi stok dan pengiriman.'],
  ]
  return (
    <section className="order-section">
      <div className="section-wrap">
        <div className="order-heading">
          <SectionTitle
            eyebrow="Cara memesan"
            title="Dari etalase ke percakapan."
            text="Pembayaran dan detail kirim dikonfirmasi langsung setelah pesanan dikirim."
          />
          <Link className="button button-outline" to="/products">Mulai dari katalog</Link>
        </div>
        <ol className="order-steps">
          {steps.map(([title, text], index) => (
            <li key={title}>
              <span className="step-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function GalleryPreview() {
  return (
    <section className="section-wrap gallery-preview">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow="Potongan suasana"
          title="Bahan, bentuk, dan tekstur."
          text="Foto stok ini menjadi placeholder visual sampai dokumentasi usaha tersedia."
        />
        <Link className="text-link" to="/gallery">Lihat galeri</Link>
      </div>
      <div className="gallery-strip">
        {galleryImages.slice(0, 3).map((image) => (
          <Link className="gallery-teaser-image" to="/gallery" key={image.src}>
            <Photo src={image.src} alt={image.alt} />
          </Link>
        ))}
      </div>
      <p className="asset-note">Foto ilustrasi stok, bukan dokumentasi produk atau tempat usaha.</p>
    </section>
  )
}

function TestimonialsPlaceholder() {
  return (
    <section className="testimonial-placeholder">
      <span className="eyebrow">Ulasan pelanggan</span>
      <h2>Ulasan terverifikasi akan hadir di sini.</h2>
      <p>
        Kami belum menerima ulasan pelanggan yang dapat ditampilkan. Tidak ada
        kutipan atau identitas pelanggan yang dibuat-buat.
      </p>
      <WhatsAppLink className="text-link" message="Halo, saya ingin bertanya tentang NUSANTARA GOODS.">
        Tanya langsung melalui WhatsApp
      </WhatsAppLink>
    </section>
  )
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      <Link to={`/blog/${article.id}`} className="article-image">
        <Photo src={article.image} alt={article.title} />
      </Link>
      <div className="article-copy">
        <span>{article.date}</span>
        <h3><Link to={`/blog/${article.id}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link to={`/blog/${article.id}`} className="article-link">Baca tulisan</Link>
      </div>
    </article>
  )
}

function BlogPreview() {
  return (
    <section className="section-wrap blog-preview">
      <div className="section-heading-row">
        <SectionTitle
          eyebrow="Jurnal kecil"
          title="Catatan untuk memilih dan merawat."
          text="Panduan praktis dari rumah, kebiasaan, dan benda yang dipakai sehari-hari."
        />
        <Link className="text-link" to="/blog">Baca semua tulisan</Link>
      </div>
      <div className="article-grid">
        {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
      </div>
    </section>
  )
}

const faqs = [
  {
    question: 'Bagaimana cara memastikan produk masih tersedia?',
    answer: 'Katalog ini menggunakan data contoh. Sebelum membayar, kirim nama produk melalui WhatsApp untuk konfirmasi stok dan detail terbaru.',
  },
  {
    question: 'Bisakah saya meminta ukuran atau susunan hadiah tertentu?',
    answer: 'Bisa ditanyakan melalui WhatsApp. Kami akan membicarakan pilihan, ketersediaan, dan estimasi waktu sebelum pesanan disepakati.',
  },
  {
    question: 'Metode pembayaran apa yang tersedia?',
    answer: 'Metode pembayaran akan dikonfirmasi saat percakapan pemesanan. Jangan melakukan pembayaran sebelum menerima rincian resmi dari pemilik usaha.',
  },
  {
    question: 'Bagaimana cara menghitung ongkos kirim?',
    answer: 'Ongkos kirim bergantung pada tujuan dan ukuran paket. Sampaikan kota tujuan saat mengirim ringkasan pesanan.',
  },
  {
    question: 'Apa yang harus dilakukan jika barang diterima dalam kondisi bermasalah?',
    answer: 'Hubungi layanan usaha dengan foto kondisi paket dan produk sesegera mungkin. Kebijakan penggantian perlu dikonfirmasi sebelum transaksi.',
  },
]

function FAQSection() {
  return (
    <section className="faq-section">
      <div className="section-wrap faq-inner">
        <div className="faq-intro">
          <SectionTitle
            eyebrow="Pertanyaan umum"
            title="Sebelum memilih, cari tahu dulu."
            text="Jawaban ini membantu menyiapkan percakapan pemesanan."
          />
          <WhatsAppLink className="text-link" message="Halo, saya punya pertanyaan sebelum memesan.">
            Masih ada yang ingin ditanyakan?
          </WhatsAppLink>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactStrip() {
  return (
    <section className="contact-strip">
      <div>
        <span className="eyebrow">Ada yang ingin ditanyakan?</span>
        <h2>Mulai dari percakapan yang sederhana.</h2>
        <p>Diskusikan produk, ketersediaan, atau kebutuhan pesanan Anda.</p>
      </div>
      <WhatsAppLink className="button button-cream">Hubungi melalui WhatsApp</WhatsAppLink>
    </section>
  )
}

function HomePage() {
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

function ProductFilters({
  category,
  setCategory,
  search,
  setSearch,
  sort,
  setSort,
}: {
  category: string
  setCategory: (value: string) => void
  search: string
  setSearch: (value: string) => void
  sort: string
  setSort: (value: string) => void
}) {
  return (
    <div className="product-filters">
      <label className="search-field">
        <span className="filter-caption">Cari</span>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Nama atau deskripsi"
        />
      </label>
      <label className="filter-field">
        <span className="filter-caption">Kategori</span>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">Semua kategori</option>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </label>
      <label className="filter-field">
        <span className="filter-caption">Urutkan</span>
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="popular">Popularitas (data contoh)</option>
          <option value="price-low">Harga terendah</option>
          <option value="price-high">Harga tertinggi</option>
          <option value="name">Nama A sampai Z</option>
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </label>
    </div>
  )
}

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [sort, setSort] = useState('popular')
  const category = searchParams.get('category') ?? 'all'
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('id-ID')
    return products
      .filter((product) => category === 'all' || product.category === category)
      .filter((product) =>
        !term ||
        `${product.name} ${product.description} ${categoryName(product.category)}`
          .toLocaleLowerCase('id-ID')
          .includes(term),
      )
      .sort((a, b) => {
        if (sort === 'price-low') return a.price - b.price
        if (sort === 'price-high') return b.price - a.price
        if (sort === 'name') return a.name.localeCompare(b.name, 'id')
        return b.popularity - a.popularity
      })
  }, [category, search, sort])

  const updateCategory = (value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value === 'all') params.delete('category')
    else params.set('category', value)
    setSearchParams(params)
  }

  return (
    <div className="page-shell">
      <PageIntro
        kicker="Katalog pilihan"
        title="Produk untuk ruang dan rutinitas."
        description="Jelajahi produk contoh dari kategori kriya, tekstil, kopi, dan pangan lokal. Hubungi kami untuk mengecek detail dan ketersediaan."
      />
      <section className="section-wrap catalog-section" aria-label="Daftar produk">
        <div className="catalog-tools">
          <span>{filtered.length} produk dalam katalog contoh</span>
          <ProductFilters
            category={category}
            setCategory={updateCategory}
            search={search}
            setSearch={setSearch}
            sort={sort}
            setSort={setSort}
          />
        </div>
        {filtered.length ? (
          <div className="product-grid catalog-grid">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} aria-hidden="true" />
            <h2>Belum ada produk yang cocok.</h2>
            <p>Coba kata kunci lain atau tampilkan semua kategori.</p>
            <button
              className="button button-outline"
              type="button"
              onClick={() => {
                setSearch('')
                updateCategory('all')
              }}
            >
              Tampilkan semua produk
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)
  if (!product) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <PackageCheck size={30} aria-hidden="true" />
          <h1>Produk tidak ditemukan.</h1>
          <p>Produk mungkin sudah tidak tersedia di katalog contoh.</p>
          <Link className="button button-green" to="/products">Kembali ke katalog</Link>
        </div>
      </div>
    )
  }
  return (
    <div className="page-shell product-detail-shell">
      <div className="breadcrumbs">
        <Link to="/">Beranda</Link><ChevronRight size={14} aria-hidden="true" />
        <Link to="/products">Produk</Link><ChevronRight size={14} aria-hidden="true" />
        <span>{product.name}</span>
      </div>
      <section className="product-detail">
        <div className="detail-image">
          <Photo src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{categoryName(product.category)}</span>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.longDescription}</p>
          <div className="detail-price">
            <strong>{formatCurrency(product.price)}</strong>
            {product.previousPrice && <del>{formatCurrency(product.previousPrice)}</del>}
          </div>
          <p className="availability-note">Harga katalog contoh. Konfirmasi stok dan detail produk melalui WhatsApp.</p>
          <div className="detail-actions">
            <div className="quantity-control" aria-label="Jumlah produk">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Kurangi jumlah"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Tambah jumlah">
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
            <button className="button button-green" type="button" onClick={() => add(product, quantity)}>
              <ShoppingBag size={17} aria-hidden="true" />
              Tambah ke keranjang
            </button>
          </div>
          <div className="detail-benefits">
            <p><PackageCheck size={18} aria-hidden="true" /> Pengiriman dikonfirmasi saat pemesanan</p>
            <p><Heart size={18} aria-hidden="true" /> Dibuat untuk menemani keseharian</p>
          </div>
          <WhatsAppLink
            className="detail-question"
            message={`Halo NUSANTARA GOODS, saya ingin bertanya tentang ${product.name}.`}
          >
            Tanyakan tentang produk ini
          </WhatsAppLink>
        </div>
      </section>
      <section className="section-wrap related-section">
        <SectionTitle eyebrow="Pilihan lainnya" title="Mungkin Anda juga suka." />
        <div className="product-grid">
          {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="page-shell">
      <PageIntro
        kicker="Tentang kami"
        title="Etalase lokal, dibuat lebih dekat."
        description="NUSANTARA GOODS adalah konsep usaha untuk produk lokal dan karya tangan Indonesia. Halaman ini menyampaikan arah brand, bukan riwayat usaha yang belum dikonfirmasi."
      />
      <section className="about-page-feature">
        <div className="about-page-image">
          <Photo
            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85"
            alt="Keramik dan bahan alami di atas meja"
          />
        </div>
        <div className="about-page-copy">
          <span className="eyebrow">Cerita brand</span>
          <h2>Membawa pilihan lokal ke dalam keseharian.</h2>
          <p>
            Kami membayangkan tempat memilih produk yang tidak terburu-buru.
            Dari benda untuk rumah sampai kudapan, setiap halaman memberi ruang
            untuk memahami produk sebelum memutuskan.
          </p>
          <p>
            Asal produk, nama pembuat, bahan, dan proses produksi akan ditambahkan
            setelah informasi tersebut dikonfirmasi oleh pemilik usaha.
          </p>
        </div>
      </section>
      <section className="about-values-page">
        <SectionTitle
          eyebrow="Arah dan nilai"
          title="Berangkat dari hal yang ingin kami jaga."
          text="Pernyataan ini adalah prinsip brand, bukan klaim capaian usaha."
        />
        <div className="about-values-grid">
          <article>
            <span>01</span><h3>Visi</h3>
            <p>Menjadi ruang temu yang nyaman antara pembeli dan produk lokal Indonesia.</p>
          </article>
          <article>
            <span>02</span><h3>Misi</h3>
            <p>Menyajikan informasi produk dengan jelas dan membuka jalur komunikasi yang personal.</p>
          </article>
          <article>
            <span>03</span><h3>Nilai</h3>
            <p>Kejujuran informasi, penghargaan terhadap proses, dan pengalaman belanja yang bersahaja.</p>
          </article>
        </div>
      </section>
      <BusinessFacts />
      <ContactStrip />
    </div>
  )
}

const serviceList = [
  {
    id: 'custom',
    title: 'Pesanan khusus',
    text: 'Ceritakan kebutuhan ukuran, warna, atau pilihan produk. Kami akan membantu mengecek apa yang bisa disiapkan.',
    detail: 'Rincian produk, harga, dan waktu pengerjaan dikonfirmasi sebelum pesanan disetujui.',
  },
  {
    id: 'delivery',
    title: 'Pengiriman',
    text: 'Pilih tujuan pengiriman saat menghubungi kami agar biaya dan estimasi dapat diperiksa terlebih dahulu.',
    detail: 'Layanan kurir dan jangkauan pengiriman mengikuti ketersediaan usaha.',
  },
  {
    id: 'wholesale',
    title: 'Pesanan grosir',
    text: 'Untuk kebutuhan acara, toko, atau jumlah lebih banyak, sampaikan perkiraan kuantitas dan jadwal.',
    detail: 'Harga grosir dan stok perlu dikonfirmasi melalui percakapan.',
  },
  {
    id: 'personal',
    title: 'Hadiah personal',
    text: 'Racik produk untuk momen khusus dengan pilihan yang disesuaikan kebutuhan penerima.',
    detail: 'Kartu ucapan dan kemasan dapat ditanyakan sesuai ketersediaan.',
  },
]

function ServicesPage() {
  return (
    <div className="page-shell">
      <PageIntro
        kicker="Layanan"
        title="Pesanan yang menyesuaikan kebutuhan."
        description="Mulai dari pilihan hadiah hingga kebutuhan jumlah banyak, sampaikan kebutuhan Anda agar kami dapat mengecek pilihan yang tersedia."
      />
      <section className="section-wrap service-list">
        {serviceList.map((service, index) => (
          <article className="service-row" key={service.id}>
            <span className="service-number">0{index + 1}</span>
            <div className="service-main">
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </div>
            <p className="service-detail">{service.detail}</p>
            <WhatsAppLink
              className="service-action"
              message={`Halo NUSANTARA GOODS, saya ingin bertanya tentang layanan ${service.title}.`}
              label={`Tanyakan layanan ${service.title} melalui WhatsApp`}
            >
              <ArrowUpRight size={19} aria-hidden="true" />
            </WhatsAppLink>
          </article>
        ))}
      </section>
      <section className="service-note">
        <div>
          <span className="eyebrow">Langkah berikutnya</span>
          <h2>Periksa ketersediaan sebelum membuat rencana.</h2>
        </div>
        <WhatsAppLink className="button button-green">Diskusikan kebutuhan</WhatsAppLink>
      </section>
    </div>
  )
}

function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    if (selected === null) {
      triggerRef.current?.focus()
      return
    }
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowRight') setSelected((value) => value === null ? 0 : (value + 1) % galleryImages.length)
      if (event.key === 'ArrowLeft') setSelected((value) => value === null ? 0 : (value - 1 + galleryImages.length) % galleryImages.length)
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button')
        if (!controls?.length) return
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <div className="page-shell">
      <PageIntro
        kicker="Galeri"
        title="Warna, bahan, dan keseharian."
        description="Galeri menggunakan foto stok sebagai placeholder visual. Foto ini bukan dokumentasi produk, toko, atau proses produksi NUSANTARA GOODS."
      />
      <section className="section-wrap gallery-page-grid" aria-label="Galeri foto stok">
        {galleryImages.map((image, index) => (
          <button
            className={`gallery-tile gallery-tile-${index + 1}`}
            type="button"
            key={image.src}
            onClick={(event) => {
              triggerRef.current = event.currentTarget
              setSelected(index)
            }}
            aria-label={`Perbesar foto: ${image.alt}`}
          >
            <Photo src={image.src} alt={image.alt} />
            <span className="gallery-tile-label">{image.alt}</span>
          </button>
        ))}
      </section>
      <p className="asset-note gallery-disclaimer">Foto stok publik untuk konsep visual, bukan bukti produk dan aktivitas usaha.</p>
      {selected !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau galeri"
          ref={dialogRef}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <button
            ref={closeRef}
            className="lightbox-close"
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Tutup galeri"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            type="button"
            onClick={() => setSelected((selected - 1 + galleryImages.length) % galleryImages.length)}
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <figure>
            <Photo
              key={galleryImages[selected].src}
              src={galleryImages[selected].src}
              alt={galleryImages[selected].alt}
            />
            <figcaption>{galleryImages[selected].alt}</figcaption>
          </figure>
          <button
            className="lightbox-nav lightbox-next"
            type="button"
            onClick={() => setSelected((selected + 1) % galleryImages.length)}
            aria-label="Foto berikutnya"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

function BlogPage() {
  return (
    <div className="page-shell">
      <PageIntro
        kicker="Cerita & panduan"
        title="Catatan untuk hidup bersama benda."
        description="Ide perawatan, inspirasi rumah, dan panduan memilih yang berguna dalam keseharian."
      />
      <section className="section-wrap blog-page-list">
        <div className="blog-featured">
          <Link to={`/blog/${articles[0].id}`} className="blog-featured-image">
            <Photo src={articles[0].image} alt={articles[0].title} />
          </Link>
          <div>
            <span className="eyebrow">{articles[0].date}</span>
            <h2><Link to={`/blog/${articles[0].id}`}>{articles[0].title}</Link></h2>
            <p>{articles[0].excerpt}</p>
            <Link className="text-link" to={`/blog/${articles[0].id}`}>Baca tulisan</Link>
          </div>
        </div>
        <div className="article-grid">
          {articles.slice(1).map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      </section>
    </div>
  )
}

function BlogDetailPage() {
  const { id } = useParams()
  const article = articles.find((item) => item.id === id)
  if (!article) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h1>Tulisan tidak ditemukan.</h1>
          <p>Pilih tulisan yang tersedia di jurnal kami.</p>
          <Link className="button button-green" to="/blog">Kembali ke jurnal</Link>
        </div>
      </div>
    )
  }
  return <ArticleDetail article={article} />
}

function ArticleDetail({ article }: { article: Article }) {
  return (
    <article className="page-shell article-detail">
      <div className="article-detail-header">
        <Link className="back-link" to="/blog"><ChevronLeft size={16} aria-hidden="true" /> Kembali ke cerita</Link>
        <span className="eyebrow">{article.date}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
      </div>
      <Photo src={article.image} alt={article.title} className="article-detail-image" />
      <div className="article-body">
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="asset-note">Foto ilustrasi menggunakan gambar stok.</p>
      </div>
      <div className="article-next">
        <h2>Jelajahi pilihan produk kami.</h2>
        <Link className="button button-green" to="/products">Buka katalog</Link>
      </div>
    </article>
  )
}

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = `Halo NUSANTARA GOODS, saya ${name} (${email}). ${message}`
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <h2>Kirim pertanyaan</h2>
      <p>Setelah formulir valid, pesan akan dibuka di WhatsApp agar dapat Anda kirim.</p>
      <label>
        Nama
        <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} autoComplete="name" />
      </label>
      <label>
        Email
        <input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" autoComplete="email" />
      </label>
      <label>
        Pesan
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} required minLength={8} rows={4} />
      </label>
      <button className="button button-green" type="submit">Lanjutkan ke WhatsApp</button>
    </form>
  )
}

function ContactPage() {
  return (
    <div className="page-shell">
      <PageIntro
        kicker="Kontak"
        title="Mari mulai dengan sapaan."
        description="Tanyakan produk, ketersediaan, atau kebutuhan pesanan. Informasi kontak usaha yang belum terverifikasi ditampilkan sebagai placeholder."
      />
      <section className="section-wrap contact-page-grid">
        <div className="contact-details">
          <span className="eyebrow">Informasi usaha</span>
          <h2>Terhubung dengan tim kami.</h2>
          <div className="contact-detail-list">
            <div><span>WhatsApp</span><strong>Nomor placeholder</strong><WhatsAppLink className="text-link">Buka percakapan</WhatsAppLink></div>
            <div><span>Email</span><strong>[EMAIL USAHA]</strong></div>
            <div><span>Alamat</span><strong>[ALAMAT USAHA]</strong></div>
            <div><span>Jam operasional</span><strong>[JAM OPERASIONAL]</strong></div>
            <div><span>Media sosial</span><strong>[TAUTAN SOSIAL USAHA]</strong></div>
          </div>
          <div className="map-placeholder">
            <span className="map-mark" aria-hidden="true">N</span>
            <p>Lokasi usaha belum dikonfirmasi.</p>
            <span>[PETA USAHA]</span>
          </div>
          <p className="asset-note">Tautan media sosial dan peta akan ditambahkan setelah alamat resmi tersedia.</p>
        </div>
        <ContactForm />
      </section>
    </div>
  )
}

function buildOrderMessage(
  items: Array<{ product: Product; quantity: number }>,
  total: number,
  name: string,
  city: string,
) {
  const lines = items.map(
    ({ product, quantity }) =>
      `• ${product.name} x${quantity} | ${formatCurrency(product.price)} / item | ${formatCurrency(product.price * quantity)}`,
  )
  return [
    'Halo NUSANTARA GOODS, saya ingin melanjutkan pesanan.',
    `Nama: ${name}`,
    `Kota tujuan: ${city}`,
    '',
    'Rincian:',
    ...lines,
    '',
    `Total sementara: ${formatCurrency(total)}`,
    'Mohon konfirmasi stok, ongkir, dan metode pembayaran.',
  ].join('\n')
}

function CartPage() {
  const { items, subtotal, updateQuantity, remove } = useCart()
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [formError, setFormError] = useState('')

  const checkout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!items.length) {
      setFormError('Tambahkan produk sebelum melanjutkan.')
      return
    }
    window.open(
      whatsappUrl(buildOrderMessage(items, subtotal, name, city)),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="page-shell">
      <PageIntro
        kicker="Keranjang"
        title="Periksa pilihan Anda."
        description="Jumlah dan total di bawah ini berasal dari katalog contoh. Konfirmasi ketersediaan serta ongkir lewat WhatsApp sebelum pembayaran."
      />
      <section className="section-wrap cart-layout">
        {items.length ? (
          <>
            <div className="cart-list">
              <div className="cart-list-head"><span>Produk</span><span>Jumlah</span><span>Subtotal</span></div>
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <Link className="cart-item-image" to={`/products/${product.id}`}>
                    <Photo src={product.image} alt={product.name} />
                  </Link>
                  <div className="cart-item-info">
                    <span>{categoryName(product.category)}</span>
                    <h2><Link to={`/products/${product.id}`}>{product.name}</Link></h2>
                    <strong>{formatCurrency(product.price)}</strong>
                    <button className="remove-item" type="button" onClick={() => remove(product.id)}>
                      <Trash2 size={15} aria-hidden="true" /> Hapus
                    </button>
                  </div>
                  <div className="quantity-control cart-quantity" aria-label={`Jumlah ${product.name}`}>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Kurangi jumlah ${product.name}`}
                    >
                      <Minus size={15} aria-hidden="true" />
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Tambah jumlah ${product.name}`}
                    >
                      <Plus size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <strong className="cart-line-total">{formatCurrency(product.price * quantity)}</strong>
                </article>
              ))}
              <Link className="continue-shopping" to="/products"><ChevronLeft size={16} aria-hidden="true" /> Lanjut belanja</Link>
            </div>
            <aside className="cart-summary">
              <span className="eyebrow">Ringkasan</span>
              <h2>Pesanan Anda</h2>
              <div className="summary-row"><span>Total item</span><strong>{items.reduce((sum, item) => sum + item.quantity, 0)}</strong></div>
              <div className="summary-row"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
              <p className="summary-note">Ongkos kirim dan ketersediaan akan dikonfirmasi melalui WhatsApp.</p>
              <form className="checkout-form" onSubmit={checkout}>
                <label>
                  Nama pemesan
                  <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} autoComplete="name" />
                </label>
                <label>
                  Kota tujuan
                  <input value={city} onChange={(event) => setCity(event.target.value)} required minLength={2} autoComplete="address-level2" />
                </label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button className="button button-green checkout-button" type="submit">
                  Lanjut checkout WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </form>
              <p className="checkout-disclaimer">Belum ada pembayaran yang dilakukan di halaman ini.</p>
            </aside>
          </>
        ) : (
          <div className="empty-state cart-empty">
            <ShoppingBag size={32} aria-hidden="true" />
            <h2>Keranjang Anda masih kosong.</h2>
            <p>Pilih produk untuk melihat ringkasan pesanan di sini.</p>
            <Link className="button button-green" to="/products">Lihat produk</Link>
          </div>
        )}
      </section>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="empty-state not-found">
        <span className="eyebrow">404</span>
        <h1>Halaman ini tidak ditemukan.</h1>
        <p>Alamat mungkin berubah atau belum tersedia.</p>
        <Link className="button button-green" to="/">Kembali ke beranda</Link>
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:id" element={<BlogDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  )
}
