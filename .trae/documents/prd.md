## 1. Product Overview
开发一个基于Web的旅游导航系统，为用户提供景点查询、路线规划、城市推荐和个性化收藏功能，帮助用户便捷地规划旅行行程。
- 目标用户：旅游爱好者、自由行游客、旅行规划师
- 市场价值：整合旅游资源，提供一站式旅行规划体验

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Normal User | Email/Phone registration | Browse, search, plan routes, collect favorites |
| Authenticated User | OAuth (WeChat/QQ) | Full features including profile management, data sync |

### 2.2 Feature Module
1. **首页**: 热门城市推荐、热门景点排行、搜索入口、快捷导航
2. **景点查询页**: 景点列表、多条件筛选、地图视图
3. **景点详情页**: 景点信息、图片轮播、用户评论、附近景点、交通指引
4. **路线规划页**: 多日行程规划、自定义路线、地图可视化、路线优化
5. **城市推荐页**: 城市列表、智能推荐、主题分类
6. **城市详情页**: 城市介绍、必游景点、特色美食、住宿推荐
7. **收藏夹页**: 收藏管理、笔记备注、分享功能
8. **个人中心**: 用户信息、旅行偏好、收藏内容、历史行程

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| 首页 | Hero Banner | 轮播展示热门目的地，渐变背景配合动态效果 |
| 首页 | Hot Cities | 横向滚动展示热门城市卡片，显示城市图片和标签 |
| 首页 | Hot Attractions | 网格布局展示热门景点，包含评分和图片 |
| 首页 | Search Bar | 顶部固定搜索框，支持关键词搜索和快速筛选 |
| 景点查询页 | Filter Panel | 城市、类型、评分多条件筛选，可折叠展开 |
| 景点查询页 | Attraction List | 卡片式列表展示景点信息，支持列表/网格切换 |
| 景点查询页 | Map View | 地图标注景点位置，点击可查看详情 |
| 景点详情页 | Image Carousel | 多图轮播，支持放大查看 |
| 景点详情页 | Info Section | 景点名称、评分、开放时间、门票价格、地址 |
| 景点详情页 | Description | 详细介绍文本，支持分段展示 |
| 景点详情页 | Reviews | 用户评论列表，支持点赞和回复 |
| 景点详情页 | Nearby | 附近景点推荐，带距离显示 |
| 景点详情页 | Transportation | 公交/地铁/自驾路线指引 |
| 路线规划页 | City Selection | 目的地城市选择器，支持搜索 |
| 路线规划页 | Day Planner | 按天数分组展示行程，支持添加/删除景点 |
| 路线规划页 | Map Visualization | 地图绘制游览路线，标注景点位置 |
| 路线规划页 | Route Optimization | 一键优化游览顺序，减少往返 |
| 路线规划页 | Export | 支持导出为图片或PDF |
| 城市推荐页 | City Cards | 卡片式展示城市，包含简介和标签 |
| 城市推荐页 | Smart Recommendation | 根据用户偏好智能推荐城市 |
| 城市推荐页 | Theme Categories | 按主题分类筛选城市 |
| 城市详情页 | City Info | 城市介绍、最佳旅行季节、平均消费 |
| 城市详情页 | Must-visit | 必游景点推荐列表 |
| 城市详情页 | Food Guide | 特色美食推荐 |
| 城市详情页 | Accommodation | 住宿推荐 |
| 收藏夹页 | Collections | 收藏的景点和行程列表 |
| 收藏夹页 | Folders | 自定义收藏夹管理 |
| 收藏夹页 | Notes | 笔记备注功能，支持图片 |
| 收藏夹页 | Share | 分享收藏夹或行程 |
| 个人中心 | Profile | 用户信息管理，头像上传 |
| 个人中心 | Preferences | 旅行偏好设置 |
| 个人中心 | History | 历史行程记录 |

## 3. Core Process

### 用户浏览流程
```mermaid
flowchart TD
    A[首页] --> B{选择功能}
    B --> C[景点查询]
    B --> D[路线规划]
    B --> E[城市推荐]
    C --> F[筛选/搜索]
    F --> G[景点列表]
    G --> H[景点详情]
    H --> I[收藏景点]
    H --> J[添加到路线]
    D --> K[选择城市]
    K --> L[选择天数]
    L --> M[自动生成路线]
    M --> N[自定义调整]
    N --> O[导出行程]
    E --> P[浏览城市]
    P --> Q[城市详情]
```

### 收藏流程
```mermaid
flowchart TD
    A[浏览内容] --> B{感兴趣?}
    B -->|是| C[添加收藏]
    B -->|否| D[继续浏览]
    C --> E{选择收藏夹}
    E -->|已有收藏夹| F[选择目标收藏夹]
    E -->|新建收藏夹| G[创建收藏夹]
    G --> F
    F --> H[添加笔记]
    H --> I[保存成功]
    I --> J[查看收藏夹]
    J --> K[分享给好友]
```

## 4. User Interface Design

### 4.1 Design Style
- **主色调**: 渐变蓝绿色系 (#0ea5e9 → #10b981)，传达清新自然的旅行氛围
- **辅助色**: 温暖橙色 (#f97316) 用于强调和交互元素
- **按钮风格**: 圆角矩形，渐变填充，悬停时有轻微缩放效果
- **字体**: 标题使用 "Playfair Display" 衬线字体，正文使用 "Inter" 无衬线字体
- **布局**: 卡片式设计，大量留白，层级分明
- **图标**: 使用 lucide-react 图标库，风格简洁统一

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| 首页 | Hero Banner | 全屏渐变背景，动态文字动画，圆角按钮 |
| 首页 | Hot Cities | 横向滚动容器，圆角卡片，阴影效果，悬停放大 |
| 首页 | Hot Attractions | 网格布局，图片覆盖层，评分标签，收藏按钮 |
| 首页 | Search Bar | 固定定位，圆角输入框，搜索图标，下拉建议 |
| 景点查询页 | Filter Panel | 白色背景，边框圆角，可折叠面板，标签式筛选 |
| 景点查询页 | Attraction List | 卡片式列表，图片左对齐，信息右对齐，底部操作按钮 |
| 景点详情页 | Image Carousel | 全屏宽度，指示器导航，左右箭头，渐变遮罩 |
| 景点详情页 | Info Section | 标签式信息展示，评分星级，价格标签 |
| 路线规划页 | Map Visualization | 地图容器，自定义标记，路线绘制，信息弹窗 |
| 城市推荐页 | City Cards | 大尺寸图片卡片，渐变遮罩，城市名称叠加 |

### 4.3 Responsiveness
- **Desktop**: 完整功能展示，侧边栏筛选，多列布局
- **Tablet**: 简化布局，筛选器变为顶部标签，双列卡片
- **Mobile**: 单列布局，底部导航栏，折叠式筛选面板，触摸优化

### 4.4 3D Scene Guidance
不适用，本项目为2D旅游导航系统