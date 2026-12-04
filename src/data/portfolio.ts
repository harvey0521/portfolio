import type { Certificate, Contact, Experience, Skills } from "@type/index";

export const about: string[] = [
  "畢業於致理科技大學資訊管理系，並在求學期間累積企業金融系統的實際開發經驗。從既有系統維護、業務功能開發，到 Python 自動化工具的實作，逐步累積不同面向的開發經驗。",
  "在開發過程中，比起讓功能單純地運作，我更喜歡理解程式背後的設計邏輯、不同模組之間的協作方式，以及如何讓系統更容易維護與擴充。",
  "實務上曾參與 Bootstrap 版本升級、Vue 2 至 Vue 3 遷移、共用元件與工具模組設計，以及前後端 API 整合與問題排查，也接觸過 SIT／UAT 測試、問題驗證與系統交付流程。",
  "目前持續探索軟體開發與資訊安全領域，希望透過不斷學習與實作，拓展技術的廣度與深度，逐步成長為能獨立分析問題、設計解決方案並打造穩定系統的開發者。"
]

export const skills: Skills[] = [
    {
        title: "Web development",
        skills: [
            {
                name: "Vue.js (2/3)",
                icon: "vue"
            },
            {
                name: "TypeScript",
                icon: "typeScript"
            },
            {
                name: "Astro",
                icon: "astro"
            },
            {
                name: "JQuery",
                icon: "jQuery"
            },
            {
                name: "Bootstrap",
                icon: "bootstrap"
            },
            {
                name: "DataTables",
                icon: ""
            },
            {
                name: "Tailwind CSS",
                icon: "tailwind"
            },
            {
                name: "Python",
                icon: "python"
            },
            {
                name: "Flask",
                icon: "flask"
            },
            {
                name: "FastAPI",
                icon: "fast-api"
            },
            {
                name: "Java",
                icon: "java"
            },
            {
                name: "Spring Boot",
                icon: "spring-boot"
            },
            {
                name: "C#",
                icon: "csharp"
            },
            {
                name: "MSSQL",
                icon: "mssql"
            },
            {
                name: "MySQL",
                icon: "mysql"
            },
            {
                name: "REST APIs",
                icon: "rest-apis"
            },
            {
                name: "Git/Git Flow",
                icon: "git"
            },
            {
                name: "SIT/UAT",
                icon: ""
            },
            {
                name: "Testing",
                icon: ""
            },
            {
                name: "Accessibility/ARIA",
                icon: ""
            },
            {
                name: "Documentation",
                icon: ""
            },
        ]
    },
    {
        title: "Automation",
        skills: [
            {
                name: "Node.js",
                icon: "nodejs"
            },
            {
                name: "node-html-parser",
                icon: ""
            },
            {
                name: "Python",
                icon: "python"
            },
            {
                name: "Playwright",
                icon: "playwright"
            },
            {
                name: "requests",
                icon: ""
            },
            {
                name: "BeautifulSoup",
                icon: ""
            },
            { 
                name: "Selenium", 
                icon: "" 
            },
            {
                name: "Pandas",
                icon: "pandas"
            },
        ]
    },
]

export const certificates: Certificate[] = [
    {
        domain: "Info_Security",
        title: "ISO/IEC 27001:2022",
        issued: "AFNOR Group",
        src: ""
    },
    {
        domain: "Network_Sec",
        title: "IT Specialist: Network Security",
        issued: "Pearson VUE / Certiport",
        src: ""
    },
    {
        domain: "Mobile_Dev",
        title: "App Inventor 雲端手機程式設計",
        issued: "中華民國電腦教育發展協會 (CCEA)",
        src: ""
    },
    {
        domain: "Software_Dev",
        title: "Python 程式設計",
        issued: "中華民國電腦教育發展協會 (CCEA)",
        src: ""
    },
    {
        domain: "Cloud_Computing",
        title: "雲端運算與服務",
        issued: "中華民國電腦教育發展協會 (CCEA)",
        src: ""
    },
    {
        domain: "IoT_Tech",
        title: "物聯網智慧應用及技術 (IOT Application and Technology)",
        issued: "電腦技能基金會 (TQC)",
        src: ""
    },
    {
        domain: "E_Commerce",
        title: "電子商務概論 (Fundamentals of e-Commerce)",
        issued: "電腦技能基金會 (TQC)",
        src: ""
    },
    {
        domain: "Enterprise_Plan",
        title: "企業電子化助理規劃師",
        issued: "中華民國電腦技能基金會 (CSF)",
        src: ""
    },
    {
        domain: "Business_Strategy",
        title: "TBSA 商務企劃能力 (進階檢定 Advanced)",
        issued: "台灣商務策劃協會 (TBSA)",
        src: ""
    },
    {
        domain: "ICT_Language",
        title: "English Vocabulary Quotient in ICT (Expert - Tier Four)",
        issued: "Global Learning & Assessment Development (GLAD)",
        src: ""
    },
]

export const experiences: Experience[] = [
    {
        type: "Enterprise_System",
        status: {
            color: "bg-blue-400",
            text: "ACTIVE"
        },
        title: "企業網路銀行",
        description: "開發與架構重構，涵蓋功能開發、資料處理、API 串接、共用元件、系統升級、測試與問題排查，並持續維護及優化既有系統。",
        technologies: ["HTML", "CSS","JavaScript", "jQuery", "Vue 2", "Bootstrap", "Tom Select", "Vanilla Calendar", "Axios"],
        detail: [
            "負責交易、繳費／繳稅及查詢等功能，包含 API 串接、資料處理、表單驗證與流程設計。",
            "建立及擴充共用元件與工具，整理重複邏輯與資料處理流程，提升系統維護性。",
            "Bootstrap 3 → 5 整站升級，處理第三方套件版本更新及相關相容性問題。",
            "處理前後端資料傳遞、欄位規格及資料驗證，並協助確認上下行資料內容。",
            "處理開發及測試過程中的功能異常、資料問題與簽章驗證問題，協助追蹤並完成修正。",
            "負責功能測試、問題重現、修正驗證、SIT／UAT 測試及測試報告製作。",
        ],
        butttonText: "EXEC_REPORT",
    },
    {
        type: "Enterprise_System",
        status: {
            color: "bg-blue-400",
            text: "ACTIVE"
        },
        title: "友善網路銀行",
        description: "主要負責功能開發與系統維護，包含戶名查詢、防詐提示、無障礙功能及資料驗證與問題排查等。",
        technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap"],
        detail: [
            "負責戶名查詢、打詐警訊及相關交易功能，涵蓋不同交易情境與資料處理流程。",
            "處理查詢結果、交易資料及上下行欄位，並依系統規格調整資料處理邏輯。",
            "持續處理既有功能修改、需求調整及開發過程中的各類異常問題。",
            "打詐警訊、無障礙服務等功能調整，改善既有系統功能。",
            "執行功能測試及異常驗證，並配合測試流程製作相關測試文件。",
        ],
        butttonText: "EXEC_REPORT",
    },
    {
        type: "Enterprise_System",
        status: {
            color: "bg-blue-400",
            text: "ACTIVE"
        },
        title: "後台內部人員系統",
        description: "開發外幣債券查詢、繳費/稅查詢、個人資料修改等功能,目前仍持續進行邏輯重構與優化。",
        technologies: ["Vue 3", "Ant Design", "Pinia", "Router"],
        detail: [
            "負責查詢、資料維護及交易相關功能，包含 API 串接、欄位規劃與資料處理。",
            "處理登入資訊、使用者資料及頁面狀態，排查頁面重新整理後資料遺失等問題。",
            "處理功能異常、資料問題及 API 串接問題，進行問題重現、原因確認與修正。",
            "執行功能測試、問題驗證及修正測試，並持續維護既有功能。",
        ],
        butttonText: "EXEC_REPORT",
    },
    {
        type: "Open_Source",
        status: {
            color: "bg-zinc-400",
            text: "ARCHIVED"
        },
        title: "自動化新聞輿情爬蟲系統",
        description: "使用 Python 開發的多來源新聞爬蟲系統，整合 Selenium、Playwright 與 BeautifulSoup，實現動態網頁資料擷取、內容清洗與自動化報表生成。",
        technologies: ["Python", "Playwright", "Selenium", "BeautifulSoup"],
        link: "https://github.com/harvey0521/news-scraper.git",
        butttonText: "VIEW_GITHUB",
    },
    {
        type: "Open_Source",
        status: {
            color: "bg-cyan-500",
            text: "DEPLOYED"
        },
        title: "身分認證與資料管理系統",
        description: "基於 Vue 3 與 Python 開發的前後端分離系統，後端採用 DAO/VO 架構實現資料封裝與 CRUD API，並整合 GitHub Actions CI/CD 流程自動化部署至 Render 雲端平台。",
        technologies: ["Vue 3", "Python", "RESTful API", "GitHub Actions", "Render", "TiDB Cloud"],
        link: "https://github.com/harvey0521/identity-system.git",
        butttonText: "VIEW_GITHUB",
    },
]

export const contact: Contact = {
    title: "OPEN TO OPPORTUNITIES",
    contents: [
        "目前正積極尋找軟體開發相關的工作機會，希望能將過去累積的企業系統開發經驗與技術實作能力，運用在更多實際專案中。",
        "如果你正在尋找具備實務開發經驗、樂於學習與挑戰的開發人才，歡迎與我聯繫，期待有機會進一步交流。"
    ],
    contactLinks: [
        {
            name: "Email",
            icon: '<svg class="h-5 w-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>',
            href: "mailto:a980052@gmail.com",
            text: "a980052@gmail.com",
            copy: {
                data: "a980052@gmail.com",
                text: "COPY EMAIL"
            }
        }
    ],
    navLinks: [
        { text: "HOME", href: ""},
        { text: "ABOUT", href: "#about"},
        { text: "SKILLS", href: "#skills-certifications" },
        { text: "EXPERIENCE", href: "#experience" },
        { text: "CONTACT", href: "#contact" }
    ]
}