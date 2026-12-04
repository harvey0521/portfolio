import { gsap } from "@scripts/smooth-scroll"
import type { Point } from "@type/index"

const CENTER: Point = { x: 250, y: 250 }

const RX = 45
const RY = 18

const randomOffset = (base: number, range: number):number => Math.round(base + (Math.random() * 2 - 1) * range)

const getCssColor = (varName: string, fallback: string) => getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || fallback

const initCyberMap = (): void => {
    const cyberMap = document.querySelector("#CyberMap")
    if (!cyberMap) return
    const coreGlobe = cyberMap.querySelector<SVGGElement>("#coreGlobe")
    // const coreBlur = cyberMap.querySelector<SVGFEGaussianBlurElement>("#core-blur")
    const navEls = Array.from(cyberMap.querySelectorAll<SVGAElement>(".nav-node"))
    const subEls = Array.from(cyberMap.querySelectorAll<SVGCircleElement>(".sub-node"))
    const radialLines = Array.from(cyberMap.querySelectorAll<SVGLineElement>(".radial-line"))
    const backDot = cyberMap.querySelector<SVGCircleElement>(".gyro-dot-back")
    const frontDot = cyberMap.querySelector<SVGCircleElement>(".gyro-dot-front")
    // const pulseDots = cyberMap.querySelectorAll<SVGCircleElement>(".pulse-dot")
    const innerPoly = cyberMap.querySelector<SVGPolygonElement>(".inner-polygon")
    const outerPoly = cyberMap.querySelector<SVGPolygonElement>(".outer-polygon")

    const orbit = { angle: 0 }
    gsap.to(orbit, {
        angle: Math.PI * 2,
        duration: 6,
        repeat: -1,
        ease: "none",
        onUpdate: () => {
            const rad = orbit.angle
            const x = RX * Math.cos(rad)
            const y = RY * Math.sin(rad)

            // 判斷目前在後半圈（地球後面）還是前半圈（地球前面）
            const isBack = y < 0

            // 讓白球在前面略大 (2.4)、繞到後面略小 (1.6)，增加 3D 景深感
            const radius = 2 + 0.4 * Math.sin(rad)

            const cx = String(CENTER.x + x)
            const cy = String(CENTER.y + y)
            const r = radius.toFixed(2)

            if (backDot && frontDot) {
            // 哪一顆該出現就更新哪一顆的位置與顯示狀態
            const activeDot = isBack ? backDot : frontDot
            const hiddenDot = isBack ? frontDot : backDot

            activeDot.setAttribute("cx", cx)
            activeDot.setAttribute("cy", cy)
            activeDot.setAttribute("r", r)
            activeDot.setAttribute("opacity", "1")

            hiddenDot.setAttribute("opacity", "0")
            }
        },
    })

    const navTargets: Point[] = navEls.map(n => ({
        x: randomOffset(Number(n.dataset.baseX), 25),
        y: randomOffset(Number(n.dataset.baseY), 25)
    }))

    const subTargets: Point[] = subEls.map(s => ({
        x: randomOffset(Number(s.dataset.baseX), 20),
        y: randomOffset(Number(s.dataset.baseY), 20)
    }))

    innerPoly?.setAttribute("points", navTargets.map(p => `${p.x} ${p.y}`).join(", "))
    outerPoly?.setAttribute("points", navTargets.flatMap((p, i) => [`${p.x} ${p.y}`, `${subTargets[i].x} ${subTargets[i].y}`]).join(", "))

    subEls.forEach((el, i) => {
        el.setAttribute("cx", String(subTargets[i].x))
        el.setAttribute("cy", String(subTargets[i].y))
        gsap.set(el, { scale: 0, opacity: 0, transformOrigin: "center center" })
    })

    navEls.forEach((el) => {
        const rings = el.querySelector(".node-rings")
        const label = el.querySelector(".node-label")
        gsap.set(el, { x: CENTER.x, y: CENTER.y, opacity: 0 })
        gsap.set(rings, { scale: 0, transformOrigin: "center center" })
        gsap.set(label, { opacity: 0 })
    })

    const polyLen = innerPoly?.getTotalLength()
    gsap.set(innerPoly, { strokeDasharray: polyLen, strokeDashoffset: polyLen })

    const introTl = gsap.timeline()

    introTl.fromTo(coreGlobe,{
        scale: 0.5,
        opacity: 0.15,
        svgOrigin: `${CENTER.x} ${CENTER.y}`
    },{
        scale: 1,
        opacity: 1,
        duration: 0.6, 
        ease: "power2.out"
    }, 0)

    navEls.forEach((el, i) => {
        const target = navTargets[i]
        const rings = el.querySelector(".node-rings")
        const label = el.querySelector(".node-label")
        const startAt = 0.4 + i * 0.06

        introTl.to(el, {
            x: target.x,
            y: target.y,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        }, startAt)
        introTl.to(rings, {
            scale: 1,
            duration: 0.9,
            ease: "back.out(1.4)"
        }, startAt)
        introTl.to(label, {
            opacity: 1,
            duration: 0.5,
            ease: "power2.out"
        }, startAt + 0.55)
    })

    introTl.to(radialLines, {
        attr: {
            x2: i => navTargets[i].x,
            y2: i => navTargets[i].y
        },
        stagger: 0.06,
        duration: 1.1,
        ease: "power2.out"
    }, 0.5)

    introTl.set(innerPoly, {
        opacity: 1,
    }, 1.5)

    introTl.to(innerPoly, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(innerPoly, { clearProps: "strokeDasharray,strokeDashoffset" })
        },
    }, 1.5)

    introTl.to(outerPoly, { 
        opacity: 1, 
        duration: 0.8, 
        ease: "power2.out" 
    }, 1.7)

    introTl.to(subEls, { 
        scale: 1, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.12,
        ease: "back.out(2)" 
    }, 1.6)

    introTl.add(() => bindHoverInteractions(navEls, radialLines), 2.3)
}

const bindHoverInteractions = (navEls: SVGAElement[], radialLines: SVGLineElement[]) => {
    const getSubtleStroke = () => {
        const fg = getCssColor("--fg", "#f8fafc")
        const [r, g, b] = gsap.utils.splitColor(fg)
        return `rgba(${r}, ${g}, ${b}, 0.2)`
    }
    
    navEls.forEach((navEl, activeIndex) => {
        const ring = navEl.querySelector(".node-rings")
        const label = navEl.querySelector(".node-label")
        
        navEl.addEventListener("mouseenter", () => {
            const accent = getCssColor("--accent", "#34d399")
            const subtleStroke = getSubtleStroke()

            gsap.to(ring, { scale: 1.18, duration: 0.3, ease: "power2.out" })
            gsap.to(label, { fill: accent, duration: 0.25 })

            radialLines.forEach((line, i) => {
                const isCurrent = i === activeIndex
                gsap.to(line, {
                    stroke: isCurrent ? accent : subtleStroke,
                    strokeWidth: isCurrent ? 2 : 1,
                    opacity: isCurrent ? 1 : 0.25,
                    duration: 0.3,
                })
            })
        })

        navEl.addEventListener("mouseleave", () => {
            gsap.to(ring, { scale: 1, duration: 0.3, ease: "power2.out" })
            gsap.to(label, {
                fill: getCssColor("--fg", "#f8fafc"),
                duration: 0.25,
                onComplete: () => {
                    gsap.set(label, { clearProps: "fill" })
                }
            })

            radialLines.forEach((line, i) => {
                gsap.to(line, {
                    stroke: getSubtleStroke(),
                    strokeWidth: 1,
                    opacity: 1,
                    duration: 0.3,
                    onComplete: () => {
                        gsap.set(line, { clearProps: "stroke" })
                    }
                })
            })
        })
    })
}
initCyberMap()