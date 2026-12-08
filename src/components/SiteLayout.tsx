import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Info,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
} from 'react-router-dom'
import { useCmsCollections, useCmsPage } from '../cms/useCms'
import { useCart } from '../useCart'
import { ChatWidget } from './ChatWidget'
import { OrderDrawer } from './OrderDrawer'
import { WhatsAppLink } from './shared'

const currentYear = new Date().getFullYear()

function AnnouncementBar() {
  const site = useCmsPage('site')
  return (
    <div className="announcement">
      <p>{site.announcement}</p>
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
  const { count, openDrawer } = useCart()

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
            <button
              className="icon-link cart-link"
              type="button"
              onClick={openDrawer}
              aria-label={`Buka ringkasan pesanan, ${count} item`}
              aria-haspopup="dialog"
            >
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="cart-count" aria-live="polite">{count}</span>
            </button>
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
  const site = useCmsPage('site')
  const { categories } = useCmsCollections()
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-name">NUSANTARA <b>GOODS</b></span>
          </Link>
          <p>{site.footerDescription}</p>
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
          <p><span>Alamat</span><strong>{site.address}</strong></p>
          <p><span>Email</span><strong>{site.email}</strong></p>
          <p><span>Jam layanan</span><strong>{site.hours}</strong></p>
          <p><span>WhatsApp</span><strong>{site.whatsapp}</strong></p>
          <p><span>Media sosial</span><strong>{site.social}</strong></p>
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

export function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
      <OrderDrawer />
      <Toast />
      <ScrollToTop />
    </>
  )
}
