import 'antd/dist/reset.css'
import './globals.css'
import './antd-patch'
import { Inter } from 'next/font/google'
import { ConfigProvider, theme } from 'antd'
import PageHeader from '@/src/components/PageHeader'
import PageTransition from '../components/PageTransition'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
          <div className="flex min-h-screen flex-col">
            <PageHeader />
            <PageTransition>
              {children}
            </PageTransition>
            <footer className="border-t bg-white/70 backdrop-blur-md mt-10">
              <div className="w-full max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <p className="text-center md:text-left">
                  © {new Date().getFullYear()} — Rick & Morty Demo by <span className="font-medium text-gray-700">Muhammad Harris</span>
                </p>
              </div>
            </footer>
          </div>
        </ConfigProvider>
      </body>
    </html>
  )
}
