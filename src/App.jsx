import Timer from './components/Timer'
import Settings from './components/Settings'
import QuoteCard from './components/QuoteCard'
import { useTimerStore } from './store/timerStore'

export default function App() {
  const sessions = useTimerStore((s) => s.sessions)

  return (
    <main>
      <h1>Pomodoro Timer</h1>
      <Timer />
      <p>Завершено рабочих сессий: {sessions}</p>
      <QuoteCard />
      <Settings />
    </main>
  )
}
