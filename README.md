# 百家姓AI姓氏溯源助手

> AI-powered Chinese surname exploration with chat interface and ancient identity card generation

一款沉浸式中国姓氏文化探索应用，通过 AI 对话方式，让每个人都轻松读懂自己的姓氏故事。

[在线体验](#) · [功能介绍](#功能特性) · [本地开发](#快速开始)

---

## 项目简介

**百家姓AI姓氏溯源助手** 是一款面向中文用户的姓氏文化探索工具。不同于传统百科的被动查阅方式，本项目采用智能对话交互，用户可以用自然语言提问：

- "李姓的起源是什么？"
- "王姓的祖先是做什么的？"
- "张姓有哪些历史名人？"
- "生成我的古代身份卡片"

基于轻量级规则引擎（无需调用大模型 API），响应迅速，数据离线可用。

### 适用场景

- 👨‍👩‍👧 家长为孩子讲解姓氏文化，增进家族认同感
- 🏮 春节聚会、家族聚餐时的趣味话题
- 📚 中国传统文化爱好者的学习工具
- 🎓 学校传统文化教育辅助应用

### 技术亮点

- ⚡ **轻量级 AI 引擎** - 基于正则的规则匹配系统，无需 API 密钥，毫秒级响应
- 🎨 **国风 UI 设计** - 墨水纹理背景，沉浸式文化体验
- 🎙️ **语音交互** - 支持语音提问，解放双手
- 💾 **本地存储** - 收藏、历史、生成的卡片全部保存在浏览器本地

## 功能特性

- 🤖 **AI智能对话** - 基于规则引擎的问答系统，支持多种问题类型识别
- 🔍 **姓氏查询** - 查询姓氏起源、祖先职业、古代身份、历史名人等
- 🎴 **身份卡片** - 生成专属古代身份卡片，包含家族介绍和家训
- 🎙️ **语音输入** - 支持语音提问（基于 Web Speech API）
- ⭐ **收藏功能** - 收藏感兴趣的姓氏
- 📜 **历史记录** - 自动保存查询历史
- 📱 **响应式设计** - 适配桌面和移动端

## 技术栈

- **框架**: React 19 + TypeScript 5.9
- **构建工具**: Vite 7
- **样式**: Tailwind CSS v3.4 + shadcn/ui
- **状态管理**: React Hooks + localStorage
- **图标**: Lucide React

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 代码检查
npm run lint
```

## 项目结构

```
src/
├── pages/              # 页面组件
│   ├── Home/           # 首页聊天界面
│   ├── Detail/         # 姓氏详情页
│   └── Profile/        # 个人中心（收藏、历史、卡片）
├── components/ui/      # shadcn/ui 组件库
├── data/surnames/      # 姓氏数据
├── hooks/              # 自定义 Hooks
├── utils/              # 工具函数
│   └── aiEngine.ts     # AI 问答引擎
└── lib/
    └── utils.ts        # 通用工具
```

## AI 问答引擎

本项目采用基于规则引擎的 AI 系统（非大语言模型），通过正则表达式匹配用户问题类型：

| 问题类型 | 示例 |
|---------|------|
| 起源 | "李姓的起源是什么？" |
| 职业 | "王姓的祖先是做什么的？" |
| 身份 | "张姓在古代是什么身份？" |
| 名人 | "刘姓有哪些名人？" |
| 故事 | "赵姓有什么故事？" |
| 文化 | "陈姓的文化内涵是什么？" |
| 趣味 | "杨姓的人口分布如何？" |
| 生成卡片 | "生成我的古代身份卡片" |

## 添加新姓氏

编辑 `src/data/surnames/index.ts`，按照 `SurnameData` 接口添加新的姓氏数据：

```typescript
export interface SurnameData {
  id: string;
  surname: string;           // 姓氏
  pinyin: string;            // 拼音
  rank: number;              // 人口排名
  population: string;        // 人口数量
  origin: {
    source: string;          // 得姓始祖
    ancestor: string;        // 祖先
    story: string;           // 起源故事
    dynasty: string;         // 起源朝代
  };
  occupation: {
    title: string;           // 职业名称
    description: string;     // 职业描述
    level: string;           // 职位等级
  };
  // ... 其他字段
}
```

## 数据说明

当前数据库包含以下 10 个姓氏的详细资料：

李、王、张、刘、陈、杨、黄、赵、周、吴

## 截图预览

<!-- TODO: 添加应用截图 -->

| 首页对话 | 姓氏详情 | 个人中心 |
|:-------:|:-------:|:-------:|
| 待添加 | 待添加 | 待添加 |

## 浏览器支持

- Chrome / Edge（推荐，完整支持语音输入）
- Firefox
- Safari

## License

MIT
