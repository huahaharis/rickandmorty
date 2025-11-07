"use client"
import { motion } from "framer-motion"

export default function AboutPage() {
    return (
        <article className="max-w-5xl mx-auto px-4">
            <div className="space-y-14">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
                >
                    <h2 className="text-xl font-semibold mb-4">🧠 Approach & Technical Decisions</h2>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        I approached this project as if it were a real-world feature build:
                        define architecture, implement core features, refine UX, then polish.
                    </p>

                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                        <li><strong>Server components</strong> handle data fetching → faster, cached, SEO-friendly.</li>
                        <li><strong>Client components</strong> handle interactivity → search, filters, pagination.</li>
                        <li><strong>Client-side filtering</strong> instead of API refetch → instant UX.</li>
                        <li><strong>Tailwind</strong> for responsive layout + utility speed.</li>
                        <li><strong>Ant Design</strong> for polished UI components (Pagination, Descriptions, Skeleton).</li>
                        <li><strong>Framer Motion</strong> for page + card→detail shared animations.</li>
                    </ul>

                    <p className="text-gray-700 leading-relaxed mt-4">
                        The goal: a clean, maintainable, easy-to-extend codebase.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-2 text-center"
                >
                    <h1 className="text-4xl font-bold tracking-tight">About This Project</h1>
                    <p className="text-gray-600 text-base max-w-2xl mx-auto">
                        A production-quality demo showing modern React + Next.js 14 structure,
                        clean architecture, smooth UX, and API-driven UI.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-2 gap-6"
                >
                    <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
                        <h2 className="text-xl font-semibold mb-4">⚙️ Tech Stack</h2>
                        <ul className="space-y-2 text-gray-700">
                            <li>✅ Next.js 14 (App Router)</li>
                            <li>✅ TypeScript</li>
                            <li>✅ Tailwind CSS</li>
                            <li>✅ Ant Design</li>
                            <li>✅ Framer Motion (animations)</li>
                        </ul>
                    </div>

                    <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
                        <h2 className="text-xl font-semibold mb-4">📦 Data Source</h2>
                        <p className="text-gray-700">
                            Uses the public <span className="font-medium">Rick & Morty API</span>.
                        </p>
                        <pre className="bg-gray-100 rounded-lg p-3 text-xs mt-3">GET /api/character/[1..50]</pre>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
                >
                    <h2 className="text-xl font-semibold mb-6">✨ Features</h2>
                    <div className="grid sm:grid-cols-2 gap-6 text-gray-700">
                        <ul className="space-y-2">
                            <li>🔍 Search, filter & pagination</li>
                            <li>🚦 Loading overlay while filtering/paging</li>
                            <li>📱 Fully responsive layout</li>
                        </ul>
                        <ul className="space-y-2">
                            <li>🎞 Page transitions</li>
                            <li>🪄 Card → Detail shared animation</li>
                            <li>✅ Error & 404 handling</li>
                        </ul>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
                >
                    <h2 className="text-xl font-semibold mb-4">📘 Development Story</h2>
                    <p className="text-gray-700 leading-relaxed">
                        This project evolved iteratively — instead of generating everything at once,
                        each part of the UI was improved step-by-step based on testing, feedback,
                        and refinements.
                    </p>

                    <ol className="list-decimal ml-6 space-y-2 text-gray-700 mt-4">
                        <li>Plain list + API fetch</li>
                        <li>Search, filters, pagination</li>
                        <li>Responsive layout & styling</li>
                        <li>Card → Detail animation</li>
                        <li>UX polish & loading overlay</li>
                        <li>About page documentation</li>
                    </ol>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center pt-6 border-t text-sm text-gray-600"
                >
                    Built by <span className="font-medium">Muhammad Harris</span>
                </motion.div>
            </div>
        </article>
    )
}
