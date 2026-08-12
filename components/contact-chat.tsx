'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'

const topics = [
  ['Partnership', 'I want to explore a partnership with SHINE.'],
  ['Project', 'I want to share a project or idea.'],
  ['Funding', 'I want to discuss funding or investment.'],
] as const

export function ContactChat() {
  const [topic, setTopic] = useState<string>(topics[0][0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`${topic} enquiry for SHINE`)
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      '',
      message || topics.find(([label]) => label === topic)?.[1] || '',
    ].join('\n'))

    return `mailto:hello@shine.org?subject=${subject}&body=${body}`
  }, [email, message, name, topic])

  return <section id="site-chat" className="site-chat section-pad">
    <div className="shell chat-grid">
      <div>
        <p className="section-label"><span />Site chat</p>
        <h2>Tell SHINE<br /><em>where to begin.</em></h2>
        <p className="lead">Use the guided chat to choose a pathway, then send the team a focused note. It keeps first conversations clear, useful, and easy to route.</p>
        <div className="chat-routing">
          {topics.map(([label, prompt]) => <a key={label} href="#message" onClick={() => {
            setTopic(label)
            setMessage(prompt)
          }}>{label}<ArrowRight size={15} /></a>)}
        </div>
      </div>
      <div className="chat-panel" id="message">
        <div className="chat-message incoming"><MessageCircle size={16} /><p>Hello. What would you like to talk with SHINE about?</p></div>
        <div className="chat-topic-row" aria-label="Selected topic">
          {topics.map(([label]) => <a className={topic === label ? 'active' : ''} key={label} href="#message" onClick={() => setTopic(label)}>{label}</a>)}
        </div>
        <label>
          <span>Your name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" />
        </label>
        <label>
          <span>Email address</span>
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
        </label>
        <label>
          <span>Message</span>
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us what you are building, looking for, or hoping to understand." />
        </label>
        <div className="chat-actions">
          <a className="button button-dark" href={mailto}><Mail size={16} /> Open email draft</a>
          <Link className="text-link" href="/partner#partnership-models">View partner routes <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  </section>
}
