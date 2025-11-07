'use client'
import { Empty, Pagination, Skeleton } from 'antd'
import { useMemo, useState, useTransition } from 'react'
import CharacterCard from './CharacterCard'
import { Character } from '../type/type'

const PER_PAGE = 12

export default function CharacterGrid({
  data,
  q,
  status,
  gender,
}: {
  data: Character[]
  q?: string | null
  status?: string | null
  gender?: string | null
}) {
  const [page, setPage] = useState(1)
  const [isPending, startTransition] = useTransition()

  const filtered = useMemo(() => {
    const byQ = q ? (c: Character) => c.name.toLowerCase().includes(q.toLowerCase()) : () => true
    const byStatus = status ? (c: Character) => c.status === status : () => true
    const byGender = gender ? (c: Character) => c.gender === gender : () => true
    return data.filter(c => byQ(c) && byStatus(c) && byGender(c))
  }, [data, q, status, gender])

  const total = filtered.length
  const start = (page - 1) * PER_PAGE
  const paged = filtered.slice(start, start + PER_PAGE)

  return (
    <div className="space-y-6">
      {isPending && <Skeleton active paragraph={{ rows: 3 }} />}

      {total === 0 ? (
        <Empty description="No characters found" />
      ) : (
        <>
          <div className="grid grid-cols-1 justify-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {paged.map(c => (
              <CharacterCard key={c.id} c={c} />
            ))}
          </div>

          <div className="flex justify-center">
            <Pagination
              current={page}
              total={total}
              pageSize={PER_PAGE}
              showSizeChanger={false}
              onChange={p => startTransition(() => setPage(p))}
            />
          </div>
        </>
      )}
    </div>
  )
}
