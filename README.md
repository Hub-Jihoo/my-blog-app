# Jiehao的博客（博客系统的设计与开发）

湖北大学《软件开发基础》课程设计项目。基于 React + Ant Design 的单页面博客系统，数据使用 Mock 模拟，全部操作在客户端完成，登录状态与文章数据通过 localStorage 持久化。

- 作者：黄杰豪（软件工程2501班，学号 202531116020032）
- 指导教师：肖蓉
- 完成时间：2026年12月

## 技术栈

| 类别 | 技术 | 版本 |
| --- | --- | --- |
| 构建工具 | Vite | 8.x |
| 前端框架 | React（函数组件 + Hooks） | 19.x |
| UI 组件库 | Ant Design | 6.x |
| 路由 | React Router（HashRouter） | 7.x |
| Markdown 编辑器 | md-editor-rt | 7.x |
| 日期处理 | dayjs | 1.x |
| 数据持久化 | localStorage | 浏览器原生 |

## 功能列表

按课程要求的七个阶段实现：

1. 组件与路由骨架：首页、登录注册、文章详情、写文章、归档、我的、404 共七个页面，HashRouter 路由切换。
2. 用户登录注册：表单校验（用户名格式、密码长度、确认密码一致性），用户状态用 Context API 全局管理，登录状态持久化。
3. 文章列表与详情：Card 卡片栅格布局、分页（每页6篇）、关键词搜索（标题/摘要/正文/标签）、分类与标签筛选；详情页用 Markdown 渲染。
4. 我的信息与归档：个人资料展示与编辑（Modal 表单）；归档页按年/月分组统计，含文章总数、本年发布数、标签数统计卡片和时间线。
5. 文章发布、编辑、删除：md-editor-rt 富文本（Markdown）编辑器，分类单选、标签多选（可自定义）、摘要选填（不填自动截取正文前80字）；删除有二次确认。
6. 路由守卫：PrivateRoute 组件保护 /write、/archive、/about，未登录跳转登录页，登录成功后自动跳回原页面；404 页面公开。
7. 文档：README、课程设计报告、任务书、答辩记录表。

## 加分项

- 暗色主题切换：ConfigProvider 切换 darkAlgorithm，主题选择持久化，Markdown 编辑器与预览同步换肤。
- 动画过渡：路由切换淡入动画、卡片悬停上浮效果。
- 管理员角色权限：admin 可编辑/删除所有用户的文章，"我的"页面可见用户管理列表；普通用户只能管理自己的文章。
- 响应式布局：栅格 xs/sm/lg 断点适配手机、平板、桌面；窄屏下导航收紧。
- 搜索优化：关键词 + 分类 + 标签组合筛选，实时过滤并重置页码。

## 演示账号

| 角色 | 用户名 | 密码 |
| --- | --- | --- |
| 普通用户 | Jiehao | 123456 |
| 管理员 | admin | admin123 |

也可以自行注册新账号（注册后自动登录）。

说明：本项目为纯前端 Mock 演示，密码明文存放在 localStorage 中，仅用于课程演示，真实项目必须由后端处理鉴权。

## 快速开始

环境要求：Node.js 18 及以上（推荐 20+），npm。

```bash
npm install     # 安装依赖
npm run dev     # 开发模式，默认 http://127.0.0.1:5173
npm run build   # 生产构建，产物在 dist/
npm run preview # 本地预览构建产物
```

首次打开时，Mock 数据（2个用户、18篇文章）自动写入 localStorage；之后的注册、发布、编辑、删除、资料修改、主题设置都会持久化，刷新不丢失。如需恢复初始数据，清除浏览器 localStorage 中 `my-blog:` 前缀的键即可。

## 部署到 GitHub Pages

项目使用 HashRouter 且 Vite `base: './'`，可直接部署到 GitHub Pages 等静态托管，刷新子路由不会 404。

方式一：gh-pages 分支（已配置脚本）

```bash
# 1. 在 GitHub 新建仓库（如 my-blog-app），推送代码
git init
git add .
git commit -m "博客系统课程设计"
git remote add origin https://github.com/<用户名>/my-blog-app.git
git push -u origin main

# 2. 构建并发布到 gh-pages 分支
npm run deploy

# 3. 仓库 Settings -> Pages -> Source 选择 gh-pages 分支，保存
# 访问 https://<用户名>.github.io/my-blog-app/
```

方式二：GitHub Actions 或手动上传 dist/ 目录到任意静态服务器（Nginx、Vercel、Netlify 均可）。

## 目录结构

```
my-blog-app/
├── public/favicon.svg
├── index.html
├── vite.config.js          # base './'，适配静态托管
├── package.json
└── src/
    ├── main.jsx            # 入口：HashRouter + StrictMode
    ├── App.jsx             # 路由表 + ConfigProvider 主题 + 页面外壳
    ├── App.css / index.css
    ├── api/
    │   ├── mockData.js     # Mock 用户、18篇文章、分类/标签、资料模板
    │   └── localStorage.js # 统一读写封装（my-blog: 前缀，try-catch 容错）
    ├── context/
    │   ├── ThemeContext.jsx # 暗色主题状态
    │   ├── UserContext.jsx  # 用户列表/当前用户/登录注册/资料编辑
    │   └── PostsContext.jsx # 文章增删改查/权限判断
    ├── components/
    │   ├── Header.jsx / Footer.jsx
    │   ├── PostCard.jsx     # 文章卡片
    │   ├── ArchiveItem.jsx  # 归档月份条目
    │   └── PrivateRoute.jsx # 路由守卫（Outlet + Navigate 记录来源）
    └── pages/
        ├── Home.jsx         # 列表 + 搜索筛选 + 分页
        ├── Auth.jsx         # 登录/注册 Tabs
        ├── PostDetail.jsx   # Markdown 详情 + 编辑/删除入口
        ├── WritePost.jsx    # 发布/编辑（md-editor-rt）
        ├── Archive.jsx      # 年月归档 + 统计 + 时间线
        ├── About.jsx        # 资料展示/编辑 + 管理员用户管理
        └── NotFound.jsx     # 404
```

## 已知限制

- 无真实后端，数据仅保存在当前浏览器的 localStorage 中，换浏览器/设备不同步。
- 搜索为前端内存过滤，数据量大时应改为后端检索。
- 图片上传未实现（编辑器支持外链图片）。
