# CHSH Lunch-Data Pro (Modern Stack)

這是嘉華中學智慧午餐管理系統的現代化版本，基於 **Next.js 16**, **Tailwind CSS 4**, 與 **Firebase** 構建。

## 🚀 部署指南

### 1. Firebase 設定
1. 前往 [Firebase Console](https://console.firebase.google.com/)。
2. 建立新專案 `CHSH-FOOD`。
3. 啟用 **Firestore Database** (生產模式或測試模式)。
4. 建立 **Web 應用程式** 並取得 `firebaseConfig`。
5. 將金鑰填入專案中的 `src/lib/firebase.ts` 或設定為環境變數（推薦）。

### 2. 部署至 Vercel (推薦)
1. 將此資料夾推送至您的 GitHub 儲存庫。
2. 在 [Vercel](https://vercel.com/) 點擊 "New Project" 並連接該儲存庫。
3. 在 "Environment Variables" 中加入 Firebase 的相關設定（與 `firebaseConfig` 對應）。
4. 點擊 **Deploy**。

## 🍱 核心功能

- **即時菜單**：透過 Firestore 即時同步最新的午餐資訊。
- **現代化介面**：使用 Tailwind 4 與 Lucide 圖示建構的行動優先設計。
- **AI 解析後台**：管理員可直接貼上菜單文字，系統自動解析並存入資料庫。
- **異常通報**：學生可即時上傳食安異常事件。

## 🛠️ 開發指令

- `npm run dev` : 啟動本地開發伺服器。
- `npm run build` : 建置生產版本。
- `npm run lint` : 執行程式碼檢查。

---
*Powered by Next.js 16 & Firebase | CHSH Lunch-Data Pro*
