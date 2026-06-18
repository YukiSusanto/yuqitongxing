# 企飞AI 前端接口文档

## 基础配置

| 配置项 | 值 |
|---|---|
| Base URL | `/api`（开发/生产一致） |
| 超时 | 10 秒 |
| 鉴权方式 | `Authorization: Bearer <token>` |
| Token 存储 | `localStorage` |

---

## 接口列表

### 1. 登录

**Mock 模式，未接入后端**

| 项目 | 说明 |
|---|---|
| 请求方式 | Mock（非真实 HTTP） |
| 调用链 | `LoginPage.vue` → `authStore.login()` → `loginApi()` → `mockLogin()` |
| 入参 | `username: string`, `password: string`, `rememberMe?: boolean` |
| 返回 | `{ success: boolean, message: string, data: { token: string, user: User } }` |
| 后端已有 | `POST /api/auth/login`（未对接） |

Mock 账号：

| 用户名 | 密码 | 角色 |
|---|---|---|
| `admin` | `admin123` | admin |
| `user` | `user123` | user |
| `nxy100` | `nxy100` | admin |

---

### 2. 获取用户信息

**Mock 模式，未接入后端**

| 项目 | 说明 |
|---|---|
| 请求方式 | Mock（非真实 HTTP） |
| 调用链 | `AppLayout.vue` onMounted → `authStore.fetchUserInfo()` → `getUserInfoApi()` → `mockGetUserInfo()` |
| 入参 | `token: string`（从 localStorage 读取） |
| 返回 | `{ success: boolean, data: User }` |
| 后端已有 | `GET /api/auth/userinfo`（未对接） |

User 结构体：

```ts
{
  id: number
  username: string
  email: string
  role: 'admin' | 'user'
  avatar?: string
  createdAt: string
}
```

---

### 3. 退出登录

**Mock 模式，未接入后端**

| 项目 | 说明 |
|---|---|
| 请求方式 | Mock（非真实 HTTP） |
| 调用链 | `NavBar.vue` → `authStore.logout()` → `logoutApi()` → `mockLogout()` |
| 返回 | `{ success: boolean, message: string }` |
| 后端 | 无对应端点 |

---

### 4. AI 对话（百炼 Agent）⭐

**真实 SSE 流式调用**

| 项目 | 说明 |
|---|---|
| 请求方式 | `POST`（fetch + ReadableStream） |
| URL | `/api/dashscope/chat/stream?message=<文本>&sessionId=<uuid>` |
| 请求头 | `Authorization: Bearer <token>`, `Accept: text/event-stream` |
| 调用方 | `ChatPage.vue` → `streamChat()` |
| 响应格式 | SSE 流（`text/event-stream`），每行前缀 `data:` 后跟文本片段 |
| 中断方式 | `AbortController.abort()` |

请求示例：

```
POST /api/dashscope/chat/stream?message=帮我写个合同&sessionId=abc-123-def
Authorization: Bearer mock-token-nxy100-1234567890
Accept: text/event-stream
```

响应示例（SSE）：

```
data:你好
data:！很高兴
data:为您服务
data:
```

后端处理链：

```
ChatPage.vue (SSE 消费)
    ↓ POST /api/dashscope/chat/stream
DashScopeAppChatController
    ↓
DashScopeAppChatServiceImpl
    ↓ POST https://dashscope.aliyuncs.com/api/v1/apps/{appId}/completion
    ↓ Authorization: Bearer {DASHSCOPE_API_KEY}
    ↓ Body: { input: { prompt, sessionId }, parameters: { incrementalOutput: true } }
阿里百炼 Agent App
    ↓ SSE 返回 output.text
```

配置（`application.yml` / `.env`）：

| 变量 | 说明 |
|---|---|
| `DASHSCOPE_API_KEY` | 百炼 API Key |
| `VITE_DASHSCOPE_APP_ID` / `DASHSCOPE_APP_ID` | 百炼应用的 App ID |

---

### 5. 智能体对话（Spring AI）

**后端已有，前端未对接**

| 项目 | 说明 |
|---|---|
| 请求方式 | `POST` |
| URL | `/api/agents/{id}/chat?message=<文本>&conversationId=<会话ID>` |
| 响应 | SSE 流（`text/event-stream`） |
| 后端 | `AgentChatController` |
| 用途 | 通过 Spring AI（兼容 OpenAI 协议）调用指定智能体 |
| 前端状态 | **暂未使用** |

---

### 6. 智能体对话历史

**后端已有，前端未对接**

| 项目 | 说明 |
|---|---|
| 请求方式 | `GET` |
| URL | `/api/agents/{id}/history?conversationId=<会话ID>` |
| 响应 | `{ conversationId: string, messages: [{user, assistant} ...] }` |
| 存储 | Redis，有过期时间（24h） |
| 前端状态 | **暂未使用** |

---

### 7. 智能体列表

**后端已有，AgentsPage.vue 使用硬编码数据未对接**

| 项目 | 说明 |
|---|---|
| 请求方式 | `GET` |
| URL | `/api/agents/list?category=<分类>&keyword=<关键词>` |
| 参数 | `category`（可选），`keyword`（可选） |
| 响应 | `{ success: boolean, message: string, data: AgentVO[] }` |
| 前端状态 | `AgentsPage.vue` 目前使用 8 条硬编码数据，未调用此接口 |

AgentVO 结构：

```ts
{
  id: number
  name: string
  category: string
  description: string
  iconName: string
  colorScheme: string
  payPerUseLabel: string    // 如 "¥29/次"
  subscriptionLabel: string // 如 "¥999/月"
  usageText: string         // 如 "8.5万次"
  accuracy: string          // 如 "98.3%"
  hot: boolean
}
```

---

### 8. 智能体详情

**后端已有，前端未对接**

| 项目 | 说明 |
|---|---|
| 请求方式 | `GET` |
| URL | `/api/agents/detail/{id}` |
| 响应 | `{ success: boolean, message: string, data: AgentVO }` |
| 前端状态 | **暂未使用** |

---

## 总览

| # | 接口 | 方法 | URL | 前端状态 |
|---|---|---|---|---|
| 1 | 登录 | POST | `/api/auth/login` | ❌ Mock |
| 2 | 用户信息 | GET | `/api/auth/userinfo` | ❌ Mock |
| 3 | 退出登录 | — | — | ❌ Mock，无后端 |
| 4 | AI 对话 | POST | `/api/dashscope/chat/stream` | ✅ 已对接 |
| 5 | 智能体对话 | POST | `/api/agents/{id}/chat` | ❌ 未对接 |
| 6 | 对话历史 | GET | `/api/agents/{id}/history` | ❌ 未对接 |
| 7 | 智能体列表 | GET | `/api/agents/list` | ❌ 前端硬编码 |
| 8 | 智能体详情 | GET | `/api/agents/detail/{id}` | ❌ 未对接 |

## 备注

- `src/utils/axios.ts` 定义了 axios 实例（带 token 拦截器 + 401 处理），但**所有 API 模块都没有使用它**。建议后续对接真实接口时，将 `src/api/auth.ts` 改为调用此实例。
- Auth（登录/用户信息）应当优先对接，当前 Mock 模式绕过了 JWT 和后端验证。
- `AgentsPage.vue` 的智能体数据来自硬编码，不是从数据库查询。
