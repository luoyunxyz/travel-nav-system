## 1. Architecture Design

```mermaid
flowchart TB
    subgraph Frontend
        A[React + TypeScript]
        B[Vite]
        C[TailwindCSS]
        D[Zustand]
        E[React Router]
        F[Lucide React]
    end
    
    subgraph Backend
        G[Express + TypeScript]
        H[RESTful API]
    end
    
    subgraph Database
        I[PostgreSQL]
        J[Redis Cache]
    end
    
    subgraph External Services
        K[高德地图API]
        L[PDF导出服务]
    end
    
    A --> H
    G --> I
    G --> J
    G --> K
    G --> L
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite@6
- **Initialization Tool**: vite-init (react-express-ts template)
- **Backend**: Express@4 + TypeScript
- **Database**: PostgreSQL (via Prisma ORM)
- **Cache**: Redis
- **Map Service**: 高德地图API
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icons**: Lucide React

## 3. Route Definitions

| Route | Purpose | Component |
|-------|---------|-----------|
| / | 首页 | HomePage |
| /attractions | 景点查询页 | AttractionsPage |
| /attractions/:id | 景点详情页 | AttractionDetailPage |
| /route-planner | 路线规划页 | RoutePlannerPage |
| /cities | 城市推荐页 | CitiesPage |
| /cities/:id | 城市详情页 | CityDetailPage |
| /collections | 收藏夹页 | CollectionsPage |
| /profile | 个人中心 | ProfilePage |
| /login | 登录页 | LoginPage |
| /register | 注册页 | RegisterPage |

## 4. API Definitions

### 4.1 景点相关接口

**GET /api/attractions** - 获取景点列表
```typescript
interface Request {
  page: number;
  limit: number;
  keyword?: string;
  cityId?: number;
  type?: string;
  minRating?: number;
  maxRating?: number;
}

interface Response {
  data: Attraction[];
  total: number;
  page: number;
  limit: number;
}
```

**GET /api/attractions/:id** - 获取景点详情
```typescript
interface Response {
  attraction: Attraction;
  reviews: Review[];
  nearby: Attraction[];
}
```

**GET /api/attractions/:id/transportation** - 获取交通指引
```typescript
interface Response {
  bus: string[];
  subway: string[];
  driving: string;
}
```

### 4.2 路线规划接口

**POST /api/routes/generate** - 自动生成路线
```typescript
interface Request {
  cityId: number;
  days: number;
  preferences?: string[];
}

interface Response {
  route: Route;
}
```

**POST /api/routes** - 创建自定义路线
```typescript
interface Request {
  name: string;
  cityId: number;
  days: number;
  schedule: DaySchedule[];
}

interface Response {
  route: Route;
}
```

**PUT /api/routes/:id** - 更新路线
**DELETE /api/routes/:id** - 删除路线
**GET /api/routes/:id/optimize** - 优化路线

### 4.3 城市相关接口

**GET /api/cities** - 获取城市列表
```typescript
interface Request {
  page: number;
  limit: number;
  keyword?: string;
  theme?: string;
}

interface Response {
  data: City[];
  total: number;
}
```

**GET /api/cities/:id** - 获取城市详情
```typescript
interface Response {
  city: City;
  attractions: Attraction[];
  foods: Food[];
  accommodations: Accommodation[];
}
```

**POST /api/cities/recommend** - 智能推荐城市
```typescript
interface Request {
  travelStyle: string[];
  budget: number;
  season: string;
  peopleCount: number;
}

interface Response {
  recommendations: City[];
}
```

### 4.4 收藏相关接口

**GET /api/collections** - 获取收藏列表
**POST /api/collections** - 添加收藏
**PUT /api/collections/:id** - 更新收藏
**DELETE /api/collections/:id** - 删除收藏
**POST /api/collections/folders** - 创建收藏夹
**GET /api/collections/folders** - 获取收藏夹列表

### 4.5 用户相关接口

**POST /api/users/register** - 用户注册
**POST /api/users/login** - 用户登录
**GET /api/users/profile** - 获取用户信息
**PUT /api/users/profile** - 更新用户信息
**PUT /api/users/preferences** - 更新旅行偏好

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    A[Client] --> B[API Controller]
    B --> C[Service Layer]
    C --> D[Repository Layer]
    D --> E[(PostgreSQL)]
    C --> F[(Redis Cache)]
    C --> G[External API]
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    USER ||--o{ COLLECTION : has
    USER ||--o{ ROUTE : creates
    USER ||--o{ REVIEW : writes
    USER ||--o{ COLLECTION_FOLDER : owns
    
    CITY ||--o{ ATTRACTION : contains
    CITY ||--o{ FOOD : has
    CITY ||--o{ ACCOMMODATION : has
    
    ATTRACTION ||--o{ REVIEW : receives
    ATTRACTION ||--o{ COLLECTION : includes
    
    ROUTE ||--o{ ROUTE_DAY : has
    ROUTE_DAY ||--|{ ROUTE_ITEM : contains
    
    COLLECTION_FOLDER ||--o{ COLLECTION : contains
    
    COLLECTION ||--o{ COLLECTION_NOTE : has
    
    USER {
        id int PK
        email varchar unique
        phone varchar unique
        password varchar
        name varchar
        avatar_url varchar
        created_at timestamp
        updated_at timestamp
    }
    
    CITY {
        id int PK
        name varchar
        name_en varchar
        province varchar
        description text
        best_season varchar
        avg_cost int
        image_url varchar
        tags varchar[]
        theme varchar[]
        latitude decimal
        longitude decimal
        created_at timestamp
    }
    
    ATTRACTION {
        id int PK
        name varchar
        description text
        address varchar
        latitude decimal
        longitude decimal
        type varchar
        rating decimal
        open_time varchar
        ticket_price decimal
        image_urls varchar[]
        city_id int FK
        created_at timestamp
    }
    
    REVIEW {
        id int PK
        content text
        rating int
        user_id int FK
        attraction_id int FK
        created_at timestamp
    }
    
    FOOD {
        id int PK
        name varchar
        description text
        address varchar
        image_url varchar
        city_id int FK
    }
    
    ACCOMMODATION {
        id int PK
        name varchar
        type varchar
        price decimal
        address varchar
        rating decimal
        image_url varchar
        city_id int FK
    }
    
    ROUTE {
        id int PK
        name varchar
        city_id int FK
        user_id int FK
        days int
        schedule jsonb
        created_at timestamp
    }
    
    COLLECTION_FOLDER {
        id int PK
        name varchar
        cover_url varchar
        user_id int FK
        created_at timestamp
    }
    
    COLLECTION {
        id int PK
        type varchar
        item_id int
        user_id int FK
        folder_id int FK
        created_at timestamp
    }
    
    COLLECTION_NOTE {
        id int PK
        content text
        image_urls varchar[]
        collection_id int FK
        created_at timestamp
    }
```

### 6.2 Data Definition Language

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    avatar_url VARCHAR(500),
    preferences JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    name_en VARCHAR(100),
    province VARCHAR(100),
    description TEXT,
    best_season VARCHAR(50),
    avg_cost INTEGER,
    image_url VARCHAR(500),
    tags TEXT[],
    theme TEXT[],
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE attractions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    address VARCHAR(500),
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    type VARCHAR(50),
    rating DECIMAL(2, 1),
    open_time VARCHAR(100),
    ticket_price DECIMAL(10, 2),
    image_urls TEXT[],
    city_id INTEGER REFERENCES cities(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    content TEXT,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    user_id INTEGER REFERENCES users(id),
    attraction_id INTEGER REFERENCES attractions(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE foods (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    address VARCHAR(500),
    image_url VARCHAR(500),
    city_id INTEGER REFERENCES cities(id)
);

CREATE TABLE accommodations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    type VARCHAR(50),
    price DECIMAL(10, 2),
    address VARCHAR(500),
    rating DECIMAL(2, 1),
    image_url VARCHAR(500),
    city_id INTEGER REFERENCES cities(id)
);

CREATE TABLE routes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    city_id INTEGER REFERENCES cities(id),
    user_id INTEGER REFERENCES users(id),
    days INTEGER,
    schedule JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collection_folders (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    cover_url VARCHAR(500),
    user_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collections (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    item_id INTEGER NOT NULL,
    user_id INTEGER REFERENCES users(id),
    folder_id INTEGER REFERENCES collection_folders(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collection_notes (
    id SERIAL PRIMARY KEY,
    content TEXT,
    image_urls TEXT[],
    collection_id INTEGER REFERENCES collections(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_attractions_city ON attractions(city_id);
CREATE INDEX idx_attractions_type ON attractions(type);
CREATE INDEX idx_attractions_rating ON attractions(rating);
CREATE INDEX idx_reviews_attraction ON reviews(attraction_id);
CREATE INDEX idx_collections_user ON collections(user_id);
CREATE INDEX idx_collections_folder ON collections(folder_id);
```