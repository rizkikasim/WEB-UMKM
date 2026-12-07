export type PageId =
  | 'home'
  | 'products'
  | 'about'
  | 'services'
  | 'gallery'
  | 'blog'
  | 'contact'
  | 'cart'
  | 'site'

export type PageField = {
  key: string
  label: string
  value: string
  multiline?: boolean
}

type PageDefinition = {
  label: string
  fields: PageField[]
}

const fields = (...items: PageField[]) => items

export const pageDefinitions: Record<PageId, PageDefinition> = {
  home: {
    label: 'Beranda',
    fields: fields(
      { key: 'heroEyebrow', label: 'Label hero', value: 'Pilihan dari tangan-tangan lokal' },
      { key: 'heroTitle', label: 'Judul utama', value: 'Benda baik, dibuat dekat dan berarti.' },
      { key: 'heroText', label: 'Deskripsi utama', value: 'Temukan kriya, tekstil, dan rasa Nusantara yang dirancang untuk menemani keseharian. Pilih dengan tenang, pesan langsung bersama kami.', multiline: true },
      { key: 'heroNote', label: 'Catatan hero', value: 'Produk lokal, sentuhan personal, cerita yang layak dibawa pulang.' },
      { key: 'heroImage', label: 'URL foto utama', value: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=88' },
      { key: 'factsEyebrow', label: 'Label data usaha', value: 'Data usaha' },
      { key: 'factsTitle', label: 'Judul data usaha', value: 'Cerita kami akan lebih lengkap dengan angka yang nyata.' },
      { key: 'categoryEyebrow', label: 'Label kategori', value: 'Ruang jelajah' },
      { key: 'categoryTitle', label: 'Judul kategori', value: 'Temukan yang terasa dekat.' },
      { key: 'categoryText', label: 'Deskripsi kategori', value: 'Mulai dari benda untuk rumah hingga teman untuk waktu rehat.' },
      { key: 'productsEyebrow', label: 'Label produk pilihan', value: 'Pilihan minggu ini' },
      { key: 'productsTitle', label: 'Judul produk pilihan', value: 'Benda yang ingin dibawa pulang.' },
      { key: 'productsText', label: 'Deskripsi produk pilihan', value: 'Setiap produk di katalog ini adalah contoh pilihan lokal. Tanyakan detail stok sebelum memesan.' },
      { key: 'aboutEyebrow', label: 'Label tentang kami', value: 'Tentang Nusantara Goods' },
      { key: 'aboutTitle', label: 'Judul tentang kami', value: 'Karya lokal punya tempat di rumah kita.' },
      { key: 'aboutText', label: 'Deskripsi tentang kami', value: 'NUSANTARA GOODS adalah konsep etalase untuk produk lokal dan karya tangan Indonesia. Kami ingin membuat proses memilih terasa lebih personal, dengan informasi yang jelas dan percakapan yang mudah.', multiline: true },
      { key: 'aboutNote', label: 'Catatan tentang kami', value: 'Profil usaha, lokasi, dan kisah para pembuat akan dilengkapi setelah data dari pemilik tersedia.', multiline: true },
      { key: 'aboutImage', label: 'URL foto tentang kami', value: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1100&q=85' },
      { key: 'valuesEyebrow', label: 'Label nilai', value: 'Cara kami memilih' },
      { key: 'valuesTitle', label: 'Judul nilai', value: 'Hal kecil yang membuat belanja terasa lebih baik.' },
      { key: 'valuesText', label: 'Deskripsi nilai', value: 'Empat prinsip ini menjadi arah kurasi dan layanan NUSANTARA GOODS.' },
      { key: 'promoEyebrow', label: 'Label hadiah', value: 'Untuk momen memberi' },
      { key: 'promoTitle', label: 'Judul hadiah', value: 'Racik hadiah yang terasa personal.' },
      { key: 'promoText', label: 'Deskripsi hadiah', value: 'Padukan produk pilihan menjadi bingkisan. Ceritakan momen dan anggaran Anda, lalu kami bantu cek pilihan serta ketersediaannya.', multiline: true },
      { key: 'promoImage', label: 'URL foto hadiah', value: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85' },
      { key: 'servicesEyebrow', label: 'Label layanan', value: 'Layanan' },
      { key: 'servicesTitle', label: 'Judul layanan', value: 'Ada kebutuhan khusus?' },
      { key: 'servicesText', label: 'Deskripsi layanan', value: 'Kami menyiapkan beberapa cara untuk membantu pesanan Anda.' },
      { key: 'orderEyebrow', label: 'Label pemesanan', value: 'Cara memesan' },
      { key: 'orderTitle', label: 'Judul pemesanan', value: 'Dari etalase ke percakapan.' },
      { key: 'orderText', label: 'Deskripsi pemesanan', value: 'Pembayaran dan detail kirim dikonfirmasi langsung setelah pesanan dikirim.' },
      { key: 'galleryEyebrow', label: 'Label galeri', value: 'Potongan suasana' },
      { key: 'galleryTitle', label: 'Judul galeri', value: 'Bahan, bentuk, dan tekstur.' },
      { key: 'galleryText', label: 'Deskripsi galeri', value: 'Foto stok ini menjadi placeholder visual sampai dokumentasi usaha tersedia.' },
      { key: 'testimonialEyebrow', label: 'Label ulasan', value: 'Ulasan pelanggan' },
      { key: 'testimonialTitle', label: 'Judul ulasan', value: 'Ulasan terverifikasi akan hadir di sini.' },
      { key: 'testimonialText', label: 'Deskripsi ulasan', value: 'Kami belum menerima ulasan pelanggan yang dapat ditampilkan. Tidak ada kutipan atau identitas pelanggan yang dibuat-buat.', multiline: true },
      { key: 'blogEyebrow', label: 'Label jurnal', value: 'Jurnal kecil' },
      { key: 'blogTitle', label: 'Judul jurnal', value: 'Catatan untuk memilih dan merawat.' },
      { key: 'blogText', label: 'Deskripsi jurnal', value: 'Panduan praktis dari rumah, kebiasaan, dan benda yang dipakai sehari-hari.' },
      { key: 'faqEyebrow', label: 'Label pertanyaan', value: 'Pertanyaan umum' },
      { key: 'faqTitle', label: 'Judul pertanyaan', value: 'Sebelum memilih, cari tahu dulu.' },
      { key: 'faqText', label: 'Deskripsi pertanyaan', value: 'Jawaban ini membantu menyiapkan percakapan pemesanan.' },
      { key: 'contactEyebrow', label: 'Label kontak', value: 'Ada yang ingin ditanyakan?' },
      { key: 'contactTitle', label: 'Judul kontak', value: 'Mulai dari percakapan yang sederhana.' },
      { key: 'contactText', label: 'Deskripsi kontak', value: 'Diskusikan produk, ketersediaan, atau kebutuhan pesanan Anda.' },
    ),
  },
  products: {
    label: 'Katalog produk',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Produk untuk ruang dan rutinitas.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Jelajahi produk contoh dari kategori kriya, tekstil, kopi, dan pangan lokal. Hubungi kami untuk mengecek detail dan ketersediaan.', multiline: true },
    ),
  },
  about: {
    label: 'Tentang',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Etalase lokal, dibuat lebih dekat.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'NUSANTARA GOODS adalah konsep usaha untuk produk lokal dan karya tangan Indonesia. Halaman ini menyampaikan arah brand, bukan riwayat usaha yang belum dikonfirmasi.', multiline: true },
      { key: 'storyTitle', label: 'Judul cerita', value: 'Membawa pilihan lokal ke dalam keseharian.' },
      { key: 'storyText', label: 'Isi cerita', value: 'Kami membayangkan tempat memilih produk yang tidak terburu-buru. Dari benda untuk rumah sampai kudapan, setiap halaman memberi ruang untuk memahami produk sebelum memutuskan.', multiline: true },
      { key: 'featureImage', label: 'URL foto cerita', value: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85' },
    ),
  },
  services: {
    label: 'Layanan',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Pesanan yang menyesuaikan kebutuhan.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Mulai dari pilihan hadiah hingga kebutuhan jumlah banyak, sampaikan kebutuhan Anda agar kami dapat mengecek pilihan yang tersedia.', multiline: true },
    ),
  },
  gallery: {
    label: 'Galeri',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Warna, bahan, dan keseharian.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Galeri menggunakan foto stok sebagai placeholder visual. Foto ini bukan dokumentasi produk, toko, atau proses produksi NUSANTARA GOODS.', multiline: true },
    ),
  },
  blog: {
    label: 'Cerita & panduan',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Catatan untuk hidup bersama benda.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Ide perawatan, inspirasi rumah, dan panduan memilih yang berguna dalam keseharian.', multiline: true },
    ),
  },
  contact: {
    label: 'Kontak',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Mari mulai dengan sapaan.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Tanyakan produk, ketersediaan, atau kebutuhan pesanan. Informasi kontak usaha yang belum terverifikasi ditampilkan sebagai placeholder.', multiline: true },
    ),
  },
  cart: {
    label: 'Keranjang',
    fields: fields(
      { key: 'title', label: 'Judul halaman', value: 'Periksa pilihan Anda.' },
      { key: 'description', label: 'Deskripsi halaman', value: 'Jumlah dan total di bawah ini berasal dari katalog contoh. Konfirmasi ketersediaan serta ongkir lewat WhatsApp sebelum pembayaran.', multiline: true },
    ),
  },
  site: {
    label: 'Info situs',
    fields: fields(
      { key: 'announcement', label: 'Pengumuman di atas navigasi', value: 'Gratis ongkir untuk area terpilih. Tanya ketentuannya lewat WhatsApp.' },
      { key: 'footerDescription', label: 'Deskripsi footer', value: 'Etalase produk lokal dan karya tangan Indonesia, dikurasi untuk keseharian.' },
      { key: 'address', label: 'Alamat usaha', value: '[ALAMAT USAHA]' },
      { key: 'email', label: 'Email usaha', value: '[EMAIL USAHA]' },
      { key: 'hours', label: 'Jam layanan', value: '[JAM OPERASIONAL]' },
      { key: 'social', label: 'Tautan media sosial', value: '[TAUTAN SOSIAL USAHA]' },
      { key: 'whatsapp', label: 'Nomor WhatsApp (format internasional)', value: '6280000000000' },
    ),
  },
}

export const pageIds = Object.keys(pageDefinitions) as PageId[]

export const pageDefaults = Object.fromEntries(
  pageIds.map((id) => [
    id,
    Object.fromEntries(
      pageDefinitions[id].fields.map(({ key, value }) => [key, value]),
    ),
  ]),
) as Record<PageId, Record<string, string>>

export const cmsKey = (page: PageId) => `page:${page}`
