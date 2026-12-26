import { useTimerStore } from '../store/timerStore'
import { modes } from '../modes'

export default function Settings() {
  const { durations, setDuration } = useTimerStore()

  function save(mode, input) {
    const minutes = Math.min(180, Math.max(1, Math.round(Number(input.value)) || 1))
    input.value = minutes
    if (minutes !== durations[mode]) setDuration(mode, minutes)
  }

  return (
    <section className="card">
      <h2>Настройки (минуты)</h2>
      {modes.map((m) => (
        <label key={m.id}>
          {m.label}
          <input
            type="number"
            min="1"
            max="180"
            defaultValue={durations[m.id]}
            onBlur={(e) => save(m.id, e.target)}
            onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
          />
        </label>
      ))}
    </section>
  )
}
