import { useState, useEffect } from 'react'

export default function ProfileSetup({ onSave }) {
  const [profile, setProfile] = useState({ name: '', title: '', background: '', skills: '' })
  const [isEditing, setIsEditing] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('rsi_profile')
    if (saved) {
      setProfile(JSON.parse(saved))
      setIsEditing(false)
    } else {
      setIsEditing(true)
    }
  }, [])

  function handleSave() {
    localStorage.setItem('rsi_profile', JSON.stringify(profile))
    setIsEditing(false)
    if (onSave) onSave(profile)
  }

  function handleEdit() {
    setIsEditing(true)
  }

  function handleChange(e) {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  if (!isEditing) {
    return (
      <section>
        <h2>Your Profile</h2>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Title:</strong> {profile.title}</p>
        <p><strong>Background:</strong> {profile.background}</p>
        <p><strong>Skills:</strong> {profile.skills}</p>
        <button onClick={handleEdit}>Edit</button>
      </section>
    )
  }

  return (
    <section>
      <h2>Your Profile</h2>
      <div>
        <label>Name<br />
          <input name="name" value={profile.name} onChange={handleChange} placeholder="Jane Smith" />
        </label>
      </div>
      <div>
        <label>Current Title<br />
          <input name="title" value={profile.title} onChange={handleChange} placeholder="Senior Product Manager" />
        </label>
      </div>
      <div>
        <label>Background<br />
          <textarea name="background" value={profile.background} onChange={handleChange} placeholder="2-3 sentence career summary..." rows={4} />
        </label>
      </div>
      <div>
        <label>Key Skills (comma-separated)<br />
          <input name="skills" value={profile.skills} onChange={handleChange} placeholder="Product strategy, SQL, Figma" />
        </label>
      </div>
      <button onClick={handleSave}>Save Profile</button>
    </section>
  )
}
