import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function DevOps() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">云效管理</h1>
          <p className="text-gray-500 mt-1">批量管理您的代码仓库和流水线</p>
        </div>
        <button className="btn-primary">创建仓库</button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>仓库列表</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <RepoCard name="frontend-app" description="前端应用" branches={3} lastPush="2天前" />
            <RepoCard name="backend-api" description="后端服务" branches={5} lastPush="1天前" />
            <RepoCard name="infrastructure" description="基础设施" branches={2} lastPush="1周前" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function RepoCard({
  name,
  description,
  branches,
  lastPush,
}: {
  name: string
  description: string
  branches: number
  lastPush: string
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-500">{branches} 分支</span>
          <span className="text-gray-400">{lastPush}</span>
        </div>
      </CardContent>
    </Card>
  )
}
