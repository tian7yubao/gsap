// 学习示例 13 —— ScrollTrigger 基础:进入视口触发
// 知识点:scrollTrigger 配置、start/end、toggleActions、markers(开发用)
// 参考 skill:gsap-scrolltrigger

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const ROWS = Array.from({ length: 6 }, (_, i) => i)

export function Ex13() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // 每个 .reveal 进入视口时播放,离开顶部时反向(toggleActions)
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            gsap.from(el, {
                autoAlpha: 0,
                x: -80,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",                       // 元素顶到达视口 85% 处时开始
                    toggleActions: "play none none reverse", // 进入播放,回滚时反向
                    // markers: true,                       // 调试时打开,生产请移除
                },
            })
        })
        // useGSAP 卸载时自动 kill 所有 ScrollTrigger
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 13 · ScrollTrigger 基础</h2>
            <p className="text-slate-400 mb-8">向下滚动,每行进入视口时滑入(toggleActions)</p>

            <div className="space-y-6">
                {ROWS.map((i) => (
                    <div
                        key={i}
                        className={cn(
                            "reveal flex items-center gap-4 p-5 rounded-xl",
                            "bg-gradient-to-r from-slate-800 to-slate-700",
                        )}
                    >
                        <span className="w-12 h-12 rounded-lg bg-cyan-400 flex items-center justify-center font-bold text-slate-900">
                            {i + 1}
                        </span>
                        <span className="text-lg">滚动触发的内容行 #{i + 1}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
