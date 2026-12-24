# 寶可夢樹果忍者 V9.3

## GitHub Pages 部署

1. 解壓縮 ZIP。
2. 將解壓縮後的所有檔案及資料夾上傳到 GitHub repository 的根目錄。確認 `index.html` 在根目錄，並保留 `css/`、`js/`、`assets/` 的完整路徑。
3. 開啟 repository 的 Settings → Pages，選擇從分支部署，指定 main branch 的 /(root)。
4. 用 GitHub Pages 顯示的網站網址遊玩。

若原本已使用 GitHub Pages，建議在同一 repository、分支與網站網址上更新檔案，保留該瀏覽器對該網站的 localStorage 遊戲紀錄。請勿清除網站資料。從不同網域或本機檔案切換到 GitHub Pages，舊紀錄不會自動移轉。

## 檔案結構

- index.html：遊戲介面。
- css/game.css：浮世繪版面與排版。
- css/audio.css：音量設定介面。
- js/game.js：遊戲流程、關卡、Canvas 美術、存檔與原有音效。
- js/audio.js：配樂、音量設定、背景切換管理。
- assets/fonts/：內嵌字型外部化，相關授權文字保留在 HTML 中。
- assets/audio/ninja-theme.mp3：由使用者提供的 NinjaMusic.mp3 編輯，保留原音樂素材，調整節奏、均衡、音量及循環接點。
- assets/audio/precise-cut.mp3：既有精斬音效。

## 音訊操作

瀏覽器通常限制有聲自動播放。首次觸碰遊戲或點擊按鍵後開始播放配樂。標題、遊戲、練習、暫停、結算共用同一個循環播放來源。返回原頁時，從暫停處接續。重新整理頁面會從頭播放。

背景音樂與遊戲音效可獨立調整。全部靜音會保留兩個滑桿設定。挑戰期間打開音量設定會先暫停遊戲以免失分，關閉設定後可繼續修行。配樂在遊戲內暫停時維持播放。

只有在離開頁面、切換分頁、視窗最小化導致頁面隱藏時，配樂才自動暫停（各手機瀏覽器背景音訊規則有所不同）。

## 測試

已在本機 HTTP 伺服器上透過 Chromium 驗證 HTML、CSS、JS、字型及音效的相對路徑、音量設定、關卡及結算的播放延續、循環、頁面生命週期暫停及續播、舊紀錄保留。未在實體手機或使用者的 GitHub 帳號部署。
