export default function CheatSheet({ result }) {
  if (!result) {
    return (
      <section>
        <h2>Your Cheat Sheet</h2>
        <p>Submit an interview prep request to see your briefing here.</p>
      </section>
    )
  }

  return (
    <section>
      <h2>Your Cheat Sheet</h2>
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{result}</pre>
    </section>
  )
}
