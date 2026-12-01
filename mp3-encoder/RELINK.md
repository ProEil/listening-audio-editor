# 建置、替換及重組 · Build, replacement and relinking

V4.0 發佈候選版 · V4.0 Release Candidate

## 繁體中文（香港）

### 1. 取得同版本材料

請在自己管理的副本中操作。待公開分發獲批准後，計劃在 GitHub Pages 的同一版本路徑直接提供下表所列材料、[正式編碼器及鎖定雜湊](./README.md)、[對應原始碼](./lamejs-1.2.7-proeil-fft-source.tar.gz)、[第三方通知](../THIRD-PARTY-NOTICES.md)、[GNU LGPL v3.0](./LGPL-3.0.txt)、[GNU GPL v3.0](./GPL-3.0.txt)及[上游通知](./UPSTREAM-LICENSE.txt)。表內連結可按同版相對路徑逐一下載，原始碼及必要重組材料擬提供等效、無登入及無額外收費的取用方式。各版本的原始碼和重組材料應按適用條款維持可取得。正式網站的實際服務及交付方式留待驗收。

保留表中路徑結構。可讀的應用程式碼位於 `index.html` 及 `i18n.js`。兩份指南及各自的圖像屬選用說明資源，如要保留說明功能，須一併保存各指南所引用的圖像路徑。另保留本頁連結所列的授權、通知、來源及指引，方便核對。計劃提供網上產品，沒有公眾產品 ZIP；可直接取得重組所需檔案。

### 2. 建置及核對

在獨立工作目錄解開來源包，進入 `source-review` 根目錄。已驗證的環境使用 Node.js **24.22.3**、pnpm **8.15.9**、Vite **4.4.11**、Rollup **3.29.4**，依賴以 `pnpm-lock.yaml` 為準，保留開發依賴。在連網時從官方 npm registry 取得固定版本的 pnpm 並核對版本 metadata 的 integrity，再以共用的 store 路徑預取鎖定依賴。之後可在同一目錄離線安裝及執行建置。指令見下方共同區塊。

C2.3 使用固定依賴及 `build-isolated.mjs` 重建，不須執行歷史 FFT 比對或取得舊封存檔。原樣重建的 `dist/lamejs.iife.js` 應與 [README 的正式雜湊](./README.md)及包內 `IIFE-SHA256.txt` 一致；自訂程式碼會產生自己的雜湊。技術不符時先檢查鎖定依賴、建置指令和產物路徑。包內 `FFT-PROVENANCE.md` 記錄詳細操作。

### 3. 替換及執行

1. 按表取得材料，保持相對路徑。先保存原版編碼器，再把自己的相容 IIFE 放在副本的 `mp3-encoder/lamejs.iife.js`。
2. 編碼器須提供 `globalThis.lamejs.Mp3Encoder(channels, sampleRate, kbps)`，以及實例的 `encodeBuffer()` 和 `flush()`。現行應用傳入單聲道、44.1 kHz PCM，可選 96／128／192 kbps。
3. 在 Windows Chrome 或 Edge 開啟自管副本的 `index.html`，或由自管靜態網站的同一版本子路徑開啟。以短合成錄音核對 MP3 匯出及播放，亦可核對取消及 WAV。沿用現有 CSP；外置 IIFE 使用相對路徑且沒有 SRI 鎖，替換該檔案本身毋須改動入口或 CSP。正式雜湊屬原版核對用途。

### 4. 適用權利

採用 LGPLv3 §4(d)(0) 配合 GPLv3 §6(d) 作為擬議交付路線。[ProEil 教育使用授權](../LICENSE.md)第 7 條保留適用的第三方權利，包括修改、替換、重組及使用修改版，以及為相關修改而進行必要逆向工程和除錯。適用授權要求的範圍內，可取得及修改必要應用程式材料。第三方元件適用各自的授權與通知。歷史移植分發權利和最終交付範圍仍待覆核，現階段沒有公開分發批准。

## English (UK)

### 1. Obtain materials for the same version

Work in a copy you control. Once public distribution is approved, the plan is to provide the files below at the same versioned GitHub Pages path, together with the [encoder and locked hashes](./README.md), [corresponding source](./lamejs-1.2.7-proeil-fft-source.tar.gz), [third-party notices](../THIRD-PARTY-NOTICES.md), [GNU LGPL v3.0](./LGPL-3.0.txt), [GNU GPL v3.0](./GPL-3.0.txt) and [upstream notice](./UPSTREAM-LICENSE.txt). The links use relative paths to files for that version. The plan is to offer equivalent access to the source and required relinking materials without a sign-in or extra charge and to keep materials for each version available as required by the applicable terms. Delivery on the live site remains to be verified.

Keep the directory structure shown below. The readable application code is in `index.html` and `i18n.js`. The two guides and their images are optional help resources. To keep the help pages working, preserve the image paths referenced by each guide. Keep the licences, notices, source and instructions linked here for reference. The product is planned as a web app. The required relinking files can be obtained directly without a public product ZIP.

### 2. Build and verify

Extract the source archive in a separate working directory and enter its `source-review` root. The verified environment uses Node.js **24.22.3**, pnpm **8.15.9**, Vite **4.4.11** and Rollup **3.29.4**, with dependencies pinned in `pnpm-lock.yaml`. Include development dependencies. While connected, obtain the pinned pnpm from the official npm registry, check the integrity value in its version metadata and fetch the locked dependencies into a store. Then install and build offline from the same directory. Both stages must use the same store path. The shared commands are below.

C2.3 rebuilt using the pinned dependencies and `build-isolated.mjs`. The build requires neither the historical FFT comparison nor the old archives. An unmodified rebuild of `dist/lamejs.iife.js` should match the [official hash in the README](./README.md) and the archive’s `IIFE-SHA256.txt`. A modified build has its own hash. If an unmodified build differs, check the locked dependencies, build command and output path. See `FFT-PROVENANCE.md` inside the archive for details.

### 3. Replace and run

1. Obtain the files below and preserve their relative paths. Keep a copy of the original encoder, then place your compatible IIFE at `mp3-encoder/lamejs.iife.js` inside your copy.
2. The encoder must provide `globalThis.lamejs.Mp3Encoder(channels, sampleRate, kbps)`, with `encodeBuffer()` and `flush()` on the instance. The current application supplies mono 44.1 kHz PCM and offers 96, 128 and 192 kbps.
3. Open your copy of `index.html` in Windows Chrome or Edge, or serve it at a versioned path on a static site you control. Use a short synthetic project to check MP3 export and playback, and optionally cancellation and WAV. Keep the existing CSP. The separate IIFE uses a relative path and has no SRI pin, so replacing that file alone does not require changes to the entry page or CSP. The published hash identifies the original supplied build.

### 4. Applicable rights

The proposed delivery route is LGPLv3 §4(d)(0) with GPLv3 §6(d). Section 7 of the [ProEil Educational Use License](../LICENSE.md) preserves the applicable third-party rights, including modifying, replacing, relinking and using a modified version, and reverse engineering as needed to debug the relevant changes. Users may obtain and modify the necessary application materials to the extent required by the applicable licences. Third-party components remain subject to their own licences and notices. Distribution rights for historical ports and the final scope of delivery remain under review. Public distribution has yet to be approved.

## 應用程式檔案 · Application files

| 相對位置 · Relative path | 用途 · Purpose |
| --- | --- |
| [index.html](../index.html) | 可讀應用程式入口 · Readable application entry |
| [i18n.js](../i18n.js) | 雙語介面程式 · Bilingual interface code |
| [logo.svg](../logo.svg) | 同源品牌素材 · Same-origin brand asset |
| [mp3-encoder/lamejs.iife.js](./lamejs.iife.js) | 供核對及替換的編碼器 · Encoder for verification and replacement |
| [user-guide.html](../user-guide.html) · [user-guide-en.html](../user-guide-en.html) | 選用說明及圖像連結 · Optional help and image references |

## 共同 PowerShell 指令 · Shared PowerShell commands

先進入解開後的 `source-review` 根目錄。Run these commands from the extracted `source-review` root.

```powershell
# 連網時預取 / Fetch while connected
$encoderStore = Join-Path (Get-Location) '.pnpm-store'
pnpm fetch --frozen-lockfile --ignore-scripts --store-dir "$encoderStore"

# 離線安裝及建置 / Install and build offline
pnpm install --offline --frozen-lockfile --ignore-scripts --store-dir "$encoderStore"
node build-isolated.mjs
Get-FileHash -Algorithm SHA256 -LiteralPath 'dist/lamejs.iife.js'
```
