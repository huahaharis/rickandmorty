'use client'

import { Card, Tag } from 'antd'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import type { Character } from '@/src/type/type'

export default function AnimatedCharacter({ character }: { character: Character }) {
    const router = useRouter()
    return (
        <motion.div layoutId={`card-${character.id}`} className="lg:col-span-1 h-full">
            <Card className="shadow-sm rounded-xl p-4 flex flex-col h-full">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.back()}
                    className="w-[50%] bg-blue-600 hover:bg-blue-700 text-white! py-2 rounded-lg font-medium transition"
                >
                    ← Back to Characters
                </motion.button>
                <div className="mt-4" />
                <motion.div
                    layoutId={`image-${character.id}`}
                    className="w-full h-[420px] rounded-xl overflow-hidden"
                >
                    <motion.img
                        src={character.image}
                        alt={character.name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
                <motion.h1
                    layoutId={`name-${character.id}`}
                    className="text-3xl font-bold mt-4"
                >
                    {character.name}
                </motion.h1>
                <div className="mt-2 flex items-center gap-2">
                    <Tag color={character.status === 'Alive' ? 'green' : character.status === 'Dead' ? 'red' : ''}>
                        {character.status}
                    </Tag>
                    <span className="text-gray-600">{character.species}</span>
                </div>
            </Card>
        </motion.div>
    )
}
