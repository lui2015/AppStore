# 应用商店 - 小程序 & 公众号发现平台（Web 版）

## 项目简介

一站式 Web 应用商店，聚合全网小程序与公众号资源，为用户提供发现、搜索、筛选、评估的完整体验。类似于 App Store 对 App 的分发角色，本项目为微信生态中的小程序和公众号提供统一的发现入口。

## 技术栈

- **React 18** + **TypeScript**
- **Vite** 构建工具
- **React Router v6** 路由
- **TailwindCSS** 样式
- 响应式设计，支持 PC + Mobile

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 功能特性

- 🔍 **智能搜索** — 关键词搜索、实时联想、热搜榜、结果类型过滤
- 📂 **分类浏览** — 15+ 小程序分类、12+ 公众号分类，支持多维度排序
- 📊 **多维榜单** — 总榜、飙升榜、新锐榜、口碑榜，按类型筛选
- ⭐ **评分评价** — 用户评分与评价展示
- 📋 **详情页** — 完整信息、标签、文章列表（公众号）、相关推荐
- 🎯 **专题推荐** — 编辑精选专题合集

## 项目结构

```
AppStore/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── PRD.md                    # 产品需求文档
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx              # 入口
    ├── App.tsx               # 路由配置
    ├── index.css             # 全局样式
    ├── types/
    │   └── index.ts          # TypeScript 类型
    ├── data/
    │   └── index.ts          # Mock 数据 + 查询函数
    ├── components/
    │   ├── Layout.tsx        # 全局布局（Header + Footer）
    │   └── AppCard.tsx       # 应用卡片组件
    └── pages/
        ├── Home.tsx          # 首页
        ├── Search.tsx        # 搜索结果页
        ├── Category.tsx      # 分类详情页
        ├── Detail.tsx        # 应用详情页
        └── Ranking.tsx       # 排行榜页
```

## 页面路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 搜索 + 分类入口 + 热门推荐 + 专题 |
| `/search?q=xxx` | 搜索 | 搜索结果 + 筛选排序 |
| `/category/:id` | 分类 | 分类下的应用列表 |
| `/detail/:id` | 详情 | 应用完整信息 |
| `/ranking` | 榜单 | 多维度排行榜 |

## 后续规划

- [ ] 对接真实数据 API
- [ ] 用户登录与收藏功能
- [ ] 个性化推荐
- [ ] SEO 优化（SSR/SSG）
- [ ] 暗黑模式
- [ ] 应用提交入口
