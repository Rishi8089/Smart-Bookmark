'use client'

import { createClient } from '@/utils/supabase/client'
import { useEffect, useRef, useState } from 'react'
import AddBookmarkForm from './AddBookmarkForm'
import BookmarkList from './BookmarkList'

type Bookmark = {
  id: string
  created_at: string
  title: string
  url: string
  user_id: string
}

export default function DashboardClient({
  initialBookmarks,
}: {
  initialBookmarks: Bookmark[]
}) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
  const supabase = useRef(createClient()).current

  useEffect(() => {
    const channel = supabase
      .channel('bookmarks-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'bookmarks' },
        (payload) => {
          const newBookmark = payload.new as Bookmark
          setBookmarks((prev) => {
            if (prev.some((b) => b.id === newBookmark.id)) return prev
            return [newBookmark, ...prev]
          })
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'bookmarks' },
        (payload) => {
          setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  const handleAdd = (newBookmark: Bookmark) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === newBookmark.id)) return prev
      return [newBookmark, ...prev]
    })
  }

  const handleDelete = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    /* RESPONSIVE WRAPPER:
       - px-4: Side padding for mobile so content doesn't hit screen edges
       - max-w-7xl: Prevents the dashboard from getting too wide on ultrawide monitors
       - space-y-8: Consistent vertical breathing room between form and list
    */
    <div className="container mx-auto px-4 py-6 md:py-10 max-w-7xl space-y-8 md:space-y-12">
      
      {/* Search / Add Section - Usually looks better centered or restricted on desktop */}
      <section className="max-w-2xl mx-auto w-full">
        <AddBookmarkForm onAdd={handleAdd} />
      </section>

      {/* List Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight">Your Bookmarks</h2>
          <span className="text-sm text-muted-foreground">
            {bookmarks.length} total
          </span>
        </div>
        
        <BookmarkList bookmarks={bookmarks} onDelete={handleDelete} />
      </section>
    </div>
  )
}