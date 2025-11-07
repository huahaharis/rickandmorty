'use client'
import Link from 'next/link'
import { Input, Space, Button } from 'antd'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function PageHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [text, setText] = useState(searchParams.get('q') || '')

  function onSearch(value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set('q', value)
    else params.delete('q')

    router.push(`${pathname}?${params.toString()}` as any)
  }

  const hideSearch = pathname.startsWith('/character/') || pathname.startsWith('/about')

  return (
    <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-3 sm:flex-row">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Rick & Morty
        </Link>

        {!hideSearch && (
          <div className="w-full sm:max-w-md">
            <Space.Compact className="w-full">
              <Input
                placeholder="Search characters…"
                value={text}
                onChange={e => setText(e.target.value)}
                allowClear
                onPressEnter={() => onSearch(text)}
              />
              <Button type="primary" onClick={() => onSearch(text)}>
                Search
              </Button>
            </Space.Compact>
          </div>
        )}

        <Link href="/about" className="text-sm sm:text-base">
          About
        </Link>
      </div>
    </header>
  )
}
