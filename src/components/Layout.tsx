import { Link, useLocation } from 'react-router-dom'
import { Home, Server, GitBranch, Settings as SettingsIcon } from 'lucide-react'

const navigation = [
  { name: '仪表盘', href: '/', icon: Home },
  { name: '云函数', href: '/fc', icon: Server },
  { name: '云效', href: '/devops', icon: GitBranch },
  { name: '设置', href: '/settings', icon: SettingsIcon },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen overflow-hidden">
        <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0">
          <div className="p-6">
            <h1 className="text-xl font-bold text-gray-900">阿里云资源管理</h1>
          </div>
          <nav className="px-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
