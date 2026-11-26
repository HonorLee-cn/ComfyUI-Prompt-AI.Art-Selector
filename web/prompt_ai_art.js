import { app } from "../../scripts/app.js";

const API = "/prompt_ai_art/api";
const NODE_CLASS = "PromptAIArtSelector";
const BRAND_ICON = new URL("./prompt-ai-icon.png", import.meta.url).href;
const SITE_URL = "http://192.168.3.236:5174";
const NEGATIVE_PROMPT_ENABLED = false;

const STRINGS = {
  zh: {
    select: "选择",
    libraryShort: "词库",
    libraryButton: "提示词库",
    save: "保存",
    saveButton: "保存提示词",
    clear: "清空",
    settings: "设置",
    settingsTab: "设置",
    overwrite: "覆盖",
    append: "追加",
    library: "提示词库",
    local: "本地",
    shared: "共享",
    mine: "我的",
    localTitle: "本地词库",
    sharedTitle: "共享词库",
    mineTitle: "我的词库",
    localDesc: "保存在本机 SQLite 的词条，断网也能用",
    sharedDesc: "Prompt-AI.ART 已公开的词条",
    mineDesc: "账号下的全部词条，含待审核与私有",
    search: "搜索标题、提示词或标签…",
    grid: "网格",
    masonry: "瀑布流",
    filterTags: "标签",
    allTags: "全部",
    noTags: "暂无标签",
    insert: "插入",
    inserted: "已写入节点",
    edit: "编辑",
    delete: "删除",
    empty: "没有找到词条",
    emptyHint: "换个关键词或标签试试",
    loading: "加载中…",
    error: "加载失败",
    close: "关闭",
    showNsfw: "显示 NSFW",
    nsfwSettingHint: "控制本地、公共和个人云端词库；未绑定 API Key 时，公共词库始终不显示 NSFW。",
    saveTitle: "保存提示词",
    title: "标题",
    promptZh: "中文提示词",
    promptEn: "English prompt",
    negative: "反向提示词",
    tags: "标签（逗号分隔）",
    tagsLabel: "标签",
    promptLabel: "提示词",
    promptLanguage: "提示词语言",
    languageZh: "中文",
    languageEn: "English",
    promptPlaceholder: "输入提示词…",
    nsfw: "NSFW 等级",
    nsfwSfw: "安全",
    nsfwSuggestive: "暧昧",
    nsfwNsfw: "NSFW",
    target: "保存到",
    localTarget: "本地库",
    cloudTarget: "云端",
    saveLocal: "保存到本地",
    saveCloud: "保存到云端",
    needKey: "请在设置中绑定 API Key，或改存本地。",
    cloudFailed: "云端保存失败，可转存本地。",
    saved: "已保存",
    settingsSaved: "设置已保存",
    deleted: "已删除",
    confirmDelete: "确认删除这条本地词条？",
    settingsTitle: "Prompt-AI.ART 设置",
    apiKey: "API Key",
    keySaved: "已保存（留空保留）",
    noKey: "未绑定",
    bound: "已绑定",
    test: "测试连接",
    saveSettings: "保存设置",
    unbind: "解除绑定",
    confirmUnbind: "确认解除与当前 API Key 的绑定？本地词库不会受影响。",
    unbound: "已解除绑定",
    connected: "连接成功",
    keyNotice: "Key 保存在 ComfyUI 主机文件中（权限 0600），前端 JS 不会读取。",
    imagesTitle: "选择图片",
    upload: "上传",
    choose: "选择",
    noPreview: "未选择预览图",
    preview: "预览图",
    statusPending: "待审核",
    statusBlocked: "已下架",
    statusPrivate: "私有",
    statusPublic: "已公开",
    loadMore: "加载更多",
    localEdit: "编辑本地词条",
    targetLocal: "本地",
    targetCloud: "云端",
    cloudNeedKey: "未绑定 Key，只能看公开非 NSFW 内容。",
    anonymousHint:
      "未绑定 API Key。仍可保存到云端：会进入公共提示词（作者显示 Prompt-AI.ART），审核通过后公开。",
    bindKey: "绑定 API Key",
    savedPending: "已提交到公共提示词，审核通过后公开",
    tagPickerPlaceholder: "输入新标签，回车添加",
    tagPickerFilter: "筛选标签…",
    tagPickerAll: "全选",
    tagPickerInvert: "反选",
    tagPickerClear: "清空",
    tagPickerEmpty: "没有匹配标签",
    tagPickerLimit: "最多选择 10 个标签",
    imageFolders: "子目录",
    imageParent: "上一级",
    imageRoot: "根目录",
    imageNoFolders: "没有子目录",
    imageEmpty: "没有找到图片",
    detailTitle: "提示词详情",
    author: "作者",
    curator: "收录者",
    authorWebsite: "收录者网站",
    authorPrompts: "收录者提示词",
    backToShared: "返回共享词库",
    promptText: "提示词",
    copy: "复制",
    copied: "已复制",
    overwriteWrite: "覆盖写入",
    appendWrite: "追加写入",
    source: "来源",
    openSource: "打开来源",
    noPrompt: "没有提示词内容",
    localBadge: "本地",
    settingsHint: "设置会立即保存在本机，不会写入工作流。",
    settingsDesc: "仅配置 API Key；服务地址由插件固定配置",
    openSite: "打开网站",
    goSettings: "前往设置",
    viewMode: "显示方式",
    items: "条",
  },
  en: {
    select: "Select",
    libraryShort: "Library",
    libraryButton: "Prompt Library",
    save: "Save",
    saveButton: "Save Prompt",
    clear: "Clear",
    settings: "Settings",
    settingsTab: "Settings",
    overwrite: "Overwrite",
    append: "Append",
    library: "Prompt library",
    local: "Local",
    shared: "Shared",
    mine: "Mine",
    localTitle: "Local library",
    sharedTitle: "Shared library",
    mineTitle: "My library",
    localDesc: "Stored in SQLite on this machine, available offline",
    sharedDesc: "Public prompts from Prompt-AI.ART",
    mineDesc: "Everything in your account, including pending and private",
    search: "Search title, prompt or tags…",
    grid: "Grid",
    masonry: "Masonry",
    filterTags: "Tags",
    allTags: "All",
    noTags: "No tags",
    insert: "Insert",
    inserted: "Written to node",
    edit: "Edit",
    delete: "Delete",
    empty: "No prompts found",
    emptyHint: "Try another keyword or tag",
    loading: "Loading…",
    error: "Failed to load",
    close: "Close",
    showNsfw: "Show NSFW",
    nsfwSettingHint: "Controls local, shared, and personal cloud libraries. Without an API Key, shared results never show NSFW.",
    saveTitle: "Save prompt",
    title: "Title",
    promptZh: "Chinese prompt",
    promptEn: "English prompt",
    negative: "Negative prompt",
    tags: "Tags (comma separated)",
    tagsLabel: "Tags",
    promptLabel: "Prompt",
    promptLanguage: "Prompt language",
    languageZh: "中文",
    languageEn: "English",
    promptPlaceholder: "Enter a prompt…",
    nsfw: "NSFW level",
    nsfwSfw: "SFW",
    nsfwSuggestive: "Suggestive",
    nsfwNsfw: "NSFW",
    target: "Save to",
    localTarget: "Local library",
    cloudTarget: "Cloud",
    saveLocal: "Save locally",
    saveCloud: "Save to cloud",
    needKey: "Bind an API key in settings, or save locally.",
    cloudFailed: "Cloud save failed. You can save locally.",
    saved: "Saved",
    settingsSaved: "Settings saved",
    deleted: "Deleted",
    confirmDelete: "Delete this local prompt?",
    settingsTitle: "Prompt-AI.ART settings",
    apiKey: "API key",
    keySaved: "Saved (leave blank to keep)",
    noKey: "Not bound",
    bound: "Bound",
    test: "Test connection",
    saveSettings: "Save settings",
    unbind: "Unbind",
    confirmUnbind: "Unbind the current API key? The local library is not affected.",
    unbound: "Unbound",
    connected: "Connected",
    keyNotice:
      "The key is stored in a 0600 file on the ComfyUI host; frontend JS never reads it.",
    imagesTitle: "Choose image",
    upload: "Upload",
    choose: "Choose",
    noPreview: "No preview selected",
    preview: "Preview",
    statusPending: "Pending",
    statusBlocked: "Blocked",
    statusPrivate: "Private",
    statusPublic: "Public",
    loadMore: "Load more",
    localEdit: "Edit local prompt",
    targetLocal: "Local",
    targetCloud: "Cloud",
    cloudNeedKey: "Without a key you can only see public, non-NSFW prompts.",
    anonymousHint:
      "No API key bound. You can still save to the cloud: it goes to the public pending area under Prompt-AI.ART and becomes public after review.",
    bindKey: "Bind API key",
    savedPending: "Submitted to the public pending area; it will be public after review",
    tagPickerPlaceholder: "Type a tag and press Enter",
    tagPickerFilter: "Filter tags…",
    tagPickerAll: "All",
    tagPickerInvert: "Invert",
    tagPickerClear: "Clear",
    tagPickerEmpty: "No matching tags",
    tagPickerLimit: "Up to 10 tags",
    imageFolders: "Folders",
    imageParent: "Up one level",
    imageRoot: "Root",
    imageNoFolders: "No subfolders",
    imageEmpty: "No images found",
    detailTitle: "Prompt details",
    author: "Author",
    curator: "Curator",
    authorWebsite: "Curator site",
    authorPrompts: "Curator prompts",
    backToShared: "Back to shared library",
    promptText: "Prompt",
    copy: "Copy",
    copied: "Copied",
    overwriteWrite: "Overwrite",
    appendWrite: "Append",
    source: "Source",
    openSource: "Open source",
    noPrompt: "No prompt text",
    localBadge: "Local",
    settingsHint: "Settings are stored on this machine, not in the workflow.",
    settingsDesc: "Only the API key is configured here; service URLs are fixed in the plugin",
    openSite: "Open website",
    goSettings: "Open settings",
    viewMode: "View",
    items: "items",
  },
};

function detectLocale() {
  let value = "";
  try {
    value = app.extensionManager?.setting?.get?.("Comfy.Locale") || "";
  } catch {
    value = "";
  }
  if (!value) {
    try {
      for (const key of [
        "Comfy.Locale",
        "Comfy.Settings.General.Locale",
        "Locale",
      ]) {
        value = app.ui?.settings?.getSettingValue?.(key) || "";
        if (value) break;
      }
    } catch {
      value = "";
    }
  }
  if (!value)
    value = localStorage.getItem("Comfy.Locale") || navigator.language || "en";
  return String(value).toLowerCase().startsWith("zh") ? "zh" : "en";
}

let LOCALE = detectLocale();
const t = (key) => STRINGS[LOCALE][key] || STRINGS.en[key] || key;

function syncLocale() {
  const next = detectLocale();
  if (next === LOCALE) return;
  LOCALE = next;
  const nodes = app.graph?._nodes || app.graph?.nodes || [];
  for (const node of nodes) {
    try {
      node.__promptAiRefreshLocale?.();
    } catch {
      // A node may be mid-teardown; the next language change will retry.
    }
  }
}

window.setInterval(syncLocale, 500);

function injectStyle() {
  if (document.getElementById("promptai-style")) return;
  const link = document.createElement("link");
  link.id = "promptai-style";
  link.rel = "stylesheet";
  link.href = new URL("./style.css", import.meta.url).href;
  document.head.appendChild(link);
}

const overlayStack = [];

function toast(message, isError = false) {
  const element = document.createElement("div");
  element.className = `promptai-toast${isError ? " error" : ""}`;
  element.textContent = message;
  document.body.appendChild(element);
  setTimeout(() => element.remove(), 2600);
}

async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("content-type", "application/json");
  }
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload?.error || `HTTP ${response.status}`;
    throw new Error(message);
  }
  return payload;
}

function imageUrl(path, thumb = true) {
  return `${API}/image?path=${encodeURIComponent(path)}${thumb ? "&thumb=1" : ""}`;
}

function readNsfwPreference() {
  try {
    return localStorage.getItem("promptai.comfy.nsfw") === "1";
  } catch {
    return false;
  }
}

function saveNsfwPreference(value) {
  try {
    localStorage.setItem("promptai.comfy.nsfw", value ? "1" : "0");
  } catch {
    /* ignore */
  }
}

function setStatus(label, text, isError = false) {
  label.textContent = text;
  label.classList.toggle("error", isError);
}

function div(className = "") {
  const element = document.createElement("div");
  if (className) element.className = className;
  return element;
}

function makeButton(label, className = "promptai-secondary") {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  element.textContent = label;
  return element;
}

function iconButton(
  label,
  icon,
  className = "promptai-secondary",
  imageUrl = "",
) {
  const element = makeButton("", className);
  const iconElement = document.createElement("span");
  iconElement.className = "promptai-btn-icon";
  if (imageUrl) {
    const image = document.createElement("img");
    image.className = "promptai-btn-logo";
    image.src = imageUrl;
    image.alt = "";
    iconElement.append(image);
  } else {
    iconElement.textContent = icon;
  }
  const textElement = document.createElement("span");
  textElement.textContent = label;
  element.append(iconElement, textElement);
  return element;
}

function externalUrl(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : "";
  } catch {
    return "";
  }
}

let siteBase = SITE_URL;
let siteBasePromise = null;

function loadSiteBase() {
  if (siteBasePromise) return siteBasePromise;
  siteBasePromise = api("/settings")
    .then((settings) => {
      if (settings?.webBase) {
        siteBase = String(settings.webBase).replace(/\/+$/, "");
      }
    })
    .catch(() => {
      // Keep the built-in fallback when the local proxy is unavailable.
    });
  return siteBasePromise;
}

function openSite() {
  void loadSiteBase();
  const url = externalUrl(siteBase) || SITE_URL;
  window.open(url, "_blank", "noopener,noreferrer");
}

function createOverlay(title, extraClass = "") {
  const overlay = document.createElement("div");
  overlay.className = `promptai-overlay ${extraClass}`.trim();
  const panel = document.createElement("div");
  panel.className = "promptai-modal";
  const header = document.createElement("div");
  header.className = "promptai-modal-header";
  const heading = document.createElement("h3");
  heading.textContent = title;
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "promptai-icon";
  closeButton.textContent = "×";
  closeButton.title = t("close");
  header.append(heading, closeButton);
  const body = document.createElement("div");
  body.className = "promptai-modal-body";
  panel.append(header, body);
  overlay.append(panel);
  document.body.append(overlay);

  const close = () => {
    const index = overlayStack.indexOf(close);
    if (index >= 0) overlayStack.splice(index, 1);
    overlay.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (event) => {
    if (event.key === "Escape" && overlayStack[overlayStack.length - 1] === close)
      close();
  };
  overlayStack.push(close);
  closeButton.addEventListener("click", close);
  let backdropPressed = false;
  overlay.addEventListener("mousedown", (event) => {
    backdropPressed = event.target === overlay;
  });
  overlay.addEventListener("mouseup", (event) => {
    const shouldClose = backdropPressed && event.target === overlay;
    backdropPressed = false;
    if (shouldClose) close();
  });
  overlay.addEventListener("mouseleave", () => {
    backdropPressed = false;
  });
  document.addEventListener("keydown", onKey);

  return { overlay, panel, header, body, close, heading };
}

function field(labelText, element) {
  const wrapper = document.createElement("label");
  wrapper.className = "promptai-field";
  const label = document.createElement("span");
  label.textContent = labelText;
  wrapper.append(label, element);
  return wrapper;
}

function input(value = "", type = "text") {
  const element = document.createElement("input");
  element.type = type;
  element.value = value;
  return element;
}

function textarea(value = "", rows = 3) {
  const element = document.createElement("textarea");
  element.rows = rows;
  element.value = value;
  element.setAttribute("data-capture-wheel", "true");
  return element;
}

function statusLabel(prompt) {
  if (!prompt.status) return "";
  const map = {
    pending: t("statusPending"),
    blocked: t("statusBlocked"),
    private: t("statusPrivate"),
    public: t("statusPublic"),
  };
  return map[prompt.status] || prompt.status;
}

function tagText(tag) {
  if (typeof tag === "string") return tag;
  return tag.name || tag.nameZh || tag.nameEn || tag.slug || "";
}

function tagDisplay(tag) {
  if (typeof tag === "string") return tag;
  const zh = tag.nameZh || tag.name || "";
  const en = tag.nameEn || tag.name || "";
  return LOCALE === "zh" ? zh || en : en || zh;
}

function tagKey(tag) {
  return `${tag.id || tag.slug || tagText(tag)}`.toLowerCase();
}

function tagForScope(tag, scope) {
  if (typeof tag === "string") return tag;
  if (scope === "local") return tagText(tag);
  return tag.slug || tagText(tag);
}

function promptTitle(prompt) {
  return (
    prompt.title ||
    (prompt.promptZh || prompt.promptEn || "").slice(0, 80) ||
    "Untitled"
  );
}

function promptSummary(prompt, length = 120) {
  const text = prompt.promptZh || prompt.promptEn || "";
  return text.length > length ? `${text.slice(0, length)}…` : text;
}

function promptBody(prompt) {
  const zh = (prompt.promptZh || "").trim();
  const en = (prompt.promptEn || "").trim();
  return (LOCALE === "zh" ? zh || en : en || zh).trim();
}

function promptPreview(prompt, full = false) {
  const media = prompt.media?.[0];
  const variants = media?.variants || {};
  return (
    prompt.preview ||
    (prompt.previewPath ? imageUrl(prompt.previewPath, !full) : null) ||
    variants.m ||
    variants.s ||
    media?.url ||
    null
  );
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      helper.remove();
    }
  }
}

function insertText(node, text, textareaElement, mode = "overwrite") {
  const current = textareaElement.value.trim();
  textareaElement.value =
    mode === "append" && current ? `${current}, ${text}` : text;
  textareaElement.dispatchEvent(new Event("input", { bubbles: true }));
  node.setDirtyCanvas?.(true, true);
}

function createSettingsPanel(onChanged, onNsfwChange = null) {
  const root = div("promptai-settings");
  const card = div("promptai-settings-card");
  const heading = document.createElement("h2");
  heading.textContent = t("settingsTitle");
  const description = document.createElement("p");
  description.className = "promptai-muted";
  description.textContent = t("settingsDesc");

  const boundRow = div("promptai-settings-status");
  const badge = document.createElement("span");
  badge.className = "promptai-badge";
  const hint = document.createElement("span");
  hint.textContent = t("settingsHint");
  boundRow.append(badge, hint);

  const nsfwRow = div("promptai-setting-switch");
  const nsfwCopy = div("promptai-setting-switch-copy");
  const nsfwTitle = document.createElement("strong");
  nsfwTitle.textContent = t("showNsfw");
  const nsfwHint = document.createElement("small");
  nsfwHint.textContent = t("nsfwSettingHint");
  nsfwCopy.append(nsfwTitle, nsfwHint);
  const nsfwChoice = div("promptai-nsfw-choice");
  const nsfwOff = makeButton("Off", "promptai-nsfw-option off");
  const nsfwOn = makeButton("On", "promptai-nsfw-option on");
  nsfwOff.type = "button";
  nsfwOn.type = "button";
  nsfwChoice.append(nsfwOff, nsfwOn);

  function renderNsfwChoice() {
    const visible = readNsfwPreference();
    nsfwOff.classList.toggle("active", !visible);
    nsfwOn.classList.toggle("active", visible);
    nsfwOff.setAttribute("aria-pressed", String(!visible));
    nsfwOn.setAttribute("aria-pressed", String(visible));
  }

  function setNsfwVisible(visible) {
    saveNsfwPreference(visible);
    renderNsfwChoice();
    onNsfwChange?.(visible);
  }

  nsfwOff.addEventListener("click", () => setNsfwVisible(false));
  nsfwOn.addEventListener("click", () => setNsfwVisible(true));
  renderNsfwChoice();
  nsfwRow.append(nsfwCopy, nsfwChoice);

  const apiKey = input("", "password");
  apiKey.autocomplete = "new-password";

  const status = document.createElement("p");
  status.className = "promptai-status";
  const actions = div("promptai-actions");
  const save = makeButton(t("saveSettings"), "promptai-primary");
  const test = makeButton(t("test"), "promptai-secondary");
  const unbind = makeButton(t("unbind"), "promptai-danger");
  actions.append(save, test, unbind);

  const notice = document.createElement("p");
  notice.className = "promptai-muted promptai-notice";
  notice.textContent = t("keyNotice");

  const nsfwGroup = div("promptai-settings-group");
  nsfwGroup.append(nsfwRow);
  const apiGroup = div("promptai-settings-group");
  apiGroup.append(
    boundRow,
    field(t("apiKey"), apiKey),
    actions,
    status,
    notice,
  );
  card.append(heading, description, nsfwGroup, apiGroup);
  root.append(card);

  let hasKey = false;
  const updateActions = () => {
    save.disabled = !apiKey.value.trim();
    test.disabled = !hasKey;
    unbind.disabled = !hasKey;
  };
  apiKey.addEventListener("input", updateActions);

  async function load() {
    try {
      const settings = await api("/settings");
      hasKey = Boolean(settings.hasApiKey);
      apiKey.value = "";
      apiKey.placeholder = hasKey
        ? `${t("keySaved")} ${settings.apiKeyMasked || ""}`
        : t("noKey");
      badge.textContent = hasKey
        ? `${t("bound")}${settings.apiKeyMasked ? ` · ${settings.apiKeyMasked}` : ""}`
        : t("noKey");
      badge.className = `promptai-badge ${hasKey ? "public" : "muted"}`;
      updateActions();
    } catch (error) {
      setStatus(status, error.message, true);
    }
  }

  save.addEventListener("click", async () => {
    const key = apiKey.value.trim();
    if (!key) return;
    save.disabled = true;
    setStatus(status, t("loading"));
    try {
      await api("/settings", {
        method: "POST",
        body: JSON.stringify({ apiKey: key }),
      });
      toast(t("settingsSaved"));
      await load();
      onChanged?.();
    } catch (error) {
      setStatus(status, error.message, true);
    } finally {
      updateActions();
    }
  });

  test.addEventListener("click", async () => {
    test.disabled = true;
    setStatus(status, t("loading"));
    try {
      const result = await api("/settings/test", { method: "POST" });
      setStatus(status, `${t("connected")} @${result.user?.username || "?"}`);
    } catch (error) {
      setStatus(status, error.message, true);
    } finally {
      updateActions();
    }
  });

  unbind.addEventListener("click", async () => {
    if (!confirm(t("confirmUnbind"))) return;
    unbind.disabled = true;
    setStatus(status, t("loading"));
    try {
      await api("/settings", {
        method: "POST",
        body: JSON.stringify({ clearApiKey: true }),
      });
      toast(t("unbound"));
      await load();
      onChanged?.();
    } catch (error) {
      setStatus(status, error.message, true);
    } finally {
      updateActions();
    }
  });

  updateActions();
  return { element: root, load };
}

async function openLibraryModal(node, textareaElement) {
  const { body, close, header, heading } = createOverlay(t("library"), "promptai-overlay-library");
  heading.remove();
  body.classList.add("promptai-library-body");

  const shell = div("promptai-library");
  const sidebar = div("promptai-library-sidebar");
  const brand = div("promptai-brand");
  const brandMark = div("promptai-brand-mark");
  brandMark.textContent = "P";
  const brandCopy = div("promptai-brand-copy");
  const brandName = document.createElement("strong");
  brandName.textContent = "PROMPT-AI.ART";
  const brandSub = document.createElement("small");
  brandSub.textContent = "SELECTOR";
  brandCopy.append(brandName, brandSub);
  brand.append(brandMark, brandCopy);

  const tabs = div("promptai-tabs promptai-tabs-vertical");
  const content = div("promptai-library-content");
  const libraryView = div("promptai-library-main");
  const settingsView = div("promptai-settings-view");
  settingsView.style.display = "none";

  const headingRow = div("promptai-library-heading");
  const titleWrap = div("promptai-library-title");
  const titleLine = div("promptai-library-title-line");
  const authorBack = makeButton("←", "promptai-link promptai-author-back");
  authorBack.type = "button";
  authorBack.title = t("backToShared");
  authorBack.style.display = "none";
  const scopeTitle = document.createElement("h2");
  const authorCount = document.createElement("span");
  authorCount.className = "promptai-author-count";
  authorCount.style.display = "none";
  titleLine.append(authorBack, scopeTitle, authorCount);
  const scopeDescription = document.createElement("p");
  scopeDescription.className = "promptai-muted";
  titleWrap.append(titleLine, scopeDescription);
  const count = document.createElement("span");
  count.className = "promptai-count";
  headingRow.append(titleWrap, count);

  const searchRow = div("promptai-search-row");
  const search = input("");
  search.placeholder = t("search");
  search.className = "promptai-search";
  const viewToggle = div("promptai-view-toggle");
  const gridButton = makeButton("▦", "promptai-view-button");
  gridButton.title = t("grid");
  const masonryButton = makeButton("☷", "promptai-view-button");
  masonryButton.title = t("masonry");
  viewToggle.append(gridButton, masonryButton);

  const tagBar = div("promptai-tag-bar");
  searchRow.append(search, viewToggle);

  const status = document.createElement("p");
  status.className = "promptai-status";
  const list = div("promptai-list");
  const track = div("promptai-track grid");
  list.append(track);

  libraryView.append(
    headingRow,
    searchRow,
    tagBar,
    status,
    list,
  );

  let nsfwVisible = readNsfwPreference();
  const settingsPanel = createSettingsPanel(
    () => {
      if (scope !== "settings") void load();
      void loadTags();
    },
    (visible) => {
      nsfwVisible = visible;
      if (scope !== "settings") void load();
    },
  );
  settingsView.append(settingsPanel.element);

  shell.append(sidebar, content);
  sidebar.append(brand, tabs);
  content.append(libraryView, settingsView);
  body.append(shell);

  const scopes = [
    ["local", t("local")],
    ["shared", t("shared")],
    ["mine", t("mine")],
  ];
  let scope = "local";
  let authorFilter = null;
  let allTags = [];
  let selectedTags = new Map();
  let viewMode = "grid";
  try {
    if (localStorage.getItem("promptai.comfy.view") === "masonry")
      viewMode = "masonry";
  } catch {
    viewMode = "grid";
  }
  let timer = 0;
  const PAGE_SIZE = 30;
  let cursor = null;
  let offset = 0;
  let hasMore = true;
  let loading = false;
  let requestSeq = 0;

  function setView(next) {
    viewMode = next;
    track.className = `promptai-track ${next}`;
    gridButton.classList.toggle("active", next === "grid");
    masonryButton.classList.toggle("active", next === "masonry");
    try {
      localStorage.setItem("promptai.comfy.view", next);
    } catch {
      /* ignore */
    }
  }

  function setScope(next) {
    scope = next;
    authorFilter = null;
    authorBack.style.display = "none";
    authorCount.style.display = "none";
    count.style.display = "";
    scopeDescription.hidden = false;
    for (const child of tabs.children) {
      child.classList.toggle("active", child.dataset.scope === next);
    }
    const isSettings = next === "settings";
    libraryView.style.display = isSettings ? "none" : "flex";
    settingsView.style.display = isSettings ? "block" : "none";
    if (isSettings) {
      void settingsPanel.load();
      return;
    }
    const meta = {
      local: [t("localTitle"), t("localDesc")],
      shared: [t("sharedTitle"), t("sharedDesc")],
      mine: [t("mineTitle"), t("mineDesc")],
    }[next];
    scopeTitle.textContent = meta[0];
    scopeDescription.textContent = meta[1];
    selectedTags.clear();
    renderTagBar();
    void load();
  }

  async function loadAuthorProfile(username) {
    try {
      const payload = await api(`/cloud/user/${encodeURIComponent(username)}`);
      if (authorFilter?.username !== username) return;
      const user = payload.user || payload;
      const bio = (user.bio || "").trim();
      scopeDescription.textContent = bio;
      scopeDescription.hidden = !bio;
      const publicCount = Number(user.publicPromptCount || 0);
      authorCount.textContent = `${publicCount} ${t("items")}`;
    } catch {
      /* profile metadata is optional */
    }
  }

  function setAuthorFilter(username, label) {
    if (!username) return;
    authorFilter = { username, label: label || username };
    scope = "shared";
    for (const child of tabs.children) {
      child.classList.toggle("active", child.dataset.scope === "shared");
    }
    libraryView.style.display = "flex";
    settingsView.style.display = "none";
    scopeTitle.textContent = authorFilter.label;
    authorCount.textContent = "";
    authorCount.style.display = "inline-flex";
    authorBack.style.display = "inline-flex";
    count.style.display = "none";
    scopeDescription.textContent = "";
    scopeDescription.hidden = true;
    search.value = "";
    selectedTags.clear();
    renderTagBar();
    void load();
    void loadAuthorProfile(username);
  }

  authorBack.addEventListener("click", () => setScope("shared"));

  function renderTagBar() {
    tagBar.innerHTML = "";
    const allChip = makeButton(
      t("allTags"),
      `promptai-tag-chip${selectedTags.size ? "" : " active"}`,
    );
    allChip.addEventListener("click", () => {
      selectedTags.clear();
      renderTagBar();
      void load();
    });
    tagBar.append(allChip);
    if (!allTags.length) {
      const empty = document.createElement("span");
      empty.className = "promptai-muted";
      empty.textContent = t("noTags");
      tagBar.append(empty);
      return;
    }
    for (const tag of allTags) {
      const chip = makeButton(
        tagDisplay(tag),
        `promptai-tag-chip${selectedTags.has(tagKey(tag)) ? " active" : ""}`,
      );
      chip.title = tagDisplay(tag);
      chip.addEventListener("click", () => {
        const key = tagKey(tag);
        if (selectedTags.has(key)) selectedTags.delete(key);
        else selectedTags.set(key, tag);
        renderTagBar();
        void load();
      });
      tagBar.append(chip);
    }
  }

  async function loadTags() {
    try {
      const data = await api("/tags");
      allTags = data.data || [];
    } catch {
      allTags = [];
    }
    renderTagBar();
  }

  function createCard(prompt) {
    const card = div("promptai-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    const preview = promptPreview(prompt);
    const media = div("promptai-card-media");
    const showMediaFallback = () => {
      if (media.querySelector(".promptai-card-placeholder")) return;
      media.classList.add("no-image");
      const placeholder = div("promptai-card-placeholder");
      const mark = div("promptai-card-placeholder-mark");
      mark.textContent = "◇";
      const label = document.createElement("span");
      label.textContent = t("noPreview");
      placeholder.append(mark, label);
      media.prepend(placeholder);
    };
    if (preview) {
      const img = document.createElement("img");
      img.src = preview;
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = promptTitle(prompt);
      img.addEventListener("error", () => {
        img.remove();
        showMediaFallback();
      });
      media.append(img);
    } else {
      showMediaFallback();
    }

    const badges = div("promptai-card-badges");
    if (prompt.nsfwLevel > 0) {
      const nsfw = document.createElement("span");
      nsfw.className = "promptai-pill nsfw";
      nsfw.textContent = "NSFW";
      badges.append(nsfw);
    }
    if (prompt.status) {
      const badge = document.createElement("span");
      badge.className = `promptai-pill ${prompt.status}`;
      badge.textContent = statusLabel(prompt);
      badges.append(badge);
    }
    if (scope === "local") {
      const localBadge = document.createElement("span");
      localBadge.className = "promptai-pill local";
      localBadge.textContent = t("localBadge");
      badges.append(localBadge);
    }
    media.append(badges);

    const info = div("promptai-card-info");
    const title = document.createElement("h3");
    title.textContent = promptTitle(prompt);
    info.append(title);
    const summary = document.createElement("p");
    summary.textContent = promptSummary(prompt);
    info.append(summary);
    if (prompt.tags?.length) {
      const tags = div("promptai-card-tags");
      for (const tag of prompt.tags.slice(0, 3)) {
        const chip = document.createElement("span");
        chip.textContent = `#${tagDisplay(tag)}`;
        tags.append(chip);
      }
      info.append(tags);
    }
    const author =
      prompt.author?.nickname || prompt.author?.username || "";
    if (author) {
      const meta = document.createElement("small");
      meta.textContent = `${t("author")} ${author}`;
      info.append(meta);
    }
    const actions = div("promptai-card-actions");
    actions.append(
      makeButton(t("overwriteWrite"), "promptai-chip-action"),
      makeButton(t("appendWrite"), "promptai-chip-action"),
    );
    info.append(actions);

    card.append(media, info);
    const open = () =>
      openPromptDetail(node, textareaElement, prompt, {
        scope,
        onChanged: () => {
          void load();
          void loadTags();
        },
        onAuthorFilter: (username, label) => setAuthorFilter(username, label),
        onCloseLibrary: close,
      });
    card.addEventListener("click", (event) => {
      if (event.target.closest(".promptai-card-actions")) return;
      open();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    actions.children[0].addEventListener("click", () => {
      const text = promptBody(prompt);
      if (!text) {
        toast(t("noPrompt"), true);
        return;
      }
      insertText(node, text, textareaElement, "overwrite");
      close();
      toast(t("inserted"));
    });
    actions.children[1].addEventListener("click", () => {
      const text = promptBody(prompt);
      if (!text) {
        toast(t("noPrompt"), true);
        return;
      }
      insertText(node, text, textareaElement, "append");
      close();
      toast(t("inserted"));
    });
    return card;
  }

  function resetPaging() {
    requestSeq += 1;
    cursor = null;
    offset = 0;
    hasMore = true;
    loading = false;
    track.innerHTML = "";
    count.textContent = "";
  }

  function showEmpty() {
    const empty = div("promptai-empty");
    const icon = div("promptai-empty-icon");
    icon.textContent = "◇";
    const message = document.createElement("strong");
    message.textContent = t("empty");
    const hint = document.createElement("span");
    hint.textContent = t("emptyHint");
    empty.append(icon, message, hint);
    track.append(empty);
  }

  async function load(reset = true) {
    if (reset) resetPaging();
    if (loading || !hasMore) return;
    loading = true;
    const seq = requestSeq;
    const query = new URLSearchParams();
    query.set("limit", String(PAGE_SIZE));
    if (search.value.trim()) query.set("q", search.value.trim());
    if (selectedTags.size) {
      query.set(
        "tags",
        [...selectedTags.values()]
          .map((tag) => tagForScope(tag, scope))
          .filter(Boolean)
          .join(","),
      );
    }
    if (scope === "local") {
      if (nsfwVisible) query.set("nsfw", "true");
    } else {
      query.set("nsfw", nsfwVisible ? "1" : "0");
    }
    if (scope === "shared" && authorFilter)
      query.set("author", authorFilter.username);
    if (scope !== "local")
      query.set("scope", scope === "shared" ? "public" : "mine");
    if (scope === "local") {
      if (offset) query.set("offset", String(offset));
    } else if (cursor) {
      query.set("cursor", cursor);
    }

    setStatus(status, t("loading"));
    try {
      const data = await api(
        scope === "local"
          ? `/local/prompts?${query.toString()}`
          : `/cloud/prompts?${query.toString()}`,
      );
      if (seq !== requestSeq) return;
      const prompts = data.data || [];
      offset += prompts.length;
      if (scope === "local") {
        hasMore = prompts.length >= PAGE_SIZE;
      } else {
        cursor = data.nextCursor || null;
        hasMore = Boolean(cursor);
      }
      setStatus(status, "");
      count.textContent = offset ? `${offset} ${t("items")}` : "";
      if (!prompts.length && offset === 0) {
        showEmpty();
        return;
      }
      for (const prompt of prompts) track.append(createCard(prompt));
      if (hasMore && list.scrollHeight <= list.clientHeight + 40) {
        setTimeout(() => {
          if (seq === requestSeq) void load(false);
        }, 0);
      }
    } catch (error) {
      if (seq !== requestSeq) return;
      const message = error.message || t("error");
      setStatus(status, message, true);
      if (
        message.includes("API Key") ||
        message.includes("API key") ||
        message.includes("未绑定")
      ) {
        const goSettings = makeButton(t("goSettings"), "promptai-link");
        goSettings.addEventListener("click", () => setScope("settings"));
        status.append(goSettings);
      }
    } finally {
      if (seq === requestSeq) loading = false;
    }
  }

  list.addEventListener("scroll", () => {
    if (loading || !hasMore) return;
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 180) {
      void load(false);
    }
  });

  for (const [key, label] of scopes) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "promptai-tab";
    button.dataset.scope = key;
    const dot = document.createElement("span");
    dot.className = "promptai-tab-dot";
    const text = document.createElement("span");
    text.textContent = label;
    button.append(dot, text);
    button.addEventListener("click", () => setScope(key));
    tabs.append(button);
  }
  const siteLink = document.createElement("a");
  siteLink.className = "promptai-modal-site";
  siteLink.href = externalUrl(siteBase) || SITE_URL;
  siteLink.target = "_blank";
  siteLink.rel = "noopener noreferrer";
  siteLink.title = t("openSite");
  const siteIcon = document.createElement("img");
  siteIcon.src = BRAND_ICON;
  siteIcon.alt = "";
  const siteLabel = document.createElement("span");
  siteLabel.className = "promptai-modal-site-label";
  siteLabel.textContent = "PROMPT-AI.ART";
  const siteArrow = document.createElement("span");
  siteArrow.className = "promptai-modal-site-arrow";
  siteArrow.textContent = "↗";
  siteLink.append(siteIcon, siteLabel, siteArrow);
  header.prepend(siteLink);

  const settingsTab = document.createElement("button");
  settingsTab.type = "button";
  settingsTab.className = "promptai-tab promptai-tab-settings";
  settingsTab.dataset.scope = "settings";
  const settingsDot = document.createElement("span");
  settingsDot.className = "promptai-tab-dot";
  const settingsText = document.createElement("span");
  settingsText.textContent = t("settingsTab");
  settingsTab.append(settingsDot, settingsText);
  settingsTab.addEventListener("click", () => setScope("settings"));
  tabs.append(settingsTab);

  search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => void load(), 300);
  });
  gridButton.addEventListener("click", () => setView("grid"));
  masonryButton.addEventListener("click", () => setView("masonry"));
  setView(viewMode);
  setScope("local");
  void loadTags();
}

function openPromptDetail(node, textareaElement, prompt, options = {}) {
  const { panel, body, close } = createOverlay(
    t("detailTitle"),
    "promptai-overlay-detail",
  );
  panel.classList.add("promptai-detail-panel");
  body.classList.add("promptai-detail-body");

  const layout = div("promptai-detail");
  const mediaPane = div("promptai-detail-media");
  const info = div("promptai-detail-info");
  const scroll = div("promptai-detail-scroll");
  const actions = div("promptai-detail-actions");

  const preview = promptPreview(prompt, true);
  let mainImage = null;
  if (preview) {
    mainImage = document.createElement("img");
    mainImage.src = preview;
    mainImage.alt = promptTitle(prompt);
    mediaPane.append(mainImage);
  } else {
    const placeholder = div("promptai-detail-placeholder");
    placeholder.textContent = promptSummary(prompt, 220) || t("noPrompt");
    mediaPane.append(placeholder);
  }
  if (prompt.media?.length > 1) {
    const thumbs = div("promptai-detail-thumbs");
    for (const item of prompt.media) {
      const url =
        item.variants?.m || item.variants?.s || item.url || null;
      if (!url) continue;
      const thumb = document.createElement("button");
      thumb.type = "button";
      const image = document.createElement("img");
      image.src = url;
      image.loading = "lazy";
      thumb.append(image);
      thumb.addEventListener("click", () => {
        if (mainImage) mainImage.src = url;
      });
      thumbs.append(thumb);
    }
    if (thumbs.children.length) mediaPane.append(thumbs);
  }

  const detailHeading = div("promptai-detail-heading");
  const title = document.createElement("h2");
  title.className = "promptai-detail-title";
  title.textContent = promptTitle(prompt);
  const headingActions = div("promptai-detail-heading-actions");
  detailHeading.append(title, headingActions);
  scroll.append(detailHeading);

  const meta = div("promptai-detail-meta");
  const author =
    prompt.author?.nickname || prompt.author?.username || "";
  if (author) {
    const authorLine = document.createElement("span");
    authorLine.className = "promptai-detail-author";
    authorLine.append(document.createTextNode(`${t("curator")} `));
    const canFilter =
      options.scope === "shared" && Boolean(prompt.author?.username);
    if (canFilter) {
      const profile = document.createElement("button");
      profile.type = "button";
      profile.className = "promptai-detail-author-link";
      profile.textContent = author;
      profile.addEventListener("click", () => {
        close();
        options.onAuthorFilter?.(prompt.author.username, author);
      });
      authorLine.append(profile);
    } else {
      const name = document.createElement("span");
      name.textContent = author;
      authorLine.append(name);
    }
    meta.append(authorLine);
  }
  if (prompt.status) {
    const badge = document.createElement("span");
    badge.className = `promptai-pill ${prompt.status}`;
    badge.textContent = statusLabel(prompt);
    meta.append(badge);
  }
  if (prompt.nsfwLevel > 0) {
    const nsfw = document.createElement("span");
    nsfw.className = "promptai-pill nsfw";
    nsfw.textContent = `NSFW ${prompt.nsfwLevel}`;
    meta.append(nsfw);
  }
  const sourceUrl = externalUrl(prompt.sourceUrl);
  const websiteUrl = externalUrl(prompt.author?.website);
  if (sourceUrl || websiteUrl) {
    const links = div("promptai-detail-links");
    if (websiteUrl) {
      const website = document.createElement("span");
      website.append(document.createTextNode(`${t("authorWebsite")} `));
      const link = document.createElement("a");
      link.href = websiteUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = hostOf(websiteUrl) || t("authorWebsite");
      website.append(link);
      links.append(website);
    }
    if (sourceUrl) {
      const source = document.createElement("span");
      source.append(document.createTextNode(`${t("source")} `));
      const link = document.createElement("a");
      link.href = sourceUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = hostOf(sourceUrl) || t("openSource");
      source.append(link);
      links.append(source);
    }
    meta.append(links);
  }
  if (meta.children.length) scroll.append(meta);

  if (prompt.tags?.length) {
    const tags = div("promptai-detail-tags");
    for (const tag of prompt.tags) {
      const chip = document.createElement("span");
      chip.textContent = `#${tagDisplay(tag)}`;
      tags.append(chip);
    }
    scroll.append(tags);
  }

  let grownSection = false;

  function addSection(labelText, value) {
    if (!value) return;
    const grow = !grownSection;
    grownSection = true;
    const section = div(
      `promptai-detail-section${grow ? " promptai-detail-section-grow" : ""}`,
    );
    const head = div("promptai-detail-section-head");
    const label = document.createElement("span");
    label.textContent = labelText;
    head.append(label);
    const contentBox = div("promptai-prompt-box");
    contentBox.textContent = value;
    section.append(head, contentBox);
    scroll.append(section);
  }

  const promptOptions = [
    { lang: "zh", label: t("promptZh"), text: (prompt.promptZh || "").trim() },
    { lang: "en", label: t("promptEn"), text: (prompt.promptEn || "").trim() },
  ].filter((item) => item.text);
  let activePrompt =
    promptOptions.find((item) => item.lang === LOCALE) || promptOptions[0] || null;

  const promptSection = div("promptai-detail-section promptai-detail-section-grow");
  const promptHead = div("promptai-detail-section-head");
  const promptLabel = document.createElement("span");
  promptLabel.textContent = t("promptText");
  promptHead.append(promptLabel);
  const promptTabs = div("promptai-detail-tabs");
  const promptBox = div("promptai-prompt-box");
  const promptWrap = div("promptai-detail-prompt-wrap");
  const promptCopy = makeButton("⧉ Copy +", "promptai-copy promptai-copy-float");
  promptCopy.title = t("copy");
  const promptTabButtons = new Map();
  const renderPromptTabs = () => {
    promptTabs.innerHTML = "";
    promptTabButtons.clear();
    for (const option of promptOptions) {
      const button = makeButton(
        option.label,
        `promptai-copy promptai-detail-tab${activePrompt?.lang === option.lang ? " active" : ""}`,
      );
      button.type = "button";
      button.addEventListener("click", () => {
        activePrompt = option;
        promptBox.textContent = option.text;
        for (const [lang, tab] of promptTabButtons)
          tab.classList.toggle("active", lang === option.lang);
      });
      promptTabButtons.set(option.lang, button);
      promptTabs.append(button);
    }
  };
  renderPromptTabs();
  promptBox.textContent = activePrompt?.text || t("noPrompt");
  promptCopy.addEventListener("click", async () => {
    const value = activePrompt?.text || "";
    if (!value) return;
    const ok = await copyText(value);
    if (!ok) return;
    promptCopy.textContent = t("copied");
    setTimeout(() => {
      promptCopy.textContent = "⧉ Copy +";
    }, 1400);
  });
  promptWrap.append(promptBox, promptCopy);
  promptSection.append(promptHead, promptTabs, promptWrap);
  scroll.append(promptSection);
  grownSection = true;
  if (NEGATIVE_PROMPT_ENABLED) addSection(t("negative"), prompt.negativePrompt || "");

  const overwrite = makeButton(t("overwriteWrite"), "promptai-primary");
  const append = makeButton(t("appendWrite"), "promptai-secondary");
  const write = (mode) => {
    const text = activePrompt?.text || "";
    if (!text) {
      toast(t("noPrompt"), true);
      return;
    }
    insertText(node, text, textareaElement, mode);
    close();
    options.onCloseLibrary?.();
    toast(t("inserted"));
  };
  overwrite.addEventListener("click", () => write("overwrite"));
  append.addEventListener("click", () => write("append"));
  const writeActions = div("promptai-write-actions");
  writeActions.append(overwrite, append);
  actions.append(writeActions);

  if (options.scope === "local") {
    const edit = makeButton(
      t("edit"),
      "promptai-chip-action promptai-detail-heading-action",
    );
    edit.addEventListener("click", () => {
      close();
      void openSaveModal(node, prompt, () => options.onChanged?.());
    });
    const remove = makeButton(
      t("delete"),
      "promptai-danger promptai-detail-heading-action",
    );
    remove.addEventListener("click", async () => {
      if (!confirm(t("confirmDelete"))) return;
      try {
        await api(`/local/prompts/${prompt.id}`, { method: "DELETE" });
        toast(t("deleted"));
        close();
        options.onChanged?.();
      } catch (error) {
        toast(error.message, true);
      }
    });
    headingActions.append(edit, remove);
  }

  info.append(scroll, actions);
  layout.append(mediaPane, info);
  body.append(layout);
}

function segmentedIcon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.7");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.classList.add("promptai-segment-icon");
  const paths =
    name === "cloud"
      ? ["M7 18h9a4 4 0 0 0 .7-7.94A5.5 5.5 0 0 0 6.2 9.4 4.3 4.3 0 0 0 7 18Z"]
      : ["M4 10.5 12 4l8 6.5V20H4Z", "M9 20v-5h6v5"];
  for (const d of paths) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.append(path);
  }
  return svg;
}

function createSegmented(options, value, onChange = null) {
  const root = div("promptai-segmented");
  let current = value;
  const buttons = [];

  for (const option of options) {
    const button = makeButton("", "promptai-segment");
    button.dataset.value = String(option.value);
    if (option.tone) button.dataset.tone = option.tone;
    if (option.icon) button.append(segmentedIcon(option.icon));
    const label = document.createElement("span");
    label.textContent = option.label;
    button.append(label);
    button.addEventListener("click", () => {
      current = option.value;
      render();
      onChange?.(current);
    });
    buttons.push(button);
    root.append(button);
  }

  function render() {
    for (const button of buttons) {
      button.classList.toggle(
        "active",
        String(button.dataset.value) === String(current),
      );
    }
  }

  render();
  return {
    element: root,
    getValue: () => current,
    setValue: (next) => {
      current = next;
      render();
    },
  };
}

function createTagPicker(initialTags = [], max = 10) {
  const root = div("promptai-tag-picker");
  const selectedBar = div("promptai-tag-picker-selected");
  const filterInput = input("");
  filterInput.placeholder = t("tagPickerFilter");
  filterInput.className = "promptai-tag-filter";
  const newInput = input("");
  newInput.placeholder = t("tagPickerPlaceholder");
  newInput.className = "promptai-tag-new";
  const tools = div("promptai-tag-tools");
  const optionsBox = div("promptai-tag-options");
  const count = document.createElement("span");
  count.className = "promptai-tag-count";

  const entries = new Map();
  const selected = new Set();
  let loadError = "";

  function normalize(value) {
    return String(value || "")
      .normalize("NFKC")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function addOption(value, label) {
    const key = normalize(value);
    if (!key) return null;
    const existing = entries.get(key);
    if (existing) {
      if (label) existing.label = label;
      return existing;
    }
    const entry = { value, label: label || value };
    entries.set(key, entry);
    return entry;
  }

  function findOption(text) {
    const key = normalize(text);
    if (!key) return null;
    if (entries.has(key)) return entries.get(key);
    for (const entry of entries.values()) {
      if (normalize(entry.label) === key) return entry;
    }
    return null;
  }

  function select(value) {
    const entry = addOption(value, value);
    if (!entry) return;
    if (selected.has(entry.value)) return;
    if (selected.size >= max) {
      toast(t("tagPickerLimit"), true);
      return;
    }
    selected.add(entry.value);
    render();
  }

  function toggle(value) {
    const entry = findOption(value);
    if (!entry) return;
    if (selected.has(entry.value)) {
      selected.delete(entry.value);
    } else {
      if (selected.size >= max) {
        toast(t("tagPickerLimit"), true);
        return;
      }
      selected.add(entry.value);
    }
    render();
  }

  for (const raw of initialTags || []) {
    addOption(String(raw), String(raw));
  }
  for (const entry of entries.values()) {
    if (selected.size >= max) break;
    selected.add(entry.value);
  }

  function visibleEntries() {
    const query = normalize(filterInput.value);
    return [...entries.values()].filter((entry) => {
      if (!query) return true;
      return (
        normalize(entry.value).includes(query) ||
        normalize(entry.label).includes(query)
      );
    });
  }

  function render() {
    selectedBar.innerHTML = "";
    if (selected.size === 0) {
      const empty = document.createElement("span");
      empty.className = "promptai-muted";
      empty.textContent = t("noTags");
      selectedBar.append(empty);
    } else {
      for (const value of selected) {
        const entry = findOption(value);
        const chip = makeButton(
          `${entry?.label || value} ×`,
          "promptai-selected-tag",
        );
        chip.title = t("delete");
        chip.addEventListener("click", () => toggle(value));
        selectedBar.append(chip);
      }
    }

    const visible = visibleEntries();
    optionsBox.innerHTML = "";
    if (visible.length === 0) {
      const empty = document.createElement("span");
      empty.className = "promptai-tag-empty";
      empty.textContent = loadError || t("tagPickerEmpty");
      optionsBox.append(empty);
    } else {
      for (const entry of visible) {
        const chip = makeButton(entry.label, "promptai-tag-option");
        chip.classList.toggle("active", selected.has(entry.value));
        chip.addEventListener("click", () => toggle(entry.value));
        optionsBox.append(chip);
      }
    }
    count.textContent = `${selected.size}/${max}`;
  }

  tools.append(
    makeButton(t("tagPickerAll"), "promptai-tag-tool"),
    makeButton(t("tagPickerInvert"), "promptai-tag-tool"),
    makeButton(t("tagPickerClear"), "promptai-tag-tool"),
    count,
  );
  tools.children[0].addEventListener("click", () => {
    for (const entry of visibleEntries()) {
      if (selected.size >= max) break;
      selected.add(entry.value);
    }
    render();
  });
  tools.children[1].addEventListener("click", () => {
    for (const entry of visibleEntries()) {
      if (selected.has(entry.value)) {
        selected.delete(entry.value);
      } else if (selected.size < max) {
        selected.add(entry.value);
      }
    }
    render();
  });
  tools.children[2].addEventListener("click", () => {
    selected.clear();
    render();
  });

  filterInput.addEventListener("input", render);
  newInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const value = newInput.value.trim();
    if (!value) return;
    newInput.value = "";
    select(value);
  });

  const filterRow = div("promptai-tag-filter-row");
  filterRow.append(filterInput, newInput);
  root.append(selectedBar, tools, filterRow, optionsBox);
  render();

  async function load() {
    loadError = "";
    try {
      const data = await api("/tags");
      for (const tag of data.data || []) {
        const value = tagText(tag);
        const label = tagDisplay(tag);
        const existing = findOption(value) || findOption(label);
        if (existing) {
          existing.label = label;
        } else {
          addOption(value, label);
        }
      }
    } catch (error) {
      loadError = error.message || t("tagPickerEmpty");
    }
    render();
  }

  return {
    element: root,
    load,
    getTags: () => [...selected],
    focus: () => newInput.focus(),
  };
}

async function openSaveModal(node, localPrompt = null, onSaved = null) {
  const settings = await api("/settings").catch(() => ({
    hasApiKey: false,
    webBase: SITE_URL,
  }));
  const { body, close } = createOverlay(
    t(localPrompt ? "localEdit" : "saveTitle"),
  );
  body.classList.add("promptai-save-body");
  const currentText = node.__promptAiTextarea?.value || "";
  const initialLang = localPrompt
    ? LOCALE === "zh"
      ? localPrompt.promptZh
        ? "zh"
        : "en"
      : localPrompt.promptEn
        ? "en"
        : "zh"
    : LOCALE;
  const drafts = {
    zh:
      localPrompt?.promptZh ||
      (initialLang === "zh" ? currentText : ""),
    en:
      localPrompt?.promptEn ||
      (initialLang === "en" ? currentText : ""),
  };
  let currentPromptLang = initialLang;

  const title = input(localPrompt?.title || "");
  const prompt = textarea(drafts[initialLang] || "", 5);
  prompt.placeholder = t("promptPlaceholder");
  const promptLang = createSegmented(
    [
      { value: "zh", label: t("languageZh") },
      { value: "en", label: t("languageEn") },
    ],
    initialLang,
    (next) => {
      drafts[currentPromptLang] = prompt.value;
      currentPromptLang = next;
      prompt.value = drafts[next] || "";
    },
  );
  const tagPicker = createTagPicker(
    (localPrompt?.tags || []).map((tag) => tagText(tag)),
  );
  const nsfw = createSegmented(
    [
      { value: 0, label: t("nsfwSfw"), tone: "sfw" },
      { value: 1, label: t("nsfwSuggestive"), tone: "suggestive" },
      { value: 2, label: t("nsfwNsfw"), tone: "nsfw" },
    ],
    Number(localPrompt?.nsfwLevel || 0),
  );
  const target = createSegmented(
    [
      { value: "local", label: t("localTarget"), tone: "local", icon: "local" },
      { value: "cloud", label: t("cloudTarget"), tone: "cloud", icon: "cloud" },
    ],
    "local",
  );

  let imagePath = localPrompt?.previewPath || null;
  const preview = div("promptai-preview");
  const previewImage = document.createElement("img");
  const previewText = document.createElement("span");
  previewText.textContent = imagePath ? imagePath : t("noPreview");
  if (imagePath) previewImage.src = imageUrl(imagePath);
  preview.append(previewImage, previewText);
  previewImage.style.display = imagePath ? "block" : "none";

  const pickImage = makeButton(t("images"), "promptai-secondary");
  pickImage.addEventListener("click", () => {
    openImagePicker((selected) => {
      imagePath = selected.path;
      previewImage.src = imageUrl(imagePath);
      previewImage.style.display = "block";
      previewText.textContent = selected.path;
    });
  });

  const note = div("promptai-save-note");
  const noteText = document.createElement("span");
  noteText.textContent = t("anonymousHint");
  const bindButton = makeButton(t("bindKey"), "promptai-link");
  bindButton.addEventListener("click", () => {
    const base = String(settings.webBase || SITE_URL).replace(
      /\/+$/,
      "",
    );
    const url = externalUrl(`${base}/me/api-keys`);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast(base, true);
    }
  });
  note.append(noteText, bindButton);
  note.style.display = settings.hasApiKey ? "none" : "flex";

  target.element.addEventListener("click", () => {
    // Keep the anonymous explanation visible whenever cloud is selected.
    if (!settings.hasApiKey) note.style.display = "flex";
  });

  const status = document.createElement("p");
  status.className = "promptai-status";
  const saveButton = makeButton(t("save"), "promptai-primary");

  const fallback = makeButton(t("saveLocal"), "promptai-secondary");
  fallback.style.display = "none";

  function collect() {
    const text = prompt.value.trim();
    const lang = promptLang.getValue();
    return {
      title: title.value.trim(),
      promptZh: lang === "zh" ? text : "",
      promptEn: lang === "en" ? text : "",
      negativePrompt: localPrompt?.negativePrompt || "",
      tags: tagPicker.getTags(),
      nsfwLevel: Number(nsfw.getValue()),
    };
  }

  async function saveLocally() {
    const payload = {
      ...collect(),
      previewPath: imagePath,
    };
    if (localPrompt) {
      await api(`/local/prompts/${localPrompt.id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
    } else {
      await api("/local/prompts", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
  }

  saveButton.addEventListener("click", async () => {
    saveButton.disabled = true;
    setStatus(status, t("loading"));
    fallback.style.display = "none";
    const payload = {
      ...collect(),
      imagePath,
    };

    try {
      if (target.getValue() === "local") {
        await saveLocally();
        toast(t("saved"));
      } else {
        const result = await api("/cloud/save", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast(result?.anonymous ? t("savedPending") : t("saved"));
      }
      close();
      onSaved?.();
    } catch (error) {
      setStatus(
        status,
        `${error.message || t("cloudFailed")} ${target.getValue() === "cloud" ? t("cloudFailed") : ""}`,
        true,
      );
      if (target.getValue() === "cloud") fallback.style.display = "inline-flex";
    } finally {
      saveButton.disabled = false;
    }
  });

  fallback.addEventListener("click", async () => {
    try {
      await saveLocally();
      toast(t("saved"));
      close();
      onSaved?.();
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  const grid = div("promptai-form-grid promptai-save-grid");
  const previewField = field(t("preview"), preview);
  previewField.append(pickImage);
  const promptField = div("promptai-field promptai-prompt-field");
  const promptFieldLabel = document.createElement("span");
  promptFieldLabel.textContent = t("promptLabel");
  const promptLanguageRow = div("promptai-prompt-language");
  const promptLanguageLabel = document.createElement("span");
  promptLanguageLabel.textContent = t("promptLanguage");
  promptLanguageRow.append(promptLanguageLabel, promptLang.element);
  promptField.append(promptLanguageRow, promptFieldLabel, prompt);
  grid.append(
    field(t("title"), title),
    promptField,
    field(t("tagsLabel"), tagPicker.element),
    field(t("nsfw"), nsfw.element),
    field(t("target"), target.element),
    previewField,
  );
  body.append(grid, note, status, saveButton, fallback);

  prompt.focus();
  void tagPicker.load();
}

function openImagePicker(callback) {
  const { body, close } = createOverlay(
    t("imagesTitle"),
    "promptai-overlay-top",
  );
  const tabs = div("promptai-tabs");
  const nav = div("promptai-image-nav");
  const folders = div("promptai-folder-list");
  const uploadLabel = document.createElement("label");
  uploadLabel.className = "promptai-primary promptai-upload";
  uploadLabel.textContent = t("upload");
  const upload = document.createElement("input");
  upload.type = "file";
  upload.accept = "image/png,image/jpeg,image/webp";
  upload.hidden = true;
  uploadLabel.append(upload);
  const status = document.createElement("p");
  status.className = "promptai-status";
  const grid = div("promptai-image-grid");
  body.append(tabs, nav, folders, uploadLabel, status, grid);

  let root = "input";
  let subdir = "";
  let loadSeq = 0;

  for (const name of ["input", "output", "temp"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "promptai-tab";
    button.textContent = name;
    button.dataset.root = name;
    if (name === root) button.classList.add("active");
    button.addEventListener("click", () => {
      root = name;
      subdir = "";
      for (const child of tabs.children) {
        child.classList.toggle("active", child.dataset.root === root);
      }
      void load();
    });
    tabs.append(button);
  }

  function folderButton(label, onClick, className = "promptai-folder") {
    const button = makeButton(label, className);
    button.addEventListener("click", onClick);
    return button;
  }

  function renderNav() {
    nav.innerHTML = "";
    nav.append(
      folderButton(t("imageRoot"), () => {
        subdir = "";
        void load();
      }),
    );
    if (!subdir) return;

    const parts = subdir.split("/").filter(Boolean);
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      const separator = document.createElement("span");
      separator.className = "promptai-image-separator";
      separator.textContent = "/";
      nav.append(separator);
      const target = current;
      nav.append(
        folderButton(part, () => {
          subdir = target;
          void load();
        }),
      );
    }
    nav.append(
      folderButton(t("imageParent"), () => {
        subdir = parts.slice(0, -1).join("/");
        void load();
      }, "promptai-folder promptai-folder-up"),
    );
  }

  function renderFolders(items) {
    folders.innerHTML = "";
    if (!items.length) {
      const empty = document.createElement("span");
      empty.className = "promptai-folder-empty";
      empty.textContent = t("imageNoFolders");
      folders.append(empty);
      return;
    }
    for (const item of items) {
      folders.append(
        folderButton(`▸ ${item.name}`, () => {
          subdir = item.relative;
          void load();
        }),
      );
    }
  }

  async function load() {
    const seq = ++loadSeq;
    setStatus(status, t("loading"));
    folders.innerHTML = "";
    grid.innerHTML = "";
    renderNav();
    const query = new URLSearchParams({ root, subdir });
    try {
      const [images, directories] = await Promise.all([
        api(`/images?${query.toString()}`),
        api(`/images/directories?${query.toString()}`).catch(() => ({ data: [] })),
      ]);
      if (seq !== loadSeq) return;
      renderFolders(directories.data || []);
      const items = images.data || [];
      setStatus(
        status,
        items.length ? "" : directories.data?.length ? "" : t("imageEmpty"),
      );
      for (const image of items) {
        const button = document.createElement("button");
        button.type = "button";
        button.title = image.path;
        const img = document.createElement("img");
        img.src = image.url;
        img.loading = "lazy";
        button.append(img);
        button.addEventListener("click", () => {
          callback(image);
          close();
        });
        grid.append(button);
      }
    } catch (error) {
      if (seq === loadSeq) setStatus(status, error.message, true);
    }
  }

  upload.addEventListener("change", async () => {
    const file = upload.files?.[0];
    upload.value = "";
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    setStatus(status, t("loading"));
    try {
      const result = await api("/images/upload", {
        method: "POST",
        body: form,
      });
      callback(result.image);
      close();
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  void load();
}

function setupNode(node) {
  if (node.__promptAiSetup) return;
  node.__promptAiSetup = true;
  injectStyle();

  if (!node.color || node.color === "#171717") node.color = "#1f2a58";
  if (!node.bgcolor || node.bgcolor === "#0b0b0b") node.bgcolor = "#121a42";

  const nativeIndex = (node.widgets || []).findIndex(
    (widget) => widget.name === "text",
  );
  const nativeWidget = nativeIndex >= 0 ? node.widgets[nativeIndex] : null;
  const initialValue = nativeWidget?.value || "";

  if (typeof node.addDOMWidget !== "function") {
    // Compatibility fallback: keep the native STRING widget and add flat buttons.
    const proxy = {
      get value() {
        return nativeWidget?.value || "";
      },
      set value(next) {
        if (nativeWidget) nativeWidget.value = next;
      },
      dispatchEvent() {},
    };
    const libraryWidget = node.addWidget(
      "button",
      t("libraryButton"),
      null,
      () => void openLibraryModal(node, proxy),
    );
    const saveWidget = node.addWidget(
      "button",
      t("saveButton"),
      null,
      () => void openSaveModal(node),
    );
    const siteWidget = node.addWidget(
      "button",
      t("openSite"),
      null,
      () => openSite(),
    );
    const clearWidget = node.addWidget("button", t("clear"), null, () => {
      proxy.value = "";
      node.setDirtyCanvas?.(true, true);
    });
    node.__promptAiRefreshLocale = () => {
      for (const [widget, key] of [
        [libraryWidget, "libraryButton"],
        [saveWidget, "saveButton"],
        [siteWidget, "openSite"],
        [clearWidget, "clear"],
      ]) {
        if (!widget) continue;
        widget.name = t(key);
        widget.label = t(key);
      }
      node.setDirtyCanvas?.(true, true);
    };
    return;
  }

  if (nativeIndex >= 0) node.widgets.splice(nativeIndex, 1);

  const container = div("promptai-widget");
  const toolbar = div("promptai-toolbar");

  const selectButton = iconButton(
    t("libraryButton"),
    "",
    "promptai-btn promptai-btn-primary",
    BRAND_ICON,
  );
  const saveButton = iconButton(
    t("saveButton"),
    "↓",
    "promptai-btn promptai-btn-ghost",
  );
  const siteButton = iconButton(
    "",
    "",
    "promptai-btn promptai-btn-ghost promptai-site",
    BRAND_ICON,
  );
  siteButton.title = t("openSite");
  siteButton.setAttribute("aria-label", t("openSite"));
  const clearButton = makeButton(
    "×",
    "promptai-btn promptai-btn-ghost promptai-clear",
  );
  clearButton.title = t("clear");
  clearButton.setAttribute("aria-label", t("clear"));
  toolbar.append(selectButton, saveButton, siteButton, clearButton);

  const refreshLocale = () => {
    for (const [button, key] of [
      [selectButton, "libraryButton"],
      [saveButton, "saveButton"],
    ]) {
      const label = button.lastElementChild;
      if (label) label.textContent = t(key);
    }
    siteButton.title = t("openSite");
    siteButton.setAttribute("aria-label", t("openSite"));
    clearButton.title = t("clear");
    clearButton.setAttribute("aria-label", t("clear"));
  };
  node.__promptAiRefreshLocale = refreshLocale;

  const textareaElement = textarea(initialValue, 7);
  textareaElement.className = "promptai-textarea";
  container.append(toolbar, textareaElement);

  const widget = node.addDOMWidget("text", "text", container, {
    getValue: () => textareaElement.value,
    setValue: (value) => {
      textareaElement.value = value ?? "";
    },
    getMinHeight: () => 140,
    getHeight: () =>
      Math.max(150, (Array.isArray(node.size) ? node.size[1] : 320) - 64),
  });
  widget.serialize = true;
  widget.value = initialValue;

  node.__promptAiTextarea = textareaElement;
  node.__promptAiWidget = widget;

  const syncValue = () => {
    widget.value = textareaElement.value;
    node.setDirtyCanvas?.(true, true);
  };
  textareaElement.addEventListener("input", syncValue);
  textareaElement.addEventListener("change", syncValue);

  selectButton.addEventListener(
    "click",
    () => void openLibraryModal(node, textareaElement),
  );
  saveButton.addEventListener("click", () => void openSaveModal(node));
  siteButton.addEventListener("click", () => openSite());
  clearButton.addEventListener("click", () => {
    textareaElement.value = "";
    syncValue();
  });

  const originalConfigure = node.onConfigure;
  node.onConfigure = function (...args) {
    const result = originalConfigure?.apply(this, args);
    setTimeout(() => {
      if (
        widget &&
        typeof widget.value === "string" &&
        !textareaElement.value
      ) {
        textareaElement.value = widget.value;
      }
    }, 0);
    return result;
  };

  const size = node.computeSize?.() || [420, 320];
  node.setSize?.([Math.max(size[0], 420), Math.max(size[1], 320)]);
}

void loadSiteBase();

app.registerExtension({
  name: "PromptAIArt.Selector",
  async nodeCreated(node) {
    if (node.comfyClass === NODE_CLASS || node.type === NODE_CLASS)
      setupNode(node);
  },
});
