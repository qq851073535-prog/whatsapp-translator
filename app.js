const sourceText = document.getElementById("sourceText");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const pasteBtn = document.getElementById("pasteBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const resultBox = document.getElementById("result");
const originalBox = document.getElementById("original");
const statusBox = document.getElementById("status");

const SETTINGS_KEY = "wa-translator-settings-v2";
let translatedText = "";

function setStatus(message) { statusBox.textContent = message; }
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify({ targetLang: targetLang.value })); } catch {}
}
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    if (saved.targetLang && [...targetLang.options].some(option => option.value === saved.targetLang)) {
      targetLang.value = saved.targetLang;
    } else {
      targetLang.value = "zh-CN";
    }
  } catch { targetLang.value = "zh-CN"; }
}

loadSettings();
targetLang.addEventListener("change", saveSettings);

pasteBtn.addEventListener("click", async () => {
  try {
    if (!navigator.clipboard?.readText) throw new Error("clipboard");
    const text = await navigator.clipboard.readText();
    if (!text) { setStatus("剪貼簿目前沒有文字。"); return; }
    sourceText.value = text;
    sourceText.focus();
    setStatus("已貼上剪貼簿文字。");
  } catch {
    sourceText.focus();
    setStatus("瀏覽器未授權讀取剪貼簿，請長按輸入框並選擇「貼上」。");
  }
});

clearBtn.addEventListener("click", () => {
  sourceText.value = "";
  translatedText = "";
  originalBox.textContent = "原文會保留在這裡。";
  resultBox.textContent = "譯文會顯示在原文下方。";
  resultBox.classList.add("empty");
  copyBtn.disabled = true;
  setStatus("已清除內容。");
  sourceText.focus();
});

translateBtn.addEventListener("click", async () => {
  const text = sourceText.value.trim();
  if (!text) { setStatus("請先貼上要翻譯的訊息。"); sourceText.focus(); return; }
  if (text.length > 4500) { setStatus("文字太長，請分段翻譯（每次最多約 4,500 字元）。"); return; }

  translateBtn.disabled = true;
  translateBtn.textContent = "翻譯中…";
  copyBtn.disabled = true;
  originalBox.textContent = text;
  resultBox.textContent = "正在取得翻譯…";
  resultBox.classList.add("empty");
  setStatus("正在連線翻譯服務，請稍候…");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const params = new URLSearchParams({ q: text, langpair: `autodetect|${targetLang.value}` });
    const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`, { signal: controller.signal });
    if (!response.ok) throw new Error(`翻譯服務回應異常（${response.status}）。`);
    const data = await response.json();
    if (data.responseStatus !== 200 || !data.responseData?.translatedText) {
      throw new Error(data.responseDetails || "翻譯服務暫時無法處理這段文字。");
    }
    translatedText = decodeHtml(data.responseData.translatedText);
    resultBox.textContent = translatedText;
    resultBox.classList.remove("empty");
    copyBtn.disabled = false;
    setStatus("翻譯完成。原文已保留，譯文顯示於下方。");
  } catch (error) {
    translatedText = "";
    resultBox.textContent = error.name === "AbortError"
      ? "連線逾時，請檢查網路後再試。"
      : "目前無法取得翻譯。請稍後再試；免費翻譯服務可能有流量限制。";
    resultBox.classList.add("empty");
    setStatus(error.message || "翻譯服務連線失敗。");
  } finally {
    clearTimeout(timeout);
    translateBtn.disabled = false;
    translateBtn.innerHTML = '立即翻譯 <span aria-hidden="true">↗</span>';
  }
});

copyBtn.addEventListener("click", async () => {
  if (!translatedText) return;
  try {
    await navigator.clipboard.writeText(translatedText);
    setStatus("譯文已複製，可以貼回 WhatsApp。");
  } catch {
    setStatus("無法自動複製，請長按譯文並選擇複製。");
  }
});

function decodeHtml(value) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
