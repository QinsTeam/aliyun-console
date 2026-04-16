# 阿里云云资源管理工具

## 项目简介

这是一个专门为了解决阿里云云函数（Function Compute）和云效仓库（DevOps）批量管理功能不足而开发的独立工具。

### 开发背景

阿里云自身的云函数和云效仓库管理存在以下问题：
- 批量操作功能不完备
- 缺少整体功能编排能力
- 多资源管理效率低下

本工具通过阿里云开放的 HTTP API，提供更强大、更灵活的资源管理能力。

## 功能特性

### 云函数管理
- 批量创建、更新、删除云函数
- 批量配置触发器
- 函数版本管理和发布
- 函数配置批量修改

### 云效仓库管理
- 批量仓库操作
- 代码分支管理
- 合并请求批量处理
- CI/CD 流水线编排

### 通用功能
- 统一的配置管理
- 可扩展的插件架构
- 完善的错误处理
- 详细的操作日志

## 快速开始

### 环境要求
- Python 3.9+
- 阿里云 AccessKey（具备相应权限）

### 安装

```bash
# 克隆项目
git clone <repository-url>
cd ali-cloud-resource-manager

# 使用 poetry 安装依赖
poetry install
```

### 配置

创建 `.env` 文件或设置环境变量：

```env
ALIYUN_ACCESS_KEY_ID=your-access-key-id
ALIYUN_ACCESS_KEY_SECRET=your-access-key-secret
ALIYUN_REGION=cn-hangzhou
```

### 使用

```bash
# 查看帮助
poetry run ali-manager --help

# 示例：列出所有云函数
poetry run ali-manager fc list
```

## 项目结构

```
ali-cloud-resource-manager/
├── src/
│   ├── api/              # 阿里云 API 封装
│   │   ├── fc/           # 云函数 API
│   │   └── devops/       # 云效 API
│   ├── config/           # 配置管理
│   ├── utils/            # 工具函数
│   ├── cli/              # 命令行接口
│   └── orchestration/    # 编排功能
├── docs/                 # 文档
├── tests/                # 测试
└── pyproject.toml        # 项目配置
```

## 开发指南

详细的开发规范请参考 [project_rules.md](file:///workspace/project_rules.md)。

## 许可证

MIT License
