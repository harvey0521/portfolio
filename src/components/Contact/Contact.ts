import { gsap } from "@scripts/smooth-scroll"
const initContact = (): void => {
    const contactSection = document.querySelector<HTMLElement>('#contact')
    if(!contactSection) return
    const title = contactSection.querySelector<HTMLHeadingElement>("h2")
    const paragraphs = contactSection.querySelectorAll<HTMLParagraphElement>("p")
    const links = contactSection.querySelectorAll<HTMLAnchorElement>(".contact-link")
    const copyBtn = document.querySelectorAll<HTMLButtonElement>(".copy-btn")
    
    gsap.getById('contact')?.kill()

    gsap.set([title, paragraphs, links], {
        yPercent: 100,
        scale: 0,
        transformOrigin: "center center"
    })

    const contactTl = gsap.timeline({
        id: 'contact',
        defaults: {
            duration: 0.8,
            ease: 'back.out(1.4)',
        },
        scrollTrigger: {
            trigger: contactSection,
            start: "top 50%",
            toggleActions: "play none none none",
            fastScrollEnd: true,
            // markers: true
        }
    })

    contactTl.to(title, {
        yPercent: 0,
        scale: 1,
    })

    contactTl.to(paragraphs, {
        yPercent: 0,
        scale: 1,
        stagger: 0.2,
    }, "-=0.3")

    contactTl.to(links, {
        yPercent: 0,
        scale: 1,
        stagger: 0.2,
    }, "-=0.6")

    copyBtn.forEach(btn => {
        const tooltip = btn.querySelector<HTMLSpanElement>(".tooltip")
        const copyIcon = btn.querySelector<SVGElement>(".copy-icon")
        const checkIcon = btn.querySelector<SVGElement>(".check-icon")
        const toggleCopyIcon = (isCopied: boolean) => {
            if(!copyIcon || !checkIcon) return
            copyIcon.classList.toggle("hidden", isCopied)
            checkIcon.classList.toggle("hidden", !isCopied)
        }
        btn.addEventListener("click", async () => {
            const text = btn.dataset.copy
            if (!text || !tooltip) return
            const originalText = tooltip.textContent
            await navigator.clipboard.writeText(text)
            tooltip.textContent = "COPIED ✓"
            toggleCopyIcon(true)
            setTimeout(() => {
                toggleCopyIcon(false)
                tooltip.textContent = originalText
            }, 2000)
        })
    })
}
initContact()