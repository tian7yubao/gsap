// 学习示例 14 —— ScrollTrigger:scrub 擦除 + pin 钉住
// 知识点:把 timeline 进度绑定到滚动(scrub)、pin 钉住区块、ScrollTrigger 应挂在时间轴上
// 参考 skill:gsap-scrolltrigger「Scrub / Pinning / Timeline + ScrollTrigger」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Ex14() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // ScrollTrigger 放在 timeline 上(不要放在子 tween 上)
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".pin-stage",
                start: "top top",
                end: "+=1500",   // 钉住期间需要滚动 1500px
                scrub: 1,        // 进度跟随滚动,1s 平滑追赶
                pin: true,       // 钉住该区块
                // markers: true,
            },
            defaults: { ease: "none" }, // scrub 场景下通常用线性
        })

        // 动画的是 pinned 区块内的子元素,而不是被钉住的元素本身
        tl.to(".pin-box", { x: 300, rotation: 180 })
            .to(".pin-box", { y: 120, backgroundColor: "#f472b6" })
            .to(".pin-box", { x: 0, rotation: 360 })
            .to(".pin-progress", { scaleX: 1, transformOrigin: "left" }, 0) // 与整段同步的进度条
    }, { scope: container })

    return (
        <section ref={container} className="bg-slate-950 text-white">
            <div className="p-10">
                <h2 className="text-2xl font-bold mb-2">示例 14 · scrub 擦除 + pin 钉住</h2>
                <p className="text-slate-400">向下滚动:区块被钉住,动画进度跟随滚动</p>
            </div>

            {/* 被钉住的整屏舞台 */}
            <div className="pin-stage h-screen flex flex-col items-center justify-center bg-indigo-950 overflow-hidden">
                <div className="relative w-full max-w-2xl h-64">
                    <div className="pin-box absolute left-0 top-1/2 w-20 h-20 rounded-xl bg-cyan-400" />
                </div>
                <div className="w-full max-w-2xl h-2 bg-white/10 rounded mt-8">
                    <div className="pin-progress h-full w-full origin-left scale-x-0 rounded bg-cyan-400" />
                </div>
                <p className="text-slate-400 mt-4">滚动驱动的进度 ↑</p>
            </div>

            <div className="p-10 text-slate-400">钉住结束,页面继续向下 ↓</div>
        </section>
    )
}
