# React Window Glow

给任意 React 内容加一圈沿轮廓流动的彩色光晕。支持 React 18+，运行时只依赖 React。

## 使用 shadcn/ui

在已配置 shadcn/ui 的项目中运行以下命令，CLI 会将组件源码添加到本地 UI 目录。

```sh
npx shadcn@latest add https://raw.githubusercontent.com/zhouhua/react-window-glow/main/registry/window-glow.json
```

按项目的 `components.json` 调整导入路径。这种方式无需安装 npm 组件或额外导入样式。

```tsx
import { WindowGlow } from '@/components/ui/window-glow';

export function GlowCard() {
  return (
    <WindowGlow enabled palette="spectrum" width={3} glow={70} speed={1}
      className="rounded-[24px]" contentClassName="p-8">
      流光边框
    </WindowGlow>
  );
}
```

## 使用 npm 组件

```sh
npm install react-window-glow
```

在支持 CSS 导入的项目里使用，样式表只需引入一次。

```tsx
import { WindowGlow } from 'react-window-glow';
import 'react-window-glow/style.css';

export function Card() {
  return (
    <WindowGlow palette="spectrum" glow={70} width={3} speed={1}
      style={{ maxWidth: 360 }}>
      <article style={{ padding: 32, color: 'white' }}>流光边框</article>
    </WindowGlow>
  );
}
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| palette | spectrum | spectrum、aurora、sunset |
| glow | 70 | 光晕强度，0 至 100 |
| width | 3 | 外扩的边框宽度，单位 px |
| speed | 1 | 倍速，1 表示每 6 秒一圈，0 暂停 |
| radius | 24px | CSS 圆角字符串 |
| surface | #141521 | 内容背景，建议使用不透明颜色 |

外层接受 div 属性。把内边距放在子元素上，给外侧光晕留出空间，避免祖先元素裁切。
组件通过 Web Animations API 平滑调速，切换配色时淡入淡出。系统开启减少动态效果时边框静止。
请使用支持 CSS @property 的现代浏览器。

## 本地开发

运行 `npm ci` 安装依赖，用 `npm test` 编译并执行单元测试。
修改 `registry/ui/window-glow.tsx` 后运行 `npm run build:registry`，将生成的 `registry/window-glow.json` 和源码一起提交。

## 更多资料

- [使用指南与动态调参](https://github.com/zhouhua/react-window-glow/blob/main/docs/usage.md)
- [参与开发](https://github.com/zhouhua/react-window-glow/blob/main/CONTRIBUTING.md)
- [版本记录](https://github.com/zhouhua/react-window-glow/blob/main/CHANGELOG.md)

## 许可证

[MIT](https://github.com/zhouhua/react-window-glow/blob/main/LICENSE)
