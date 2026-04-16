import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">设置</h1>
        <p className="text-gray-500 mt-1">配置您的阿里云访问凭证和应用设置</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>阿里云访问凭证</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Access Key ID</label>
            <input type="text" className="input" placeholder="请输入 Access Key ID" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Access Key Secret</label>
            <input type="password" className="input" placeholder="请输入 Access Key Secret" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">区域</label>
            <select className="input">
              <option>cn-hangzhou (杭州)</option>
              <option>cn-shanghai (上海)</option>
              <option>cn-beijing (北京)</option>
              <option>cn-shenzhen (深圳)</option>
            </select>
          </div>
          <button className="btn-primary">保存配置</button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>应用设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">深色模式</p>
              <p className="text-sm text-gray-500">启用深色主题</p>
            </div>
            <button className="w-12 h-6 bg-gray-200 rounded-full relative">
              <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow transition-transform"></div>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">自动刷新</p>
              <p className="text-sm text-gray-500">每30秒自动刷新数据</p>
            </div>
            <button className="w-12 h-6 bg-primary-600 rounded-full relative">
              <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow transition-transform"></div>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
