import { app } from "../../scripts/app.js";

const API = "/prompt_ai_art/api";
const NODE_CLASS = "PromptAIArtSelector";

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
    saveTitle: "保存提示词",
    title: "标题",
    promptZh: "中文提示词",
    promptEn: "English prompt",
    negative: "反向提示词",
    tags: "标签（逗号分隔）",
    nsfw: "NSFW 等级",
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
    settingsDesc: "配置云端连接与 API Key 绑定",
    apiBase: "API 地址",
    webBase: "站点地址",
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
    detailTitle: "提示词详情",
    author: "作者",
    copy: "复制",
    copied: "已复制",
    overwriteWrite: "覆盖写入",
    appendWrite: "追加写入",
    source: "来源",
    openSource: "打开来源",
    noPrompt: "没有提示词内容",
    localBadge: "本地",
    settingsHint: "设置会立即保存在本机，不会写入工作流。",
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
    saveTitle: "Save prompt",
    title: "Title",
    promptZh: "Chinese prompt",
    promptEn: "English prompt",
    negative: "Negative prompt",
    tags: "Tags (comma separated)",
    nsfw: "NSFW level",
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
    settingsDesc: "Configure the cloud connection and API key binding",
    apiBase: "API base",
    webBase: "Web base",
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
    detailTitle: "Prompt details",
    author: "Author",
    copy: "Copy",
    copied: "Copied",
    overwriteWrite: "Overwrite",
    appendWrite: "Append",
    source: "Source",
    openSource: "Open source",
    noPrompt: "No prompt text",
    localBadge: "Local",
    settingsHint: "Settings are stored on this machine, not in the workflow.",
    goSettings: "Open settings",
    viewMode: "View",
    items: "items",
  },
};

function detectLocale() {
  let value = "";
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
  if (!value)
    value = localStorage.getItem("Comfy.Locale") || navigator.language || "en";
  return String(value).toLowerCase().startsWith("zh") ? "zh" : "en";
}

const LOCALE = detectLocale();
const t = (key) => STRINGS[LOCALE][key] || STRINGS.en[key] || key;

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

function iconButton(label, icon, className = "promptai-secondary") {
  const element = makeButton("", className);
  const iconElement = document.createElement("span");
  iconElement.className = "promptai-btn-icon";
  iconElement.textContent = icon;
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
  overlay.addEventListener("mousedown", (event) => {
    if (event.target === overlay) close();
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
  return (prompt.promptEn || prompt.promptZh || "").trim();
}

function promptPreview(prompt) {
  const media = prompt.media?.[0];
  const variants = media?.variants || {};
  return (
    prompt.preview ||
    (prompt.previewPath ? imageUrl(prompt.previewPath) : null) ||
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

function createSettingsPanel(onChanged) {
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

  const apiBase = input("");
  const webBase = input("");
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

  card.append(
    heading,
    description,
    boundRow,
    field(t("apiBase"), apiBase),
    field(t("webBase"), webBase),
    field(t("apiKey"), apiKey),
    actions,
    status,
    notice,
  );
  root.append(card);

  async function load() {
    try {
      const settings = await api("/settings");
      apiBase.value = settings.apiBase;
      webBase.value = settings.webBase;
      apiKey.value = "";
      apiKey.placeholder = settings.hasApiKey
        ? `${t("keySaved")} ${settings.apiKeyMasked || ""}`
        : t("noKey");
      badge.textContent = settings.hasApiKey
        ? `${t("bound")}${settings.apiKeyMasked ? ` · ${settings.apiKeyMasked}` : ""}`
        : t("noKey");
      badge.className = `promptai-badge ${settings.hasApiKey ? "public" : "muted"}`;
      unbind.disabled = !settings.hasApiKey;
    } catch (error) {
      setStatus(status, error.message, true);
    }
  }

  save.addEventListener("click", async () => {
    save.disabled = true;
    setStatus(status, t("loading"));
    try {
      const payload = {
        apiBase: apiBase.value.trim(),
        webBase: webBase.value.trim(),
      };
      if (apiKey.value.trim()) payload.apiKey = apiKey.value.trim();
      await api("/settings", { method: "POST", body: JSON.stringify(payload) });
      toast(t("settingsSaved"));
      await load();
      onChanged?.();
    } catch (error) {
      setStatus(status, error.message, true);
    } finally {
      save.disabled = false;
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
      test.disabled = false;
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
      unbind.disabled = false;
    }
  });

  return { element: root, load };
}

async function openLibraryModal(node, textareaElement) {
  const { body, close } = createOverlay(t("library"), "promptai-overlay-library");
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
  const scopeTitle = document.createElement("h2");
  const scopeDescription = document.createElement("p");
  scopeDescription.className = "promptai-muted";
  titleWrap.append(scopeTitle, scopeDescription);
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
  searchRow.append(search, viewToggle);

  const tagBar = div("promptai-tag-bar");
  const filterRow = div("promptai-filter-row");
  const nsfwLabel = document.createElement("label");
  nsfwLabel.className = "promptai-check";
  const nsfwCheck = document.createElement("input");
  nsfwCheck.type = "checkbox";
  const nsfwText = document.createElement("span");
  nsfwText.textContent = t("showNsfw");
  nsfwLabel.append(nsfwCheck, nsfwText);

  const status = document.createElement("p");
  status.className = "promptai-status";
  const list = div("promptai-list");
  const track = div("promptai-track grid");
  list.append(track);

  libraryView.append(
    headingRow,
    searchRow,
    tagBar,
    filterRow,
    status,
    list,
  );
  filterRow.append(nsfwLabel);

  const settingsPanel = createSettingsPanel(() => {
    if (scope !== "settings") void load();
    void loadTags();
  });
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
    nsfwLabel.style.display = next === "local" ? "flex" : "none";
    selectedTags.clear();
    renderTagBar();
    void load();
  }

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
        chip.textContent = `#${tagText(tag)}`;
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
    if (scope === "local" && nsfwCheck.checked) query.set("nsfw", "true");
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
  nsfwCheck.addEventListener("change", () => void load());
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

  const preview = promptPreview(prompt);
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

  const title = document.createElement("h2");
  title.className = "promptai-detail-title";
  title.textContent = promptTitle(prompt);
  scroll.append(title);

  const meta = div("promptai-detail-meta");
  const author =
    prompt.author?.nickname || prompt.author?.username || "";
  if (author) {
    const authorLine = document.createElement("span");
    authorLine.className = "promptai-detail-author";
    authorLine.append(document.createTextNode(`${t("author")} `));
    const website = externalUrl(prompt.author?.website);
    if (website) {
      const link = document.createElement("a");
      link.href = website;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = author;
      authorLine.append(link);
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
  if (sourceUrl) {
    const source = div("promptai-detail-source-inline");
    const label = document.createElement("span");
    label.textContent = `${t("source")} `;
    const link = document.createElement("a");
    link.href = sourceUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = hostOf(sourceUrl) || t("openSource");
    source.append(label, link);
    meta.append(source);
  }
  if (meta.children.length) scroll.append(meta);

  if (prompt.tags?.length) {
    const tags = div("promptai-detail-tags");
    for (const tag of prompt.tags) {
      const chip = document.createElement("span");
      chip.textContent = `#${tagText(tag)}`;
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
    const copy = makeButton(t("copy"), "promptai-copy");
    copy.addEventListener("click", async () => {
      const ok = await copyText(value);
      if (!ok) return;
      copy.textContent = t("copied");
      setTimeout(() => {
        copy.textContent = t("copy");
      }, 1400);
    });
    head.append(label, copy);
    const contentBox = div("promptai-prompt-box");
    contentBox.textContent = value;
    section.append(head, contentBox);
    scroll.append(section);
  }

  addSection(t("promptZh"), prompt.promptZh || "");
  addSection(t("promptEn"), prompt.promptEn || "");
  addSection(t("negative"), prompt.negativePrompt || "");

  const text = promptBody(prompt);
  const overwrite = makeButton(t("overwriteWrite"), "promptai-primary");
  const append = makeButton(t("appendWrite"), "promptai-secondary");
  const write = (mode) => {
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
  const extraActions = div("promptai-detail-extra");

  if (options.scope === "local") {
    const edit = makeButton(t("edit"), "promptai-chip-action");
    edit.addEventListener("click", () => {
      close();
      void openSaveModal(node, prompt, () => options.onChanged?.());
    });
    const remove = makeButton(t("delete"), "promptai-danger");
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
    extraActions.append(edit, remove);
  }
  if (extraActions.children.length) actions.append(extraActions);

  info.append(scroll, actions);
  layout.append(mediaPane, info);
  body.append(layout);
}

async function openSaveModal(node, localPrompt = null, onSaved = null) {
  const settings = await api("/settings").catch(() => ({
    hasApiKey: false,
    apiKeyMasked: null,
  }));
  const { body, close } = createOverlay(
    t(localPrompt ? "localEdit" : "saveTitle"),
  );
  body.classList.add("promptai-save-body");
  const currentText = node.__promptAiTextarea?.value || "";
  const looksChinese = /[\u4e00-\u9fff]/.test(currentText);

  const title = input(localPrompt?.title || "");
  const promptZh = textarea(
    localPrompt?.promptZh || (looksChinese ? currentText : ""),
    3,
  );
  const promptEn = textarea(
    localPrompt?.promptEn || (looksChinese ? "" : currentText),
    3,
  );
  const negative = input(localPrompt?.negativePrompt || "");
  const tags = input((localPrompt?.tags || []).join(", "));
  const nsfw = document.createElement("select");
  for (const [value, label] of [
    [0, "0 · SFW"],
    [1, "1 · Suggestive"],
    [2, "2 · NSFW"],
  ]) {
    const option = document.createElement("option");
    option.value = String(value);
    option.textContent = label;
    nsfw.append(option);
  }
  nsfw.value = String(localPrompt?.nsfwLevel || 0);

  const target = document.createElement("select");
  const localOption = document.createElement("option");
  localOption.value = "local";
  localOption.textContent = t("localTarget");
  const cloudOption = document.createElement("option");
  cloudOption.value = "cloud";
  cloudOption.textContent = t("cloudTarget");
  cloudOption.disabled = !settings.hasApiKey;
  target.append(localOption, cloudOption);
  target.value = "local";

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

  const status = document.createElement("p");
  status.className = "promptai-status";
  const saveButton = makeButton(t("save"), "promptai-primary");

  const fallback = makeButton(t("saveLocal"), "promptai-secondary");
  fallback.style.display = "none";

  async function saveLocally() {
    const payload = {
      title: title.value.trim(),
      promptZh: promptZh.value.trim(),
      promptEn: promptEn.value.trim(),
      negativePrompt: negative.value.trim(),
      tags: tags.value
        .split(/[,，]/)
        .map((value) => value.trim())
        .filter(Boolean),
      nsfwLevel: Number(nsfw.value),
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
      title: title.value.trim(),
      promptZh: promptZh.value.trim(),
      promptEn: promptEn.value.trim(),
      negativePrompt: negative.value.trim(),
      tags: tags.value
        .split(/[,，]/)
        .map((value) => value.trim())
        .filter(Boolean),
      nsfwLevel: Number(nsfw.value),
      imagePath,
    };

    try {
      if (target.value === "local") {
        await saveLocally();
      } else {
        await api("/cloud/save", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      toast(t("saved"));
      close();
      onSaved?.();
    } catch (error) {
      setStatus(
        status,
        `${error.message || t("cloudFailed")} ${target.value === "cloud" ? t("cloudFailed") : ""}`,
        true,
      );
      if (target.value === "cloud") fallback.style.display = "inline-flex";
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

  const grid = div("promptai-form-grid");
  grid.append(
    field(t("title"), title),
    field(t("promptZh"), promptZh),
    field(t("promptEn"), promptEn),
    field(t("negative"), negative),
    field(t("tags"), tags),
    field(t("nsfw"), nsfw),
    field(t("target"), target),
    field(t("preview"), preview),
  );
  body.append(grid, pickImage, status, saveButton, fallback);

  if (!settings.hasApiKey) {
    const notice = document.createElement("p");
    notice.className = "promptai-muted";
    notice.textContent = t("needKey");
    body.append(notice);
  }
}

function openImagePicker(callback) {
  const { body, close } = createOverlay(
    t("imagesTitle"),
    "promptai-overlay-top",
  );
  const tabs = div("promptai-tabs");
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
  body.append(tabs, uploadLabel, status, grid);

  let root = "input";
  for (const name of ["input", "output", "temp"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "promptai-tab";
    button.textContent = name;
    if (name === root) button.classList.add("active");
    button.addEventListener("click", () => {
      root = name;
      for (const child of tabs.children)
        child.classList.toggle("active", child.textContent === name);
      void load();
    });
    tabs.append(button);
  }

  async function load() {
    setStatus(status, t("loading"));
    grid.innerHTML = "";
    try {
      const data = await api(`/images?root=${encodeURIComponent(root)}`);
      setStatus(status, data.data?.length ? "" : t("empty"));
      for (const image of data.data || []) {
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
      setStatus(status, error.message, true);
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

  if (!node.color) node.color = "#171717";
  if (!node.bgcolor) node.bgcolor = "#0b0b0b";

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
    node.addWidget(
      "button",
      t("libraryButton"),
      null,
      () => void openLibraryModal(node, proxy),
    );
    node.addWidget("button", t("saveButton"), null, () => void openSaveModal(node));
    node.addWidget("button", t("clear"), null, () => {
      proxy.value = "";
      node.setDirtyCanvas?.(true, true);
    });
    return;
  }

  if (nativeIndex >= 0) node.widgets.splice(nativeIndex, 1);

  const container = div("promptai-widget");
  const toolbar = div("promptai-toolbar");

  const selectButton = iconButton(
    t("libraryButton"),
    "▦",
    "promptai-btn promptai-btn-primary",
  );
  const saveButton = iconButton(
    t("saveButton"),
    "↓",
    "promptai-btn promptai-btn-ghost",
  );
  const clearButton = makeButton(
    "×",
    "promptai-btn promptai-btn-ghost promptai-clear",
  );
  clearButton.title = t("clear");
  clearButton.setAttribute("aria-label", t("clear"));
  toolbar.append(selectButton, saveButton, clearButton);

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

app.registerExtension({
  name: "PromptAIArt.Selector",
  async nodeCreated(node) {
    if (node.comfyClass === NODE_CLASS || node.type === NODE_CLASS)
      setupNode(node);
  },
});
