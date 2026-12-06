# Harvey (郭律) — Personal Portfolio

![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)


🔗 **Live Demo:** [https://harvey0521.github.io/portfolio](https://harvey0521.github.io/portfolio)

---

## ✨ 核心特色 (Features)

- **雙主題切換**：提供深色與淺色主題，支援主題記憶與平滑切換效果。
- **動態互動效果**：使用 GSAP 與 Lenis 打造滾動動畫、文字效果及頁面互動。
- **互動式個人卡片**：透過 3D Tilt 效果呈現個人介紹卡片。
- **技能與證照展示**：以跑馬燈及輪播方式呈現技術技能與相關證照。
- **開發經歷與專案展示**：整理實際參與的開發經驗、技術實作與開源專案。

---

## 🛠️ 技術棧 (Tech Stack)

- **Core Framework:** Astro, TypeScript (Strict Mode)
- **Styling:** Tailwind CSS, CSS Custom Properties
- **Animation & Scroll:** GSAP (ScrollTrigger, SplitText, ScrambleText), Lenis
- **Deployment:** GitHub Actions, GitHub Pages

---

## 📂 專案結構 (Project Structure)

```text
├── .github/
│   └── workflows/       # GitHub Actions CI/CD
├── public/              # 靜態圖片、圖示與證照資源
└── src/
    ├── components/      # 頁面功能元件
    │   ├── About/       # 自我介紹與 3D 卡片
    │   ├── Contact/     # 聯絡資訊
    │   ├── Experience/  # 專案經歷與技術展示
    │   ├── Hero/        # 首頁
    │   ├── SectionIndicator/    # 側邊滾動進度與文字解碼指示器
    │   ├── SkillsAndCertifications/    # 技能跑馬燈與證照輪播
    │   └── ThemeToggle/    # 雙主題切換及邏輯
    ├── data/            # 資料
    ├── layouts/         # HTML Head 與全域設定
    ├── pages/           # 頁面入口
    ├── scripts/         # GSAP 與 Lenis 初始化
    ├── styles/          # 全域樣式與主題變數
    └── types/           # TypeScript 型別定義

```
