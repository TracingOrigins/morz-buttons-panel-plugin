# Buttons Panel

Buttons Panel 是 Morz 的原生 SDK 插件，用分类标签栏 + 动作按钮的方式快速访问文件、命令和常用操作。

## 功能特性

- 顶部分类标签栏，点击标签切换下方按钮区域
- 标签栏末尾和按钮区末尾始终保留「+」添加入口
- 可自由增减分类标签和动作按钮
- 桌面端右键、移动端长按标签或按钮打开菜单：编辑、复制、前移/后移、移动到第一个/最后一个、跨分类移动、删除
- 面板内部的右键只显示分类/按钮菜单，不再弹出宿主的侧栏面板菜单
- 一个按钮可配置多个动作，按顺序执行；某个动作失败时会停止后续动作并提示
- 图标默认为空；候选来自 Morz 图标目录（内置 + Lucide），预览由 Morz 统一渲染；也可粘贴 SVG 代码，左侧实时预览，粘贴时会过滤脚本与危险属性
- 打开文件动作的路径输入框可输入关键词搜索库内文件，结果悬浮展示在输入框下方
- 编辑表单为左右结构；动作按「动作1/动作2…」编号，上移/下移/删除按钮位于动作卡片底部
- 主题自适应，支持亮色/暗色及第三方主题

## 使用方法

1. 打开面板：点击状态栏的「按钮面板」，或在命令面板中搜索「按钮面板」。面板注册后默认隐藏，首次使用也可在右栏空白处右键勾选。
2. 点击标签栏末尾的「+」新建分类；点击按钮区域末尾的「+」在当前分类下新建按钮。
3. 桌面端右键点击标签/按钮；移动端长按（约 0.5 秒）标签/按钮，打开菜单进行编辑、复制、移动和删除。
4. 删除操作默认二次确认，可在插件设置中关闭；长按触发时长也可在设置中调整（200–1500 毫秒，默认 500 毫秒）。

## 支持的动作

| 动作 | 说明 |
| --- | --- |
| 打开文件 | 在当前标签或新标签中打开库内文档 |
| 插入文本 | 在光标处插入一段文字（需要打开的文档） |
| 打开链接 | 打开合法链接（http(s)、mailto:、tel: 等），默认使用浏览器 |
| 执行命令 | 候选来自 Morz 命令接口（含内置与插件命令、快捷键），通过宿主命令入口执行 |
| 新建标签页 | 新建一个文档标签页，可指定初始内容 |
| 打开今日笔记 | 调用 Morz 每日笔记 |
| 复制文本 | 将指定文本写入剪贴板 |
| 显示提示 | 在右上角显示一条消息 |

## 设置

| 设置项 | 默认值 | 说明 |
| --- | --- | --- |
| 删除前确认 | 开启 | 删除分类或按钮前二次确认 |
| 长按触发时长（毫秒） | 500 | 长按菜单触发时长，200–1500 毫秒 |

面板数据保存在插件自身的设置空间中，按插件 id 隔离，不会写入笔记正文。

## 下载安装

### 通过插件市场安装（推荐）

1. 打开 Morz 的 **设置 → 插件 → 插件市场**
2. 搜索 `按钮面板`
3. 点击安装，并在插件列表中启用「按钮面板」
4. 按应用提示重启 Morz

如果市场里搜不到，也可以使用「从仓库安装…」输入插件仓库地址。

### 手动安装

1. 从 GitHub Release 下载 `morz.buttons-panel-v<版本号>.zip` 并解压
2. 把 `manifest.json`、`main.js`、`styles.css` 三个文件复制到插件目录下的 `morz.buttons-panel/` 文件夹
3. 重启 Morz

## 开发指南

1. 克隆仓库：

    ```bash
    git clone https://github.com/TracingOrigins/morz-buttons-panel-plugin.git
    cd morz-buttons-panel-plugin
    ```

2. 将 `.env.example` 复制为 `.env`，并设置 `MORZ_PLUGINS_PATH` 为 Morz 插件目录：

    ```text
    MORZ_PLUGINS_PATH=C:\Users\YourName\AppData\Roaming\com.morz.editor\plugins
    ```

3. 安装依赖并构建：

    ```bash
    npm install          # 安装依赖
    npm run build        # 同步版本、构建 dist、审计、同步根目录并部署
    ```

`npm run build` 会生成 `dist/`，并将 `main.js`、`manifest.json`、`styles.css` 部署到 `<MORZ_PLUGINS_PATH>/morz.buttons-panel/`。没有 `.env` 时会自动跳过部署。

源码位于 `src/`；根目录 `main.js`、`styles.css` 及 `dist/` 中的构建产物由构建生成或同步，不要手动编辑。

## 支持与帮助

如果这个插件对您有帮助，请考虑：

- ⭐ **给仓库“点星”**
- 🐛 使用 [bug 报告模板](https://github.com/TracingOrigins/morz-buttons-panel-plugin/issues/new?template=bug_report.md) 提交错误报告
- 💡 使用 [功能请求模板](https://github.com/TracingOrigins/morz-buttons-panel-plugin/issues/new?template=feature_request.md) 提交功能建议
- ❓ 在 [讨论区](https://github.com/TracingOrigins/morz-buttons-panel-plugin/discussions) 提问或分享想法
- 📝 参阅 [贡献指南](https://github.com/TracingOrigins/morz-buttons-panel-plugin/blob/main/docs/contributing/contributing.zh.md)，为本项目贡献代码或文档
- 💰 为开发者提供[赞助](https://support.tracingorigins.top/zh)（如果可用）
