# 企飞AI

AI数字员工大市场 — 前端（Vue 3）+ 后端（Spring Boot）

## 工作约定

- 每次改动前，先规划方案并保存到 `_plans/` 目录，命名格式：`_plans/YYYY-MM-DD-简要描述.md`
- 方案文档包含：Context（背景）、改动清单（文件 + 内容）、实施顺序、验证方式
- 实施完成后在 CLAUDE.md 变更记录追加条目

## 前端

### 技术栈

- Vue 3 (Composition API + `<script setup>`)
- TypeScript / Vite
- Pinia（状态管理）/ Vue Router
- Tailwind CSS
- Axios / Lucide Vue Next

### 目录结构

```
src/
├── api/          # API 接口层
├── components/   # 公共组件
│   ├── auth/     # 认证相关组件
│   ├── layout/   # 布局组件（AppLayout, NavBar）
│   ├── ui/       # UI 基础组件
│   └── website/  # 官网组件（TopNav, Footer, WebsiteLayout）
├── router/       # 路由定义
├── stores/       # Pinia 状态管理（auth）
├── styles/       # 全局样式
├── types/        # TypeScript 类型定义
├── utils/        # 工具函数（axios 实例、mock 数据）
└── views/        # 页面组件
```

## 后端

路径：`yuqi-backend/`

### 技术栈

- Spring Boot 3.3.5 / Java 21
- Spring AI 1.0.0-M4（DashScope OpenAI 兼容模式）
- MyBatis-Plus 3.5.8 / MySQL
- Redis（Spring Data Redis）
- JWT (jjwt 0.12.6)
- Lombok
- WebFlux (WebClient SSE)

### 目录结构

```
yuqi-backend/src/main/java/com/yuqitongxing/
├── common/           # 通用类（Result, BusinessException, GlobalExceptionHandler）
├── config/           # 配置类（RedisConfig, DashScopeAppProperties）
├── controller/       # 控制器
├── dto/              # 数据传输对象
├── entity/           # 数据库实体
├── mapper/           # MyBatis-Plus Mapper
├── security/         # JWT / AuthInterceptor / WebMvcConfig
└── service/          # 业务逻辑
    └── impl/
```

### 配置文件

| 文件 | 用途 | 是否提交 |
|---|---|---|
| `application.yml` | 公共配置（端口、MyBatis-Plus、日志） | ✅ |
| `application-local.yml` | 本地开发（DB、Redis、DashScope、JWT） | ❌ .gitignore |
| `application-prod.yml` | 生产环境（全部走环境变量） | ✅ |

启动：

```bash
# 开发（默认自动加载 local）
mvn spring-boot:run

# 生产
java -jar yuqi-backend.jar --spring.profiles.active=prod
```

### API 端点

| 方法 | 路径 | 说明 | 状态 |
|---|---|---|---|
| POST | `/api/auth/login` | 登录 | 后端有，前端 Mock |
| GET | `/api/auth/userinfo` | 用户信息 | 后端有，前端 Mock |
| POST | `/api/dashscope/chat/stream` | 百炼 Agent 对话（SSE） | ✅ 已对接 |
| POST | `/api/agents/{id}/chat` | 智能体对话（SSE） | 后端有，前端未对接 |
| GET | `/api/agents/{id}/history` | 对话历史 | 后端有，前端未对接 |
| GET | `/api/agents/list` | 智能体列表 | 后端有，前端硬编码 |
| GET | `/api/agents/detail/{id}` | 智能体详情 | 后端有，前端未对接 |

### 环境变量

```
DASHSCOPE_API_KEY       # 百炼 API Key
DASHSCOPE_APP_ID        # 百炼应用 App ID
DB_PASSWORD             # MySQL 密码
REDIS_PASSWORD          # Redis 密码（可选）
JWT_SECRET              # JWT 签名密钥
```

## 测试账号（Mock）

| 用户名 | 密码 | 角色 |
|---|---|---|
| `admin` | `admin123` | admin |
| `user` | `user123` | user |
| `nxy100` | `nxy100` | admin |

## 变更记录

### 2025-06-22

#### 品牌更名
- 全站"与企同行" → "企飞AI"
- 涉及：TopNav.vue、NavBar.vue、Footer.vue、index.html、.env 文件

#### 百炼 Agent 对话
- **后端**：
  - 新增 `DashScopeAppProperties` 配置类（`dashscope.app.api-key` + `app-id`）
  - 新增 `DashScopeAppChatServiceImpl` — WebClient 调用百炼 `POST /api/v1/apps/{appId}/completion`，SSE 流式透传
  - 新增 `DashScopeAppChatController` — `POST /api/dashscope/chat/stream`
  - 新增 `spring-boot-starter-webflux` 依赖
  - 新增 `application-local.yml`（开发环境，.gitignore 排除）
  - 新增 `application-prod.yml`（生产环境，全环境变量）
  - 提取环境配置到 local/prod profile
- **前端**：
  - 新增 `src/api/agentChat.ts` — fetch + ReadableStream SSE 客户端
  - 新增 `src/views/ChatPage.vue` — AI 对话页面（左侧会话列表 + 流式对话）
  - 路由新增 `/chat`
  - NavBar 新增「AI对话」导航

#### 登录优化
- 新增默认账号 `nxy100 / nxy100`（admin 角色）
- 修复未勾选"记住我"时登录后路由跳回的问题（token 始终写入 localStorage）
- 修复 `mockGetUserInfo` 返回类型错误（裸字符串 → 对象）

#### 文档
- 新增 `API_DOCS.md` — 前端接口文档
- 新增 `CLAUDE.md` — 项目文档 + 变更记录
- 新增 `.gitignore`
