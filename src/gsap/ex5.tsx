// 学习示例 5 —— 时间轴进阶:position 参数与 label
// 知识点:position 参数("<" ">" "+=" 标签)、addLabel、timeline defaults、seek 到标签
// 参考 skill:gsap-timeline

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

export function Ex5() {
    const container = useRef<HTMLDivElement>(null)
    const tl = useRef<gsap.core.Timeline>(null)

    const { contextSafe } = useGSAP(() => {
        tl.current = gsap.timeline({
            paused: true,
            defaults: { duration: 0.6, ease: "power2.out" },
        })

        tl.current
            .addLabel("intro")
            .from(".stage-title", { autoAlpha: 0, y: -20 })
            // "<" 与上一条同时开始:副标题与标题一起入场
            .from(".stage-sub", { autoAlpha: 0, y: -10 }, "<")
            .addLabel("cards", "+=0.2")
            // 三张卡片从 cards 标签开始,各自错开 0.15s
            .from(".card", { autoAlpha: 0, y: 40, stagger: 0.15 }, "cards")
            .addLabel("accent")
            // ">" 上一条结束后(默认行为),高亮条展开
            .fromTo(".accent", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left" }, ">")
    }, { scope: container })

    const play = contextSafe(() => tl.current?.restart())
    const toCards = contextSafe(() => tl.current?.tweenTo("cards")) // 平滑播放到某标签
    const toAccent = contextSafe(() => tl.current?.tweenTo("accent"))

    return (
        <section ref={container} className="p-10 bg-indigo-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 5 · 时间轴 position 与 label</h2>
            <p className="text-slate-400 mb-6">"&lt;" 并行 · "+=" 偏移 · 标签跳转</p>

            <div className="flex gap-3 mb-8">
                <button onClick={play} className="px-4 py-2 rounded-lg bg-emerald-500 font-semibold active:scale-95">▶ 从头播放</button>
                <button onClick={toCards} className="px-4 py-2 rounded-lg bg-sky-500 font-semibold active:scale-95">→ 到 cards</button>
                <button onClick={toAccent} className="px-4 py-2 rounded-lg bg-fuchsia-500 font-semibold active:scale-95">→ 到 accent</button>
            </div>

            <h3 className="stage-title text-3xl font-bold">分步编排</h3>
            <p className="stage-sub text-slate-300 mb-6">用 label 给时间轴打点</p>

            <div className="flex gap-4 mb-6">
                {["设计", "开发", "上线"].map((t) => (
                    <div key={t} className={cn("card w-28 h-28 rounded-xl bg-white/10", "flex items-center justify-center text-lg font-semibold")}>
                        {t}
                    </div>
                ))}
            </div>

            <div className="accent h-2 w-64 rounded bg-cyan-400" />
        </section>
    )
}
