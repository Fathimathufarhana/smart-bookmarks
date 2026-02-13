'use client'

import { createClient } from '@/lib/supabase/client'
import type { Bookmark } from '@/lib/types'
import { useState } from 'react'

export default function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
  const supabase = createClient()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return
    
    setIsDeleting(true)
    await supabase.from('bookmarks').delete().eq('id', bookmark.id)
  }

  const toggleFavorite = async () => {
    await supabase
      .from('bookmarks')
      .update({ is_favorite: !bookmark.is_favorite })
      .eq('id', bookmark.id)
  }

  // FIX: Format date consistently to avoid hydration mismatch
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const year = date.getFullYear()
    return `${month}/${day}/${year}` // Always use MM/DD/YYYY format
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {bookmark.title}
        </h3>
        <button
          onClick={toggleFavorite}
          className="text-2xl hover:scale-110 transition-transform"
        >
          {bookmark.is_favorite ? '⭐' : '☆'}
        </button>
      </div>

      {bookmark.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {bookmark.description}
        </p>
      )}

      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-indigo-600 hover:text-indigo-800 mb-3 block truncate"
      >
        {bookmark.url}
      </a>

      {bookmark.tags && bookmark.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {bookmark.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center pt-3 border-t">
        <span className="text-xs text-gray-500">
          {formatDate(bookmark.created_at)}
        </span>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
        >
          Delete
        </button>
      </div>
    </div>
  )
}