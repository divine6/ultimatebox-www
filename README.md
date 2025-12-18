# UltimateBox 官方网站

UltimateBox（悟匣）官方网站，基于 Next.js 16 构建的现代化企业官网项目。

## 📋 项目介绍

本项目是 UltimateBox 官方网站的重构版本，采用 Next.js 16 App Router 架构，支持国际化（中英文），提供响应式设计，适配 PC 和移动端。

### 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **国际化**: next-intl
- **动画**: Framer Motion
- **图标**: Lucide React

### 主要特性

- ✅ 国际化支持（中文/英文）
- ✅ 响应式设计（PC/移动端适配）
- ✅ SEO 优化
- ✅ 现代化 UI/UX
- ✅ 组件化架构
- ✅ TypeScript 类型安全

## 🚀 快速开始

### 环境要求

- Node.js 18+ 
- npm/yarn/pnpm

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm run start
```

## 📁 项目结构

```
ultimatebox-www/
├── app/                    # Next.js App Router 页面
│   └── [locale]/          # 国际化路由（zh/en）
│       ├── page.tsx       # 首页
│       ├── product/       # 产品页面
│       ├── solution/      # 解决方案页面
│       ├── case/          # 案例页面
│       └── about/         # 关于我们
├── components/            # React 组件
│   ├── home/             # 首页组件
│   ├── layout/           # 布局组件（Header/Footer）
│   ├── product/          # 产品相关组件
│   └── ui/               # 基础 UI 组件
├── messages/             # 国际化文案
│   ├── zh.json          # 中文文案
│   └── en.json          # 英文文案
├── i18n/                # 国际化配置
│   ├── routing.ts       # 路由配置
│   └── request.ts       # 请求配置
├── lib/                 # 工具函数
├── public/              # 静态资源
└── app/globals.css      # 全局样式
```

## 🛠️ 维护指南

### 添加新页面

1. 在 `app/[locale]/` 下创建新的页面目录
2. 创建 `page.tsx` 文件
3. 在 `messages/zh.json` 和 `messages/en.json` 中添加对应文案
4. 如需新组件，在 `components/` 下创建

示例：

```typescript
// app/[locale]/new-page/page.tsx
import {useTranslations} from 'next-intl';
import {Container} from '@/components/ui/Container';
import {Section} from '@/components/ui/Section';

export default function NewPage() {
  const t = useTranslations('NewPage');
  
  return (
    <Section>
      <Container>
        <h1>{t('title')}</h1>
        <p>{t('desc')}</p>
      </Container>
    </Section>
  );
}
```

### 更新文案内容

所有文案都在 `messages/` 目录下的 JSON 文件中：

- `messages/zh.json` - 中文文案
- `messages/en.json` - 英文文案

修改文案后，页面会自动更新（开发模式下）。

### 修改样式

- **全局样式**: 修改 `app/globals.css`
- **组件样式**: 使用 Tailwind CSS 类名或内联样式
- **品牌色**: 在 `app/globals.css` 的 `:root` 中定义

### 添加新组件

1. 在 `components/` 下创建组件文件
2. 使用 TypeScript 定义 Props 接口
3. 使用 `useTranslations` 获取国际化文案
4. 遵循现有组件的代码风格

示例：

```typescript
// components/custom/MyComponent.tsx
'use client';

import {useTranslations} from 'next-intl';

interface MyComponentProps {
  title: string;
}

export default function MyComponent({title}: MyComponentProps) {
  const t = useTranslations('MyComponent');
  
  return (
    <div>
      <h2>{title}</h2>
      <p>{t('desc')}</p>
    </div>
  );
}
```

## 🔧 二次开发规范

### 代码规范

1. **TypeScript**: 所有组件和函数必须使用 TypeScript
2. **组件命名**: 使用 PascalCase，文件名与组件名一致
3. **文件组织**: 按功能模块组织，避免过深的嵌套
4. **导入顺序**: 
   ```typescript
   // 1. React/Next.js 核心
   import {useState} from 'react';
   import {useTranslations} from 'next-intl';
   
   // 2. 第三方库
   import {motion} from 'framer-motion';
   
   // 3. 内部组件
   import {Button} from '../ui/Button';
   import {Container} from '../ui/Container';
   
   // 4. 类型定义
   interface Props {}
   ```

### 国际化规范

1. **文案提取**: 所有用户可见文本必须使用 `useTranslations` 从 JSON 文件读取
2. **键名规范**: 使用点号分隔的层级结构，如 `Home.Hero.title`
3. **文案位置**: 
   - 页面级文案放在对应的页面 key 下
   - 通用文案放在 `Common` key 下
   - 组件级文案放在对应的组件 key 下

示例：

```json
// messages/zh.json
{
  "Home": {
    "Hero": {
      "title": "标题",
      "desc": "描述"
    }
  },
  "Common": {
    "more": "了解更多",
    "close": "关闭"
  }
}
```

### 样式规范

1. **优先使用 Tailwind CSS**: 优先使用 Tailwind 工具类
2. **自定义样式**: 需要自定义样式时，使用内联 `style` 或 `globals.css`
3. **响应式设计**: 使用 Tailwind 响应式前缀（`md:`, `lg:` 等）
4. **颜色使用**: 使用品牌色变量（`text-brand-600`, `bg-brand-dark` 等）

### 组件开发规范

1. **Client Components**: 需要交互的组件使用 `'use client'` 指令
2. **Server Components**: 默认使用 Server Components，提升性能
3. **Props 类型**: 明确定义 Props 接口，使用 TypeScript
4. **组件复用**: 提取可复用逻辑到独立组件

### Git 提交规范

```
feat: 新功能
fix: 修复问题
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
perf: 性能优化
test: 测试相关
chore: 构建/工具链相关
```

### 性能优化建议

1. **图片优化**: 使用 Next.js `Image` 组件（未来优化项）
2. **代码分割**: 使用动态导入 `import()` 分割大型组件
3. **缓存策略**: 合理使用 Next.js 缓存机制
4. **Bundle 分析**: 定期检查构建包体积

## 📝 常见问题

### Q: 如何添加新的语言支持？

A: 在 `i18n/routing.ts` 的 `locales` 数组中添加新语言代码，然后创建对应的 `messages/{locale}.json` 文件。

### Q: 如何修改路由？

A: 修改 `app/[locale]/` 下的目录结构即可，Next.js 会自动生成对应路由。

### Q: 如何部署？

A: 推荐使用 Vercel 部署，也可以使用其他支持 Next.js 的平台。确保设置环境变量（如有需要）。

### Q: 如何调试国际化问题？

A: 检查 `messages/` 下的 JSON 文件格式是否正确，确保 key 路径与代码中使用的一致。

## 🔗 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [next-intl 文档](https://next-intl-docs.vercel.app/)
- [Framer Motion 文档](https://www.framer.com/motion/)

## 📄 许可证

本项目为 UltimateBox 内部项目，版权所有。

---

**维护者**: UltimateBox 开发团队  
**最后更新**: 2025年12月
