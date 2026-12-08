import { formatCurrency, type FAQEntry, type Product } from './data'

/**
 * Jawaban asisten masih memakai data contoh. Setiap aturan berisi kata kunci
 * yang dicocokkan dengan pertanyaan pengunjung; ganti isi `answer` atau `faqId`
 * dengan sumber lain (misalnya API) tanpa mengubah komponen ChatWidget.
 */

export type ChatContext = {
  whatsapp: string
  hours: string
  address: string
  email: string
  faq: FAQEntry[]
  products: Product[]
}

export type ChatReply = {
  id: string
  text: string
  suggestWhatsApp: boolean
  linkTo?: string
  linkLabel?: string
}

type ChatRule = {
  id: string
  keywords: string[]
  answer?: string | ((context: ChatContext) => string)
  faqId?: string
  linkTo?: string
  linkLabel?: string
  suggestWhatsApp?: boolean
}

export const chatGreeting =
  'Halo, saya asisten NUSANTARA GOODS. Saya bisa membantu soal stok, harga, ongkir, jam layanan, dan cara memesan.'

export const chatQuickReplies = ['Cek stok', 'Ongkir', 'Cara pesan', 'Jam operasional']

const notConfiguredAnswer = (label: string) =>
  `${label} belum dicantumkan di situs ini. Silakan tanyakan langsung melalui WhatsApp.`

/** Nomor bawaan di src/cms/definitions.ts bukan nomor usaha yang sebenarnya. */
const dummyWhatsApp = '6280000000000'

function isRealValue(value: string) {
  const trimmed = value.trim()
  return (
    trimmed.length > 0 &&
    !/^\[.*\]$/.test(trimmed) &&
    !/placeholder/i.test(trimmed) &&
    trimmed.replace(/\D/g, '') !== dummyWhatsApp
  )
}

function siteDetail(label: string, value: string) {
  return isRealValue(value) ? `${label} yang tercatat: ${value}.` : notConfiguredAnswer(label)
}

const rules: ChatRule[] = [
  {
    id: 'sapaan',
    keywords: ['halo', 'hai', 'hi', 'pagi', 'siang', 'sore', 'malam', 'permisi', 'assalamualaikum'],
    answer:
      'Halo, terima kasih sudah mampir. Tanyakan saja soal produk, harga, ongkir, jam layanan, atau cara memesan.',
  },
  {
    id: 'stok',
    keywords: ['stok', 'tersedia', 'ketersediaan', 'ready', 'masih ada'],
    faqId: 'cek-stok',
    suggestWhatsApp: true,
  },
  {
    id: 'harga',
    keywords: ['harga', 'promo', 'diskon', 'termurah', 'kemahalan'],
    answer:
      'Harga tercantum di setiap kartu produk dan di ringkasan pesanan. Katalog ini masih memakai data contoh, jadi harga akhir dikonfirmasi sebelum pesanan disepakati.',
    linkTo: '/products',
    linkLabel: 'Lihat katalog',
  },
  {
    id: 'ongkir',
    keywords: ['ongkir', 'ongkos kirim', 'pengiriman', 'kurir', 'shipping', 'dikirim'],
    faqId: 'ongkir',
  },
  {
    id: 'pembayaran',
    keywords: ['bayar', 'pembayaran', 'transfer', 'qris', 'cod', 'metode'],
    faqId: 'pembayaran',
    suggestWhatsApp: true,
  },
  {
    id: 'pesanan-khusus',
    keywords: ['custom', 'pesanan khusus', 'ukuran', 'grosir', 'reseller', 'hadiah', 'paket'],
    faqId: 'pesanan-khusus',
    linkTo: '/services',
    linkLabel: 'Lihat layanan',
  },
  {
    id: 'jam',
    keywords: ['jam', 'buka', 'tutup', 'operasional'],
    answer: (context) => siteDetail('Jam layanan', context.hours),
  },
  {
    id: 'alamat',
    keywords: ['alamat', 'lokasi', 'di mana', 'dimana', 'offline', 'kunjungan'],
    answer: (context) => siteDetail('Alamat usaha', context.address),
    suggestWhatsApp: true,
  },
  {
    id: 'kontak',
    keywords: ['kontak', 'whatsapp', 'telepon', 'telpon', 'email', 'hubungi', 'admin'],
    answer: (context) => {
      const channels = [
        isRealValue(context.whatsapp) ? `WhatsApp ${context.whatsapp.trim()}` : null,
        isRealValue(context.email) ? `email ${context.email.trim()}` : null,
      ].filter((channel): channel is string => channel !== null)
      return channels.length
        ? `Kontak usaha: ${channels.join(' dan ')}.`
        : 'Nomor WhatsApp dan email usaha belum dicantumkan di situs ini.'
    },
    suggestWhatsApp: true,
  },
  {
    id: 'cara-pesan',
    keywords: ['cara pesan', 'cara order', 'pemesanan', 'checkout', 'pesan', 'beli', 'order'],
    answer:
      'Pilih produk di katalog, tekan "Tambah ke Pesanan", lalu periksa ringkasan di panel pesanan. Kirim ringkasan itu lewat WhatsApp agar stok, ongkir, dan pembayaran bisa dikonfirmasi sebelum transaksi.',
    linkTo: '/products',
    linkLabel: 'Mulai dari katalog',
  },
  {
    id: 'keranjang',
    keywords: ['keranjang', 'cart', 'ringkasan pesanan'],
    answer:
      'Isi keranjang disimpan di perangkat ini, jadi tetap ada setelah halaman dimuat ulang. Panel ringkasan bisa dibuka lewat ikon tas di header atau dari halaman keranjang.',
    linkTo: '/cart',
    linkLabel: 'Buka keranjang',
  },
  {
    id: 'katalog',
    keywords: ['produk', 'katalog', 'jual', 'apa saja', 'kategori', 'rekomendasi'],
    answer:
      'Katalog berisi empat kategori: kriya & rumah, tekstil, kopi & seduh, dan pangan lokal. Setiap produk punya halaman detail sendiri.',
    linkTo: '/products',
    linkLabel: 'Lihat produk',
  },
  {
    id: 'komplain',
    keywords: ['rusak', 'komplain', 'retur', 'ganti', 'bermasalah', 'salah kirim'],
    faqId: 'barang-bermasalah',
    suggestWhatsApp: true,
  },
  {
    id: 'terima-kasih',
    keywords: ['terima kasih', 'makasih', 'thanks', 'thank you'],
    answer:
      'Sama-sama. Kalau ada pertanyaan lain soal produk atau pesanan, tulis saja di sini.',
  },
]

export function normalizeChatText(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function hasKeyword(input: string, keyword: string) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?:^|\\s)${escaped}(?=\\s|$)`).test(input)
}

function bestRule(input: string) {
  let best: { rule: ChatRule; score: number } | null = null
  for (const rule of rules) {
    const score = rule.keywords.reduce(
      (total, keyword) => (hasKeyword(input, keyword) ? total + keyword.length : total),
      0,
    )
    if (score > 0 && (!best || score > best.score)) best = { rule, score }
  }
  return best?.rule ?? null
}

function findProduct(input: string, products: Product[]) {
  return products.find((product) => {
    const name = normalizeChatText(product.name)
    if (!name) return false
    if (hasKeyword(input, name)) return true
    return name.split(' ').some((word) => word.length >= 4 && hasKeyword(input, word))
  })
}

function productLine(product: Product) {
  return `${product.name}: ${formatCurrency(product.price)}. Detail dan tombol pesan ada di halaman produk.`
}

export function resolveChatReply(input: string, context: ChatContext): ChatReply {
  const normalized = normalizeChatText(input)
  const product = findProduct(normalized, context.products)
  const rule = bestRule(normalized)

  if (!rule) {
    if (product) {
      return {
        id: 'produk',
        text: productLine(product),
        suggestWhatsApp: true,
        linkTo: `/products/${product.id}`,
        linkLabel: `Lihat ${product.name}`,
      }
    }
    return {
      id: 'fallback',
      text:
        'Saya belum punya jawaban untuk pertanyaan itu. Coba tanyakan soal stok, harga, ongkir, jam layanan, atau cara pesan. Kalau perlu, lanjutkan lewat WhatsApp.',
      suggestWhatsApp: true,
    }
  }

  const faqAnswer = rule.faqId
    ? context.faq.find((entry) => entry.id === rule.faqId)?.answer
    : undefined
  const answer =
    faqAnswer ?? (typeof rule.answer === 'function' ? rule.answer(context) : rule.answer ?? '')

  return {
    id: rule.id,
    text: product ? `${answer}\n\n${productLine(product)}` : answer,
    suggestWhatsApp: rule.suggestWhatsApp ?? false,
    linkTo: rule.linkTo ?? (product ? `/products/${product.id}` : undefined),
    linkLabel: rule.linkLabel ?? (product ? `Lihat ${product.name}` : undefined),
  }
}

