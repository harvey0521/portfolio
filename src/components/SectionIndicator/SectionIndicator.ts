import { gsap, ScrollTrigger } from "@scripts/smooth-scroll";

document.addEventListener("DOMContentLoaded", () => {
    const statusText = document.getElementById("status-text");
    if (!statusText) return;

    const sectionMapping = [
        { id: "#hero", text: "AVAILABLE FOR OPPORTUNITIES" },
        { id: "#about", text: "PROFILE_OVERVIEW" },
        { id: "#skills-certifications", text: "EXPERTISE & CREDENTIALS" },
        { id: "#experience", text: "ENGINEERING_EXP" },
        { id: "#contact", text: "INITIATE_CONNECTION" }
    ];

    let currentText = "";

    const updateStatusText = (newText: string) => {
        if (newText === currentText) return;
        currentText = newText;

        gsap.to(statusText, {
            duration: 0.8,
            scrambleText: {
                text: newText,
                chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_<>[]",
                revealDelay: 0.1,
                speed: 0.5
            },
            ease: "none"
        });
    }

    sectionMapping.forEach(({ id, text }) => {
        const section = document.querySelector<HTMLElement>(id);
        if (!section) return;

        ScrollTrigger.create({
            trigger: section,
            start: "top 50%",
            end: "bottom 50%",
            onEnter: () => {
                // 確保區塊目前為顯示狀態 (高度 > 0) 才觸發
                if (section.offsetHeight > 0) updateStatusText(text);
            },
            onEnterBack: () => {
                if (section.offsetHeight > 0) updateStatusText(text);
            }
        });
    });
});