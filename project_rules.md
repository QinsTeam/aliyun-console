# 项目开发规则

## 项目概述

本项目是一个阿里云云函数和云效仓库的批量管理工具，旨在解决阿里云原生服务功能不完备的问题，提供更强大的批量操作和功能编排能力。

## 技术栈

- **编程语言**: TypeScript
- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router DOM
- **状态管理**: Zustand
- **样式**: Tailwind CSS
- **HTTP客户端**: Axios
- **代码规范**: ESLint, Prettier

## 目录结构

```
/workspace
├── src/
│   ├── components/        # 通用组件
│   │   └── ui/           # UI基础组件
│   ├── pages/            # 页面组件
│   ├── hooks/            # 自定义 Hooks
│   ├── utils/            # 工具函数
│   ├── api/              # API 封装
│   ├── store/            # 状态管理
│   ├── types/            # TypeScript 类型定义
│   ├── styles/           # 样式文件
│   ├── App.tsx           # 应用入口组件
│   └── main.tsx          # 应用入口
├── public/               # 静态资源
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
├── tailwind.config.js    # Tailwind CSS 配置
├── postcss.config.js     # PostCSS 配置
├── .gitignore            # Git 忽略文件
└── project_rules.md      # 项目规则
```

## 代码规范

### 1. 命名规范
- 文件名：PascalCase（组件）、camelCase（工具、Hook）
- 组件名：PascalCase
- 函数名：camelCase
- 常量：UPPER_SNAKE_CASE
- 类型/接口：PascalCase，以 I 开头（接口）或 T 开头（类型）

### 2. 代码风格
- 使用 TypeScript，保持严格类型检查
- 缩进使用 2 个空格
- 最大行长度 120 字符
- 使用单引号（JSX 属性用双引号）
- 语句末尾不加分号

### 3. 组件开发
- 优先使用函数组件 + Hooks
- 每个组件文件只导出一个组件
- 组件文件命名与组件名一致
- 使用 `.tsx` 扩展名

## 模块开发规则

### API 模块（src/api/）
- 每个阿里云服务对应一个模块
- 每个API接口封装为独立的函数
- 使用统一的错误处理机制
- 返回类型使用 TypeScript 接口定义

### 状态管理（src/store/）
- 使用 Zustand 进行状态管理
- 按功能模块划分 store
- 保持 store 的单一职责

### 工具模块（src/utils/）
- 通用工具函数放在这里
- 保持工具函数的纯函数性
- 提供充分的类型定义

### 组件模块（src/components/）
- 通用组件放在这里
- UI 基础组件放在 ui/ 子目录
- 组件应保持可复用性和可测试性

## 功能管理规则

由于需求是断断续续提供且功能众多，采用以下管理方式：

1. **功能卡片**: 每个功能创建一个单独的任务卡片
2. **渐进式开发**: 每次只实现一个功能
3. **功能验证**: 每个功能完成后进行充分测试
4. **文档更新**: 每次功能变更同步更新相关文档

## 提交规则

- 每个功能完成后单独提交
- 提交信息格式: `<type>: <description>`
- type 可选: feat, fix, refactor, docs, test
- 描述简洁明了

## 测试规范

- 新增功能必须添加测试
- 优先编写单元测试
- 使用 Vitest 作为测试框架

## 安全规范

- 永不提交 AccessKey 等敏感信息
- 敏感配置通过环境变量管理
- 所有API调用需要适当的错误处理
- 记录日志时避免记录敏感数据
