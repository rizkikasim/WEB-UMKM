import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { articles, categories, galleryImages, products } from '../data'
import { ProductCard } from '../components/ProductCard'
import { ArticleCard } from '../components/ArticleCard'
import { Photo, SectionTitle, WhatsAppLink } from '../components/shared'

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

export function BusinessFacts() {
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

export function ContactStrip() {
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
