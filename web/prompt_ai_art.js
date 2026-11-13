import { app } from "../../scripts/app.js";

const API = "/prompt_ai_art/api";
const NODE_CLASS = "PromptAIArtSelector";

const STRINGS = {
  zh: {
    select: "选择",
    save: "保存",
    clear: "清除",
    settings: "设置",
    overwrite: "覆盖",
    append: "追加",
    library: "提示词库",
    shared: "共享库",
    mine: "我的词库",
    local: "本地库",
    images: "图片",
    search: "搜索标题、提示词或标签…",
    insert: "插入",
    edit: "编辑",
    delete: "删除",
    empty: "没有词条",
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
    needKey: "请先在设置中绑定 API Key，或改存本地。",
    cloudFailed: "云端保存失败，可转存本地。",
    saved: "已保存",
    deleted: "已删除",
    confirmDelete: "确认删除这条本地词条？",
    settingsTitle: "Prompt-AI.ART 设置",
    apiBase: "API 地址",
    webBase: "站点地址",
    apiKey: "API Key",
    keySaved: "已保存（留空保留）",
    noKey: "未绑定",
    test: "测试连接",
    saveSettings: "保存设置",
    clearKey: "清除 Key",
    connected: "连接成功",
    keyNotice: "Key 保存在 ComfyUI 主机文件中（0600），前端 JS 不会读取。",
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
  },
  en: {
    select: "Select",
    save: "Save",
    clear: "Clear",
    settings: "Settings",
    overwrite: "Overwrite",
    append: "Append",
    library: "Prompt library",
    shared: "Shared",
    mine: "My library",
    local: "Local",
    images: "Images",
    search: "Search title, prompt or tags…",
    insert: "Insert",
    edit: "Edit",
    delete: "Delete",
    empty: "No prompts",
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
    deleted: "Deleted",
    confirmDelete: "Delete this local prompt?",
    settingsTitle: "Prompt-AI.ART settings",
    apiBase: "API base",
    webBase: "Web base",
    apiKey: "API key",
    keySaved: "Saved (leave blank to keep)",
    noKey: "Not bound",
    test: "Test connection",
    saveSettings: "Save settings",
    clearKey: "Clear key",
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
    overlay.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (event) => {
    if (event.key === "Escape") close();
  };
  closeButton.addEventListener("click", close);
  overlay.addEventListener("mousedown", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", onKey);

  return { overlay, panel, body, close };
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

function insertText(node, text, textareaElement) {
  const mode = node.properties?.promptAiMode || "overwrite";
  const current = textareaElement.value.trim();
  textareaElement.value =
    mode === "append" && current ? `${current}, ${text}` : text;
  textareaElement.dispatchEvent(new Event("input", { bubbles: true }));
}

async function openLibraryModal(node, textareaElement) {
  const { body, close } = createOverlay(t("library"));
  const tabs = document.createElement("div");
  tabs.className = "promptai-tabs";
  const controls = document.createElement("div");
  controls.className = "promptai-row";
  const search = input("");
  search.placeholder = t("search");
  search.className = "promptai-search";
  controls.append(search);
  const nsfwLabel = document.createElement("label");
  nsfwLabel.className = "promptai-check";
  const nsfwCheck = document.createElement("input");
  nsfwCheck.type = "checkbox";
  const nsfwText = document.createElement("span");
  nsfwText.textContent = t("showNsfw");
  nsfwLabel.append(nsfwCheck, nsfwText);
  const status = document.createElement("p");
  status.className = "promptai-status";
  const list = document.createElement("div");
  list.className = "promptai-list";
  body.append(tabs, controls, nsfwLabel, status, list);

  let scope = "shared";
  let timer = 0;
  const scopes = [
    ["shared", t("shared")],
    ["mine", t("mine")],
    ["local", t("local")],
  ];

  for (const [key, label] of scopes) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "promptai-tab";
    button.textContent = label;
    button.dataset.scope = key;
    if (key === scope) button.classList.add("active");
    button.addEventListener("click", () => {
      scope = key;
      for (const child of tabs.children)
        child.classList.toggle("active", child.dataset.scope === key);
      nsfwLabel.style.display = key === "local" ? "flex" : "none";
      void load();
    });
    tabs.append(button);
  }
  nsfwLabel.style.display = "none";

  async function load() {
    setStatus(status, t("loading"));
    list.innerHTML = "";
    try {
      const query = new URLSearchParams();
      if (search.value.trim()) query.set("q", search.value.trim());
      if (scope === "local" && nsfwCheck.checked) query.set("nsfw", "true");
      if (scope !== "local")
        query.set("scope", scope === "shared" ? "public" : "mine");
      const data = await api(
        scope === "local"
          ? `/local/prompts?${query.toString()}`
          : `/cloud/prompts?${query.toString()}`,
      );
      setStatus(status, "");
      if (!data.data?.length) {
        setStatus(status, t("empty"));
        return;
      }

      for (const prompt of data.data) {
        const row = document.createElement("div");
        row.className = "promptai-item";
        const preview =
          prompt.preview ||
          (prompt.previewPath ? imageUrl(prompt.previewPath) : null) ||
          (prompt.media && prompt.media[0]?.url);
        if (preview) {
          const img = document.createElement("img");
          img.src = preview;
          img.loading = "lazy";
          row.append(img);
        }
        const info = document.createElement("div");
        info.className = "promptai-item-info";
        const title = document.createElement("strong");
        title.textContent =
          prompt.title || prompt.promptZh || prompt.promptEn || "Untitled";
        info.append(title);
        if (prompt.status) {
          const badge = document.createElement("span");
          badge.className = `promptai-badge ${prompt.status}`;
          badge.textContent = statusLabel(prompt);
          info.append(badge);
        }
        const text = document.createElement("p");
        text.textContent = (prompt.promptZh || prompt.promptEn || "").slice(
          0,
          100,
        );
        info.append(text);
        if (prompt.tags?.length) {
          const tags = document.createElement("small");
          tags.textContent = prompt.tags
            .map(
              (tag) =>
                `#${typeof tag === "string" ? tag : tag.nameZh || tag.nameEn}`,
            )
            .join(" ");
          info.append(tags);
        }
        row.append(info);

        const actions = document.createElement("div");
        actions.className = "promptai-item-actions";
        const insert = document.createElement("button");
        insert.type = "button";
        insert.className = "promptai-primary";
        insert.textContent = t("insert");
        insert.addEventListener("click", () => {
          insertText(
            node,
            prompt.promptEn || prompt.promptZh || "",
            textareaElement,
          );
          close();
        });
        actions.append(insert);

        if (scope === "local") {
          const edit = document.createElement("button");
          edit.type = "button";
          edit.textContent = t("edit");
          edit.addEventListener("click", () => {
            close();
            void openSaveModal(node, prompt);
          });
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "promptai-danger";
          remove.textContent = t("delete");
          remove.addEventListener("click", async () => {
            if (!confirm(t("confirmDelete"))) return;
            try {
              await api(`/local/prompts/${prompt.id}`, { method: "DELETE" });
              toast(t("deleted"));
              await load();
            } catch (error) {
              toast(error.message, true);
            }
          });
          actions.append(edit, remove);
        }

        row.append(actions);
        list.append(row);
      }
    } catch (error) {
      const message = error.message || t("error");
      setStatus(status, message, true);
      if (message.includes("API Key") || message.includes("API key")) {
        const settingsButton = document.createElement("button");
        settingsButton.type = "button";
        settingsButton.textContent = t("settings");
        settingsButton.className = "promptai-primary";
        settingsButton.addEventListener("click", () => openSettingsModal());
        status.append(settingsButton);
      }
    }
  }

  search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => void load(), 300);
  });
  nsfwCheck.addEventListener("change", () => void load());

  await load();
}

async function openSaveModal(node, localPrompt = null) {
  const settings = await api("/settings").catch(() => ({
    hasApiKey: false,
    apiKeyMasked: null,
  }));
  const { body, close } = createOverlay(
    t(localPrompt ? "localEdit" : "saveTitle"),
  );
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
  const preview = document.createElement("div");
  preview.className = "promptai-preview";
  const previewImage = document.createElement("img");
  const previewText = document.createElement("span");
  previewText.textContent = imagePath ? imagePath : t("noPreview");
  if (imagePath) previewImage.src = imageUrl(imagePath);
  preview.append(previewImage, previewText);
  previewImage.style.display = imagePath ? "block" : "none";

  const pickImage = document.createElement("button");
  pickImage.type = "button";
  pickImage.textContent = t("images");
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
  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "promptai-primary";
  saveButton.textContent = t("save");

  const fallback = document.createElement("button");
  fallback.type = "button";
  fallback.className = "promptai-secondary";
  fallback.textContent = t("saveLocal");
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
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  const grid = document.createElement("div");
  grid.className = "promptai-form-grid";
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
    notice.className = "promptai-status";
    notice.textContent = t("needKey");
    body.append(notice);
  }
}

function openSettingsModal() {
  const { body, close } = createOverlay(t("settingsTitle"));
  const apiBase = input("");
  const webBase = input("");
  const apiKey = input("", "password");
  const status = document.createElement("p");
  status.className = "promptai-status";
  const save = document.createElement("button");
  save.type = "button";
  save.className = "promptai-primary";
  save.textContent = t("saveSettings");
  const test = document.createElement("button");
  test.type = "button";
  test.className = "promptai-secondary";
  test.textContent = t("test");
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "promptai-danger";
  clear.textContent = t("clearKey");
  const notice = document.createElement("p");
  notice.className = "promptai-status";
  notice.textContent = t("keyNotice");

  const actions = document.createElement("div");
  actions.className = "promptai-row";
  actions.append(save, test, clear);
  body.append(
    field(t("apiBase"), apiBase),
    field(t("webBase"), webBase),
    field(t("apiKey"), apiKey),
    notice,
    actions,
    status,
  );

  async function load() {
    try {
      const settings = await api("/settings");
      apiBase.value = settings.apiBase;
      webBase.value = settings.webBase;
      apiKey.value = "";
      apiKey.placeholder = settings.hasApiKey
        ? `${t("keySaved")} ${settings.apiKeyMasked || ""}`
        : t("noKey");
    } catch (error) {
      setStatus(status, error.message, true);
    }
  }

  save.addEventListener("click", async () => {
    try {
      const payload = {
        apiBase: apiBase.value.trim(),
        webBase: webBase.value.trim(),
      };
      if (apiKey.value.trim()) payload.apiKey = apiKey.value.trim();
      await api("/settings", { method: "POST", body: JSON.stringify(payload) });
      toast(t("saved"));
      await load();
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  test.addEventListener("click", async () => {
    setStatus(status, t("loading"));
    try {
      const result = await api("/settings/test", { method: "POST" });
      setStatus(status, `${t("connected")} @${result.user?.username || "?"}`);
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  clear.addEventListener("click", async () => {
    try {
      await api("/settings", {
        method: "POST",
        body: JSON.stringify({ clearApiKey: true }),
      });
      toast(t("saved"));
      await load();
    } catch (error) {
      setStatus(status, error.message, true);
    }
  });

  void load();
}

function openImagePicker(callback) {
  const { overlay, body, close } = createOverlay(
    t("imagesTitle"),
    "promptai-overlay-top",
  );
  const tabs = document.createElement("div");
  tabs.className = "promptai-tabs";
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
  const grid = document.createElement("div");
  grid.className = "promptai-image-grid";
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
      t("select"),
      null,
      () => void openLibraryModal(node, proxy),
    );
    node.addWidget("button", t("save"), null, () => void openSaveModal(node));
    node.addWidget("button", t("clear"), null, () => {
      proxy.value = "";
      node.setDirtyCanvas?.(true, true);
    });
    node.addWidget("button", t("settings"), null, () => openSettingsModal());
    return;
  }

  if (nativeIndex >= 0) node.widgets.splice(nativeIndex, 1);

  const container = document.createElement("div");
  container.className = "promptai-widget";
  const toolbar = document.createElement("div");
  toolbar.className = "promptai-toolbar";

  const selectButton = document.createElement("button");
  selectButton.type = "button";
  selectButton.className = "promptai-primary";
  selectButton.textContent = t("select");
  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "promptai-secondary";
  saveButton.textContent = t("save");
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "promptai-secondary";
  clearButton.textContent = t("clear");
  const settingsButton = document.createElement("button");
  settingsButton.type = "button";
  settingsButton.className = "promptai-icon";
  settingsButton.textContent = "⚙";
  settingsButton.title = t("settings");
  const mode = document.createElement("select");
  mode.className = "promptai-mode";
  for (const [value, label] of [
    ["overwrite", t("overwrite")],
    ["append", t("append")],
  ]) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    mode.append(option);
  }
  mode.value = node.properties?.promptAiMode || "overwrite";
  mode.addEventListener("change", () => {
    node.properties = node.properties || {};
    node.properties.promptAiMode = mode.value;
    node.setDirtyCanvas?.(true, true);
  });

  toolbar.append(selectButton, saveButton, clearButton, mode, settingsButton);
  const textareaElement = textarea(initialValue, 7);
  textareaElement.className = "promptai-textarea";
  container.append(toolbar, textareaElement);

  let widget;
  if (typeof node.addDOMWidget === "function") {
    widget = node.addDOMWidget("text", "text", container, {
      getValue: () => textareaElement.value,
      setValue: (value) => {
        textareaElement.value = value ?? "";
        if (widget) widget.value = textareaElement.value;
      },
      getMinHeight: () => 190,
      getHeight: () => 210,
    });
    widget.serialize = true;
    widget.value = initialValue;
  }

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
  settingsButton.addEventListener("click", () => openSettingsModal());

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

  const size = node.computeSize?.() || [380, 280];
  node.setSize?.([Math.max(size[0], 380), Math.max(size[1], 280)]);
}

app.registerExtension({
  name: "PromptAIArt.Selector",
  async nodeCreated(node) {
    if (node.comfyClass === NODE_CLASS || node.type === NODE_CLASS)
      setupNode(node);
  },
});
