import { gsap, SplitText } from "@scripts/smooth-scroll"

const initAnimations = (): void => {
    const about = document.querySelector<HTMLDivElement>("#about")
    if(!about) return
    const badgeContainer = document.querySelector<HTMLDivElement>("#badgeContainer")
    const bioSection = document.querySelector<HTMLDivElement>("#bioSection")
    const paragraphs = Array.from(about.querySelectorAll<HTMLParagraphElement>("p"))

    if(!badgeContainer || !bioSection) return

    gsap.fromTo(badgeContainer, { y: 80, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
        trigger: about,
        start: "top 50%",
        toggleActions: "play none none none",
        fastScrollEnd: true,
        // markers: true
        },
    })

    paragraphs.forEach((p) => {
        gsap.fromTo(
            p,
            { y: 60, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: p,
                    start: "top 80%",
                    toggleActions: "play none none none",
                    fastScrollEnd: true,
                },
            }
        )
    })

    const split = new SplitText(paragraphs, {
        type: "chars",
    })

    gsap.fromTo(split.chars,{ opacity: 0.25 }, {
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
            trigger: bioSection,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.4
        },
    })
}
initAnimations()