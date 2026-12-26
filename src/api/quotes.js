import axios from 'axios'

export async function getRandomQuote() {
  const { data } = await axios.get('https://dummyjson.com/quotes/random')
  return data
}
