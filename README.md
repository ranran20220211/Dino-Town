# Dino Town V1.0｜恐龙小镇网页原型

## 运行
直接用浏览器打开 `index.html` 即可体验。推荐 Chrome / Edge / Safari 最新版本。
无需安装依赖、无需后端服务。

## 当前已实现
- 儿童友好的首页与 Level S 地图入口
- Unit 01「身体乐园」8 个连续环节原型
- 图片选择、点击互动、配对、跟读示范、故事环节
- 浏览器英语语音合成（使用设备可用的 en-US 声音）
- 本地星星与完成进度保存（localStorage）
- 手机/平板响应式布局

## 课程数据
`data/curriculum.json` 是课程结构占位数据；`js/content.js` 是可运行的 Level S 示例词汇。
目前 nose / eyes / mouth / ears 仅作为演示内容，需与正式教材核对后再发布。

## GitHub Pages 部署
1. 将本目录全部文件上传到一个独立 GitHub 仓库根目录。
2. 打开仓库 Settings → Pages。
3. Source 选择 Deploy from a branch，Branch 选择 `main` / `/ (root)`。
4. 保存后使用 GitHub Pages 提供的网址访问。

## 下一阶段
- 接入用户提供的 Level 0–5 教材资料，建立教材内容库。
- 将 18 个 Unit 的地点完整呈现为可探索地图。
- 替换 Emoji 演示角色为原创 2.5D 恐龙角色与场景美术。
- 加入真正的拖拽、翻牌、打地鼠等可配置游戏组件。
- 增加家长端进度报告、语音识别（需浏览器权限与兼容性处理）。
- 增加云端账号与跨设备同步（当前仅本地保存）。
