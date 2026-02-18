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
    // Optional: Add a confirmation for mobile users to prevent accidental deletes
    if (!confirm('Are you sure you want to delete this bookmark?')) return

    const { error } = await supabase.from('bookmarks').delete().eq('id', id)
    if (!error) {
      onDelete(id)
    } else {
      console.error('Error deleting bookmark:', error)
    }
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground border-2 border-dashed rounded-xl">
        <p className="text-sm md:text-base">No bookmarks yet. Add one above!</p>
      </div>
    )
  }

  return (
    /* RESPONSIVE GRID LOGIC:
       - Default (Mobile): 1 column
       - sm (Tablets): 2 columns
       - lg (Desktop): 3 columns 
       - xl (Wide screens): 4 columns
    */
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {bookmarks.map((bookmark) => (
        <div 
          key={bookmark.id} 
          className="group bg-card border rounded-xl p-4 md:p-5 hover:shadow-md transition-all relative flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h3 
                className="font-semibold text-base md:text-lg leading-tight truncate" 
                title={bookmark.title}
              >
                {bookmark.title}
              </h3>
              
              {/* Larger touch target for mobile (p-2) */}
              <button
                onClick={() => handleDelete(bookmark.id)}
                className="text-muted-foreground hover:text-destructive transition-colors p-2 -mt-1 -mr-1"
                aria-label="Delete bookmark"
              >
                <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-muted-foreground hover:text-primary flex items-center gap-1.5 transition-colors group/link"
            >
              <ExternalLink className="w-3 h-3 flex-shrink-0" />
              <span className="truncate underline-offset-4 group-hover/link:underline">
                {bookmark.url.replace(/^https?:\/\//, '')} {/* Cleaner look: removes https:// */}
              </span>
            </a>
          </div>

          {/* Decorative accent - hidden on mobile to keep it clean, visible on hover for desktop */}
          <div className="hidden md:block absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      ))}
    </div>
  )
}