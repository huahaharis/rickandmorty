import { Character } from '../type/type'

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL!


export async function fetchCharacters50(): Promise<Character[]> {
  const ids = Array.from({ length: 50 }, (_, i) => i + 1)
  const res = await fetch(`${BASE}/character/${ids.join(',')}`, {
    next: { revalidate: 60 * 60 * 24 },
  })
  if (!res.ok) throw new Error('Failed to fetch characters')
  const data = (await res.json()) as Character[]
  return Array.isArray(data) ? data : [data]
}

export async function fetchCharacter(id: string): Promise<Character> {
  const res = await fetch(`${BASE}/character/${id}`, { next: { revalidate: 60 * 60 * 24 } })
  if (res.status === 404) throw new Error('NOT_FOUND')
  if (!res.ok) throw new Error('Failed to fetch character')
  return (await res.json()) as Character
}
