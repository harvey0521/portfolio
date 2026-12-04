import { gsap, ScrollTrigger } from "@scripts/smooth-scroll"

gsap.registerPlugin(ScrollTrigger)

const experience = document.querySelector<HTMLElement>("#experience")

const setReportState = (el: HTMLElement, forceOpen?: boolean): void => {
    const button = el.querySelector<HTMLButtonElement>(".experience-trigger")
    const detail = el.querySelector<HTMLElement>(".experience-detail")
    if (!button || !detail) return

    const currentIsOpen = detail.style.gridTemplateRows === "1fr"
    const nextIsOpen = forceOpen ?? !currentIsOpen

    if (currentIsOpen === nextIsOpen) return

    const arrow = el.querySelector<SVGElement>(".arrow")
    const btnText = button.querySelector<HTMLSpanElement>(".button-text")

    detail.style.gridTemplateRows = nextIsOpen ? "1fr" : "0fr"
    if (btnText) {
        btnText.textContent = (nextIsOpen ? button.dataset.closeText : button.dataset.openText) ?? ""
    }
    arrow?.classList.toggle("rotate-90", nextIsOpen)
}

const initScrollStack = () => {
    const cards = document.querySelectorAll<HTMLElement>(".experience-card")
    if (!cards.length) return

    cards.forEach((card) => {
        const button = card.querySelector<HTMLButtonElement>(".experience-trigger")
        button?.addEventListener("click", () => setReportState(card))
    })

    // 100svh 不會隨手機網址列收合/展開而改變
    const probe = document.createElement("div")
    probe.style.cssText =
        "position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none"
    document.body.appendChild(probe)
    const getViewportH = () => probe.offsetHeight || window.innerHeight

    const baseTop = window.innerWidth < 768 ? 96 : 200
    const startDistance = 480
    const endDistance = 100
    const smoothEase = gsap.parseEase("sine.inOut")

    const updateCardsOpacity = () => {
        const viewportH = getViewportH()

        for (let i = 0; i < cards.length; i++) {
            const currentCard = cards[i]
            const nextCard = cards[i + 1]

            const stickyTop = Math.min(baseTop, viewportH - currentCard.offsetHeight - 50)
            const topPx = `${stickyTop}px`
            if (currentCard.style.top !== topPx) currentCard.style.top = topPx

            if (!nextCard) continue

            const distance = nextCard.getBoundingClientRect().top - baseTop

            if (distance <= startDistance) {
                const rawProgress = gsap.utils.clamp(
                    0, 1, (distance - endDistance) / (startDistance - endDistance)
                )
                const progress = smoothEase(rawProgress)

                currentCard.style.opacity = progress.toFixed(3)
                currentCard.style.transform =
                    `translate3d(0, ${(-45 * (1 - progress)).toFixed(2)}px, 0) scale(${(0.93 + 0.07 * progress).toFixed(3)})`
                currentCard.style.filter = `blur(${((1 - progress) * 4).toFixed(2)}px)`
                currentCard.style.pointerEvents = progress < 0.1 ? "none" : "auto"
            } else {
                currentCard.style.opacity = "1"
                currentCard.style.transform = "translate3d(0, 0px, 0) scale(1)"
                currentCard.style.filter = "blur(0px)"
                currentCard.style.pointerEvents = "auto"
            }
        }
    }

    // 卡片展開/收合時高度會變 沒有捲動也要重算 top
    const ro = new ResizeObserver(updateCardsOpacity)
    cards.forEach((card) => ro.observe(card))

    ScrollTrigger.create({
        trigger: experience,
        start: "top bottom",
        end: "bottom top",
        pin: false,
        onUpdate: updateCardsOpacity,
    })

    updateCardsOpacity()
}

initScrollStack()