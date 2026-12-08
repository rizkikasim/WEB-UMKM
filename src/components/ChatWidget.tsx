import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Send, X } from 'lucide-react'
import { useCmsCollections, useCmsPage } from '../cms/useCms'
import { whatsappUrl } from '../data'
import {
  chatGreeting,
  chatQuickReplies,
  resolveChatReply,
  type ChatReply,
} from '../chatbot'

type ChatMessage = {
  id: number
  from: 'user' | 'bot'
  text: string
  reply?: ChatReply
}

const initialMessages: ChatMessage[] = [{ id: 0, from: 'bot', text: chatGreeting }]

export function ChatWidget() {
  const site = useCmsPage('site')
  const { products, faqItems } = useCmsCollections()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const nextId = useRef(1)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, open])

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text) return
    const reply = resolveChatReply(text, {
      whatsapp: site.whatsapp,
      hours: site.hours,
      address: site.address,
      email: site.email,
      faq: faqItems,
      products,
    })
    const outgoing: ChatMessage[] = [
      { id: nextId.current++, from: 'user', text },
      { id: nextId.current++, from: 'bot', text: reply.text, reply },
    ]
    setMessages((current) => [...current, ...outgoing])
    setDraft('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    send(draft)
  }

  const lastMessage = messages[messages.length - 1]
  const lastQuestion = messages.filter((message) => message.from === 'user').at(-1)?.text ?? ''
  const whatsappMessage =
    lastMessage?.from === 'bot' && lastMessage.reply?.suggestWhatsApp && lastQuestion
      ? `Halo NUSANTARA GOODS, saya ingin bertanya: ${lastQuestion}`
      : null

  return (
    <div className="chat-widget">
      {open && (
        <section
          id="chat-panel"
          className="chat-panel"
          role="dialog"
          aria-label="Asisten NUSANTARA GOODS"
        >
          <header className="chat-head">
            <div>
              <span className="eyebrow">Bantuan</span>
              <h2>Asisten toko</h2>
            </div>
            <button
              className="chat-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup asisten toko"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message chat-message-${message.from}`}
              >
                <p>{message.text}</p>
                {message.reply?.linkTo && (
                  <Link
                    className="chat-link"
                    to={message.reply.linkTo}
                    onClick={() => setOpen(false)}
                  >
                    {message.reply.linkLabel ?? 'Buka halaman'}
                  </Link>
                )}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="chat-quick">
                {chatQuickReplies.map((question) => (
                  <button
                    key={question}
                    className="chat-quick-item"
                    type="button"
                    onClick={() => send(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {whatsappMessage && (
            <a
              className="button button-green chat-wa"
              href={whatsappUrl(whatsappMessage, site.whatsapp)}
              target="_blank"
              rel="noreferrer"
            >
              Tanyakan lewat WhatsApp
            </a>
          )}

          <form className="chat-form" onSubmit={submit}>
            <input
              ref={inputRef}
              className="chat-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Tulis pertanyaan..."
              aria-label="Tulis pertanyaan untuk asisten toko"
              autoComplete="off"
              maxLength={280}
            />
            <button
              className="chat-send"
              type="submit"
              aria-label="Kirim pertanyaan"
              disabled={!draft.trim()}
            >
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
          <p className="chat-note">Jawaban otomatis masih memakai data contoh.</p>
        </section>
      )}

      <button
        className="chat-launcher"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Tutup asisten toko' : 'Buka asisten toko'}
      >
        {open ? <X size={18} aria-hidden="true" /> : <MessageCircle size={18} aria-hidden="true" />}
        <span>{open ? 'Tutup' : 'Tanya'}</span>
      </button>
    </div>
  )
}
