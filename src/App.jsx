import { useState } from 'react'
import './App.css'

const painSignals = [
  'Expedites, stockouts, and late orders keep stealing margin.',
  'Planners lose hours every week chasing updates across email and spreadsheets.',
  'Leaders know AI matters but do not know which workflow will pay back first.',
]

const offers = [
  {
    title: 'Find the hidden money leaks',
    description:
      'Map the friction points creating avoidable cost, delay, and team frustration across planning, procurement, and operations.',
  },
  {
    title: 'Prioritize high-ROI AI use cases',
    description:
      'Turn scattered ideas into a shortlist of practical wins: exception triage, vendor follow-up, demand signals, and workflow automation.',
  },
  {
    title: 'Ship a fast pilot',
    description:
      'Move from diagnosis to a focused pilot with measurable KPIs, clear ownership, and a realistic rollout path.',
  },
]

const approach = [
  'Capture the highest-value problem and the recurring pet peeves slowing your team down.',
  'Quantify impact in hours, service level risk, inventory cost, and management drag.',
  'Design one or two AI-assisted workflows your team can test quickly.',
]

const initialForm = {
  name: '',
  email: '',
  company: '',
  role: '',
  problem: '',
  petPeeve: '',
  tools: '',
  timeline: 'This quarter',
  website: '',
}

function App() {
  const [formData, setFormData] = useState(initialForm)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to send your problem brief right now.')
      }

      setStatus({
        type: 'success',
        message:
          'Thanks — your high-value problem brief is in my inbox. I will follow up within one business day.',
      })
      setFormData(initialForm)
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.message || 'Something went wrong. Please email me directly instead.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">AI consulting for supply chain teams</span>
          <h1>Turn operational friction into practical AI wins.</h1>
          <p className="hero-text">
            I help supply chain leaders uncover the costly problems, annoying pet
            peeves, and repetitive workflows that are ideal for AI-assisted
            improvement — then turn them into a focused roadmap and fast pilot.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#intake">
              Share your biggest problem
            </a>
            <a className="secondary-button" href="#approach">
              See the approach
            </a>
          </div>
          <ul className="hero-metrics">
            <li>
              <strong>Focus:</strong> planning, procurement, visibility, and
              supplier ops
            </li>
            <li>
              <strong>Outcome:</strong> clearer priorities, less firefighting,
              faster decisions
            </li>
          </ul>
        </div>

        <aside className="hero-card">
          <p className="card-label">What we will surface together</p>
          <ul>
            {painSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
          <div className="mini-cta">
            <span>Best for:</span>
            <p>Ops leaders who want ROI, not vague AI hype.</p>
          </div>
        </aside>
      </section>

      <section className="content-section">
        <p className="section-kicker">Where I help</p>
        <h2>Target the problems worth solving first</h2>
        <p className="section-intro">
          The fastest wins usually start where the business is already feeling
          pain: manual follow-up, slow exception handling, reporting bottlenecks,
          and constant coordination drag.
        </p>
        <div className="card-grid">
          {offers.map((offer) => (
            <article key={offer.title} className="info-card">
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section accent-section" id="approach">
        <div>
          <p className="section-kicker">How the engagement works</p>
          <h2>Start with the high-value problem and the pet peeves</h2>
        </div>
        <ol className="steps-list">
          {approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="content-section intake-section" id="intake">
        <div className="intake-copy">
          <p className="section-kicker">Free intake</p>
          <h2>Tell me what is costing you time, margin, or patience</h2>
          <p>
            Use this short form to send over the big issue you want solved and
            the recurring pet peeves your team complains about most.
          </p>
          <ul className="bullet-list">
            <li>What breaks most often?</li>
            <li>What manual task drains your team every week?</li>
            <li>What would make leaders say “finally” in 30 days?</li>
          </ul>
        </div>

        <form className="intake-form" onSubmit={handleSubmit}>
          <div className="intake-grid">
            <label className="form-field">
              <span>Name *</span>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </label>

            <label className="form-field">
              <span>Email *</span>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@company.com"
              />
            </label>

            <label className="form-field">
              <span>Company</span>
              <input
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company name"
              />
            </label>

            <label className="form-field">
              <span>Role</span>
              <input
                name="role"
                type="text"
                value={formData.role}
                onChange={handleChange}
                placeholder="VP Supply Chain, COO, Ops Manager..."
              />
            </label>

            <label className="form-field full-width">
              <span>Highest-value problem *</span>
              <textarea
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Example: planners spend hours chasing supplier updates and expedites keep climbing."
              />
            </label>

            <label className="form-field full-width">
              <span>Biggest pet peeves *</span>
              <textarea
                name="petPeeve"
                value={formData.petPeeve}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Example: copy-pasting data between ERP exports, inbox chaos, stale ETA reports."
              />
            </label>

            <label className="form-field full-width">
              <span>Current tools and systems</span>
              <input
                name="tools"
                type="text"
                value={formData.tools}
                onChange={handleChange}
                placeholder="ERP, TMS, WMS, spreadsheets, BI tools, email..."
              />
            </label>

            <label className="form-field">
              <span>Desired timeline</span>
              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
              >
                <option>This month</option>
                <option>This quarter</option>
                <option>Next 2 quarters</option>
                <option>Just exploring</option>
              </select>
            </label>

            <label className="form-field honey-field" aria-hidden="true">
              <span>Website</span>
              <input
                name="website"
                type="text"
                value={formData.website}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
              />
            </label>
          </div>

          <button className="primary-button submit-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send my intake'}
          </button>

          {status.message ? (
            <p className={`status-message ${status.type}`} aria-live="polite">
              {status.message}
            </p>
          ) : null}
        </form>
      </section>
    </div>
  )
}

export default App
