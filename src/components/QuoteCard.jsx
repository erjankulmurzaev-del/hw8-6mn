import { useQuery } from '@tanstack/react-query'
import { getRandomQuote } from '../api/quotes'
import { useTimerStore } from '../store/timerStore'

export default function QuoteCard() {
  const sessions = useTimerStore((s) => s.sessions)
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['quote', sessions],
    queryFn: getRandomQuote,
    staleTime: Infinity,
  })

  if (isPending) return <section className="card">Загрузка цитаты...</section>

  if (isError) {
    return (
      <section className="card">
        <p>Не удалось загрузить цитату.</p>
        <button onClick={() => refetch()}>Повторить</button>
      </section>
    )
  }

  return (
    <section className="card">
      <p>«{data.quote}»</p>
      <small>— {data.author}</small>
    </section>
  )
}
