# 五险一金计算器 Web 应用

## 项目概述

构建一个迷你的"五险一金"计算器 Web 应用，根据员工工资数据和城市社保标准，计算公司为每位员工应缴纳的社保公积金费用，并清晰展示结果。

---

## 技术栈

| 层面 | 技术 |
|------|------|
| 前端框架 | Next.js (App Router) |
| UI/样式 | Tailwind CSS |
| 数据库/后端 | Supabase |
| Excel 解析 | xlsx / exceljs |

---

## 数据库设计 (Supabase)

### 1. cities (城市标准表)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 主键，自增 |
| city_name | text | 城市名 |
| year | text | 年份 |
| base_min | int | 社保基数下限 |
| base_max | int | 社保基数上限 |
| rate | float | 综合缴纳比例（如 0.15） |

### 2. salaries (员工工资表)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 主键，自增 |
| employee_id | text | 员工工号 |
| employee_name | text | 员工姓名 |
| month | text | 年份月份 (YYYYMM) |
| salary_amount | int | 该月工资金额 |

### 3. results (计算结果表)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 主键，自增 |
| employee_name | text | 员工姓名 |
| avg_salary | float | 年度月平均工资 |
| contribution_base | float | 最终缴费基数 |
| company_fee | float | 公司缴纳金额 |

---

## 核心业务逻辑

### 计算流程

```
1. 从 salaries 表读取所有数据
2. 按 employee_name 分组，计算每位员工的"年度月平均工资"
   - 公式：avg_salary = SUM(salary_amount) / COUNT(months)
   - 若员工只有部分月份数据，直接用已有月份求平均
3. 从 cities 表获取城市标准（默认：佛山）
   - 获取：year, base_min, base_max, rate
4. 确定最终缴费基数 (contribution_base)
   - 若 avg_salary < base_min → contribution_base = base_min
   - 若 avg_salary > base_max → contribution_base = base_max
   - 否则 → contribution_base = avg_salary
5. 计算公司缴纳金额
   - 公式：company_fee = contribution_base × rate
6. 将结果存入 results 表
```

---

## 前端页面设计

### 1. `/` (主页)

- **定位**：入口页面和导航中枢
- **布局**：两个功能卡片并排或垂直排列
  - 卡片一：**数据上传** → 点击跳转 `/upload`
  - 卡片二：**结果查询** → 点击跳转 `/results`

### 2. `/upload` (数据上传与操作页)

- **定位**：后台操作控制面板
- **功能按钮**：
  1. **上传数据**：选择本地 Excel 文件 → 写入 Supabase (cities + salaries 表)
     - 支持两个独立的 Excel 文件
     - 解析并插入对应数据表
  2. **执行计算并存储结果**：触发核心计算逻辑 → 结果存入 results 表
- **反馈**：操作失败时显示错误提示

### 3. `/results` (结果查询与展示页)

- **定位**：计算成果展示页面
- **功能**：
  - 页面加载时自动从 results 表获取所有数据
  - 使用 Tailwind CSS 表格展示结果
  - 表头：员工姓名 | 月平均工资 | 缴费基数 | 公司缴纳金额

---

## 开发任务清单 (TODO List)

### 阶段一：环境搭建与项目初始化

- [ ] 1.1 创建 Next.js 项目
- [ ] 1.2 安装 Tailwind CSS
- [ ] 1.3 安装 Supabase 客户端 (@supabase/supabase-js)
- [ ] 1.4 安装 Excel 解析库 (xlsx)
- [ ] 1.5 配置 Supabase 连接（环境变量 + 客户端初始化）

### 阶段二：数据库创建

- [ ] 2.1 在 Supabase 创建 cities 表
- [ ] 2.2 在 Supabase 创建 salaries 表
- [ ] 2.3 在 Supabase 创建 results 表
- [ ] 2.4 准备测试用 Excel 文件（cities.xlsx, salaries.xlsx）

### 阶段三：核心功能开发

- [ ] 3.1 创建 Supabase 工具函数（查询、插入、清空）
- [ ] 3.2 实现 Excel 文件解析功能
- [ ] 3.3 实现核心计算函数（avg_salary → contribution_base → company_fee）
- [ ] 3.4 创建计算 API 接口 (POST /api/calculate)

### 阶段四：前端页面开发

- [ ] 4.1 创建布局组件（Header + 导航）
- [ ] 4.2 开发主页 `/`（两个导航卡片）
- [ ] 4.3 开发上传页 `/upload`
  - [ ] 4.3.1 文件选择组件
  - [ ] 4.3.2 上传按钮 + 处理逻辑
  - [ ] 4.3.3 计算按钮 + 处理逻辑
  - [ ] 4.3.4 错误提示组件
- [ ] 4.4 开发结果页 `/results`
  - [ ] 4.4.1 数据获取逻辑
  - [ ] 4.4.2 表格展示组件

### 阶段五：测试与优化

- [ ] 5.1 端到端功能测试
- [ ] 5.2 边界情况测试（空数据、极端值）
- [ ] 5.3 UI 样式优化
- [ ] 5.4 错误处理完善

---

## 文件结构规划

```
project-root/
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 主页
│   ├── upload/
│   │   └── page.tsx        # 上传页
│   └── results/
│       └── page.tsx        # 结果页
├── components/
│   ├── Card.tsx            # 卡片组件
│   ├── DataTable.tsx       # 数据表格组件
│   └── Toast.tsx           # 错误提示组件
├── lib/
│   ├── supabase.ts         # Supabase 客户端
│   ├── calculator.ts       # 核心计算函数
│   └── excel-parser.ts     # Excel 解析函数
├── api/
│   └── calculate/
│       └── route.ts        # 计算 API
├── types/
│   └── index.ts            # TypeScript 类型定义
├── .env.local              # 环境变量
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 注意事项

1. **数据覆盖**：上传新数据前，考虑是否需要清空旧数据
2. **性能**：大量员工数据时，计算可能需要优化
3. **精度**：金额计算注意浮点数精度问题
