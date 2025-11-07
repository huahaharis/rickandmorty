'use client'
import { Spin } from 'antd'

export default function GlobalLoading() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <Spin size="large" />
    </div>
  )
}
