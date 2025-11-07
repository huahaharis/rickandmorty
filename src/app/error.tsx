'use client'
import { Result, Button } from 'antd'

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <Result
      status="error"
      title="Something went wrong"
      subTitle={error.message}
      extra={<Button onClick={reset}>Try again</Button>}
    />
  )
}
