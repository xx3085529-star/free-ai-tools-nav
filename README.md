# 免费AI工具导航站

一个开箱即用的开源 AI 工具导航站：精选对话、编程、绘图、视频、音频、效率、搜索类 AI 工具，并持续收集免费福利。纯静态站，无需后端，部署到任何静态托管即可上线。

## 功能

- 分类筛选 + 关键词搜索
- 卡片展示：名称、简介、分类、免费/付费标签、官网链接
- 移动端适配，深色/浅色自动跟随系统
- 数据与页面分离，加条目只改一个 JSON 文件

## 本地运行

因为页面用 `fetch` 读取 `data/tools.json`，请用本地服务器打开（不要直接双击 html）：

```bash
cd ai-tools-nav
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 部署

### GitHub Pages

1. 把本目录推到 GitHub 仓库。
2. 仓库 Settings → Pages → Source 选 `main` 分支根目录，保存。
3. 几分钟后访问 `https://<用户名>.github.io/<仓库名>/`。

### Vercel

1. 在 Vercel 导入该 GitHub 仓库。
2. Framework Preset 选 `Other`，无需构建命令，输出目录留空（根目录）。
3. Deploy 完成即上线，可绑自定义域名。

## 如何加条目

编辑 `data/tools.json`，在 `tools` 数组里加一项：

```json
{
  "name": "工具名",
  "desc": "一句话简介，说清它能干什么。",
  "category": "对话",
  "pricing": "有免费额度",
  "url": "https://官网域名"
}
```

- `category`：对话 / 编程 / 绘图 / 视频 / 音频 / 效率 / 搜索 / 免费福利，可自加新分类，页面会自动生成筛选按钮。
- `pricing`：`免费` / `有免费额度` / `付费` 三选一。
- 改完记得更新文件顶部的 `updated` 日期。

## 引流位说明

- 页脚作者位在 `index.html` 的 `<footer>`，目前是占位「人间有答案」，可换成你的账号名并加上主页链接。
- 想加更多引流位：可在 `index.html` 顶部标题下加一句关注引导，或在卡片区上方放一条公告栏，改 HTML 即可，不影响数据文件。

## License

MIT
