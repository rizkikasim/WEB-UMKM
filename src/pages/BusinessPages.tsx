import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'
import { galleryImages, whatsappUrl } from '../data'
import { BusinessFacts, ContactStrip } from './HomePage'
import { PageIntro, Photo, SectionTitle, WhatsAppLink } from '../components/shared'

export function AboutPage() {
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

export function ServicesPage() {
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

export function GalleryPage() {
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

export function ContactPage() {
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
