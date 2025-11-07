'use client'
import { useEffect, useState } from 'react'
import { useParams, notFound } from 'next/navigation'
import { Card, Descriptions, Tag, Skeleton } from 'antd'
import { fetchCharacter } from '@/src/lib/api'
import { Character } from '@/src/type/type'
import AnimatedCharacter from '@/src/components/AnimatedCharacter'

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>()
  const [character, setCharacter] = useState<Character | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchCharacter(id)
        setCharacter(data)
      } catch (e: any) {
        if (e.message === 'NOT_FOUND') notFound()
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [id])

  if (loading || !character) return <Skeleton active avatar paragraph={{ rows: 6 }} />

  return (
    <div className="grid gap-6 lg:grid-cols-3 w-full max-w-7xl mx-auto">
      <AnimatedCharacter character={character} />

      <Card className="lg:col-span-2 shadow-sm rounded-xl h-full">
        <Descriptions bordered column={1} title="Character Information">
          <Descriptions.Item label="Name">{character.name}</Descriptions.Item>
          <Descriptions.Item label="Status">{character.status}</Descriptions.Item>
          <Descriptions.Item label="Species">{character.species}</Descriptions.Item>
          <Descriptions.Item label="Type">{character.type || '—'}</Descriptions.Item>
          <Descriptions.Item label="Gender">{character.gender}</Descriptions.Item>
          <Descriptions.Item label="Origin">{character.origin.name}</Descriptions.Item>
          <Descriptions.Item label="Last Seen">{character.location.name}</Descriptions.Item>
          <Descriptions.Item label="Episode Count">{character.episode.length}</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  )
}
