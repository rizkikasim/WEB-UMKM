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

export type ContentEntry = {
  id: string
  title: string
  text: string
  detail?: string
  number?: string
}

export type FAQEntry = {
  id: string
  question: string
  answer: string
}

export type BusinessFact = {
  id: string
  label: string
  value: string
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

export const homeValues: ContentEntry[] = [
  { id: 'pilihan-cermat', number: '01', title: 'Pilihan yang cermat', text: 'Katalog dirancang untuk mempertemukan benda berguna dengan cerita pembuatnya.' },
  { id: 'harga-jelas', number: '02', title: 'Harga yang jelas', text: 'Setiap harga ditampilkan terbuka, sebelum produk masuk ke keranjang.' },
  { id: 'percakapan-personal', number: '03', title: 'Percakapan personal', text: 'Tanyakan ukuran, stok, dan kebutuhan hadiah langsung melalui WhatsApp.' },
  { id: 'karya-lokal', number: '04', title: 'Karya lokal', text: 'Ruang etalase ini berfokus pada produk lokal dan buatan tangan Indonesia.' },
]

export const orderSteps: ContentEntry[] = [
  { id: 'pilih-produk', number: '01', title: 'Pilih produk', text: 'Jelajahi katalog dan baca informasi setiap produk.' },
  { id: 'atur-pilihan', number: '02', title: 'Atur pilihan', text: 'Tambahkan barang ke keranjang, lalu sesuaikan jumlahnya.' },
  { id: 'periksa-pesanan', number: '03', title: 'Periksa pesanan', text: 'Tinjau kembali daftar dan total sebelum melanjutkan.' },
  { id: 'lanjut-whatsapp', number: '04', title: 'Lanjut ke WhatsApp', text: 'Kirim ringkasan pesanan untuk konfirmasi stok dan pengiriman.' },
]

export const faqItems: FAQEntry[] = [
  { id: 'cek-stok', question: 'Bagaimana cara memastikan produk masih tersedia?', answer: 'Katalog ini menggunakan data contoh. Sebelum membayar, kirim nama produk melalui WhatsApp untuk konfirmasi stok dan detail terbaru.' },
  { id: 'pesanan-khusus', question: 'Bisakah saya meminta ukuran atau susunan hadiah tertentu?', answer: 'Bisa ditanyakan melalui WhatsApp. Kami akan membicarakan pilihan, ketersediaan, dan estimasi waktu sebelum pesanan disepakati.' },
  { id: 'pembayaran', question: 'Metode pembayaran apa yang tersedia?', answer: 'Metode pembayaran akan dikonfirmasi saat percakapan pemesanan. Jangan melakukan pembayaran sebelum menerima rincian resmi dari pemilik usaha.' },
  { id: 'ongkir', question: 'Bagaimana cara menghitung ongkos kirim?', answer: 'Ongkos kirim bergantung pada tujuan dan ukuran paket. Sampaikan kota tujuan saat mengirim ringkasan pesanan.' },
  { id: 'barang-bermasalah', question: 'Apa yang harus dilakukan jika barang diterima dalam kondisi bermasalah?', answer: 'Hubungi layanan usaha dengan foto kondisi paket dan produk sesegera mungkin. Kebijakan penggantian perlu dikonfirmasi sebelum transaksi.' },
]

export const services: ContentEntry[] = [
  { id: 'custom', title: 'Pesanan khusus', text: 'Ceritakan kebutuhan ukuran, warna, atau pilihan produk. Kami akan membantu mengecek apa yang bisa disiapkan.', detail: 'Rincian produk, harga, dan waktu pengerjaan dikonfirmasi sebelum pesanan disetujui.' },
  { id: 'delivery', title: 'Pengiriman', text: 'Pilih tujuan pengiriman saat menghubungi kami agar biaya dan estimasi dapat diperiksa terlebih dahulu.', detail: 'Layanan kurir dan jangkauan pengiriman mengikuti ketersediaan usaha.' },
  { id: 'wholesale', title: 'Pesanan grosir', text: 'Untuk kebutuhan acara, toko, atau jumlah lebih banyak, sampaikan perkiraan kuantitas dan jadwal.', detail: 'Harga grosir dan stok perlu dikonfirmasi melalui percakapan.' },
  { id: 'personal', title: 'Hadiah personal', text: 'Racik produk untuk momen khusus dengan pilihan yang disesuaikan kebutuhan penerima.', detail: 'Kartu ucapan dan kemasan dapat ditanyakan sesuai ketersediaan.' },
]

export const aboutValues: ContentEntry[] = [
  { id: 'visi', number: '01', title: 'Visi', text: 'Menjadi ruang temu yang nyaman antara pembeli dan produk lokal Indonesia.' },
  { id: 'misi', number: '02', title: 'Misi', text: 'Menyajikan informasi produk dengan jelas dan membuka jalur komunikasi yang personal.' },
  { id: 'nilai', number: '03', title: 'Nilai', text: 'Kejujuran informasi, penghargaan terhadap proses, dan pengalaman belanja yang bersahaja.' },
]

export const businessFacts: BusinessFact[] = [
  { id: 'pelanggan', label: 'Pelanggan', value: '[DATA NYATA]' },
  { id: 'terjual', label: 'Produk terjual', value: '[DATA NYATA]' },
  { id: 'mitra', label: 'Mitra lokal', value: '[DATA NYATA]' },
  { id: 'tahun', label: 'Tahun berkarya', value: '[DATA NYATA]' },
  { id: 'kepuasan', label: 'Kepuasan pelanggan', value: '[DATA NYATA]' },
]

export const categoryName = (id: string) =>
  categories.find((category) => category.id === id)?.name ?? id

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

export const whatsappUrl = (message: string, phone = '6280000000000') =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
