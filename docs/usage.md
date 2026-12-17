# 使用指南

## 可调速的卡片

在应用入口引入一次样式表。使用 React Server Components 时，在持有状态的文件顶部保留客户端指令。

```tsx
'use client';

import { useState } from 'react';
import { WindowGlow, type WindowGlowProps } from 'react-window-glow';
import 'react-window-glow/style.css';

export function Preview() {
  const [speed, setSpeed] = useState(1);
  const palette: WindowGlowProps['palette'] = speed > 1 ? 'sunset' : 'aurora';

  return (
    <WindowGlow speed={speed} palette={palette} radius="16px" surface="#12121b">
      <label style={{ display: 'block', padding: 24, color: 'white' }}>
        速度 {speed}×
        <input type="range" min="0" max="3" step="0.1" value={speed}
          onChange={event => setSpeed(event.currentTarget.valueAsNumber)} />
      </label>
    </WindowGlow>
  );
}
```

## 布局和动画

- 外层 div 接受 className、style、事件和 ARIA 属性。内容层决定自然高度。若要固定宽高，可以在子元素上设置 aspect-ratio。
- width 表示光边外扩的像素数，不占据布局空间。预留至少 24px 的间距，并检查外层是否使用了 overflow: hidden。
- 传入非负速度。组件沿用同一条 CSS 动画，调速时在 280ms 内调整播放速率。避免用速度或颜色作为 React key，否则会重新挂载组件。
- 配色之间通过透明度过渡。命名导出 palettes 提供每套配色的 CSS 色标字符串，可用于自己的配色选择器。
- 需要支持 CSS @property、圆锥渐变和 Web Animations API 的现代浏览器。系统开启减少动态效果时禁用旋转。若没有看到彩边，请确认已加载 style.css，且内容背景不透明。
