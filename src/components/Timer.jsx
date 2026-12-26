import { useEffect } from 'react'
import { useTimerStore } from '../store/timerStore'
import { modes } from '../modes'

function playSound() {
  const audio = new AudioContext()
  const beep = audio.createOscillator()
  beep.connect(audio.destination)
  beep.start()
  beep.stop(audio.currentTime + 0.5)
  beep.onended = () => audio.close()
}

export default function Timer() {
  const { mode, durations, timeLeft, isRunning, setMode, start, pause, reset, tick, finish } =
    useTimerStore()
  const time = timeLeft ?? durations[mode] * 60

  useEffect(() => {
    if (!isRunning) return
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [isRunning, tick])

  useEffect(() => {
    if (time === 0) {
      playSound()
      finish()
    }
  }, [time, finish])

  const minutes = String(Math.floor(time / 60)).padStart(2, '0')
  const seconds = String(time % 60).padStart(2, '0')

  return (
    <section className="card">
      <div className="row">
        {modes.map((m) => (
          <button key={m.id} className={m.id === mode ? 'active' : ''} onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="time">{minutes}:{seconds}</div>
      <div className="row">
        <button onClick={isRunning ? pause : start}>{isRunning ? 'Пауза' : 'Старт'}</button>
        <button onClick={reset}>Сброс</button>
      </div>
    </section>
  )
}
