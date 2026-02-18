'use client'

import { createClient } from '@/utils/supabase/client'
import { Trash2, ExternalLink } from 'lucide-react'

type Bookmark = {
  id: string
  created_at: string
  title: string
  url: string
  user_id: string
}

export default function BookmarkList({
  bookmarks,
  onDelete,
}: {
  bookmarks: Bookmark[]
  onDelete: (id: string) => void
}) {
  const supabase = createClient()

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('bookmarks').delete().eq('id', id)
    if (!error) {
      onDelete(id) // ✅ instantly remove from list without any refresh
    } else {
      console.error('Error deleting bookmark:', error)
      alert('Failed to delete bookmark.')
    }
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        No bookmarks yet. Add one above!
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <div key={bookmark.id} className="group bg-card border rounded-xl p-5 hover:shadow-md transition-all relative">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg truncate pr-8" title={bookmark.title}>
              {bookmark.title}
            </h3>
            <button
              onClick={() => handleDelete(bookmark.id)}
              className="text-muted-foreground hover:text-destructive transition-colors p-1"
              aria-label="Delete bookmark"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 truncate transition-colors"
          >
            <ExternalLink className="w-3 h-3 flex-shrink-0" />
            {bookmark.url}
          </a>

          <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      ))}
    </div>
  )
}
