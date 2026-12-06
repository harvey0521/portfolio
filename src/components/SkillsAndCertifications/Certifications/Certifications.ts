import { gsap, ScrollTrigger } from "@scripts/smooth-scroll"

const SLIDEDURATION: number = 5
const IDLEDURATION: number = 5
let idleTimer: ReturnType<typeof setTimeout> | undefined
let progressTween: gsap.core.Tween | undefined

window.addEventListener("load", () => {
    const section = document.querySelector<HTMLDivElement>("#certifications")
    const track = document.querySelector<HTMLDivElement>("#cert-track")
    const slides = document.querySelectorAll<HTMLElement>(".cert-slide")
    const prevBtn = document.querySelector<HTMLButtonElement>("#cert-prev")
    const nextBtn = document.querySelector<HTMLButtonElement>("#cert-next")
    const indicators = document.querySelector<HTMLDivElement>("#cert-indicators")
    const progressDot = document.querySelectorAll<HTMLElement>(".cert-progress-dot")
    const progressThumbs = document.querySelectorAll<HTMLElement>(".cert-progress-thumb")

    if (slides.length === 0) return

    let currentIndex = 0
    const totalSlides = slides.length 

    // 計算相對距離
    const getLoopDelta = (index: number): number => {
        let delta = (index - currentIndex) % totalSlides
        // 處理負數餘數問題 確保 delta 永遠是正的循環
        if (delta < 0) delta += totalSlides
        // 找出最短路徑 如果差距大於總數的一半，代表從另一邊繞過去比較快
        if (delta > totalSlides / 2) delta -= totalSlides
        return delta
    }

    // 所有卡片的中心點對齊軌道中心
    gsap.set(slides, { xPercent: -50, yPercent: -50, transformOrigin: "center center" })

    if(progressThumbs){
        gsap.set(progressThumbs, { width: "100%", scaleX: 0, transformOrigin: "left center" })
    }
    
    const resetProgress = () => {
        gsap.set(progressThumbs, {
            scaleX: 0,
            transformOrigin: "left center",
        })
    }

    const stopAutoplay = () => {
        clearTimeout(idleTimer)
        progressTween?.kill()
        resetProgress()
    }

    const resetIdleTimer = () => {
        stopAutoplay()
        idleTimer = setTimeout(() => {
            updateProgress();
        }, IDLEDURATION * 1000)
    }

    const updateProgress = () => {
        resetProgress()
        const activeThumb = progressThumbs[currentIndex]
        if(progressThumbs) {
            progressTween = gsap.to(activeThumb, {
                scaleX: 1,
                duration: SLIDEDURATION,
                ease: "none",
                onComplete() {
                    currentIndex = (currentIndex + 1) % totalSlides
                    updateCarousel()
                    updateProgress()
                }
            })
        }
    }
    
    const updateIndicators = () => {
        progressDot.forEach((dot, i) => {
            const progressTrack = dot.querySelector<HTMLElement>(".cert-progress-track")
            const progressThumb = dot.querySelector<HTMLElement>(".cert-progress-thumb")
            const isActive = i === currentIndex
            dot.classList.toggle("w-7", isActive)
            dot.classList.toggle("w-4", !isActive)
            progressTrack?.classList.toggle("w-7", isActive)
            progressTrack?.classList.toggle("w-2", !isActive)
            progressThumb?.classList.toggle("bg-accent", isActive)
        })

        const activeDot = progressDot[currentIndex]
        if (indicators && activeDot) {
            indicators.scrollTo({
                left: activeDot.offsetLeft - indicators.clientWidth / 2 + activeDot.offsetWidth / 2,
                behavior: "smooth",
            })
        }
    }

    // 計算每張卡片相對 currentIndex 的位置
    const updateCarousel = () => {
        const isMobile = window.innerWidth < 640
        slides.forEach((slide, i) => {
            // 計算相對距離
            const delta = getLoopDelta(i)

            // 根據相對距離設定視覺參數
            let xOffset = 0
            let scale = 1
            let opacity = 1
            let zIndex = 10 - Math.abs(delta)

            if (delta === 0) {
                // 正中央的主卡片
                xOffset = 0
                scale = 1.05
                opacity = 1
            } else if (Math.abs(delta) === 1) {
                // 左右緊鄰的第一張卡片
                xOffset = delta * (isMobile ? 100 : 110)// 錯開 110% 寬度
                scale = 0.85
                opacity = 0.5
            } else if (Math.abs(delta) === 2) {
                // 左右緊鄰的第二張卡片 (營造更深遠的層次)
                xOffset = delta * 105
                scale = 0.7
                opacity = 0.15
            } else {
                // 更遠的卡片完全隱藏並藏在背後
                xOffset = delta * 100
                scale = 0.5
                opacity = 0
            }

            gsap.to(slide, {
                xPercent: -50 + xOffset, // -50 是原本置中的基準
                scale: scale,
                opacity: opacity,
                zIndex: zIndex,
                duration: 0.6,
                ease: "power3.out",
                force3D: true,
                // 只有相鄰(左右一張)和正中央的卡片可以點擊，避免點到透明層
                pointerEvents: Math.abs(delta) <= 1 ? "auto" : "none"
            })
        })
        updateIndicators()
    }
    updateCarousel()

    // 按鈕點擊
    prevBtn?.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
        updateCarousel()
        resetIdleTimer()
    })

    nextBtn?.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % totalSlides
        updateCarousel()
        resetIdleTimer()
    })

    // 綁定卡片點擊事件：點擊左右側卡片時自動將其切換到中央
    slides.forEach((slide, i) => {
        slide.addEventListener("click", () => {
            // 計算被點擊的相對距離
            const delta = getLoopDelta(i)

            // 不是當前正中央的卡片，就移動它
            if (delta !== 0) {
                // 自動判斷是要 +1 還是 -1  Math.sign 取正負號
                currentIndex = (currentIndex + Math.sign(delta) + totalSlides) % totalSlides
                updateCarousel()
            }
            resetIdleTimer()
        })
    })

    // 手機端左右滑動 判斷滑動方向並執行切換
    const handleSwipe = () => {
        const swipeDistance = touchEndX - touchStartX
        
        if (swipeDistance < -SWIPE_THRESHOLD) {
            // 手指往左滑 下一張  數值為負
            currentIndex = (currentIndex + 1) % totalSlides
            updateCarousel()
            resetIdleTimer()
        } else if (swipeDistance > SWIPE_THRESHOLD) {
            // 手指往右滑 上一張 數值為正
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
            updateCarousel()
            resetIdleTimer()
        }
    }

    let touchStartX = 0
    let touchEndX = 0
    const SWIPE_THRESHOLD = 50 // 防誤觸滑動超過 50px 才判定為有效切換

    // 手指觸碰
    track?.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX
        resetIdleTimer()
    }, { passive: true }) // 不會阻擋滾動

    // 手指離開螢幕的瞬間
    track?.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX
        handleSwipe()
        resetIdleTimer()
    })

    //進度點
    progressDot.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            if (i === currentIndex) return
            currentIndex = i
            updateCarousel()
            resetIdleTimer()
        })
    })
    //進入該區塊再開始計時
    if(section){
        ScrollTrigger.create({
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            onToggle: self => self.isActive ? resetIdleTimer() : stopAutoplay(),
        })
    }
})