# 聊天室应用

一个基于Next.js和TypeScript开发的实时聊天应用，支持多房间、消息发送、用户管理等功能。

## 📚 项目简介

本项目是一个功能完整的在线聊天室应用，用户可以创建聊天房间、加入不同房间进行交流、发送和接收消息。应用采用现代化的前后端分离架构，前端使用Next.js构建用户界面，后端API提供数据支持，Prisma作为ORM工具连接数据库。

## 🛠️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **编程语言**: TypeScript
- **样式框架**: Tailwind CSS v4
- **ORM工具**: Prisma
- **数据库**: SQLite (开发环境)
- **API请求**: SWR (数据获取和缓存)
- **构建工具**: Next.js内置构建系统

## ✨ 功能特点

- **用户管理**: 用户设置和身份保持
- **房间管理**: 创建、选择、删除聊天房间
- **实时聊天**: 发送和接收消息，自动更新消息列表
- **消息历史**: 查看房间内的历史消息
- **响应式设计**: 适配不同屏幕尺寸
- **现代UI**: 美观的用户界面和交互体验

## 🚀 快速开始

### 环境要求

- Node.js 18+ 或 20+
- npm 9+ 或 yarn/pnpm 对应版本

### 安装步骤

1. 克隆或下载项目代码到本地

```bash
# 克隆仓库（如果使用git）
git clone <仓库地址>

# 进入项目目录
cd mychatroom/my-app
```

2. 安装依赖包

```bash
npm install
```

3. 配置数据库

项目使用SQLite作为默认数据库，已在prisma目录下配置好基本的数据库结构。

```bash
# 应用数据库迁移
npx prisma migrate dev

# 生成Prisma客户端
npx prisma generate
```

4. 启动开发服务器

```bash
npm run dev
```

5. 打开浏览器访问 `http://localhost:3000` 开始使用应用

## 🏗️ 项目结构

```
my-app/
├── src/
│   ├── app/             # Next.js App Router文件
│   ├── components/      # React组件
│   ├── lib/             # 工具函数和API请求
│   └── types/           # TypeScript类型定义
├── prisma/              # Prisma配置和数据库模型
├── public/              # 静态资源文件
├── next.config.ts       # Next.js配置
├── postcss.config.mjs   # PostCSS配置
└── package.json         # 项目依赖和脚本
```

## 📖 使用指南

### 用户设置
首次访问应用时，您需要设置一个用户名，该用户名将用于标识您发送的消息。

### 房间管理
- 点击"创建房间"按钮可以创建新的聊天房间
- 左侧列表显示所有可用的聊天房间，点击可以进入房间
- 每个房间条目右侧的删除按钮可以删除不需要的房间

### 聊天功能
- 进入房间后，可以在底部输入框输入消息并发送
- 消息会实时显示在聊天区域，自动滚动到最新消息
- 可以看到其他用户发送的消息，以及每条消息的发送者和时间

## 📝 API接口

项目提供了以下主要API接口：

- **用户和房间管理**
  - 创建房间: `POST /api/room/add`
  - 删除房间: `POST /api/room/delete`
  - 获取房间列表: `GET /api/room/list`

- **消息管理**
  - 发送消息: `POST /api/message/add`
  - 获取房间消息: `GET /api/room/message/list?roomId=xxx`

详细的API参数和返回格式请参考项目根目录下的`接口文档.pdf`。

## 🔧 开发注意事项

1. 开发环境下，房间列表和消息列表默认每秒刷新一次，以模拟实时更新
2. 用户名和上次选中的房间ID会保存在localStorage中
3. 项目使用SWR进行数据获取和缓存管理
4. 如需修改数据库结构，请编辑`prisma/schema.prisma`文件并重新运行迁移命令

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 License

本项目采用MIT许可证 - 详情请查看[LICENSE](LICENSE)文件

## 📞 联系我们

如有问题或建议，请联系项目维护者。

---

感谢使用聊天室应用！希望它能为您提供良好的聊天体验。