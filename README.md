# WhatsApp 翻译助手 V2.0 — iPhone PWA 免费版

本版本默认翻译为**简体中文**，并保留外文原文、在原文下方显示译文。可从 Windows 电脑部署为静态网站，再通过 iPhone Safari 添加到主屏幕。

## V2.0 更新
- 默认目标语言改为简体中文。
- 自动记住上次选择的目标语言（保存在当前浏览器设备）。
- 原文与译文上下排列，翻译后原文不会消失。
- 增加清除按钮、翻译请求超时处理与更明确的状态提示。
- PWA 缓存版本升级，部署更新后会重新载入新版本。

## 支持语言
简体中文、繁體中文（台湾）、英文、日文、韩文、法文、德文、西班牙文、葡萄牙文、意大利文、泰文、越南文、印尼文、马来文、阿拉伯文、俄文、印地文、土耳其文。

## Windows 免费部署（GitHub Pages）
1. 在 https://github.com 注册并登录免费账户。
2. 新建一个 Public repository，例如 `whatsapp-translator`。
3. 解压项目 ZIP，将本文件夹中的全部文件及 `icons` 文件夹上传到 repository 根目录（不要只上传 ZIP）。
4. 打开 repository 的 Settings → Pages。
5. 在 Build and deployment 选择 `Deploy from a branch`，Branch 选 `main`、目录选 `/ (root)`，点击 Save。
6. 等待部署完成，网址通常为 `https://你的账号.github.io/whatsapp-translator/`。

## iPhone 添加到主屏幕
1. 用 iPhone 的 Safari 打开部署网址（不要使用 WhatsApp 内置浏览器）。
2. 点击分享图标。
3. 选择“添加到主屏幕”→“添加”。
4. 从主屏幕点击“WhatsApp 翻译助手”图标启动。

## 使用方法
1. 在 WhatsApp 长按外语消息 → 复制。
2. 打开翻译助手 → 点击“粘贴”；若浏览器不允许读取剪贴板，可长按输入框并选择“粘贴”。
3. 选择目标语言（默认简体中文）→“立即翻译”。
4. 原文保留在上方，译文显示在下方；点击“复制结果”后可贴回 WhatsApp。

## 翻译服务、隐私与限制
- 使用 MyMemory 公共翻译 API（`api.mymemory.translated.net`），无需 API key，但免费服务有流量／字数限制，服务可用性及自动语言检测由服务端决定。
- 翻译文本会发送到第三方翻译服务处理。不要粘贴密码、验证码、金融资料或其他敏感内容。
- 本工具不是 WhatsApp / Meta 官方产品。iOS 不允许普通第三方网页或应用直接读取 WhatsApp 私有聊天资料，或自动把译文插入 WhatsApp 原生聊天气泡；仍需用户复制／粘贴。
- GitHub Pages 的 Public repository 内容公开；不要将私人聊天内容、API 密钥或个人资料放入项目文件。
