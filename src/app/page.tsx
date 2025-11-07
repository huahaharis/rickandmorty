import { Suspense } from 'react'
import { fetchCharacters50 } from '@/src/lib/api'
import CharacterGrid from '@/src/components/CharacterGrid'
import Filters from '@/src/components/Filter'
import { Skeleton } from 'antd'

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>
}) {
  const params = await searchParams
  const [data] = await Promise.all([fetchCharacters50()])
  const q = params.q ?? null
  const status = params.status ?? null
  const gender = params.gender ?? null

  return (
    <section className="space-y-6">
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <Suspense fallback={<Skeleton active paragraph={{ rows: 2 }} />}>
          <Filters />
        </Suspense>
      </div>

      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <Suspense fallback={<Skeleton active paragraph={{ rows: 6 }} />}>
          <CharacterGrid data={data} q={q} status={status} gender={gender} />
        </Suspense>
      </div>
    </section>
  )
}
