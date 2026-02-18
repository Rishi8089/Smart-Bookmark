import LoginButton from './_components/LoginButton'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[100px]" />
      </div>
      
      <div className="z-10 text-center space-y-8 max-w-2xl">
        <h1 className="text-6xl font-bold tracking-tighter bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
          Smart Bookmarks
        </h1>
        <p className="text-xl text-muted-foreground">
          The minimal, real-time bookmark manager you've been waiting for. 
          Sync across devices instantly.
        </p>
        
        <div className="pt-8">
          <LoginButton />
        </div>
      </div>
    </main>
  )
}
