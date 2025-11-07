'use client'
import { Select } from 'antd'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const statusOptions = ['Alive', 'Dead', 'unknown']
const genderOptions = ['Female', 'Male', 'Genderless', 'unknown']

export default function Filters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function updateParam(key: string, value?: string) {
    const url = new URL(window.location.href)

    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)

    router.push((url.pathname + '?' + url.searchParams.toString()) as any)
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Select
        allowClear
        placeholder="Status"
        defaultValue={searchParams.get('status') ?? undefined}
        onChange={v => updateParam('status', v)}
        options={statusOptions.map(s => ({ label: s, value: s }))}
      />
      <Select
        allowClear
        placeholder="Gender"
        defaultValue={searchParams.get('gender') ?? undefined}
        onChange={v => updateParam('gender', v)}
        options={genderOptions.map(g => ({ label: g, value: g }))}
      />
    </div>
  )
}
