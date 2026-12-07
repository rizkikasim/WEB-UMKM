import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { LogOut, Save } from 'lucide-react'
import { useAdminAuth } from '../cms/useAdminAuth'
import { useCms, useCmsCollections, useCmsPage } from '../cms/useCms'
import { cmsKey, pageDefinitions, pageIds, type PageId } from '../cms/definitions'
import { supabase } from '../cms/supabase'

const collectionDefinitions = {
  products: {
    label: 'Produk',
    fields: [
      ['name', 'Nama produk', 'text'],
      ['category', 'ID kategori', 'text'],
      ['description', 'Deskripsi singkat', 'textarea'],
      ['longDescription', 'Deskripsi lengkap', 'textarea'],
      ['price', 'Harga (angka)', 'number'],
      ['previousPrice', 'Harga sebelumnya (opsional)', 'number'],
      ['popularity', 'Urutan popularitas', 'number'],
      ['image', 'URL foto', 'url'],
      ['label', 'Label produk (opsional)', 'text'],
    ],
  },
  articles: {
    label: 'Artikel',
    fields: [
      ['title', 'Judul artikel', 'text'],
      ['excerpt', 'Ringkasan', 'textarea'],
      ['date', 'Tanggal atau label tanggal', 'text'],
      ['image', 'URL foto', 'url'],
      ['body', 'Isi artikel, satu paragraf per baris', 'textarea'],
    ],
  },
  categories: {
    label: 'Kategori',
    fields: [
      ['name', 'Nama kategori', 'text'],
      ['detail', 'Deskripsi kategori', 'textarea'],
      ['image', 'URL foto', 'url'],
    ],
  },
  gallery: {
    label: 'Galeri',
    fields: [
      ['alt', 'Deskripsi foto', 'text'],
      ['src', 'URL foto', 'url'],
    ],
  },
  homeValues: {
    label: 'Prinsip usaha',
    fields: [
      ['number', 'Nomor urut', 'text'],
      ['title', 'Judul prinsip', 'text'],
      ['text', 'Deskripsi prinsip', 'textarea'],
    ],
  },
  orderSteps: {
    label: 'Langkah pemesanan',
    fields: [
      ['number', 'Nomor urut', 'text'],
      ['title', 'Judul langkah', 'text'],
      ['text', 'Deskripsi langkah', 'textarea'],
    ],
  },
  faqItems: {
    label: 'Pertanyaan umum',
    fields: [
      ['question', 'Pertanyaan', 'text'],
      ['answer', 'Jawaban', 'textarea'],
    ],
  },
  services: {
    label: 'Layanan',
    fields: [
      ['title', 'Nama layanan', 'text'],
      ['text', 'Deskripsi layanan', 'textarea'],
      ['detail', 'Catatan layanan', 'textarea'],
    ],
  },
  aboutValues: {
    label: 'Visi, misi, nilai',
    fields: [
      ['number', 'Nomor urut', 'text'],
      ['title', 'Judul', 'text'],
      ['text', 'Isi', 'textarea'],
    ],
  },
  businessFacts: {
    label: 'Data usaha',
    fields: [
      ['label', 'Label data', 'text'],
      ['value', 'Nilai terverifikasi', 'text'],
    ],
  },
} as const

type CollectionId = keyof typeof collectionDefinitions
type RecordItem = Record<string, unknown> & { id: string }
type EditableField = { key: string; label: string; value: string; multiline?: boolean }

function useAdminTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | NUSANTARA GOODS`
    return () => {
      document.title = previousTitle
    }
  }, [title])
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function AdminFrame() {
  const { signOut, userEmail, localDev } = useAdminAuth()
  const [error, setError] = useState<string | null>(null)
  const [signingOut, setSigningOut] = useState(false)

  const logout = async () => {
    setSigningOut(true)
    setError(null)
    try {
      await signOut()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Tidak dapat keluar dari akun.')
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <Link className="admin-brand" to="/admin" aria-label="Panel CMS Nusantara Goods">
          NUSANTARA <strong>GOODS</strong><span>CMS</span>
        </Link>
        <div className="admin-account">
          <span>{userEmail}</span>
          <button type="button" className="button button-outline" onClick={() => void logout()} disabled={signingOut}>
            <LogOut size={16} aria-hidden="true" />
            {signingOut ? 'Keluar...' : 'Keluar'}
          </button>
        </div>
      </header>
      <main className="admin-main">
        {localDev && (
          <p className="admin-message admin-dev-message" role="status">
            Mode development lokal. Perubahan CMS tersimpan di browser ini, bukan di Supabase.
          </p>
        )}
        {error && <p className="admin-message admin-message-error" role="alert">{error}</p>}
        <Outlet />
      </main>
    </div>
  )
}

export function ProtectedAdmin() {
  const { isAdmin, loading, session, localDev, error } = useAdminAuth()
  const location = useLocation()

  if (loading) {
    return <main className="admin-state" role="status">Memeriksa sesi admin...</main>
  }
  if ((!session && !localDev) || !isAdmin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname, message: error }}
      />
    )
  }
  return <AdminFrame />
}

export function AdminLoginPage() {
  useAdminTitle('Masuk ke CMS')
  const { session, isAdmin, localDev, devSignIn, loading, error: authError } = useAdminAuth()
  const { reload } = useCms()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [demoCredentials, setDemoCredentials] = useState<{ email: string; password: string } | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const routeState = location.state as { message?: string } | null

  useEffect(() => {
    if (!import.meta.env.DEV) return
    void import('../cms/devCredentials').then(
      ({ localDevAdminEmail, localDevAdminPassword }) => {
        setDemoCredentials({ email: localDevAdminEmail, password: localDevAdminPassword })
      },
    )
  }, [])

  if (!loading && (localDev || session) && isAdmin) return <Navigate to="/admin" replace />

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setMessage(null)
    try {
      if (await devSignIn(email, password)) {
        await reload()
        return
      }
      if (!supabase) {
        setMessage('Akun demo lokal tidak cocok. Periksa email dan kata sandi yang tertera di halaman ini.')
        return
      }
      const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
      if (loginError) setMessage(loginError.message)
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : 'Tidak dapat menghubungi Supabase.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-login-shell">
      <section className="admin-login-card">
        <Link className="admin-brand" to="/" aria-label="Kembali ke beranda">
          NUSANTARA <strong>GOODS</strong>
        </Link>
        <p className="eyebrow">Area pengelola</p>
        <h1>Masuk ke CMS</h1>
        <p className="admin-login-intro">
          {import.meta.env.DEV
            ? 'Gunakan akun demo lokal untuk mencoba CMS, atau masuk dengan akun Supabase.'
            : 'Gunakan akun admin yang sudah ditambahkan ke Supabase.'}
        </p>
        {routeState?.message && <p className="admin-message admin-message-error" role="alert">{routeState.message}</p>}
        {authError && !routeState?.message && <p className="admin-message admin-message-error" role="alert">{authError}</p>}
        {session && !isAdmin && !loading && !localDev && (
          <p className="admin-message admin-message-error" role="alert">
            Akun ini belum terdaftar sebagai admin CMS. Minta pemilik menambahkannya di tabel cms_admins.
          </p>
        )}
        {demoCredentials && (
          <p className="admin-message admin-dev-message">
            Akun demo lokal development: <code>{demoCredentials.email}</code>, kata sandi <code>{demoCredentials.password}</code>.
            Konten disimpan di browser ini dan tidak dikirim ke Supabase.
          </p>
        )}
        {message && <p className="admin-message admin-message-error" role="alert">{message}</p>}
        <form className="admin-form" onSubmit={(event) => void submit(event)}>
          <label>
            Email
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Kata sandi
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="button button-green" type="submit" disabled={submitting}>
            {submitting ? 'Memeriksa akun...' : 'Masuk'}
          </button>
        </form>
        <Link className="admin-back-link" to="/">Kembali ke situs</Link>
      </section>
    </main>
  )
}

function PageEditor({ page }: { page: PageId }) {
  const { saveDocument } = useCms()
  const currentPage = useCmsPage(page)
  const [draft, setDraft] = useState<Record<string, string>>(currentPage)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setMessage(null)
    setSaveError(null)
    try {
      await saveDocument(cmsKey(page), draft)
      setMessage('Perubahan halaman berhasil disimpan.')
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'Perubahan tidak dapat disimpan.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="admin-editor" onSubmit={(event) => void save(event)}>
      <div className="admin-editor-heading">
        <div>
          <p className="eyebrow">Konten halaman</p>
          <h2>{pageDefinitions[page].label}</h2>
        </div>
        <button className="button button-green" type="submit" disabled={saving}>
          <Save size={16} aria-hidden="true" />
          {saving ? 'Menyimpan...' : 'Simpan perubahan'}
        </button>
      </div>
      <div className="admin-fields">
        {pageDefinitions[page].fields.map((field: EditableField) => (
          <label className="admin-field" key={field.key}>
            {field.label}
            {field.multiline ? (
              <textarea
                rows={3}
                value={draft[field.key] ?? field.value}
                onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
              />
            ) : (
              <input
                value={draft[field.key] ?? field.value}
                onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
              />
            )}
          </label>
        ))}
      </div>
      {message && <p className="admin-message admin-message-success" role="status">{message}</p>}
      {saveError && <p className="admin-message admin-message-error" role="alert">{saveError}</p>}
    </form>
  )
}

function toFormValues(item: RecordItem | null, fields: readonly (readonly [string, string, string])[]) {
  return Object.fromEntries(fields.map(([key]) => {
    const value = item?.[key]
    return [key, Array.isArray(value) ? value.join('\n') : value == null ? '' : String(value)]
  }))
}

function CollectionEditor({ collection }: { collection: CollectionId }) {
  const { documents, saveDocument } = useCms()
  const defaults = useCmsCollections()
  const key = `collection:${collection}`
  const saved = documents[key]
  const initialItems = (Array.isArray(saved) ? saved : defaults[collection]) as unknown as RecordItem[]
  const [items, setItems] = useState<RecordItem[]>(initialItems)
  const [selectedId, setSelectedId] = useState(initialItems[0]?.id ?? '')
  const config = collectionDefinitions[collection]
  const selected = items.find((item) => item.id === selectedId) ?? null
  const [draft, setDraft] = useState<Record<string, string>>(
    toFormValues(selected, config.fields),
  )
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [isNew, setIsNew] = useState(false)

  const startNew = () => {
    setIsNew(true)
    setSelectedId('')
    setDraft(toFormValues(null, config.fields))
    setMessage(null)
    setSaveError(null)
  }

  const persist = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const displayName = draft.name || draft.title || draft.question || draft.label || draft.alt || draft.src
    const id = isNew ? slugify(displayName) : selectedId
    if (!id) {
      setSaveError('Isi nama atau judul terlebih dahulu agar item memiliki alamat.')
      return
    }

    const numericFields = new Set(['price', 'previousPrice', 'popularity'])
    const item: RecordItem = { id }
    for (const [field] of config.fields) {
      const value = draft[field] ?? ''
      if (field === 'body') item[field] = value.split('\n').map((line) => line.trim()).filter(Boolean)
      else if (numericFields.has(field)) {
        if (value !== '') item[field] = Number(value)
      } else if (value !== '') item[field] = value.trim()
    }
    if (collection === 'products' && typeof item.price !== 'number') {
      setSaveError('Harga produk harus berupa angka.')
      return
    }
    if (isNew && items.some((entry) => entry.id === id)) {
      setSaveError('ID ini sudah digunakan. Ubah nama atau judul item.')
      return
    }

    const nextItems = isNew
      ? [...items, item]
      : items.map((entry) => entry.id === selectedId ? item : entry)

    setSaving(true)
    setMessage(null)
    setSaveError(null)
    try {
      await saveDocument(key, nextItems)
      setItems(nextItems)
      setSelectedId(id)
      setDraft(toFormValues(item, config.fields))
      setIsNew(false)
      setMessage('Data berhasil disimpan.')
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'Data tidak dapat disimpan.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    const itemName = selected && String(selected.name ?? selected.title ?? selected.question ?? selected.label ?? selected.alt ?? selected.id)
    if (!selected || !window.confirm(`Hapus "${itemName}"?`)) return
    const nextItems = items.filter((item) => item.id !== selectedId)
    setSaving(true)
    setMessage(null)
    setSaveError(null)
    try {
      await saveDocument(key, nextItems)
      setItems(nextItems)
      const firstItem = nextItems[0] ?? null
      setSelectedId(firstItem?.id ?? '')
      setDraft(toFormValues(firstItem, config.fields))
      setMessage('Item berhasil dihapus.')
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'Item tidak dapat dihapus.')
    } finally {
      setSaving(false)
    }
  }

  const categoryOptions = useMemo(
    () => collection === 'products' ? defaults.categories : [],
    [collection, defaults.categories],
  )

  return (
    <div className="admin-collection">
      <div className="admin-collection-list">
        <div className="admin-editor-heading">
          <div>
            <p className="eyebrow">Data situs</p>
            <h2>{config.label}</h2>
          </div>
          <button type="button" className="button button-outline" onClick={startNew}>Tambah</button>
        </div>
        <ul>
          {items.map((item) => {
            const title = String(item.name ?? item.title ?? item.question ?? item.label ?? item.alt ?? item.id)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={selectedId === item.id && !isNew ? 'admin-item-button selected' : 'admin-item-button'}
                  onClick={() => {
                    setIsNew(false)
                    setSelectedId(item.id)
                    setDraft(toFormValues(item, config.fields))
                    setMessage(null)
                    setSaveError(null)
                  }}
                >
                  {title}
                </button>
              </li>
            )
          })}
          {!items.length && <li className="admin-list-empty">Belum ada data. Tambahkan item untuk mulai.</li>}
        </ul>
      </div>
      <form className="admin-editor admin-record-editor" onSubmit={(event) => void persist(event)}>
        <div className="admin-editor-heading">
          <div>
            <p className="eyebrow">{isNew ? 'Item baru' : 'Ubah data'}</p>
            <h2>{isNew ? 'Tambah item' : String(selected?.name ?? selected?.title ?? selected?.question ?? selected?.label ?? selected?.alt ?? 'Pilih item')}</h2>
          </div>
          {selected && !isNew && (
            <button type="button" className="button button-danger" onClick={() => void remove()} disabled={saving}>
              Hapus
            </button>
          )}
        </div>
        {config.fields.map(([field, label, type]) => (
          <label className="admin-field" key={field}>
            {label}
            {type === 'textarea' ? (
              <textarea
                rows={field === 'body' ? 8 : 3}
                value={draft[field] ?? ''}
                onChange={(event) => setDraft({ ...draft, [field]: event.target.value })}
                required
              />
            ) : field === 'category' && categoryOptions.length ? (
              <select required value={draft[field] ?? ''} onChange={(event) => setDraft({ ...draft, [field]: event.target.value })}>
                <option value="">Pilih kategori</option>
                {categoryOptions.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
              </select>
            ) : (
              <input
                type={type}
                min={type === 'number' ? '0' : undefined}
                step={type === 'number' ? '1' : undefined}
                value={draft[field] ?? ''}
                onChange={(event) => setDraft({ ...draft, [field]: event.target.value })}
                required={field === 'name' || field === 'title' || field === 'question' || field === 'label' || field === 'category' || field === 'price' || field === 'image' || field === 'src' || field === 'alt' || field === 'value'}
              />
            )}
          </label>
        ))}
        <button className="button button-green" type="submit" disabled={saving || (!selected && !isNew)}>
          <Save size={16} aria-hidden="true" />
          {saving ? 'Menyimpan...' : 'Simpan item'}
        </button>
        {message && <p className="admin-message admin-message-success" role="status">{message}</p>}
        {saveError && <p className="admin-message admin-message-error" role="alert">{saveError}</p>}
      </form>
    </div>
  )
}

export function AdminDashboard() {
  useAdminTitle('Kelola konten')
  const { localDev } = useAdminAuth()
  const { loading, error, reload } = useCms()
  const [section, setSection] = useState('page:home')
  const isCollection = section.startsWith('collection:')

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-heading">
        <p className="eyebrow">Nusantara Goods</p>
        <h1>Kelola isi situs</h1>
        <p>
          {localDev
            ? 'Perubahan disimpan di browser ini untuk dicoba secara lokal.'
            : 'Perubahan disimpan ke Supabase dan ditampilkan pada halaman publik.'}
        </p>
      </div>
      {loading && <p className="admin-message" role="status">Memuat konten dari Supabase...</p>}
      {error && (
        <div className="admin-message admin-message-error" role="alert">
          <span>Konten belum tersinkron: {error}</span>
          <button type="button" className="text-link" onClick={() => void reload()}>Coba lagi</button>
        </div>
      )}
      <div className="admin-workspace">
        <nav className="admin-sidebar" aria-label="Bagian CMS">
          <p>Halaman</p>
          {pageIds.map((id) => (
            <button
              type="button"
              key={id}
              className={section === `page:${id}` ? 'admin-nav-item active' : 'admin-nav-item'}
              onClick={() => setSection(`page:${id}`)}
              aria-current={section === `page:${id}` ? 'page' : undefined}
            >
              {pageDefinitions[id].label}
            </button>
          ))}
          <p>Konten</p>
          {(Object.keys(collectionDefinitions) as CollectionId[]).map((id) => (
            <button
              type="button"
              key={id}
              className={section === `collection:${id}` ? 'admin-nav-item active' : 'admin-nav-item'}
              onClick={() => setSection(`collection:${id}`)}
              aria-current={section === `collection:${id}` ? 'page' : undefined}
            >
              {collectionDefinitions[id].label}
            </button>
          ))}
        </nav>
        <section key={section} className="admin-content" aria-live="polite">
          {loading
            ? <p className="admin-message" role="status">Menunggu konten selesai dimuat.</p>
            : isCollection
              ? <CollectionEditor collection={section.slice('collection:'.length) as CollectionId} />
              : <PageEditor page={section.slice('page:'.length) as PageId} />}
        </section>
      </div>
    </div>
  )
}
