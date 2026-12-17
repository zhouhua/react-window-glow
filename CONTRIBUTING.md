# 参与开发

使用 Node.js 22 或 24 和 npm。克隆仓库后运行以下命令。

```sh
npm ci
npm test
npm pack --dry-run
```

组件和公开类型在 src/index.tsx，视觉样式在 src/style.css。
测试直接导入编译后的包入口。修改公开行为时，请同步更新 test/、README 和 docs/usage.md。
提交拉取请求时说明实现目的和验证过程。视觉改动请附上预览，并手动检查暂停、连续调速和系统减少动态效果设置。
