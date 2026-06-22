// 学习示例 7 —— 函数式取值与相对值
// 知识点:vars 用函数按 index 返回不同值、相对值 "+=" / "-="、字符串随机 "random()"
// 参考 skill:gsap-core「Function-based values / Relative values」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

const BARS = Array.from({ length: 12 }, (_, i) => i)

export function Ex7() {
    const container = useRef<HTMLDivElement>(null)
    const tl = useRef<gsap.core.Timeline>(null)

    const { contextSafe } = useGSAP(() => {
        tl.current = gsap.timeline({ repeat: -1, yoyo: true })

        tl.current.to(".bar7", {
            // 函数式:每个目标根据下标返回不同高度(正弦分布)
            scaleY: (i) => 0.3 + Math.abs(Math.sin(i * 0.6)) * 1.2,
            // 字符串随机:GSAP 对每个目标分别求值
            backgroundColor: "random([#22d3ee, #f472b6, #a78bfa, #34d399])",
            transformOrigin: "bottom",
            duration: 0.8,
            ease: "sine.inOut",
            stagger: { each: 0.05, from: "edges" },
        })
    }, { scope: container })

    // 相对值:每次点击在当前角度上 +60°(不重置)
    const nudge = contextSafe(() => {
        gsap.to(".knob", { rotation: "+=60", duration: 0.4, ease: "back.out(2)" })
    })

    return (
        <section ref={container} className="p-10 bg-slate-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 7 · 函数式与相对值</h2>
            <p className="text-slate-400 mb-8">按 index 返回不同值 · "random()" · "+=" 相对累加</p>

            <div className="flex items-end gap-2 h-40 mb-10">
                {BARS.map((i) => (
                    <div key={i} className="bar7 w-6 h-24 rounded-t bg-cyan-400" />
                ))}
            </div>

            <button onClick={nudge} className={cn("flex items-center gap-3 px-4 py-2 rounded-lg bg-white/10 active:scale-95")}>
                <span className="knob block w-10 h-10 rounded bg-fuchsia-500 relative">
                    <span className="absolute left-1/2 top-1 -translate-x-1/2 w-1 h-3 bg-white rounded" />
                </span>
                每次 +60°(相对值)
            </button>
        </section>
    )
}
