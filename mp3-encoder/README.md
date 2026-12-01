# MP3 編碼器、原始碼及授權 · MP3 encoder, source and licences

## 繁體中文（香港）

本機 V4.0 發佈候選版使用修改版 JavaScript MP3 編碼器，以 `@breezystack/lamejs 1.2.7` 的上游提交 `1fb0ef5fa177413107e2e107d054a9b994e3f79c` 為基準。Alex Zhukov 的 lamejs JavaScript 移植源自 Ken Händel 的 jump3r Java 移植及 LAME。ProEil 的修改紀錄日期為 2026 年 11 月 30 日，替換 FFT 頻譜分析模組，保留編碼器介面。

請從同一版本取得下方的正式編碼器與對應原始碼包。來源包包含修改後的 JavaScript、授權及版權通知、鎖定依賴、建置設定和指引。C2.3 的離線重建產物與鎖定 IIFE 逐位元組一致。具體環境、指令、應用程式材料及替換程序見下方重組指引。

上游套件聲明 LGPL-3.0。個別檔案的歷史授權通知按原樣保留。適用的第三方授權以及 ProEil 教育使用授權第 7 條保留相關修改、替換、重組和必要除錯權利。歷史移植的分發權利仍待覆核，公開分發尚未獲批准。兩個歷史封存檔只保留於本機開發庫，現行建置程序使用下方的對應原始碼包。

## English (UK)

The local V4.0 Release Candidate uses a modified JavaScript MP3 encoder based on upstream commit `1fb0ef5fa177413107e2e107d054a9b994e3f79c` of `@breezystack/lamejs 1.2.7`. Alex Zhukov’s lamejs JavaScript port derives from Ken Händel’s jump3r Java port and LAME. The ProEil modification record is dated 30 November 2026. The modification replaces the FFT spectral analysis module and retains the encoder interface.

Obtain the encoder and its corresponding source archive for the same version from the links below. The archive contains the modified JavaScript, licence and copyright notices, locked dependencies, build configuration and instructions. The C2.3 offline rebuild matched the locked IIFE byte for byte. See the relinking guide for tool versions, commands, application materials and replacement steps.

The upstream package declares LGPL-3.0. Historical file-level notices are retained in their original form. The applicable third-party licences and section 7 of the ProEil Educational Use License preserve the relevant rights to modify, replace, relink and debug. Redistribution rights for the historical ports remain under review. Public distribution is pending approval. Both historical archives are kept in the local development repository. The current build procedure uses the corresponding source archive below.

## 同版本檔案及授權 · Same-version files and licences

| 檔案 · File | SHA-256 |
| --- | --- |
| [MP3 編碼器 · MP3 encoder](./lamejs.iife.js) | `b48988dc3f1844e6c3992c05e2c7e9218baf70f5aa54dfa61576e8f2beb768c9` |
| [對應原始碼包 · Corresponding source archive](./lamejs-1.2.7-proeil-fft-source.tar.gz) | `6797094780f10a2808a88f52569ce62cfd160a60d3e65b50e306b94c59ed4492` |

- [建置、替換及重組 · Build, replacement and relinking](./RELINK.md)
- [GNU LGPL v3.0](./LGPL-3.0.txt) · [GNU GPL v3.0](./GPL-3.0.txt) · [上游通知 · Upstream notice](./UPSTREAM-LICENSE.txt)
- [第三方版權及授權聲明 · Third-party notices](../THIRD-PARTY-NOTICES.md) · [ProEil 教育使用授權 · Educational Use License](../LICENSE.md)
- [V4.0 完整性清單 · V4.0 integrity manifest](../SHA256SUMS.txt)
