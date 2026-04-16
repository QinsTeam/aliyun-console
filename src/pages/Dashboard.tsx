import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">仪表盘</h1>
        <p className="text-gray-500 mt-1">欢迎使用阿里云云资源管理工具</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="云函数数量" value="12" trend="+2" />
        <StatCard title="云效仓库" value="8" trend="+1" />
        <StatCard title="今日部署" value="5" trend="0" />
        <StatCard title="运行状态" value="正常" trend="" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem title="函数更新" time="2分钟前" type="success" />
              <ActivityItem title="仓库同步" time="15分钟前" type="info" />
              <ActivityItem title="部署完成" time="1小时前" type="success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>快速操作</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button className="w-full btn-primary text-left">创建新函数</button>
              <button className="w-full btn-secondary text-left">批量部署</button>
              <button className="w-full btn-secondary text-left">查看日志</button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ title, value, trend }: { title: string; value: string; trend: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        {trend && (
          <p className={`text-sm mt-2 ${trend.startsWith('+') ? 'text-green-600' : 'text-gray-500'}`}>
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function ActivityItem({ title, time, type }: { title: string; time: string; type: 'success' | 'info' | 'warning' }) {
  const colors = {
    success: 'bg-green-100 text-green-800',
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800',
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <span className={`w-2 h-2 rounded-full ${colors[type].split(' ')[0]}`}></span>
        <span className="text-sm text-gray-700">{title}</span>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </div>
  )
}
