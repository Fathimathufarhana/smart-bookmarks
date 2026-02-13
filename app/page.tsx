import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          📚 Smart Bookmarks
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Save, organize, and access your favorite links from anywhere.
          Real-time sync across all your devices.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="inline-block rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg hover:shadow-xl"
          >
            Get Started Free
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-2">🔐</div>
            <h3 className="font-semibold mb-2">Secure Auth</h3>
            <p className="text-sm text-gray-600">
              Login with Google OAuth
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-2">⚡</div>
            <h3 className="font-semibold mb-2">Real-time Sync</h3>
            <p className="text-sm text-gray-600">
              Changes sync instantly
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-2">🏷️</div>
            <h3 className="font-semibold mb-2">Smart Tags</h3>
            <p className="text-sm text-gray-600">
              Organize with custom tags
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}