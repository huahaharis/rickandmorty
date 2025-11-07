import { Result, Button } from 'antd'
import Link from 'next/link'

export default function NotFound() {
  return (
    <Result
      status="404"
      title="Character Not Found"
      subTitle="The requested character does not exist."
      extra={
        <Button type="primary">
          <Link href="/">Back Home</Link>
        </Button>
      }
    />
  )
}
