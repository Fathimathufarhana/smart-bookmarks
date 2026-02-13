import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookmarkList from './BookmarkList'
import AddBookmarkForm from './AddBookmarkForm'
import Header from './Header'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch initial bookmarks
  const { data: bookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            My Bookmarks
          </h2>
          <p className="text-gray-600">
            Save and organize your favorite links
          </p>
        </div>

        <AddBookmarkForm />
        <BookmarkList initialBookmarks={bookmarks || []} />
      </main>
    </div>
  )
}