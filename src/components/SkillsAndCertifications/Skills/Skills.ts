import { gsap } from "@scripts/smooth-scroll"

const tracks = document.querySelectorAll<HTMLElement>(".skill-track")

tracks.forEach(track => {
    const firstGroup = track.querySelector<HTMLElement>(".skill-group")

    const marquee = track.closest<HTMLElement>(".skill-marquee")

    if (!firstGroup || !marquee) return

    // 取得第一組技能的實際寬度
    const getDistance = () => firstGroup.offsetWidth

    // 統一移動速度 每秒 80px
    const getDuration = () => getDistance() / 80

    const tween = gsap.to(track, {
        x: () => -getDistance(),
        duration: getDuration,
        repeat: -1,
        ease: "none",
        overwrite: "auto",
    })

    // 滑鼠進入可視區域時暫停
    marquee.addEventListener("mouseenter", () => tween.pause())

    marquee.addEventListener("mouseleave", () => tween.play())
})
