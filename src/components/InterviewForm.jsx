import { useState } from 'react'

export default function InterviewForm({ profile, onResult }) {
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit() {
    setLoading(true)
    setError(null)

    const prompt = `You are an interview research assistant. Use web search to research the following and provide a briefing I can read in 2 minutes before my interview.

LinkedIn profile URL: ${linkedinUrl}
Role I am interviewing for: ${role}

My background:
Name: ${profile?.name || 'Not provided'}
Title: ${profile?.title || 'Not provided'}
Background: ${profile?.background || 'Not provided'}
Key skills: ${profile?.skills || 'Not provided'}

Please research and provide:
1. Interviewer: name, current title, company, and 2-3 notable career facts
2. Company snapshot: what they do, size, and one recent development
3. 4-5 talking points that connect my background to this role and company
4. 3 questions I should ask the interviewer

Be specific and concise. Use what you find on the web.`

    try {
      const res = await fetch('http://localhost:3001/api/prep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      onResult(data.result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h2>Interview Prep</h2>
      <div>
        <label>LinkedIn Profile URL<br />
          <input
            type="url"
            value={linkedinUrl}
            onChange={e => setLinkedinUrl(e.target.value)}
            placeholder="https://www.linkedin.com/in/username"
            style={{ width: '400px' }}
          />
        </label>
      </div>
      <div>
        <label>Role You're Applying For<br />
          <input
            type="text"
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="Senior Product Manager"
            style={{ width: '400px' }}
          />
        </label>
      </div>
      <div>
        <button onClick={handleSubmit} disabled={loading || !linkedinUrl || !role}>
          {loading ? 'Researching...' : 'Generate Prep'}
        </button>
      </div>
      {loading && <p>Researching... this may take 15-30 seconds.</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </section>
  )
}
