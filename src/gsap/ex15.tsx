// 学习示例 15 —— ScrollTrigger.batch 批量入场
// 知识点:为多个元素批量创建 ScrollTrigger,回调收到「同一批」元素做统一 stagger
// 参考 skill:gsap-scrolltrigger「ScrollTrigger.batch()」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const CARDS = Array.from({ length: 12 }, (_, i) => i)

export function Ex15() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        gsap.set(".batch-card", { autoAlpha: 0, y: 60 })

        // batch:把同一时间进入视口的卡片归为一批,整批一起 stagger 入场
        ScrollTrigger.batch(".batch-card", {
            start: "top 90%",
            onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.1, overwrite: true }),
            onLeaveBack: (els) => gsap.set(els, { autoAlpha: 0, y: 60, overwrite: true }),
        })
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 15 · ScrollTrigger.batch 批量</h2>
            <p className="text-slate-400 mb-8">同一批进入视口的卡片统一交错入场</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {CARDS.map((i) => (
                    <div
                        key={i}
                        className={cn(
                            "batch-card h-28 rounded-xl flex items-center justify-center text-xl font-bold",
                            "bg-gradient-to-br from-fuchsia-500 to-indigo-500",
                        )}
                    >
                        {i + 1}
                    </div>
                ))}
            </div>
        </section>
    )
}
