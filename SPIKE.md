# S10 Spike：ComfyUI 0.3.44 / DOMWidget 结论

## 目标

在不破坏原生拖动、缩放、工作流序列化的前提下，给 `PromptAIArtSelector` 提供：

- 工具栏（选择 / 保存 / 清除 / 设置）
- 覆盖 / 追加切换
- 多行文本域
- 工作流保存后重载文本不丢

## 本机环境

- 本机没有可运行的 ComfyUI 实例；仅有旧的 `user/comfyui_8000.log` 和缺失 Python 可执行文件的 venv。
- 日志显示目标版本为 **ComfyUI 0.3.44**（2025-07-18），前端使用 `web_custom_versions/desktop_app`。
- 计划中的 0.40+ 使用同一套 `app.registerExtension` + `node.addDOMWidget` 接口；本实现不依赖 0.40 独有 API。

## 方案

1. Python `INPUT_TYPES` 声明原生 `STRING` 多行 `text`，保证没有 JS 时节点仍可执行。
2. JS `nodeCreated` 中：
   - `typeof node.addDOMWidget === "function"` 时，移除原生 `text` widget，新增同名 DOM widget。
   - DOM widget 的 `getValue`/`setValue` 以 `<textarea>` 为唯一数据源；`widget.serialize = true`。
   - 工作流保存/加载由 `widgets_values` 映射到 DOM widget，`setValue` 恢复文本。
3. 工具栏/模式选择放在 DOM 容器内，不新增 Canvas widget，因此不会改变原生按钮顺序，也不影响节点拖动/缩放。
4. 旧前端无 `addDOMWidget` 时回退：保留原生 text widget，追加四个 flat button（选择/保存/清除/设置）。
5. 节点高度通过 `getMinHeight`/`getHeight` 和 `computeSize` 设置；文本域 `data-capture-wheel="true"` 保留滚轮。
6. Vue DOM 模式与 Canvas 模式都使用同一 DOM 组件；元素为 single source of truth（不维护第二份文本状态）。

## 风险与未验证项

- **未在运行实例中验证**：本机无 ComfyUI 运行环境，需在另一台设备手动加载节点。
- 原生 widget 移除 + 同名 DOM widget 的序列化顺序需实测；若某版本 `widgets_values` 映射异常，回退方案为保留原生 widget + 隐藏 DOM 文本域，或使用 `getCustomWidgets` 自定义类型。
- 节点初次加载高度由 190/210 的 `getMinHeight` 决定；若 DOM 文本域更高，可能需要手动拖动节点高度。
- 中英文切换在节点创建时读取 ComfyUI locale；运行时切换语言建议重载页面。

## 手动测试清单（另一台设备）

1. 加载 `custom_nodes/ComfyUI-Prompt-AI.Art-Selector`，重启 ComfyUI。
2. 添加 `Prompt-AI.ART Selector`，输入文本并保存工作流；重启/重载工作流，文本仍在。
3. 点“选择”插入共享词库；切换“追加/覆盖”验证插入行为。
4. 保存到本地库，重启 ComfyUI，本地库仍在。
5. 绑定 API Key，测试连接；保存到云端；再打开“我的词库”，确认待审核/已下架项可见且可插入。
6. 断开网络或错误 Key，确认云端保存失败后“转存本地”可用。
7. 图片选择器：input/output/temp、上传、缩略图；验证 `../`、绝对路径、软链不会逃逸。
8. 确认节点拖动/缩放、工作流保存/重载、颜色主题（Light/Dark）均正常。
