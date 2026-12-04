import { lenis, gsap } from '@scripts/smooth-scroll'

const contactSection = document.querySelector<HTMLElement>('#contact')

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
        const hash = link.getAttribute('href')
        if(!hash) return

        e.preventDefault()

        // Contact 特殊轉場
        if (hash === '#contact' && contactSection) {

            gsap.getById('contact-transition')?.kill()

            const title = contactSection.querySelector<HTMLHeadingElement>("h2")
            const paragraphs = contactSection.querySelectorAll<HTMLParagraphElement>("p")
            const links = contactSection.querySelectorAll<HTMLAnchorElement>(".contact-link")

            gsap.set([title, paragraphs, links], {
                xPercent: 200,
                autoAlpha: 0,
            })

            // 瞬間跳轉到 Contact 的實際文件位置
            lenis.scrollTo(contactSection, {
                immediate: true,
            })


            const contactTl = gsap.timeline({
                id: 'contact-transition',
                defaults: {
                    duration: 0.8,
                    ease: 'power3.inOut',
                },
                onComplete: () => {
                    history.pushState(null, '', hash)
                },
            })

            contactTl.to(title, {
                xPercent: 0,
                autoAlpha: 1,
            })

            contactTl.to(paragraphs, {
                xPercent: 0,
                autoAlpha: 1,
                stagger: 0.2,
            }, "-=0.3")

            contactTl.to(links, {
                xPercent: 0,
                autoAlpha: 1,
            }, "-=0.6")
            return
        }

        const target = document.querySelector<HTMLElement>(hash)
        if (!target) return

        lenis.scrollTo(target, {
            duration: 1,
            offset: 0,
        })
        history.pushState(null, '', hash)
    })
})