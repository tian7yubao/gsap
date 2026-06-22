// 学习示例 18 —— Flip 布局动画(FLIP)
// 知识点:Flip.getState 抓取当前布局 → 改 DOM/类名 → Flip.from 从旧状态过渡到新状态
// 参考 skill:gsap-plugins「Flip」

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Flip } from "gsap/Flip"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, Flip)

const ITEMS = ["🍎", "🍊", "🍇", "🍓", "🥝", "🍑"]

export function Ex18() {
    const container = useRef<HTMLDivElement>(null)
    const [expanded, setExpanded] = useState(false)
    // 保存 contextSafe,供 React 状态切换时调用
    const ctxSafe = useRef<(fn: () => void) => () => void>(null)

    const { contextSafe } = useGSAP(() => {
        ctxSafe.current = contextSafe
    }, { scope: container })

    const toggle = () => {
        // 1) 改变前抓取布局状态
        const state = Flip.getState(".flip-item")
        // 2) 改变 DOM(这里通过 React state 切换布局类)
        setExpanded((v) => !v)
        // 3) 渲染后,从旧状态平滑过渡到新状态
        requestAnimationFrame(() => {
            ctxSafe.current?.(() => {
                Flip.from(state, { duration: 0.6, ease: "power2.inOut", absolute: true, stagger: 0.05 })
            })()
        })
    }

    return (
        <section ref={container} className="p-10 bg-slate-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 18 · Flip 布局动画</h2>
            <p className="text-slate-400 mb-6">getState → 改布局 → Flip.from 自动补间两套布局之间的差异</p>

            <button onClick={toggle} className="px-4 py-2 rounded-lg bg-emerald-500 font-semibold active:scale-95 mb-8">
                切换布局({expanded ? "网格" : "横排"})
            </button>

            <div className={cn("flex flex-wrap gap-3", expanded && "max-w-xs")}>
                {ITEMS.map((it) => (
                    <div
                        key={it}
                        className={cn(
                            "flip-item flex items-center justify-center rounded-xl bg-white/10 text-3xl",
                            expanded ? "w-20 h-20" : "w-14 h-14",
                        )}
                    >
                        {it}
                    </div>
                ))}
            </div>
        </section>
    )
}
