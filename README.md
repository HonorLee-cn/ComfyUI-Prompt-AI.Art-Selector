# Prompt-AI.ART Selector（ComfyUI 自定义节点）

在 ComfyUI 节点内选择/编辑/保存提示词，可写入工作流，也可保存到本地 SQLite 或 Prompt-AI.ART 云端。

## 兼容性

| ComfyUI                  | 状态                                                                    |
| ------------------------ | ----------------------------------------------------------------------- |
| 0.3.44（本机旧日志目标） | 代码目标；**未在运行实例验证**，需手动测试                              |
| 0.40+ / 当前稳定版       | 使用同一 `registerExtension` + `addDOMWidget` API；预期可用，需手动测试 |

- Python：3.9+
- 额外依赖：无（使用 ComfyUI 自带的 `aiohttp` / `Pillow`）
- 前端：DOMWidget（Canvas / Vue DOM 两种渲染模式）

## 安装

将本目录复制或软链到 ComfyUI 的 `custom_nodes/`：

```bash
ln -s "/path/to/ComfyUI-Prompt-AI.Art-Selector" /path/to/ComfyUI/custom_nodes/ComfyUI-Prompt-AI.Art-Selector
```

重启 ComfyUI，在节点菜单 `Prompt-AI.ART` 下添加 **Prompt-AI.ART Selector**。

## 使用

- **Prompt Library（提示词库）**：打开词库弹窗，左侧依次为「本地 / 共享 / 我的 / 设置」。
  - 支持搜索、标签筛选、NSFW 过滤，以及网格 / 瀑布流两种浏览方式；两种视图滚动到底部都会继续加载下一页。
  - 网格视图以图片卡片展示；没有预览图的本地词条显示渐变占位图。
  - 点击任意词条打开详情；详情中收录者名称在配置了网站时可直接跳转，来源链接位于收录者信息右侧。
  - 在详情底部选择「覆盖写入」或「追加写入」；两个按钮铺满两侧，覆盖写入略宽。
- **Save Prompt（保存提示词）**：保存到本地 SQLite，或绑定 API Key 后保存到云端；可选预览图、标签、NSFW。
- **设置**：位于词库弹窗的「设置」Tab，可配置 API 地址、站点地址、API Key，测试连接，或解除绑定。
- **×（清除）**：位于节点按钮栏最右侧，清空节点文本。

工作流保存/重载会保留节点文本。节点面板不再提供覆盖 / 追加下拉，插入方式统一在词条详情中选择。

## 本地库

- SQLite：`data/library.db`（相对本节点目录；首次使用自动建表）。
- 支持搜索、标签、NSFW、增删改查；断网可用，重启后数据仍在。
- 可通过环境变量 `PROMPT_AI_ART_DATA_DIR` 指定数据目录。
- 数据目录不要提交到公开仓库。

## 云端与 API Key

节点不直接访问 Prompt-AI.ART，而是通过同源 Python 路由代理：

- 默认 API 地址 `http://localhost:3100`，站点地址 `http://localhost:5174`；ComfyUI 与站点不在同一台机器时，请在「设置」中改成可访问的局域网/线上地址。
- 共享库：公开、approved、非 NSFW；**未绑定 Key 也可以浏览和取用**，云端请求会自动降级为匿名访问。
- 我的词库：本人全部内容，含待审核/已下架/私有；标状态但可直接选用。
- 云端保存：图片先上传，再创建提示词，`source=comfyui`。
- Key 文件：`data/api_key`，权限 `0600`；**前端 JS 永远不读取 Key**。
- 设置接口只返回 `hasApiKey` 与掩码（如 `••••1234`）。
- 未绑定 Key 时只能看公开非 NSFW 内容；云端保存会提示改存本地。

## 图片选择器

- 来源：ComfyUI `input` / `output` / `temp` 及子目录。
- 缩略图 320px；支持上传到 `input`。
- 路径安全：
  - 拒绝绝对路径、`..`、未知 root；
  - `Path.resolve()` 后再检查是否在根目录内；
  - 拒绝软链逃逸（测试覆盖）。
- 文件大小上限 20MB。

## 安全与隐私

- API Key 只落在 ComfyUI 主机的 0600 文件中，不进入浏览器/工作流。
- 本地库只在本机 SQLite，不上传。
- 云端代理不记录 Key；错误信息不回显 Key。
- 图片路径只允许 ComfyUI 自己的 input/output/temp 根目录。

## 发布 / Registry

- 包元数据见 `pyproject.toml`。
- 发布前需在目标 ComfyUI 版本完成 `SPIKE.md` 中的手动测试清单。
- 建议发布 zip，不包含 `data/`、`__pycache__/`。

## 已知限制

- 未在真实 ComfyUI 运行实例中验证（本机只做开发；ComfyUI 在另一台设备）。
- 5 个真实站点/云端供应商不在节点验收范围；节点只依赖 API 连通性。
- 本地库是单机共享库，没有多用户隔离。
- 节点内不显示云端审核状态通知；“我的词库”直接显示状态标签。
