import { useState } from 'react'
import ProfileSetup from './components/ProfileSetup'
import InterviewForm from './components/InterviewForm'
import CheatSheet from './components/CheatSheet'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [result, setResult] = useState(null)

  return (
    <div>
      <ProfileSetup onSave={setProfile} />
      <InterviewForm profile={profile} onResult={setResult} />
      <CheatSheet result={result} />
    </div>
  )
}
