import { createServerSupabase } from '@/lib/supabase/server'
import Sidebar from '@/components/admin/Sidebar'

export const metadata = { title: 'Admin · J&M Landscape Design' }

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabase()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Login page (no session) renders standalone, without the dashboard chrome.
  if (!user) return <>{children}</>

  return (
    <div className="flex min-h-screen bg-sand/40">
      <Sidebar email={user.email ?? ''} />
      <div className="flex-1 md:ml-64">{children}</div>
    </div>
  )
}
