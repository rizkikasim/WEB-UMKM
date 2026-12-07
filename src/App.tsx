import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { CartProvider } from './CartContext'
import { AdminAuthProvider } from './cms/AuthContext'
import { CmsProvider } from './cms/CmsContext'
import { SiteLayout } from './components/SiteLayout'
import { HomePage } from './pages/HomePage'
import {
  AdminDashboard,
  AdminLoginPage,
  ProtectedAdmin,
} from './pages/AdminPages'
import {
  ProductDetailPage,
  ProductsPage,
} from './pages/CatalogPages'
import {
  AboutPage,
  ContactPage,
  GalleryPage,
  ServicesPage,
} from './pages/BusinessPages'
import {
  BlogDetailPage,
  BlogPage,
} from './pages/BlogPages'
import { CartPage } from './pages/CartPage'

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
      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route element={<ProtectedAdmin />}>
        <Route path="admin" element={<AdminDashboard />} />
      </Route>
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
      <AdminAuthProvider>
        <CmsProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </CmsProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  )
}
