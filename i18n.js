(() => {
  'use strict';
  const messages = {
  "library.heading": ["第三方 MP3 編碼器","Third-party MP3 encoder"],
  "library.short": ["使用修改版 @breezystack/lamejs 1.2.7。上游套件聲明採用 GNU LGPL v3.0。","Uses a modified build of @breezystack/lamejs 1.2.7. The upstream package declares GNU LGPL v3.0."],
  "library.lineage": ["程式庫源自 LAME，經 Ken Händel 的 jump3r Java 移植及 Alex Zhukov 的 lamejs JavaScript 移植。","The library is derived from LAME through Ken Händel’s jump3r Java port and Alex Zhukov’s lamejs JavaScript port."],
  "library.fft": ["ProEil 候選修改於 2026 年 11 月 30 日替換 FFT 頻譜分析模組。","The ProEil candidate modification of 30 November 2026 replaces the FFT spectral analysis module."],
  "library.copyright": ["原始碼保留的部分版權聲明","Selected copyright notices retained in the source"],
  "library.terms": ["上游個別檔案保留各自的 Library GPL 或 LGPL 通知。適用的歷史移植權利仍待覆核。","Individual upstream files retain their Library GPL or LGPL notices. Rights in the historical ports remain under review."],
  "library.notices": ["第三方版權及授權聲明","Third-party copyright and licence notices"],
  "library.relink": ["編碼器替換及重組指引","Encoder replacement and relinking instructions"],
  "term.1": [
    "音訊時間軸",
    "Timeline"
  ],
  "term.2": [
    "時間尺",
    "Time ruler"
  ],
  "term.3": [
    "播放游標",
    "Playhead"
  ],
  "term.4": [
    "游標（文字欄位）",
    "Cursor"
  ],
  "term.5": [
    "時間軸縮放",
    "Timeline zoom"
  ],
  "term.6": [
    "縮小時間軸",
    "Zoom out"
  ],
  "term.7": [
    "放大時間軸",
    "Zoom in"
  ],
  "term.8": [
    "全覽工程",
    "Fit project to view"
  ],
  "term.9": [
    "自動吸附",
    "Snapping"
  ],
  "term.10": [
    "前往播放游標",
    "Go to playhead"
  ],
  "term.11": [
    "前往指定時間",
    "Go to Time"
  ],
  "term.12": [
    "前往",
    "Go"
  ],
  "term.13": [
    "目前",
    "Current time"
  ],
  "term.14": [
    "播放",
    "Play"
  ],
  "term.15": [
    "暫停",
    "Pause"
  ],
  "term.16": [
    "停止",
    "Stop"
  ],
  "term.17": [
    "前往開首",
    "Go to start"
  ],
  "term.18": [
    "前往結尾",
    "Go to end"
  ],
  "term.19": [
    "預聽",
    "Preview"
  ],
  "term.20": [
    "試聽選取片段",
    "Preview selected clip"
  ],
  "term.21": [
    "預聽完整錄音",
    "Preview full recording"
  ],
  "term.22": [
    "匯入",
    "Import Audio"
  ],
  "term.23": [
    "附加錄音",
    "Append Recordings"
  ],
  "term.24": [
    "插入錄音",
    "Insert Recordings"
  ],
  "term.25": [
    "音訊來源",
    "Audio source"
  ],
  "term.26": [
    "原始錄音",
    "Original recording"
  ],
  "term.27": [
    "原音訊起點",
    "Source start"
  ],
  "term.28": [
    "原音訊終點",
    "Source end"
  ],
  "term.29": [
    "音訊片段",
    "Audio Clip"
  ],
  "term.30": [
    "片段名稱",
    "Clip name"
  ],
  "term.31": [
    "片段操作",
    "Clip Actions"
  ],
  "term.32": [
    "片段屬性",
    "Clip Properties"
  ],
  "term.33": [
    "波形",
    "Waveform"
  ],
  "term.34": [
    "裁剪",
    "Trim"
  ],
  "term.35": [
    "裁剪開首",
    "Trim start"
  ],
  "term.36": [
    "裁剪結尾",
    "Trim end"
  ],
  "term.37": [
    "裁剪長度",
    "Trimmed length"
  ],
  "term.38": [
    "裁剪控制點",
    "Trim handle"
  ],
  "term.39": [
    "非破壞式裁剪",
    "Non-destructive trimming"
  ],
  "term.40": [
    "在游標分割",
    "Split at Playhead"
  ],
  "term.41": [
    "前移",
    "Move earlier"
  ],
  "term.42": [
    "後移",
    "Move later"
  ],
  "term.43": [
    "複製",
    "Duplicate"
  ],
  "term.44": [
    "刪除（保留空白）",
    "Delete (keep gap)"
  ],
  "term.45": [
    "連動刪除",
    "Ripple Delete"
  ],
  "term.46": [
    "自由移動",
    "Free move"
  ],
  "term.47": [
    "智能插入移動",
    "Smart insert move"
  ],
  "term.48": [
    "插入移動",
    "Insert move"
  ],
  "term.49": [
    "原時間軸插入位置",
    "Insertion point on the original timeline"
  ],
  "term.50": [
    "片段交界",
    "Clip boundary"
  ],
  "term.51": [
    "空白處",
    "Gap"
  ],
  "term.52": [
    "順延",
    "Shift later clips"
  ],
  "term.53": [
    "重疊",
    "Overlap"
  ],
  "term.54": [
    "多重選取",
    "Multi-select"
  ],
  "term.55": [
    "框選",
    "Drag to select"
  ],
  "term.56": [
    "連續選取",
    "Contiguous selection"
  ],
  "term.57": [
    "已選取",
    "Selected"
  ],
  "term.58": [
    "批次操作",
    "Batch actions"
  ],
  "term.59": [
    "音量",
    "Volume"
  ],
  "term.60": [
    "音量百分比",
    "Volume (%)"
  ],
  "term.61": [
    "自動統一音量",
    "Normalise Volume"
  ],
  "term.62": [
    "統一所選音量",
    "Normalise Selected Clips"
  ],
  "term.63": [
    "統一全工程音量",
    "Normalise All Clips"
  ],
  "term.64": [
    "峰值空間",
    "Peak headroom"
  ],
  "term.65": [
    "削波",
    "Clipping"
  ],
  "term.66": [
    "失真",
    "Distortion"
  ],
  "term.67": [
    "音訊格式",
    "Audio format"
  ],
  "term.68": [
    "取樣率",
    "Sample rate"
  ],
  "term.69": [
    "重採樣",
    "Resampling"
  ],
  "term.70": [
    "解碼",
    "Decoding"
  ],
  "term.71": [
    "編碼",
    "Encoding"
  ],
  "term.72": [
    "編碼器",
    "Encoder"
  ],
  "term.73": [
    "位元率",
    "Bit rate"
  ],
  "term.74": [
    "MP3 音訊品質",
    "MP3 quality"
  ],
  "term.75": [
    "較小檔案",
    "Smaller file"
  ],
  "term.76": [
    "建議",
    "Recommended"
  ],
  "term.77": [
    "較高音質",
    "Higher quality"
  ],
  "term.78": [
    "匯出音訊",
    "Export Audio"
  ],
  "term.79": [
    "匯出錄音",
    "Export Audio"
  ],
  "term.80": [
    "取消 MP3 匯出",
    "Cancel MP3 Export"
  ],
  "term.81": [
    "起始延遲",
    "Start delay"
  ],
  "term.82": [
    "尾端填充",
    "End padding"
  ],
  "term.83": [
    "聆聽錄音製作助手",
    "Listening Audio Editor"
  ],
  "term.84": [
    "聆聽練習",
    "Listening practice"
  ],
  "term.85": [
    "聆聽評估",
    "Listening assessment"
  ],
  "term.86": [
    "聆聽考試",
    "Listening exam"
  ],
  "term.87": [
    "教學錄音",
    "Classroom recording"
  ],
  "term.88": [
    "錄音指示",
    "Recorded instructions"
  ],
  "term.89": [
    "結束指示",
    "Closing instructions"
  ],
  "term.90": [
    "作答時間（靜音）",
    "Answer Time (Silence)"
  ],
  "term.91": [
    "作答靜音",
    "Silent pause for answers"
  ],
  "term.92": [
    "加入靜音",
    "Insert Silence"
  ],
  "term.93": [
    "連動插入靜音",
    "Insert silence and shift later clips"
  ],
  "term.94": [
    "自動靜音",
    "Automatic silence"
  ],
  "term.95": [
    "靜音秒數",
    "Silence (seconds)"
  ],
  "term.96": [
    "快速加入靜音",
    "Quick silence controls"
  ],
  "term.97": [
    "自訂秒數",
    "Custom duration (seconds)"
  ],
  "term.98": [
    "成品",
    "Exported audio"
  ],
  "term.99": [
    "工程",
    "Project"
  ],
  "term.100": [
    "新工程",
    "New Project"
  ],
  "term.101": [
    "建立新工程",
    "Create a new project"
  ],
  "term.102": [
    "建立工程",
    "Create project"
  ],
  "term.103": [
    "未命名工程",
    "Untitled Project"
  ],
  "term.104": [
    "未命名錄音",
    "Untitled recording"
  ],
  "term.105": [
    "開啟工程",
    "Open Project"
  ],
  "term.106": [
    "儲存工程",
    "Save Project"
  ],
  "term.107": [
    "工程檔案",
    "Project file"
  ],
  "term.108": [
    "工程名稱",
    "Project Name"
  ],
  "term.109": [
    "重新命名",
    "Rename"
  ],
  "term.110": [
    "重新命名工程",
    "Rename project"
  ],
  "term.111": [
    "復原",
    "Undo"
  ],
  "term.112": [
    "重做",
    "Redo"
  ],
  "term.113": [
    "尚有未儲存的修改",
    "Unsaved changes"
  ],
  "term.114": [
    "儲存工程後繼續",
    "Save project and continue"
  ],
  "term.115": [
    "不儲存",
    "Don’t save"
  ],
  "term.116": [
    "確認工程下載",
    "Confirm project download"
  ],
  "term.117": [
    "下載要求",
    "Download request"
  ],
  "term.118": [
    "目前工程版本",
    "Current project version"
  ],
  "term.119": [
    "先前工程版本",
    "Earlier project version"
  ],
  "term.120": [
    "確認修改",
    "Confirm changes"
  ],
  "term.121": [
    "下載工程",
    "Download project"
  ],
  "term.122": [
    "長度模式",
    "Length mode"
  ],
  "term.123": [
    "自動長度",
    "Automatic length"
  ],
  "term.124": [
    "固定長度",
    "Fixed Length"
  ],
  "term.125": [
    "額外末段靜音",
    "Extra silence at end"
  ],
  "term.126": [
    "固定總長度",
    "Fixed total length"
  ],
  "term.127": [
    "工程總長度",
    "Total project length"
  ],
  "term.128": [
    "最後片段結束",
    "Last clip ends at"
  ],
  "term.129": [
    "對齊工程結尾",
    "Align to Project End"
  ],
  "term.130": [
    "檔案名稱",
    "File name"
  ],
  "term.131": [
    "預計檔案名稱",
    "Expected file name"
  ],
  "term.132": [
    "預計檔案大小（估算）",
    "Estimated file size"
  ],
  "term.133": [
    "工程容量",
    "Project capacity"
  ],
  "term.134": [
    "接近上限",
    "Approaching limit"
  ],
  "term.135": [
    "已達上限",
    "Limit reached"
  ],
  "term.136": [
    "清空時間軸",
    "Clear timeline"
  ],
  "term.137": [
    "結束工作階段",
    "End Session"
  ],
  "term.138": [
    "取消等待",
    "Stop waiting"
  ],
  "term.139": [
    "確認",
    "Confirm"
  ],
  "term.140": [
    "取消",
    "Cancel"
  ],
  "term.141": [
    "關閉",
    "Close"
  ],
  "term.142": [
    "正常",
    "Within limits"
  ],
  "term.143": [
    "私隱聲明",
    "Privacy Notice"
  ],
  "term.144": [
    "私隱及安全",
    "Privacy and security"
  ],
  "term.145": [
    "本機音訊處理",
    "Local audio processing"
  ],
  "term.146": [
    "上傳錄音",
    "Upload recordings"
  ],
  "term.147": [
    "瀏覽器持久化儲存",
    "Persistent browser storage"
  ],
  "term.148": [
    "同源靜態資源",
    "Same-origin static resources"
  ],
  "term.149": [
    "資料保安",
    "Data security"
  ],
  "term.150": [
    "未經加密",
    "Unencrypted"
  ],
  "term.151": [
    "安全抹除",
    "Secure erasure"
  ],
  "term.152": [
    "未公開考試內容",
    "Unpublished exam material"
  ],
  "term.153": [
    "學生個人資料",
    "Students’ personal data"
  ],
  "term.154": [
    "校方認可的本機工具",
    "School-approved local tool"
  ],
  "term.155": [
    "教育使用授權",
    "Educational Use Licence"
  ],
  "term.156": [
    "第三方授權",
    "Third-Party Licences"
  ],
  "term.157": [
    "第三方授權聲明",
    "Third-Party Notices"
  ],
  "term.158": [
    "第三方軟件及授權",
    "Third-party software and licences"
  ],
  "term.159": [
    "對應原始碼",
    "Corresponding Source"
  ],
  "term.160": [
    "最小對應原始碼",
    "Minimal Corresponding Source"
  ],
  "term.161": [
    "對應應用程式碼",
    "Corresponding Application Code"
  ],
  "term.162": [
    "重組及替換",
    "Recombination and replacement"
  ],
  "term.163": [
    "重新連結",
    "Relinking"
  ],
  "term.164": [
    "必要逆向工程除錯",
    "Reverse engineering as necessary for debugging"
  ],
  "term.165": [
    "原始版權通知",
    "Original copyright notices"
  ],
  "term.166": [
    "發佈候選版",
    "Release candidate"
  ],
  "term.167": [
    "使用說明",
    "Help"
  ],
  "term.168": [
    "使用指南",
    "User Guide"
  ],
  "term.169": [
    "查看圖解指南",
    "View the illustrated guide"
  ],
  "term.170": [
    "在新分頁開啟",
    "Opens in a new tab"
  ],
  "term.171": [
    "快速入門",
    "Quick Start"
  ],
  "term.172": [
    "剪輯技巧",
    "Editing tips"
  ],
  "term.173": [
    "快捷鍵",
    "Keyboard shortcuts"
  ],
  "term.174": [
    "常見問題",
    "Frequently asked questions"
  ],
  "term.175": [
    "關於本軟件",
    "About this app"
  ],
  "term.176": [
    "說明主題",
    "Help topics"
  ],
  "term.177": [
    "時間軸播放控制",
    "Timeline playback controls"
  ],
  "term.178": [
    "片段情境選單",
    "Clip context menu"
  ],
  "term.179": [
    "拖曳播放游標",
    "Drag the playhead"
  ],
  "term.180": [
    "說明文字",
    "Help text"
  ],
  "editor.1": [
    "未命名工程｜聆聽錄音製作助手 V4.0",
    "Untitled Project | Listening Audio Editor V4.0"
  ],
  "editor.2": [
    "Listening Audio Editor · V4.0 發佈候選版",
    "V4.0 Release Candidate · By ProEil"
  ],
  "editor.3": [
    "亦可將音訊檔案拖曳到這裏（MP3、WAV、M4A 等）",
    "You can also drop audio files here (MP3, WAV, M4A and others)."
  ],
  "editor.4": [
    "縮放",
    "Zoom"
  ],
  "editor.5": [
    "游標在交界或空白處時，靜音加在該處。游標在錄音內時，靜音加在該段末端。後續錄音會順延。",
    "At a clip boundary or gap, silence starts at the playhead. Inside a recording, silence is added at the end of that clip. Later clips move to make room."
  ],
  "editor.6": [
    "點時間尺定位。拖曳片段移動，拖曳空白框選。右鍵查看片段操作，底部兩端控制點用於裁剪。",
    "Click the time ruler to seek. Drag clips to move them or drag across a gap to select. Right-click for clip actions. Use the bottom handles to trim."
  ],
  "editor.7": [
    "← 前移",
    "← Move Earlier"
  ],
  "editor.8": [
    "後移 →",
    "Move Later →"
  ],
  "editor.9": [
    "統一所選音量（0 段）",
    "Normalise Selected Clips (0)"
  ],
  "editor.10": [
    "統一全工程音量（0 段）",
    "Normalise All Clips (0)"
  ],
  "editor.11": [
    "自動調整錄音音量，並保留峰值空間。",
    "Automatically adjust recording levels and leave headroom for peaks."
  ],
  "editor.12": [
    "請選擇預聽模式。",
    "Choose how to preview your audio."
  ],
  "editor.13": [
    "請先匯入音訊。",
    "Import audio to get started."
  ],
  "editor.14": [
    "工程檔包含原始音訊，請妥善保存。WAV 和 MP3 均在本機處理。MP3 經壓縮，部分播放器會播放少量額外的起始延遲或尾端填充。",
    "Project files contain original audio. Store them securely. WAV and MP3 processing takes place locally. Some players may play a small amount of extra delay or padding in MP3 files."
  ],
  "editor.15": [
    "LAME 編碼器授權",
    "LAME Encoder Licence"
  ],
  "editor.16": [
    "本工具的音訊剪輯及編碼均在使用者自己的瀏覽器內完成，正常操作毋須上載錄音或工程檔案。開發者不會透過本工具收集錄音及工程內容。 請遵守校方資料保安規定。處理機密考試錄音、學生個人資料或其他敏感內容前，先確認校方是否批准使用網上工具；如未獲批准，請使用校方認可的本機工具。",
    "Audio editing and encoding take place in your browser. Normal use requires no upload of recordings or project files. The developer does not collect this content through the app. Follow your school’s data-security policy. Before handling confidential exams, students’ personal data or other sensitive material, check whether your school allows online tools. If it does not, use a school-approved local tool."
  ],
  "editor.17": [
    "新建工程",
    "Create a Project"
  ],
  "editor.18": [
    "按「新工程」，輸入方便辨認的工程名稱。",
    "Select New Project and enter a name you will recognise."
  ],
  "editor.19": [
    "匯入錄音",
    "Import Audio"
  ],
  "editor.20": [
    "在「匯入」選「附加錄音」，加入要使用的音訊。",
    "Under Import Audio, select Append Recordings to add your files."
  ],
  "editor.21": [
    "排列錄音",
    "Arrange Recordings"
  ],
  "editor.22": [
    "按需要拖曳片段，將錄音排成要播放的次序。",
    "Drag clips into the order you want them to play."
  ],
  "editor.23": [
    "預聽錄音",
    "Preview Audio"
  ],
  "editor.24": [
    "按「預聽完整錄音」，核對先後次序。",
    "Select Preview full recording to check the order."
  ],
  "editor.25": [
    "按「儲存工程」。到下載資料夾核對 .listen 檔案後，再於程式確認。",
    "Select Save Project. Check that the .listen file is in your Downloads folder, then confirm in the app."
  ],
  "editor.26": [
    "按右下「匯出音訊」，選擇 MP3 或 WAV，再確認匯出。",
    "Select Export Audio at the bottom right, choose MP3 or WAV and confirm."
  ],
  "editor.27": [
    "保留可再編輯的 .listen。",
    "Keep an editable .listen project file."
  ],
  "editor.28": [
    "取得可播放的 MP3 或 WAV。",
    "Create a playable MP3 or WAV file."
  ],
  "editor.29": [
    "完成檢查：",
    "Final check:"
  ],
  "editor.30": [
    "下載資料夾有工程及成品，而且成品可播放。你的第一份聆聽錄音已完成。",
    "Check that your Downloads folder contains the project and the exported audio, and that the audio plays. Your first listening recording is ready."
  ],
  "editor.31": [
    "如需留作答時間，可在時間軸下方按所需秒數。",
    "To give pupils time to answer, choose a duration below the timeline."
  ],
  "editor.32": [
    "排列及移動錄音",
    "Arrange and Move Recordings"
  ],
  "editor.33": [
    "把片段拖到足夠空白，其他片段不移動。原位置留白。",
    "Drag a clip into a gap large enough to hold it. Other clips stay in place and the original position becomes a gap."
  ],
  "editor.34": [
    "拖到片段交界。看到綠線及「插入移動」後放手。程式填補原位置並重新編排後續片段。",
    "Drag to a clip boundary and release when you see the green line and Insert Move. The app closes the original gap and rearranges the later clips."
  ],
  "editor.35": [
    "插入新錄音或移動多段",
    "Insert New Audio or Move Several Clips"
  ],
  "editor.36": [
    "先定位，再用「匯入」內的「插入錄音」。多選可用 Ctrl＋單擊或框選；整組插入須連續選取。",
    "Move the playhead, then choose Insert Recordings under Import Audio. Ctrl-click or drag to select several clips. An insert move requires a contiguous selection."
  ],
  "editor.37": [
    "查看圖解指南",
    "View the Illustrated Guide"
  ],
  "editor.38": [
    "剪輯及刪除錄音",
    "Edit and Delete Recordings"
  ],
  "editor.39": [
    "裁剪及分割",
    "Trim and Split"
  ],
  "editor.40": [
    "拖曳底部兩端可裁剪。把游標放在片段內，再按「在游標分割」。",
    "Drag the two bottom handles to trim. To split a clip, place the playhead inside it and select Split at Playhead."
  ],
  "editor.41": [
    "把選取片段移除，其餘片段維持原位。",
    "Remove the selected clips and leave all other clips in place."
  ],
  "editor.42": [
    "後續片段補回所刪片段佔用的時間，原有靜音會保留。",
    "Later clips slide back to fill the deleted clip’s duration. Existing silence stays in place."
  ],
  "editor.43": [
    "控制考試時間",
    "Control Exam Timing"
  ],
  "editor.44": [
    "要在兩段錄音之間加入作答時間，先把游標定位於交界，再在時間軸下方的「作答時間（靜音）」選擇秒數。游標在錄音片段內部時，靜音會加在該段末端。",
    "To leave time for answers, move the playhead to the boundary between two clips, then choose a duration under Answer Time (Silence). Inside a clip, the silence is placed at its end."
  ],
  "editor.45": [
    "固定長度及結尾",
    "Fixed Length and Closing Instructions"
  ],
  "editor.46": [
    "在「工程」設定固定長度，選取結束指示後從「片段操作」執行「對齊工程結尾」。",
    "Set Fixed Length in the Project menu. Select the closing instructions and choose Align to Project End in Clip Actions."
  ],
  "editor.47": [
    "改善錄音效果",
    "Improve Recording Levels"
  ],
  "editor.48": [
    "調整音量",
    "Adjust Volume"
  ],
  "editor.49": [
    "在片段屬性手動調整，或按「統一所選音量」／「統一全工程音量」。核對範圍及確認後，再預聽結果。遇削波警告時可先降低音量。",
    "In Clip Properties, adjust volume manually or choose Normalise Selected Clips or Normalise All Clips. Confirm the scope and preview the result. Reduce the volume if you see a clipping warning."
  ],
  "editor.50": [
    "在文字及數值欄位中，可照常使用文字編輯快捷鍵。",
    "Text and number fields keep their usual editing shortcuts."
  ],
  "editor.51": [
    "時間軸縮放：在時間軸範圍內按住 Ctrl 並滾動滑鼠滾輪。",
    "To zoom, hold Ctrl and scroll the mouse wheel over the timeline."
  ],
  "editor.52": [
    "錄音匯入及編排",
    "Importing and Arranging Recordings"
  ],
  "editor.53": [
    "錄音為何無法放置？",
    "Why can’t I place a recording?"
  ],
  "editor.54": [
    "候選位置重疊或超出固定長度時，請找足夠空白或合法交界。",
    "If the proposed position overlaps a clip or exceeds the fixed length, find a larger gap or a valid clip boundary."
  ],
  "editor.55": [
    "拖曳時沒有綠線？",
    "Why is there no green line when I drag?"
  ],
  "editor.56": [
    "靠近另一片段的開始或結束處。可先放大時間軸再拖。",
    "Move nearer the start or end of another clip. Zooming in first may help."
  ],
  "editor.57": [
    "剪輯操作",
    "Editing"
  ],
  "editor.58": [
    "想移動卻裁剪了？",
    "Why did the clip trim when I wanted to move it?"
  ],
  "editor.59": [
    "按復原，再從片段名稱或波形起手；底部兩端是裁剪控制點。",
    "Select Undo, then drag the clip by its name or waveform. The bottom handles are for trimming."
  ],
  "editor.60": [
    "如何到達指定時間？",
    "How do I go to an exact time?"
  ],
  "editor.61": [
    "在「前往指定時間」輸入如 29:30.000，然後按「前往」。",
    "Enter a time such as 29:30.000 in Go to Time, then select Go."
  ],
  "editor.62": [
    "工程儲存",
    "Saving Projects"
  ],
  "editor.63": [
    "如何確認工程已儲存？",
    "How do I confirm my project was saved?"
  ],
  "editor.64": [
    "到下載資料夾核對 .listen，再在程式確認。瀏覽器開始下載及成功儲存是兩個步驟。",
    "Check for the .listen file in Downloads, then confirm in the app. Starting a download and saving successfully are separate steps."
  ],
  "editor.65": [
    "音量及音訊匯出",
    "Volume and Export"
  ],
  "editor.66": [
    "為甚麼 MP3 匯出較慢？",
    "Why does MP3 export take longer?"
  ],
  "editor.67": [
    "瀏覽器要壓縮整段錄音。工程愈長，通常需時愈多；可按「取消 MP3 匯出」。",
    "The browser compresses the whole recording. Longer projects usually take longer. Select Cancel MP3 Export to stop."
  ],
  "editor.68": [
    "找不到 MP3 編碼器？",
    "Why is the MP3 encoder unavailable?"
  ],
  "editor.69": [
    "先儲存目前工程，再重新載入網站。如果仍未能載入 MP3 編碼器，可先匯出 WAV，或通知網站維護者。",
    "Save the current project and reload the site. If the encoder is still unavailable, export WAV or contact the site maintainer."
  ],
  "editor.70": [
    "各段音量不一致？",
    "Why do clips have different volumes?"
  ],
  "editor.71": [
    "在片段屬性選擇統一所選或全工程音量，或手動調整。確認處理範圍後再預聽。遇削波警告時可降低音量。",
    "In Clip Properties, normalise the selected clips or all clips, or adjust their levels manually. Confirm the scope and preview the result. Lower the volume if you see a clipping warning."
  ],
  "editor.72": [
    "容量及效能",
    "Capacity and Performance"
  ],
  "editor.73": [
    "工程太大怎麼辦？",
    "What if my project is too large?"
  ],
  "editor.74": [
    "在「工程」查看容量，將工程分段，或先把過大的來源分成較短檔案。",
    "Check Project Capacity in the Project menu. Divide the project or split large source recordings into shorter files."
  ],
  "editor.75": [
    "私隱及資料安全",
    "Privacy and Data Security"
  ],
  "editor.76": [
    "如何處理敏感錄音？",
    "How should I handle sensitive recordings?"
  ],
  "editor.77": [
    "請遵守校方資料保安規定。處理機密考試錄音、學生個人資料或其他敏感內容前，先確認校方是否批准使用網上工具；如未獲批准，請使用校方認可的本機工具。",
    "Follow your school’s data-security policy. Before handling confidential exams, students’ personal data or other sensitive material, check whether your school allows online tools. If it does not, use a school-approved local tool."
  ],
  "editor.78": [
    "使用指南",
    "User Guide"
  ],
  "editor.79": [
    "網上版會從託管網站載入編輯器及本機運行所需的程式資源，託管服務可能處理一般連線資訊。錄音及工程在瀏覽器內處理，正常操作不會上傳錄音、工程內容或名稱。",
    "The online version loads the editor and its resources from the host, which may process basic connection information. Recordings and projects are processed in your browser. Normal use does not upload recordings, project contents or names."
  ],
  "editor.80": [
    "軟件沒有帳戶、追蹤或分析功能，也不使用持久化瀏覽器儲存保存工程。請遵守校方資料保安規定。涉及機密考試錄音、學生個人資料或其他敏感內容，請先確認校方是否容許使用網上工具。如未獲批准，請使用校方認可的本機工具。",
    "The app has no accounts, tracking or analytics and does not keep projects in persistent browser storage. Follow your school’s data-security policy. Before handling confidential exams, students’ data or other sensitive material, check whether your school allows online tools. If it does not, use a school-approved local tool."
  ],
  "editor.81": [
    ".listen 未經加密，包含仍被引用的完整原始錄音，包括已裁剪部分。儲存及匯出的檔案由使用者管理。結束工作階段會清除程式的工程引用。瀏覽器、作業系統、擴充功能及其他軟件的處理方式不受本工具控制，這個操作不等同安全抹除。",
    "An unencrypted .listen file includes complete original recordings still referenced by the project, including trimmed parts. Manage saved and exported files yourself. Ending a session clears the app’s project references. Browsers, operating systems, extensions and other software are outside the app’s control. Ending a session does not securely erase data."
  ],
  "editor.82": [
    "私隱及安全使用指引",
    "Privacy and Security Guide"
  ],
  "editor.83": [
    "為教育工作者簡化聆聽練習、教學錄音及評估錄音的編排、剪輯和匯出。",
    "Arrange, edit and export listening exercises, teaching recordings and assessment audio."
  ],
  "editor.84": [
    "ProEil 自家材料按教育使用授權免費供非商業教育用途。正式發佈待確認。",
    "ProEil’s materials are free for non-commercial educational use under the Educational Use Licence. Public release is pending."
  ],
  "editor.85": [
    "私隱及安全指引",
    "Privacy and Security Guide"
  ],
  "editor.86": [
    "使用指南",
    "User Guide"
  ],
  "editor.87": [
    "96 kbps（較小檔案）",
    "96 kbps (smaller file)"
  ],
  "editor.88": [
    "128 kbps（建議）",
    "128 kbps (recommended)"
  ],
  "editor.89": [
    "192 kbps（較高音質）",
    "192 kbps (higher quality)"
  ],
  "editor.90": [
    "未能載入 MP3 編碼器。可先選 WAV，或在儲存工程後重新載入網站。",
    "The MP3 encoder could not be loaded. Choose WAV, or save the project before reloading the site."
  ],
  "editor.91": [
    "錄音在本機處理，不會上傳。",
    "Audio is processed locally and is not uploaded."
  ],
  "editor.92": [
    "匯出 MP3",
    "Export MP3"
  ],
  "editor.93": [
    "輸入片段交界或空白位置。後續錄音會重新編排。",
    "Enter a clip boundary or gap. Later clips will be rearranged."
  ],
  "editor.94": [
    "例如：六年級第一次聆聽考試",
    "For example: Year 6 first listening assessment"
  ],
  "editor.95": [
    "所有錄音將從時間軸移除，但仍可透過『復原』取回。如已完成機密錄音的製作，請使用『結束工作階段』。",
    "All recordings will be removed from the timeline. You can still restore them with Undo. If you have finished working with confidential recordings, use End Session."
  ],
  "editor.96": [
    "此操作將清除目前工程、原始錄音引用、預覽資料及所有復原／重做紀錄。完成後將無法復原。",
    "This clears the current project, original audio references, previews and all undo and redo history. You cannot undo it."
  ],
  "editor.97": [
    "已儲存的工程及已匯出的音訊檔案不會被刪除。此功能不等同安全抹除電腦資料。",
    "Saved projects and exported audio files will remain. This action does not securely erase data from your device."
  ],
  "editor.98": [
    "繼續",
    "Continue"
  ],
  "editor.99": [
    "預計下載檔名",
    "Expected Download File Name"
  ],
  "editor.100": [
    "工程檔案（.listen）包含仍被引用的完整原始錄音，包括已裁剪的部分，並未經加密。如涉及測驗、考試或個人資料，請儲存於校方認可的安全位置。",
    "An unencrypted .listen file includes complete original recordings still referenced by the project, including trimmed parts. For assessments, exams or personal data, save it in a secure location approved by your school."
  ],
  "editor.101": [
    "如只需分享剪輯完成的錄音，請匯出 WAV 或 MP3，並先核對內容及檔案名稱。",
    "To share only the edited recording, export WAV or MP3. Check the content and file name before sharing."
  ],
  "editor.102": [
    "請確認工程已成功儲存",
    "Confirm That the Project Was Saved"
  ],
  "editor.103": [
    "已向瀏覽器發出工程下載要求。請檢查下載資料夾，確認檔案已成功儲存。",
    "A project download was requested. Check your Downloads folder to confirm that the file was saved."
  ],
  "editor.104": [
    "待確認的下載",
    "Downloads Awaiting Confirmation"
  ],
  "editor.105": [
    "返回工程，稍後確認",
    "Return to Project and Confirm Later"
  ],
  "editor.106": [
    "返回工程並準備結束",
    "Return to Project and Prepare to End Session"
  ],
  "editor.107": [
    "已確認儲存成功",
    "Confirm Project Saved"
  ],
  "editor.108": [
    "確認統一音量",
    "Confirm Volume Normalisation"
  ],
  "editor.109": [
    "這會重新設定相關錄音片段的音量，包括先前手動調整的音量。完成後可以復原。",
    "This resets the volume of the recordings in scope, including any manual adjustments. You can undo this change."
  ],
  "editor.110": [
    "確認調整",
    "Confirm Adjustment"
  ],
  "editor.111": [
    "快捷鍵一覽",
    "Keyboard Shortcuts"
  ],
  "editor.112": [
    "類別",
    "Category"
  ],
  "editor.113": [
    "操作",
    "Action"
  ],
  "editor.114": [
    "按鍵",
    "Keys"
  ],
  "editor.115": [
    "聆聽錄音製作助手 V4.0 發佈候選版",
    "Listening Audio Editor V4.0 Release Candidate"
  ],
  "editor.116": [
    "瀏覽器未能配置足夠的記憶體。請關閉其他分頁、縮小檔案或分段重試。",
    "The browser could not allocate enough memory. Close other tabs, use smaller files or split the work into sections and try again."
  ],
  "editor.117": [
    "無法放置：位置超出時間軸或與其他片段重疊。",
    "Cannot place the clip outside the timeline or where it would overlap another clip."
  ],
  "editor.118": [
    "移動片段",
    "Move Clip"
  ],
  "editor.119": [
    "請輸入有效的末段靜音時間，且總長度不得超過 60 分鐘。",
    "Enter a valid duration for the extra silence. The total must not exceed 60 minutes."
  ],
  "editor.120": [
    "修改末段靜音",
    "Change Extra Silence at End"
  ],
  "editor.121": [
    "剪輯已更新，請重新預聽。",
    "The edit has changed. Preview the audio again."
  ],
  "editor.122": [
    "已更新工程。",
    "Project updated."
  ],
  "editor.123": [
    "尚未修改工程：片段不得超過 ",
    "No changes made. The project is limited to "
  ],
  "editor.124": [
    " 個，時間軸不得超過 60 分鐘。",
    " clips and a 60-minute timeline."
  ],
  "editor.125": [
    "請輸入 ",
    "Enter a value from "
  ],
  "editor.126": [
    " 至 ",
    " to "
  ],
  "editor.127": [
    "請輸入片段名稱。",
    "Enter a clip name."
  ],
  "editor.128": [
    "無法裁剪：請保留至少一個取樣點，且不得超出原音訊或與其他片段重疊。",
    "Cannot trim. Keep at least one sample and stay within the original audio without overlapping other clips."
  ],
  "editor.129": [
    "裁剪音訊",
    "Trim Audio"
  ],
  "editor.130": [
    "自動靜音 ",
    "Automatic silence "
  ],
  "editor.131": [
    "拖曳名稱或波形移動；底部兩端控制點用於裁剪。",
    "Drag the name or waveform to move. Use the two bottom handles to trim."
  ],
  "editor.132": [
    "拖曳名稱或波形移動",
    "Drag the name or waveform to move"
  ],
  "editor.133": [
    " 段）",
    ")"
  ],
  "editor.134": [
    "最後片段結束 ",
    "Last clip ends at "
  ],
  "editor.135": [
    "額外末段靜音 ",
    "Extra silence at end "
  ],
  "editor.136": [
    "工程總長度 ",
    "Total project length "
  ],
  "editor.137": [
    "目前 ",
    "Current time "
  ],
  "editor.138": [
    " ／ 總長度 ",
    " / Total length "
  ],
  "editor.139": [
    "沒有錄音",
    "No recordings"
  ],
  "editor.140": [
    "不同音量",
    "Mixed volumes"
  ],
  "editor.141": [
    "已選取 ",
    "Selected "
  ],
  "editor.142": [
    " 個片段 · ",
    " · "
  ],
  "editor.143": [
    "統一設定音量 %",
    "Set Volume (%)"
  ],
  "editor.144": [
    "相對調整 %（例如 20）",
    "Relative Adjustment (%), e.g. 20"
  ],
  "editor.145": [
    "請選取時間軸上的片段。",
    "Select a clip on the timeline."
  ],
  "editor.146": [
    "請輸入有效的片段名稱。",
    "Enter a valid clip name."
  ],
  "editor.147": [
    "重新命名片段",
    "Rename Clip"
  ],
  "editor.148": [
    "結束 ",
    "End "
  ],
  "editor.149": [
    " · 長度 ",
    " · Length "
  ],
  "editor.150": [
    "原音訊起點（秒）",
    "Source Start (seconds)"
  ],
  "editor.151": [
    "原音訊終點（秒）",
    "Source End (seconds)"
  ],
  "editor.152": [
    "音量 %",
    "Volume (%)"
  ],
  "editor.153": [
    "調整片段音量",
    "Adjust Clip Volume"
  ],
  "editor.154": [
    "無法修改靜音：片段超出時間軸或與其他片段重疊。",
    "Cannot change the silence duration. The clip would extend beyond the timeline or overlap another clip."
  ],
  "editor.155": [
    "修改靜音長度",
    "Change Silence Duration"
  ],
  "editor.156": [
    "開始時間（分:秒.毫秒）",
    "Start Time (min:sec.ms)"
  ],
  "editor.157": [
    "請輸入有效的非負時間，例如 1:02.345 或 62.345。",
    "Enter a valid non-negative time, such as 1:02.345 or 62.345."
  ],
  "editor.158": [
    "時間軸　",
    "Timeline: "
  ],
  "editor.159": [
    "工程來源　",
    "Project sources: "
  ],
  "editor.160": [
    " 個",
    ""
  ],
  "editor.161": [
    "工程原始音訊　",
    "Original project audio: "
  ],
  "editor.162": [
    "時間軸片段　",
    "Timeline clips: "
  ],
  "editor.163": [
    "解碼音訊和波形資料估算（含歷史）　",
    "Estimated decoded audio and waveforms, including history: "
  ],
  "editor.164": [
    "復原／重做額外保留估算　原始 ",
    "Estimated extra from undo/redo — originals: "
  ],
  "editor.165": [
    "，解碼及峰值 ",
    ", decoded audio and peaks: "
  ],
  "editor.166": [
    "檔案沒有內容。",
    "The file is empty."
  ],
  "editor.167": [
    "檔案超出 ",
    "The file exceeds the "
  ],
  "editor.168": [
    " 上限。",
    " limit."
  ],
  "editor.169": [
    "未能辨識音訊格式，或檔案已損壞。請使用有效的 MP3、WAV 或 M4A。",
    "The audio format could not be recognised or the file is damaged. Use a valid MP3, WAV or M4A file."
  ],
  "editor.170": [
    "音訊太長、沒有取樣，或加入後超出 60 分鐘時間軸上限。請先分段。",
    "The audio is too long, has no samples or would exceed the 60-minute timeline limit. Split it first."
  ],
  "editor.171": [
    "聲道數量超出支援範圍。請先轉為單聲道或立體聲。",
    "The channel count is not supported. Convert the file to mono or stereo."
  ],
  "editor.172": [
    "解碼音訊的估算容量超出上限。請先縮短音訊、使用較少聲道或將工程分段。",
    "The estimated decoded audio size exceeds the limit. Shorten it, use fewer channels or split the project."
  ],
  "editor.173": [
    "解碼時未能配置足夠的記憶體。請先分段或關閉其他分頁。",
    "There was not enough memory to decode the audio. Split the file or close other tabs."
  ],
  "editor.174": [
    "瀏覽器未能解碼。音訊可能損壞或編碼不相容，請嘗試有效的 MP3 或 WAV。",
    "The browser could not decode the audio. The file may be damaged or use an unsupported codec. Try a valid MP3 or WAV file."
  ],
  "editor.175": [
    "解碼取樣率與工程不相容。",
    "The decoded sample rate is incompatible with the project."
  ],
  "editor.176": [
    "此位置位於錄音片段內。請先分割該片段，或將游標移至兩段錄音之間，再插入錄音。",
    "The playhead is inside a recording. Split the clip or move the playhead between two clips before inserting."
  ],
  "editor.177": [
    "插入後總長度將超過 60 分鐘，請減少錄音或分段處理。",
    "Inserting these recordings would take the timeline beyond 60 minutes. Use fewer recordings or split the project."
  ],
  "editor.178": [
    "在 ",
    "At "
  ],
  "editor.179": [
    " 插入 ",
    ", insert "
  ],
  "editor.180": [
    " 段錄音，合計 ",
    ", with a total duration of "
  ],
  "editor.181": [
    "。後續片段會完整順延。",
    ". Later clips will shift to make room."
  ],
  "editor.182": [
    "\n目前工程總長度 ",
    "\nCurrent total project length: "
  ],
  "editor.183": [
    "，插入後最短所需長度 ",
    ". Minimum length after insertion: "
  ],
  "editor.184": [
    "，須延長 ",
    ". Extension needed: "
  ],
  "editor.185": [
    "以下檔案未能加入：\n",
    "Could not add these files:\n"
  ],
  "editor.186": [
    "\n可選擇只插入上列成功的錄音。",
    "\nYou can insert only the recordings listed as successful."
  ],
  "editor.187": [
    "延長工程並插入",
    "Extend Project and Insert"
  ],
  "editor.188": [
    "匯入及解碼音訊",
    "Import and Decode Audio"
  ],
  "editor.189": [
    "片段已達 ",
    "The clip limit is "
  ],
  "editor.190": [
    " 個上限。",
    "."
  ],
  "editor.191": [
    "工程來源已達 ",
    "The project source limit is "
  ],
  "editor.192": [
    "工程原始音訊總容量將超出 ",
    "The original project audio would exceed "
  ],
  "editor.193": [
    "連同復原記錄保留的音訊已達容量限制。請先儲存及分開工程。",
    "The audio retained for undo has reached the capacity limit. Save and split the project first."
  ],
  "editor.194": [
    "時間軸已達 60 分鐘上限。",
    "The timeline has reached the 60-minute limit."
  ],
  "editor.195": [
    "匯入音訊",
    "Import Audio"
  ],
  "editor.196": [
    "已加入 ",
    "Added "
  ],
  "editor.197": [
    " 段音訊：",
    ":"
  ],
  "editor.198": [
    "接近單一原始檔案上限：{names}。",
    "Close to the per-file size limit: {names}."
  ],
  "editor.199": [
    "未能讀取（原有工程保留）：\n",
    "Could not read these files. The original project is preserved:\n"
  ],
  "editor.200": [
    "\n請按上列原因轉換音訊、縮小檔案或分段後重試。",
    "\nCheck the reasons above, then convert, shrink or split the audio before retrying."
  ],
  "editor.201": [
    "已取消插入錄音，目前工程保留。",
    "Insert cancelled. Your project is unchanged."
  ],
  "editor.202": [
    "片段已達上限。請先減少片段數量。",
    "The clip limit has been reached. Remove some clips first."
  ],
  "editor.203": [
    "請輸入 0.1 至 3600 秒的靜音時間。",
    "Enter a silence duration from 0.1 to 3,600 seconds."
  ],
  "editor.204": [
    "無法插入靜音：工程超出時間軸上限。",
    "Cannot insert silence because the project would exceed the timeline limit."
  ],
  "editor.205": [
    "靜音／作答時間",
    "Silence / Answer Time"
  ],
  "editor.206": [
    "交換相鄰片段",
    "Swap Adjacent Clips"
  ],
  "editor.207": [
    "複製後片段會超出容量上限。",
    "Duplicating the clips would exceed the clip limit."
  ],
  "editor.208": [
    "工程沒有足夠空間複製所選片段。",
    "There is not enough room to duplicate the selected clips."
  ],
  "editor.209": [
    "複製片段",
    "Duplicate Clip"
  ],
  "editor.210": [
    "連動刪除片段",
    "Ripple Delete Clips"
  ],
  "editor.211": [
    "刪除片段（保留空白）",
    "Delete Clips (Keep Gaps)"
  ],
  "editor.212": [
    "未調整音量：其中一段會超出 0% 至 800% 的範圍。",
    "No volume change. One clip would be outside the 0% to 800% range."
  ],
  "editor.213": [
    "批次調整音量",
    "Batch Volume Adjustment"
  ],
  "editor.214": [
    "請先把游標移到要分割的片段內。",
    "Move the playhead inside the clip you want to split."
  ],
  "editor.215": [
    "請先把游標移到要分割的位置。",
    "Move the playhead to the point where you want to split."
  ],
  "editor.216": [
    "分割片段",
    "Split Clip"
  ],
  "editor.217": [
    "，共 ",
    ": "
  ],
  "editor.218": [
    " 段錄音。",
    "."
  ],
  "editor.219": [
    " 段）：已調整 ",
    "): adjusted "
  ],
  "editor.220": [
    " 段，維持不變 ",
    ", unchanged "
  ],
  "editor.221": [
    " 段。上述錄音中有 ",
    ". The peak or gain limit affected "
  ],
  "editor.222": [
    " 段受峰值或增益上限限制。請預聽確認。",
    ". Preview to check the result."
  ],
  "editor.223": [
    "錄音超過 60 分鐘，請縮短時間軸。",
    "The recording exceeds 60 minutes. Shorten the timeline."
  ],
  "editor.224": [
    "匯出 WAV",
    "Export WAV"
  ],
  "editor.225": [
    "正在編碼 MP3… ",
    "Encoding MP3… "
  ],
  "editor.226": [
    "● 尚有未儲存的修改",
    "● Unsaved changes"
  ],
  "editor.227": [
    "目前版本已確認儲存",
    "Current version confirmed saved"
  ],
  "editor.228": [
    "沒有未儲存修改",
    "No unsaved changes"
  ],
  "editor.229": [
    " · 有下載尚待確認",
    " · A download awaits confirmation"
  ],
  "editor.230": [
    "儲存工程（Ctrl + S）— ",
    "Save Project (Ctrl + S) — "
  ],
  "editor.231": [
    "會離開目前的剪輯狀態。你可以先儲存並確認工程檔。",
    " will leave the current editing session. You can save the project and confirm the download first."
  ],
  "editor.232": [
    "工程已有更新，已取消原定操作。請先儲存目前版本。",
    "The project has changed. The original operation was cancelled. Save the current version first."
  ],
  "editor.233": [
    "目前的操作",
    "Current operation"
  ],
  "editor.234": [
    "正在處理：",
    "In progress: "
  ],
  "editor.235": [
    "。完成後會顯示結束工作階段的確認。",
    ". The End Session confirmation will appear when it finishes."
  ],
  "editor.236": [
    " 如要停止編碼，可按「取消 MP3 匯出」。",
    " To stop encoding, select Cancel MP3 Export."
  ],
  "editor.237": [
    " 已交給瀏覽器的下載會繼續由瀏覽器處理。",
    " Downloads already handed to the browser will continue there."
  ],
  "editor.238": [
    "儲存工程後結束",
    "Save Project and End Session"
  ],
  "editor.239": [
    "不儲存，結束工作階段",
    "End Session Without Saving"
  ],
  "editor.240": [
    "工作階段已結束，程式內的工程資料及復原紀錄已清除。\n這不代表安全抹除瀏覽器或電腦內的殘留資料。",
    "The session has ended. Project data and undo history were cleared from the app.\nResidual browser or device data has not been securely erased."
  ],
  "editor.241": [
    "新工程已建立。你可以匯入音訊。",
    "Project created. You can now import audio."
  ],
  "editor.242": [
    "工程已重新命名。",
    "Project renamed."
  ],
  "editor.243": [
    "片段時間重疊或位置不正確。",
    "Clips overlap or have invalid positions."
  ],
  "editor.244": [
    "工程片段超出固定長度。",
    "The project clips extend beyond the fixed length."
  ],
  "editor.245": [
    "工程時間軸超過 60 分鐘。請在舊版本先分段並另存。",
    "The project timeline exceeds 60 minutes. Split it and save a separate copy in the previous version."
  ],
  "editor.246": [
    "原音訊的 Base64 格式不正確。",
    "The original audio has invalid Base64 data."
  ],
  "editor.247": [
    "原音訊的 Base64 結尾不正確。",
    "The Base64 ending for the original audio is invalid."
  ],
  "editor.248": [
    "不支援的工程版本，或缺少必要的工程資料。",
    "The project version is unsupported or required data is missing."
  ],
  "editor.249": [
    "工程名稱的格式或長度不正確。",
    "The project name has an invalid format or length."
  ],
  "editor.250": [
    "工程片段超過 ",
    "The project contains more than "
  ],
  "editor.251": [
    " 個。",
    " entries."
  ],
  "editor.252": [
    "工程原音來源超過 ",
    "The project contains more audio sources than the limit of "
  ],
  "editor.253": [
    "工程固定長度或末段靜音資料不正確。",
    "The fixed length or end-silence data is invalid."
  ],
  "editor.254": [
    "工程的取樣率或末段靜音資料不正確。",
    "The project sample rate or end-silence data is invalid."
  ],
  "editor.255": [
    "原音訊來源識別碼不正確或重複。",
    "An original audio source ID is invalid or duplicated."
  ],
  "editor.256": [
    "工程原始音訊總容量超出 ",
    "The original project audio exceeds the "
  ],
  "editor.257": [
    "片段名稱、裁剪範圍或音量不正確。",
    "A clip name, trim range or volume is invalid."
  ],
  "editor.258": [
    "找不到片段引用的原音訊。",
    "The original audio referenced by a clip is missing."
  ],
  "editor.259": [
    "片段識別碼重複，或裁剪及時間軸位置不正確。",
    "A clip ID is duplicated, or a trim or timeline position is invalid."
  ],
  "editor.260": [
    "舊版片段的裁剪時間超出支援範圍。",
    "A legacy clip’s trim time is outside the supported range."
  ],
  "editor.261": [
    "工程 JSON 損壞或未完整下載。請另選完整的 .listen 檔。",
    "The project JSON is damaged or was not fully downloaded. Select a complete .listen file."
  ],
  "editor.262": [
    "目前及新工程同時開啟會超出原始音訊容量。請先儲存並結束目前工作階段。",
    "Opening the new project alongside the current one would exceed the original audio capacity. Save and end the current session first."
  ],
  "editor.263": [
    "裁剪範圍超過實際解碼的原音訊長度。",
    "The trim range exceeds the actual decoded audio length."
  ],
  "editor.264": [
    "舊版片段的裁剪範圍超過實際解碼的原音訊長度。",
    "A legacy clip’s trim range exceeds the actual decoded audio length."
  ],
  "editor.265": [
    "工程或片段名稱太長，請縮短後重試。",
    "A project or clip name is too long. Shorten it and try again."
  ],
  "editor.266": [
    "工程檔將超出 ",
    "The project file would exceed the "
  ],
  "editor.267": [
    " 上限。請縮小來源或分段。",
    " limit. Use smaller sources or split the project."
  ],
  "editor.268": [
    "下載要求 #",
    "Download request #"
  ],
  "editor.269": [
    "已記錄目前版本的儲存確認。",
    "Saved confirmation recorded for the current version."
  ],
  "editor.270": [
    "已記錄先前版本的儲存確認。",
    "Saved confirmation recorded for the earlier version."
  ],
  "editor.271": [
    "工程已有更新，請重新發出下載要求。",
    "The project has changed. Request the download again."
  ],
  "editor.272": [
    "準備工程下載",
    "Prepare Project Download"
  ],
  "editor.273": [
    "下載前工程已有更新，請再次儲存。",
    "The project changed before the download. Save again."
  ],
  "editor.274": [
    "無法發出工程下載要求：",
    "Could not request the project download: "
  ],
  "editor.275": [
    " 目前工程保留，請縮小檔案或稍後再試。",
    " Your project is preserved. Use a smaller file or try again later."
  ],
  "editor.276": [
    "已發出工程下載要求，等待你確認。",
    "Project download requested. Awaiting your confirmation."
  ],
  "editor.277": [
    " 工程檔接近容量上限。",
    " The project file is close to the capacity limit."
  ],
  "editor.278": [
    "讀取工程",
    "Read Project"
  ],
  "editor.279": [
    "正在讀取接近容量上限的工程，可能需要較長時間。",
    "Reading a project that is close to the size limit. This may take longer."
  ],
  "editor.280": [
    "正在驗證工程。",
    "Validating project."
  ],
  "editor.281": [
    "已暫停取代目前工程，等待你確認是否結束工作階段。",
    "Replacing the current project is on hold until you confirm whether to end the session."
  ],
  "editor.282": [
    "開啟另一工程",
    "Open Another Project"
  ],
  "editor.283": [
    "工程已開啟。",
    "Project opened."
  ],
  "editor.284": [
    "開啟「",
    "Could not open “"
  ],
  "editor.285": [
    "」失敗：",
    "”: "
  ],
  "editor.286": [
    " 目前工程保留。請使用有效的工程或先在舊版本分段。",
    " Your current project is preserved. Use a valid project or split it in the previous version."
  ],
  "editor.287": [
    "未能匯出 MP3。可先匯出 WAV，或在儲存工程後重新載入網站。",
    "MP3 export is unavailable. Export WAV or save your project before reloading the site."
  ],
  "editor.288": [
    "音量超出上限，匯出可能失真。按「取消」可先降低音量。仍要匯出？",
    "The volume is above the limit and the export may distort. Select Cancel to lower it first. Export anyway?"
  ],
  "editor.289": [
    "已取消匯出。請降低音量，或在片段屬性選擇統一所選或全工程音量。",
    "Export cancelled. Lower the volume or normalise selected or all clips in Clip Properties."
  ],
  "editor.290": [
    "產生預聽",
    "Prepare Preview"
  ],
  "editor.291": [
    "正在準備 MP3…",
    "Preparing MP3…"
  ],
  "editor.292": [
    "正在處理音訊…",
    "Processing audio…"
  ],
  "editor.293": [
    "MP3 編碼完成，已交給瀏覽器下載。",
    "MP3 encoding finished. The browser is handling the download."
  ],
  "editor.294": [
    "已交給瀏覽器下載 WAV。",
    "The browser is handling the WAV download."
  ],
  "editor.295": [
    "單段預聽：",
    "Clip preview: "
  ],
  "editor.296": [
    "完整錄音預聽",
    "Full recording preview"
  ],
  "editor.297": [
    " · 音量超出上限，可能失真",
    " · Volume above the limit; possible distortion"
  ],
  "editor.298": [
    "正在播放完整錄音。",
    "Playing the full recording."
  ],
  "editor.299": [
    "預聽已準備，請按播放。",
    "Preview ready. Select Play."
  ],
  "editor.300": [
    "已取消 MP3 匯出。",
    "MP3 export cancelled."
  ],
  "editor.301": [
    "預聽或匯出失敗：",
    "Preview or export failed: "
  ],
  "editor.302": [
    " 目前工程保留，請縮短錄音或稍後再試。",
    " Your project is preserved. Shorten the recording or try again later."
  ],
  "editor.303": [
    " 像素／秒",
    " pixels per second"
  ],
  "editor.304": [
    "請輸入工程範圍內的時間，例如 44:30.000。",
    "Enter a time within the project, such as 44:30.000."
  ],
  "editor.305": [
    "切換工程長度模式",
    "Change Project Length Mode"
  ],
  "editor.306": [
    "固定長度須涵蓋最後一個片段，並不得超過 60 分鐘。",
    "The fixed length must include the last clip and cannot exceed 60 minutes."
  ],
  "editor.307": [
    "修改固定長度",
    "Change Fixed Length"
  ],
  "editor.308": [
    "無法對齊工程結尾：目標位置與其他片段重疊。",
    "Cannot align to the project end because the destination overlaps another clip."
  ],
  "editor.309": [
    "不儲存，清空時間軸",
    "Clear Timeline Without Saving"
  ],
  "editor.310": [
    "清空工程",
    "Clear Project"
  ],
  "editor.311": [
    "時間軸已清空，仍可透過「復原」取回錄音。如已完成機密錄音的製作，請使用「結束工作階段」。",
    "Timeline cleared. You can use Undo to restore recordings. If you have finished working with confidential recordings, use End Session."
  ],
  "editor.312": [
    " 秒",
    " s"
  ],
  "editor.313": [
    "未能開始播放。請再按「播放」。",
    "Playback could not start. Select Play again."
  ],
  "editor.314": [
    "請將錄音拖曳至片段交界處或空白位置。",
    "Drag the recording to a clip boundary or gap."
  ],
  "editor.315": [
    "請放在時間軸範圍內。",
    "Place the clip within the timeline."
  ],
  "editor.316": [
    "請選取連續的錄音片段，以進行整組插入移動。",
    "Select consecutive recordings to insert-move them as a group."
  ],
  "editor.317": [
    "超出工程範圍。",
    "Outside the project range."
  ],
  "editor.318": [
    "請拖至片段交界或足以容納錄音的空白位置。",
    "Drag to a clip boundary or a gap large enough to hold the recordings."
  ],
  "editor.319": [
    "無法放置 · ",
    "Cannot place · "
  ],
  "editor.320": [
    "插入移動 · 交界 ",
    "Insert move · Boundary "
  ],
  "editor.321": [
    "，新位置 ",
    ", new position "
  ],
  "editor.322": [
    "自由移動 · 預計開始 ",
    "Free move · Expected start "
  ],
  "editor.323": [
    "插入移動錄音",
    "Insert Move Recordings"
  ],
  "editor.324": [
    "已插入移動錄音。可透過「復原」取回原有排列。",
    "Recordings moved and inserted. Select Undo to restore the previous arrangement."
  ],
  "editor.325": [
    "拖曳裁剪開首",
    "Drag to Trim Start"
  ],
  "editor.326": [
    "拖曳裁剪結尾",
    "Drag to Trim End"
  ],
  "editor.327": [
    "無法裁剪，已還原原有範圍。",
    "Unable to trim. The original range was restored."
  ],
  "editor.328": [
    "裁剪長度 ",
    "Trimmed length "
  ],
  "editor.329": [
    "無法裁剪：位置超出時間軸或與其他片段重疊。",
    "Cannot trim beyond the timeline or across another clip."
  ],
  "editor.330": [
    "音量超出上限，匯出可能失真。",
    "Volume above the limit. The export may distort."
  ],
  "editor.331": [
    "片段選取",
    "Clip Selection"
  ],
  "editor.332": [
    "新增或取消片段",
    "Add or Remove a Clip from the Selection"
  ],
  "editor.333": [
    "Ctrl + 單擊",
    "Ctrl + click"
  ],
  "editor.334": [
    "選取連續範圍",
    "Select a Consecutive Range"
  ],
  "editor.335": [
    "Shift + 單擊",
    "Shift + click"
  ],
  "editor.336": [
    "選取全部片段",
    "Select All Clips"
  ],
  "editor.337": [
    "框選片段",
    "Drag to Select Clips"
  ],
  "editor.338": [
    "拖曳時間軸空白處",
    "Drag Across an Empty Part of the Timeline"
  ],
  "editor.339": [
    "取消拖曳或選取",
    "Cancel Drag or Selection"
  ],
  "editor.340": [
    "在游標位置分割音訊",
    "Split Audio at Playhead"
  ],
  "editor.341": [
    "復原及重做",
    "Undo and Redo"
  ],
  "editor.342": [
    "播放控制",
    "Playback Controls"
  ],
  "editor.343": [
    "播放／暫停",
    "Play/Pause"
  ],
  "editor.344": [
    "游標定位",
    "Playhead Navigation"
  ],
  "editor.345": [
    "移至開首",
    "Go to Start"
  ],
  "editor.346": [
    "移至結尾",
    "Go to End"
  ],
  "editor.347": [
    "向前移 0.1 秒",
    "Move Forward 0.1 Seconds"
  ],
  "editor.348": [
    "向後移 0.1 秒",
    "Move Back 0.1 Seconds"
  ],
  "editor.349": [
    "工程管理",
    "Project Management"
  ],
  "editor.350": [
    "或 ",
    "or "
  ],
  "editor.351": [
    "未插入移動。請輸入其他片段的交界或工程內的空白位置。",
    "No insert move. Enter another clip boundary or a gap within the project."
  ],
  "editor.352": [
    "批次複製",
    "Duplicate Selected Clips"
  ],
  "editor.353": [
    "批次刪除（保留空白）",
    "Delete Selected Clips (Keep Gaps)"
  ],
  "editor.354": [
    "批次連動刪除",
    "Ripple Delete Selected Clips"
  ],
  "editor.355": [
    "整組對齊工程結尾",
    "Align Group to Project End"
  ],
  "editor.356": [
    "在此位置插入錄音",
    "Insert Recordings Here"
  ],
  "editor.357": [
    "在此位置插入靜音（",
    "Insert Silence Here ("
  ],
  "editor.358": [
    " 秒）",
    " s)"
  ],
  "editor.359": [
    "設定絕對音量",
    "Set Absolute Volume"
  ],
  "editor.360": [
    "相對調整音量",
    "Adjust Relative Volume"
  ],
  "editor.361": [
    "預聽此片段",
    "Preview This Clip"
  ],
  "editor.362": [
    "在游標位置分割",
    "Split at Playhead"
  ],
  "editor.363": [
    "插入移動至指定時間",
    "Insert Move to Time"
  ],
  "editor.364": [
    "設定開始時間",
    "Set Start Time"
  ],
  "editor.365": [
    "目前有較多下載資源暫存中。請等待約一分鐘後再重試，已交給瀏覽器的下載會繼續。",
    "Many downloads are being held temporarily. Wait about a minute and try again. Downloads already handed to the browser will continue there."
  ],
  "language.switch": [
    "介面語言",
    "Interface language"
  ],
  "guide.newTab": [
    "在新分頁開啟",
    "Opens in a new tab"
  ],
  "error.unexpected": [
    "未能完成操作。請稍後再試。",
    "The operation could not be completed. Try again."
  ],
  "count.selectedClips": [
    "已選取 {count} 個片段",
    {
      "one": "Selected {count} clip",
      "other": "Selected {count} clips"
    }
  ],
  "count.imported": [
    "已加入 {count} 段音訊：{names}。",
    {
      "one": "Added {count} recording: {names}.",
      "other": "Added {count} recordings: {names}."
    }
  ],
  "list.fileSeparator": ["、", ", "],
  "notice.importFileError": ["{name}：{reason}", "{name}: {reason}"],
  "count.recordings": [
    "{count} 段錄音",
    {
      "one": "{count} recording",
      "other": "{count} recordings"
    }
  ],
  "count.normaliseButton": [
    "{label}（{count} 段）",
    "{label} ({count})"
  ],
  "notice.insertSummary": [
    "在 {position} 插入 {count} 段錄音，合計 {length}。後續片段會完整順延。",
    {
      "one": "Insert {count} recording at {position}, with a total duration of {length}. Later clips will shift to make room.",
      "other": "Insert {count} recordings at {position}, with a total duration of {length}. Later clips will shift to make room."
    }
  ],
  "notice.normaliseScope": [
    "{label}，共 {count} 段錄音。",
    {
      "one": "{label}: {count} recording.",
      "other": "{label}: {count} recordings."
    }
  ],
  "notice.normaliseResult": [
    "{label}（{count} 段）：已調整 {adjusted} 段，維持不變 {same} 段。上述錄音中有 {limited} 段受峰值或增益上限限制。請預聽確認。",
    "{label} ({count}): adjusted {adjusted}, unchanged {same}. The peak or gain limit affected {limited}. Preview to check the result."
  ],
  "notice.exportProgress": [
    "正在編碼 MP3… {percent}%",
    "Encoding MP3… {percent}%"
  ]
};
  const choose = preferences => {
    for (const pref of preferences) {
      const main = pref.toLowerCase().split(/[-_]/)[0];
      if (main === 'zh') return 'zh-HK';
      if (main === 'en') return 'en-GB';
    }
    return 'zh-HK';
  };
  let language = choose(navigator.languages?.length ? navigator.languages : [navigator.language || '']);
  const numbers = new Map(), plurals = new Map();
  const translate = (key, params = {}, count) => {
    let index = language === 'en-GB' ? 1 : 0;
    const message = messages[key];
    if (!message) {
      console.error('Missing translation', key);
      return '';
    }
    let value = message[index];
    if (typeof value === 'object') {
      if (!plurals.has(language)) plurals.set(language, new Intl.PluralRules(language));
      value = value[plurals.get(language).select(count)] ?? value.other;
    }
    return value.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (_, k) => {
      const part = params[k];
      if (typeof part !== 'number') return String(part ?? '');
      if (!numbers.has(language)) numbers.set(language, new Intl.NumberFormat(language));
      return numbers.get(language).format(part);
    });
  };
  // Each node keeps only its latest text providers. Weak associations avoid
  // retaining removed clips or replaced inspector controls in the editor.
  const bindings = new WeakMap();
  function bind(node, property, read) {
    let props = bindings.get(node);
    if (!props) bindings.set(node, props = new Map());
    props.set(property, read);
    apply(node, property, read);
  }
  function apply(node, property, read) {
    const value = read();
    if (property === '@data-window-title') { document.title = value; return; }
    if (property.startsWith('@')) node.setAttribute(property.slice(1), value);
    else if (node[property] !== value) node[property] = value;
  }
  function refresh() {
    document.documentElement.lang = language;
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let node = document.documentElement; node; node = walker.nextNode()) {
      for (const [prop, read] of bindings.get(node) || []) apply(node, prop, read);
    }
    for (const button of document.querySelectorAll('[data-language]')) button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  const changes = new Set();
  let interactionActive = () => false;
  let pendingLanguage;
  function deferWhile(check) {
    interactionActive = check;
    const resume = () => {
      if (!pendingLanguage) return;
      requestAnimationFrame(() => {
        if (pendingLanguage && !interactionActive()) setLanguage(pendingLanguage);
      });
    };
    for (const event of ["pointerup", "pointercancel", "lostpointercapture", "keydown"]) document.addEventListener(event, resume);
  }
  function setLanguage(next) {
    if (next !== 'zh-HK' && next !== 'en-GB') return;
    if (interactionActive()) { pendingLanguage = next; return; }
    pendingLanguage = undefined;
    if (language === next) return;
    language = next;
    refresh();
    for (const callback of changes) callback();
  }
  const localErrors = new WeakMap();
  function error(read) {
    const failure = new Error(read());
    localErrors.set(failure, read);
    return failure;
  }
  function setup() {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_COMMENT);
    for (let comment = walker.nextNode(); comment; comment = walker.nextNode()) {
      if (comment.data.startsWith('l10n:') && comment.nextSibling?.nodeType === Node.TEXT_NODE) {
        const node = comment.nextSibling, key = comment.data.slice(5);
        const original = node.data, before = original.match(/^\s*/)[0], after = original.match(/\s*$/)[0];
        bind(node, 'data', () => before + translate(key) + after);
      }
    }
    for (const node of document.querySelectorAll('[data-l10n-option]')) bind(node, 'textContent', () => translate(node.dataset.l10nOption));
    for (const attribute of ['title','placeholder','aria-label','aria-description','aria-valuetext','alt']) {
      for (const node of document.querySelectorAll('[data-l10n-' + attribute + ']')) {
        const key = node.getAttribute('data-l10n-' + attribute);
        bind(node, '@' + attribute, () => translate(key));
      }
    }
    for (const link of document.querySelectorAll('a[target="_blank"][href^="./user-guide.html"]')) {
      const section = link.hash;
      bind(link, '@href', () => (language === 'en-GB' ? './user-guide-en.html' : './user-guide.html') + section);
      bind(link, '@hreflang', () => language);
      link.setAttribute('aria-describedby','guideNewTabDescription');
      const icon = document.createElement('span');
      icon.className = 'guideExternalIcon';
      icon.setAttribute('aria-hidden','true');
      icon.textContent = ' ↗';
      link.append(icon);
    }
    for (const button of document.querySelectorAll('[data-language]')) button.addEventListener('click', () => setLanguage(button.dataset.language));
    refresh();
  }
  globalThis.editorI18n = Object.freeze({t:translate,bind,error,title:read=>bind(document.documentElement,'@data-window-title',read),errorText:e=>localErrors.get(e)?.(),setup,setLanguage,onChange:callback=>changes.add(callback),deferWhile});
  document.documentElement.lang = language;
})();
