export type Category = {
  id: string
  name: string
  detail: string
  image: string
}

export type Product = {
  id: string
  name: string
  category: string
  description: string
  longDescription: string
  price: number
  previousPrice?: number
  popularity: number
  image: string
  label?: string
}

export type Article = {
  id: string
  title: string
  excerpt: string
  date: string
  image: string
  body: string[]
}

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const categories: Category[] = [
  {
    id: 'kriya',
    name: 'Kriya & rumah',
    detail: 'Benda fungsional dengan sentuhan tangan.',
    image: photo('photo-1610701596007-11502861dcfa', 760),
  },
  {
    id: 'tekstil',
    name: 'Tekstil',
    detail: 'Kain dan aksesori untuk keseharian.',
    image: photo('photo-1600166898405-da9535204843', 760),
  },
  {
    id: 'kopi',
    name: 'Kopi & seduh',
    detail: 'Teman jeda yang diracik dengan cermat.',
    image: photo('photo-1442512595331-e89e73853f31', 760),
  },
  {
    id: 'pangan',
    name: 'Pangan lokal',
    detail: 'Rasa rumahan untuk dibawa pulang.',
    image: photo('photo-1547592180-85f173990554', 760),
  },
]

export const products: Product[] = [
  {
    id: 'mangkuk-senja',
    name: 'Mangkuk Senja',
    category: 'kriya',
    description: 'Keramik meja dengan glasir bumi.',
    longDescription:
      'Sebuah mangkuk keramik untuk sajian harian, dibuat dalam bentuk sederhana yang menonjolkan tekstur glasir alami. Setiap produk dapat memiliki sedikit perbedaan warna.',
    price: 185000,
    previousPrice: 220000,
    popularity: 96,
    image: photo('photo-1610701596007-11502861dcfa'),
    label: 'Harga khusus',
  },
  {
    id: 'selendang-laras',
    name: 'Selendang Laras',
    category: 'tekstil',
    description: 'Kain lembut dengan motif bernuansa alam.',
    longDescription:
      'Selendang serbaguna untuk melengkapi busana maupun dijadikan hadiah. Motif dan ketersediaan dapat ditanyakan sebelum pemesanan.',
    price: 245000,
    popularity: 82,
    image: photo('photo-1600166898405-da9535204843'),
  },
  {
    id: 'kopi-pagi',
    name: 'Kopi Pagi',
    category: 'kopi',
    description: 'Biji kopi pilihan untuk ritual seduh di rumah.',
    longDescription:
      'Kopi dalam kemasan praktis untuk diseduh sesuai cara favorit. Silakan hubungi kami untuk detail profil dan ketersediaan batch.',
    price: 98000,
    popularity: 91,
    image: photo('photo-1442512595331-e89e73853f31'),
  },
  {
    id: 'keranjang-anyam',
    name: 'Keranjang Anyam',
    category: 'kriya',
    description: 'Tempat serbaguna bertekstur anyaman.',
    longDescription:
      'Keranjang anyam untuk penyimpanan ringan di rumah. Ukuran dan detail bahan akan dikonfirmasi sebelum pesanan diproses.',
    price: 165000,
    popularity: 70,
    image: photo('photo-1513519245088-0e12902e5a38'),
  },
  {
    id: 'kue-kering-pandan',
    name: 'Kue Pandan',
    category: 'pangan',
    description: 'Kudapan manis untuk menemani waktu santai.',
    longDescription:
      'Kudapan rumahan dengan aroma pandan yang akrab. Untuk memastikan ketersediaan dan informasi bahan, silakan hubungi kami sebelum memesan.',
    price: 75000,
    popularity: 64,
    image: photo('photo-1547592180-85f173990554'),
  },
  {
    id: 'pouch-kembang',
    name: 'Pouch Kembang',
    category: 'tekstil',
    description: 'Pouch kain praktis untuk barang kecil.',
    longDescription:
      'Pouch kain dengan motif pilihan untuk menyimpan benda kecil saat bepergian. Motif yang tersedia bisa berbeda dari foto.',
    price: 89000,
    popularity: 75,
    image: photo('photo-1512436991641-6745cdb1723f'),
  },
  {
    id: 'paket-hadiah-rantau',
    name: 'Paket Hadiah Rantau',
    category: 'kriya',
    description: 'Racikan produk lokal yang siap diberikan.',
    longDescription:
      'Paket hadiah berisi pilihan produk lokal. Isi dapat disesuaikan dengan anggaran dan ketersediaan melalui konsultasi WhatsApp.',
    price: 320000,
    popularity: 58,
    image: photo('photo-1544816155-12df9643f363'),
  },
  {
    id: 'sambal-rumah',
    name: 'Sambal Rumah',
    category: 'pangan',
    description: 'Pelengkap makan dengan rasa yang akrab.',
    longDescription:
      'Sambal kemasan untuk melengkapi hidangan sehari-hari. Tanyakan stok dan informasi komposisi sebelum melakukan pemesanan.',
    price: 54000,
    popularity: 68,
    image: photo('photo-1596040033229-a9821ebd058d'),
  },
]

export const articles: Article[] = [
  {
    id: 'merawat-kain',
    title: 'Cara sederhana merawat kain bermotif',
    excerpt:
      'Kebiasaan kecil saat mencuci dan menyimpan dapat membantu kain kesayangan bertahan lebih lama.',
    date: 'Tanggal terbit menyusul',
    image: photo('photo-1600166898405-da9535204843'),
    body: [
      'Mulailah dengan membaca petunjuk perawatan yang disertakan pada produk. Untuk kain bermotif, pisahkan dari cucian berwarna kontras dan gunakan cara pencucian yang lembut.',
      'Hindari memeras terlalu kuat. Jemur di tempat teduh dengan sirkulasi udara yang baik, lalu simpan dalam keadaan kering agar kain tetap nyaman digunakan.',
    ],
  },
  {
    id: 'sudut-seduh',
    title: 'Menata sudut seduh di rumah',
    excerpt:
      'Ruang kecil pun bisa terasa istimewa dengan perlengkapan yang dipilih sesuai kebiasaan.',
    date: 'Tanggal terbit menyusul',
    image: photo('photo-1442512595331-e89e73853f31'),
    body: [
      'Pilih permukaan yang mudah dibersihkan, letakkan alat seduh yang paling sering digunakan, dan sisakan ruang untuk menyiapkan minuman dengan nyaman.',
      'Keranjang kecil atau wadah sederhana dapat membantu menjaga perlengkapan tetap rapi. Sesuaikan isi sudut seduh dengan rutinitas rumah, bukan sebaliknya.',
    ],
  },
  {
    id: 'hadiah-bermakna',
    title: 'Memilih hadiah yang terasa personal',
    excerpt:
      'Mulai dari kebiasaan penerima, lalu pilih benda yang akan digunakan dan dinikmati.',
    date: 'Tanggal terbit menyusul',
    image: photo('photo-1544816155-12df9643f363'),
    body: [
      'Hadiah yang berkesan tidak harus rumit. Pikirkan kegiatan yang disukai penerima, warna yang sering dipakai, atau benda kecil yang selalu dibawa.',
      'Jika ingin menggabungkan beberapa produk, tanyakan pilihan kemasan dan ketersediaan lebih awal agar isi paket sesuai kebutuhan.',
    ],
  },
]

export const galleryImages = [
  { src: photo('photo-1610701596007-11502861dcfa'), alt: 'Peralatan keramik bernuansa hangat' },
  { src: photo('photo-1600166898405-da9535204843'), alt: 'Kain dan tekstur serat alami' },
  { src: photo('photo-1442512595331-e89e73853f31'), alt: 'Biji kopi dan perlengkapan seduh' },
  { src: photo('photo-1513519245088-0e12902e5a38'), alt: 'Pilihan dekorasi rumah bernuansa hangat' },
  { src: photo('photo-1512436991641-6745cdb1723f'), alt: 'Pilihan busana dan tekstil' },
  { src: photo('photo-1547592180-85f173990554'), alt: 'Hidangan lokal tersaji di meja' },
]

export const categoryName = (id: string) =>
  categories.find((category) => category.id === id)?.name ?? id

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

export const whatsappUrl = (message: string) =>
  `https://wa.me/6280000000000?text=${encodeURIComponent(message)}`
