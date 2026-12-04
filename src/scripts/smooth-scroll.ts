import Lenis from "lenis";
import "lenis/dist/lenis.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { SplitText } from "gsap/SplitText"

// 註冊其他工具
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, SplitText);

// 初始化 Lenis
const lenis = new Lenis({
    duration: 2,
    smoothWheel: true,
});

// Lenis 捲動時通知 ScrollTrigger 更新
lenis.on("scroll", ScrollTrigger.update);

// 使用 GSAP Ticker 驅動 Lenis
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// 關閉 GSAP Lag Smoothing
gsap.ticker.lagSmoothing(0);

export { lenis, gsap, ScrollTrigger, ScrambleTextPlugin, SplitText };