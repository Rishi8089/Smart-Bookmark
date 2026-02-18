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

  // ✅ Supabase Realtime: syncs across ALL tabs/windows instantly
  useEffect(() => {
    const channel = supabase
      .channel('bookmarks-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'bookmarks' },
        (payload) => {
          const newBookmark = payload.new as Bookmark
          // Avoid duplicates if this tab already added it via onAdd()
          setBookmarks((prev) => {
            if (prev.find((b) => b.id === newBookmark.id)) return prev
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
      .subscribe((status) => {
        console.log('Realtime status:', status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  // Called by AddBookmarkForm after a successful insert
  // Adds instantly in THIS tab; other tabs get it via Realtime
  const handleAdd = (newBookmark: Bookmark) => {
    setBookmarks((prev) => {
      if (prev.find((b) => b.id === newBookmark.id)) return prev
      return [newBookmark, ...prev]
    })
  }

  // Called by BookmarkList after a successful delete
  // Removes instantly in THIS tab; other tabs get it via Realtime
  const handleDelete = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <>
      <section>
        <AddBookmarkForm onAdd={handleAdd} />
      </section>
      <section>
        <BookmarkList bookmarks={bookmarks} onDelete={handleDelete} />
      </section>
    </>
  )
}
