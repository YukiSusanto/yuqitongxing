## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend
        A[Vue 3 Components]
        B[Vue Router]
        C[Pinia Store]
        D[Axios API]
        E[Lucide Icons]
    end
    
    subgraph Data Layer
        F[Mock Data]
        G[LocalStorage]
    end
    
    A --> B
    A --> C
    C --> D
    D --> F
    C --> G
```

## 2. 技术栈描述
- 前端框架：Vue 3 + Composition API
- 构建工具：Vite 6
- 路由管理：Vue Router 4
- 状态管理：Pinia
- UI样式：Tailwind CSS 3
- 图标库：Lucide Vue Next
- HTTP请求：Axios
- 语言：TypeScript

## 3. 路由定义
| 路由 | 目的 | 组件 |
|------|------|------|
| / | 默认重定向到登录页 | - |
| /login | 用户登录页面 | LoginPage |
| /home | 首页仪表盘 | HomePage |
| /dashboard | 数据仪表盘 | DashboardPage |
| /profile | 用户个人资料 | ProfilePage |
| /settings | 系统设置 | SettingsPage |

## 4. API定义

### 4.1 登录接口
**POST** `/api/auth/login`

请求体：
```typescript
interface LoginRequest {
  username: string;
  password: string;
  rememberMe?: boolean;
}
```

响应体：
```typescript
interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      username: string;
      email: string;
      role: 'admin' | 'user';
      avatar?: string;
    };
  };
}
```

### 4.2 获取用户信息
**GET** `/api/auth/me`

请求头：`Authorization: Bearer {token}`

响应体：
```typescript
interface UserInfoResponse {
  success: boolean;
  data: {
    id: number;
    username: string;
    email: string;
    role: 'admin' | 'user';
    avatar?: string;
    createdAt: string;
  };
}
```

### 4.3 退出登录
**POST** `/api/auth/logout`

请求头：`Authorization: Bearer {token}`

响应体：
```typescript
interface LogoutResponse {
  success: boolean;
  message: string;
}
```

## 5. 数据模型

### 5.1 用户模型
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}
```

### 5.2 登录状态模型
```typescript
interface AuthState {
  token: string | null;
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
}
```

## 6. 项目结构
```
src/
├── components/
│   ├── layout/
│   │   ├── NavBar.vue
│   │   └── Sidebar.vue
│   ├── auth/
│   │   └── LoginForm.vue
│   └── ui/
│       ├── Card.vue
│       ├── Button.vue
│       └── Input.vue
├── views/
│   ├── LoginPage.vue
│   ├── HomePage.vue
│   ├── DashboardPage.vue
│   ├── ProfilePage.vue
│   └── SettingsPage.vue
├── stores/
│   └── auth.ts
├── router/
│   └── index.ts
├── api/
│   └── auth.ts
├── utils/
│   └── mockData.ts
├── styles/
│   └── index.css
├── App.vue
├── main.ts
└── env.d.ts
```

## 7. 安全策略
- Token存储：使用LocalStorage存储JWT，支持"记住我"功能
- 路由守卫：未登录用户自动重定向到登录页
- 请求拦截：自动在请求头添加Authorization token
- 响应拦截：401状态码自动清除token并跳转登录页
- Mock数据：用户名admin，密码admin123
