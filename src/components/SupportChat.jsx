import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SUPPORT_EMAIL = 'naijaearnofficial@gmail.com'
const TELEGRAM = 'https://t.me/+4Vxnw1RRIucwZGJk'

// Edit the answers below any time. "keys" are words that trigger the answer.
const FAQ = [
  { keys: ['earn', 'reward', 'how much', 'per video', 'watch'],
    a: 'You earn from videos that match your package (Spark, Boost or Prime). Watch the whole video to the end and the reward is added to your balance. Each video pays once per member.' },
  { keys: ['no video', 'no campaign', 'not showing', 'empty', 'available', 'check back'],
    a: 'You only see videos for your own package, and each video pays once. If the list is empty, you have watched everything available for your tier. New videos are added regularly, so check back soon.' },
  { keys: ['withdraw', 'payout', 'cash out', 'minimum', 'fee'],
    a: 'The minimum withdrawal is \u20A610,000 and a small fee is deducted from your payout. You also need 3 verified referrals before you can withdraw.' },
  { keys: ['referral', 'refer', 'invite', 'code', 'bonus'],
    a: 'Share your referral code. When someone you invited verifies their account and buys a package, you earn \u20A63,000 (Spark), \u20A65,000 (Boost) or \u20A615,000 (Prime), based on the package they buy. You need to have a package yourself to receive it.' },
  { keys: ['verify', 'verification', 'otp', 'sms', 'email code'],
    a: 'You must verify both your email and your phone number. Check your spam folder for the email code. If a code does not arrive, wait a minute and request a new one.' },
  { keys: ['package', 'subscribe', 'buy', 'upgrade', 'spark', 'boost', 'prime', 'pay', 'transfer', 'bank'],
    a: 'Open the Advertise page, choose a package and follow the payment steps. After you pay, upload your proof of payment and wait for confirmation.' },
  { keys: ['password', 'forgot', 'reset', 'login', 'log in'],
    a: 'On the login page tap "Forgot password" and follow the steps sent to your email.' },
  { keys: ['telegram', 'update', 'news', 'group'],
    a: 'Join our Telegram channel for updates: ' + TELEGRAM },
]

function answer(text) {
  const t = text.toLowerCase()
  let best = null, score = 0
  for (const f of FAQ) {
    const s = f.keys.filter((k) => t.includes(k)).length
    if (s > score) { best = f; score = s }
  }
  return best ? best.a : null
}

export default function SupportChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [misses, setMisses] = useState(0)
  const [log, setLog] = useState([{ from: 'bot', t: 'Hi! I can answer common questions about earning, referrals, withdrawals and verification. What do you need help with?' }])
  const end = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [log, open])

  function send(e) {
    e.preventDefault()
    const q = text.trim()
    if (!q) return
    const a = answer(q)
    const next = [...log, { from: 'me', t: q }]
    if (a) next.push({ from: 'bot', t: a })
    else { next.push({ from: 'bot', t: "I'm not sure about that one. Please send us an email and our team will help you personally." }); setMisses((m) => m + 1) }
    setLog(next); setText('')
  }

  const transcript = log.filter((m) => m.from === 'me').map((m) => '- ' + m.t).join('\n')
  const mail = 'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent('Naija Earn support request') +
    '&body=' + encodeURIComponent('Hello Naija Earn team,\n\nMy question:\n' + (transcript || '') + '\n\nMy registered email/phone:\n')
  const showMail = misses > 0 || log.filter((m) => m.from === 'me').length >= 2

  if (pathname.startsWith('/admin')) return null
  return (
    <>
      {open && (
        <div className="sc-panel" role="dialog" aria-label="Support chat">
          <div className="sc-head"><b>Naija Earn support</b><button type="button" className="sc-x" onClick={() => setOpen(false)} aria-label="Close">{'\u00D7'}</button></div>
          <div className="sc-body">
            {log.map((m, i) => <div key={i} className={'sc-msg ' + m.from}>{m.t}</div>)}
            {showMail && <a className="btn sm orange sc-mail" href={mail}>Email support</a>}
            <div ref={end} />
          </div>
          <form className="sc-form" onSubmit={send}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={'Type your question\u2026'} />
            <button className="btn sm" type="submit">Send</button>
          </form>
        </div>
      )}
      <button type="button" className="sc-fab" onClick={() => setOpen((o) => !o)} aria-label="Open support chat">{open ? '\u00D7' : 'Help'}</button>
    </>
  )
}
