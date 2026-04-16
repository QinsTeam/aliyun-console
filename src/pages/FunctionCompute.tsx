import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function FunctionCompute() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">云函数管理</h1>
          <p className="text-gray-500 mt-1">批量管理您的云函数资源</p>
        </div>
        <button className="btn-primary">创建函数</button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>函数列表</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">函数名称</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">运行环境</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">状态</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">最后更新</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <FunctionRow
                  name="hello-world"
                  runtime="nodejs18"
                  status="运行中"
                  lastUpdate="2024-04-15 14:30"
                />
                <FunctionRow
                  name="data-processor"
                  runtime="python3.10"
                  status="运行中"
                  lastUpdate="2024-04-14 09:15"
                />
                <FunctionRow
                  name="image-resizer"
                  runtime="nodejs18"
                  status="已停止"
                  lastUpdate="2024-04-10 16:45"
                />
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FunctionRow({
  name,
  runtime,
  status,
  lastUpdate,
}: {
  name: string
  runtime: string
  status: string
  lastUpdate: string
}) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="py-4 px-4">
        <span className="font-medium text-gray-900">{name}</span>
      </td>
      <td className="py-4 px-4 text-sm text-gray-600">{runtime}</td>
      <td className="py-4 px-4">
        <span
          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
            status === '运行中'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {status}
        </span>
      </td>
      <td className="py-4 px-4 text-sm text-gray-600">{lastUpdate}</td>
      <td className="py-4 px-4">
        <div className="flex space-x-2">
          <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">编辑</button>
          <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">删除</button>
        </div>
      </td>
    </tr>
  )
}
