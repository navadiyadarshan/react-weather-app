import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { REPO_URL } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

const TOPICS = ['Question', 'Problem with the site', 'Suggestion']

function Contact() {
  usePageTitle('Contact')
  const [topic, setTopic] = useState(TOPICS[0])
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  // The site has no server, so the form opens a prefilled GitHub issue to review and post.
  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams({ title: `${topic}: ${subject.trim()}`, body: message.trim() })
    window.open(`${REPO_URL}/issues/new?${params}`, '_blank', 'noopener')
  }

  return (
    <>
      <PageHeader title="Contact">Ask a question, report a problem or suggest an idea.</PageHeader>
      <div className="wrap prose">
        <p>
          Messages are handled on GitHub. Fill in the form, and GitHub opens with your message ready to post.
          You need a GitHub account, and posts there are public, so leave out personal details.
        </p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="topic">Topic</label>
          <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
          <label htmlFor="subject">Subject</label>
          <input id="subject" required maxLength={100} pattern=".*\S.*" title="Enter a subject" value={subject}
            onChange={(e) => setSubject(e.target.value)} />
          <label htmlFor="message">Message</label>
          <textarea id="message" required rows={6} maxLength={2000} value={message}
            onChange={(e) => setMessage(e.target.value)} />
          <button type="submit" className="button">Continue on GitHub</button>
        </form>
      </div>
    </>
  )
}

export default Contact
