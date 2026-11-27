import { useLocation } from 'react-router-dom'

// Telegram card, shown only on the member dashboard (/app).
export default function TelegramCard() {
  const { pathname } = useLocation()
  if (pathname.replace(/\/$/, '') !== '/app') return null
  return (
    <div className="card row between">
      <div><h2 style={{ marginBottom: 2 }}>Join our Telegram</h2><p className="muted" style={{ margin: 0 }}>Get platform updates and announcements.</p></div>
      <a className="btn" href="https://t.me/+4Vxnw1RRIucwZGJk" target="_blank" rel="noopener noreferrer">Join Telegram</a>
    </div>
  )
}
