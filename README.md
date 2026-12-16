# H5P × p5.js 萬用專案：任何 H5P 題型都能接 作業筆記

> 課程：網頁教材設計與實作（淡江大學）第十四週　日期：2026-12-16

| 項目 | 網址 |
|---|---|
| 作品網站（GitHub Pages） | https://thepigandthepiggy-oss.github.io/h5p-p5-any/ |
| GitHub 原始碼 | https://github.com/thepigandthepiggy-oss/h5p-p5-any |
| HackMD 筆記 | https://hackmd.io/0krdh_WSSEuSCtyRMbLs7Q |

## 一、我做了什麼
我把 `h5p/main` 換成自己做的 H5P：**題組（Question Set）**，主題是四年級分數，共 5 題，混合三種題型：

| 題號 | 題型 | 題目 |
|---|---|---|
| 1 | 是非題 | 1/4 比 1/2 大。 |
| 2 | 選擇題 | 披薩平分 8 片，吃 3 片是幾分之幾？ |
| 3 | 選擇題 | 5/4 化成帶分數 |
| 4 | 填空題 | 2/6 = ?/3 |
| 5 | 選擇題 | 3/5 和 4/5 哪個大？ |

右邊的 p5.js 依照題目畫出分數圖（長條或圓餅）。`index.html` 的載入流程與 `bridge.js` 沒有改，只改 `sketch.js` 和 `h5p/main`。

## 二、雙向串接
| 方向 | 效果 |
|---|---|
| H5P → p5.js | H5P 換題，p5 換成該題分數圖；答對圖變綠並顯示說明，答錯變紅並抖動 |
| p5.js → H5P | 點 p5 上方「第 N 題」頁籤，H5P 跳到該題；「重新作答」「顯示答案」按鈕控制 H5P |
| 總分 | 右下角圓環顯示得分，同一題重答只算最後一次 |
| 紀錄 | 頁面下方表格即時記錄；「匯出 CSV」下載（UTF-8 含 BOM，Excel 不亂碼） |

## 三、畫面截圖
**開始作答（第 1 題）**

![開始作答](繳交/h5p-fraction_20261216/images/h5p_1_start.png)

**第 1 題答對：p5 的頁籤與分數圖變綠**

![第1題答對](繳交/h5p-fraction_20261216/images/h5p_2_q1_correct.png)

**第 4 題填空題**

![第4題填空](繳交/h5p-fraction_20261216/images/h5p_3_q4_blank.png)

**第 5 題故意答錯：圖變紅**

![第5題答錯](繳交/h5p-fraction_20261216/images/h5p_4_q5_wrong.png)

**整頁：作答紀錄與得分 4/5**

![整頁](繳交/h5p-fraction_20261216/images/h5p_5_full.png)

## 四、與 AI 的互動摘要
1. 請 AI 讀老師的 `.course.json`、`bridge.js`、`sketch.js`，弄懂 H5P 與 p5.js 怎麼串接。
2. 請 AI 產生自己的 `h5p/main`（題組＋三種題型），執行 `node tools/h5p.mjs fix` 與 `check`，結果「全部通過：共需要 13 個函數庫」。
3. 請 AI 改寫 `sketch.js`：每題畫分數圖、答對／答錯動畫、頁籤跳題、重新作答、顯示答案、得分圓環。
4. 用無頭 Chrome 測試：桌面版逐題作答（紀錄表 5 列、得分 4/5）、點 p5 頁籤跳題、手機寬度 375px 無橫向捲動、匯出 CSV 檢查有 BOM、欄位正確。

## 五、自我檢查
- [x] `node tools/h5p.mjs check` 全部通過
- [x] `h5p/main` 是自己的內容
- [x] 沒有外部影片或圖片網址
- [x] H5P 換頁／作答時 p5.js 會改變
- [x] 點 p5.js 頁籤／按鈕時 H5P 會跳題或重來
- [x] 總分正確、CSV 不亂碼
- [x] 手機寬度不左右捲動
- [x] 筆記沒有姓名、學號、Token 等個人資料

## 六、誠實說明
- 為了縮小上傳檔案數，`h5p/libraries` 只保留這份 H5P 用到的 13 個函數庫，並移除函數庫的說明文件、非中英文語言檔和範例內容（`h5p/examples`），網頁選單也只剩「我的內容」。
- 提示教練擴充（2.2.5）在我的工作環境無法執行，所以沒有用它產生「繳交資料夾」和「學習歷程 zip」；README 與繳交資料夾是手動整理。
- 第 2、3 題的答對流程已逐題點過；p5 圖形的細節沒有請 AI 之外的人檢查。
