# Harvey (郭律) — Personal Portfolio

![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE?logo=astro&logoColor=white)\
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)


🔗 **Live Demo:** [https://harvey0521.github.io/portfolio](https://harvey0521.github.io/portfolio)

---

## ✨ 核心特色 (Features)

- **雙主題無閃爍切換 (Dual Theme & View Transitions)**：支援深色科技終端（Dark Cyber）與淺色宣紙藍墨（Warm Ivory）主題，透過 `<head>` 內嵌腳本防止重整閃爍，並結合原生 View Transitions API 實現平滑轉場。
- **物理級滾動與動態編排 (GSAP + Lenis)**：整合 Lenis 平滑滾動與 GSAP（`ScrollTrigger`、`SplitText`、`ScrambleTextPlugin`），實作隨滾動進度刷亮的自我介紹、區塊狀態指示器解碼動畫與進場時間軸。
- **互動式 3D 識別證 (3D Tilt Dev Pass)**：基於滑鼠座標計算 `rotateX / rotateY` 空間傾斜角度與動態徑向光斑反光效果。
- **技能跑馬燈與證照輪播檢視**：無縫循環技術棧跑馬燈，搭配橫向證照輪播。
- **案例分析與開源展示 (Case Studies & Open Source)**：針對企業金融專案以 `[CHALLENGE]`、`[SOLUTION]`、`[IMPACT]` 技術報告呈現架構思維；開源專案則直接串接 GitHub 倉庫。

---

## 🛠️ 技術棧 (Tech Stack)

- **Core Framework:** Astro, TypeScript (Strict Mode)
- **Styling:** Tailwind CSS, CSS Custom Properties
- **Animation & Scroll:** GSAP (ScrollTrigger, SplitText, ScrambleText), Lenis
- **Deployment:** GitHub Actions, GitHub Pages

---

## 📂 專案結構 (Project Structure)

```text
├── .github/workflows/   # GitHub Actions CI/CD 自動部署流程
├── public/              # 靜態資源（大頭照、技術圖示、證照檔案、自適應 Favicon）
└── src/
    ├── components/      # 依功能區塊拆分的 Astro 元件與專屬 TS 互動腳本
    │   ├── About/       # 自我介紹與 3D 識別證卡片
    │   ├── Contact/     # 聯絡區塊與一鍵複製信箱互動
    │   ├── Experience/  # 專案經歷卡片與技術報告檢視器
    │   ├── Hero/        # 首屏主視覺與動態網絡圖
    │   ├── SectionIndicator/ # 側邊滾動進度與文字解碼指示器
    │   ├── SkillsAndCertifications/ # 技能跑馬燈與證照輪播
    │   └── ThemeToggle/ # 深淺色主題切換控制器
    ├── data/            # 結構化作品集資料（與 UI 元件解耦）
    ├── layouts/         # 全域版面骨架與導覽轉場邏輯
    ├── pages/           # 單頁式主入口 (index.astro)
    ├── scripts/         # Lenis 與 GSAP 全域初始化設定
    ├── styles/          # 全域樣式與雙主題色票變數
    └── types/           # TypeScript 型別定義
```