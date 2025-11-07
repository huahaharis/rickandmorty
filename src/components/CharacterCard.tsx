'use client'
import { Card, Tag } from 'antd'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Character } from '../type/type'
import { useRouter } from 'next/navigation'

export default function CharacterCard({ c }: { c: Character }) {
    const router = useRouter()
  return (
    <Link href={`/character/${c.id}`}>
      <motion.div layoutId={`card-${c.id}`} whileHover={{ scale: 1.03 }}>
        <Card
          hoverable
          cover={
            <motion.img
              layoutId={`image-${c.id}`}
              src={c.image}
              alt={c.name}
              className="h-52 w-full object-cover rounded-md"
            />
          }
          className="shadow-sm h-full rounded-xl overflow-hidden"
        >
          <motion.h3 layoutId={`name-${c.id}`} className="font-semibold mb-1">
            {c.name}
          </motion.h3>

          <div className="flex items-center gap-2 text-sm">
            <Tag>{c.status}</Tag>
            <span className="text-gray-600">{c.species}</span>
          </div>
        </Card>
      </motion.div>
    </Link>
  )
}
