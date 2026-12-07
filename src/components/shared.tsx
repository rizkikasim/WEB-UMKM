import { useState, type ReactNode } from 'react'
import { useCmsPage } from '../cms/useCms'
import { whatsappUrl } from '../data'

export function Photo({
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

export function WhatsAppLink({
  children,
  className = 'button button-green',
  message = 'Halo NUSANTARA GOODS, saya ingin bertanya tentang produk.',
  label,
}: {
  children: ReactNode
  className?: string
  message?: string
  label?: string
}) {
  const site = useCmsPage('site')
  return (
    <a
      className={className}
      href={whatsappUrl(message, site.whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  )
}

export function SectionTitle({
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

export function PageIntro({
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
