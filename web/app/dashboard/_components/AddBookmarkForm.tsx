'use client'

import { createClient } from '@/utils/supabase/client'
import { Plus, Loader2 } from 'lucide-react'
import { useState } from 'react'

type Bookmark = {
  id: string
  created_at: string
  title: string
  url: string
  user_id: string
}

export default function AddBookmarkForm({ onAdd }: { onAdd: (bookmark: Bookmark) => void }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url || !title) return

    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      const { data, error } = await supabase
        .from('bookmarks')
        .insert({ url, title, user_id: user.id })
        .select()
        .single()

      if (error) {
        console.error('Error adding bookmark:', error)
        alert(`Failed to add bookmark: ${error.message}`)
      } else if (data) {
        setUrl('')
        setTitle('')
        onAdd(data)
      }
    }
    setLoading(false)
  }

  return (
    /* Mobile: flex-col (stacked) and gap-3
       Desktop (md): flex-row (horizontal) and gap-4
    */
    <form 
      onSubmit={handleSubmit} 
      className="flex flex-col md:flex-row gap-3 md:gap-4 mb-8 bg-card p-4 md:p-6 rounded-xl border shadow-sm"
    >
      <div className="flex flex-col md:flex-row gap-3 flex-1">
        <input
          type="text"
          placeholder="Bookmark Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full md:flex-1 bg-background border px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          required
        />
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full md:flex-[2] bg-background border px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={loading}
        className="w-full md:w-auto bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
        <span>Add</span>
      </button>
    </form>
  )
}