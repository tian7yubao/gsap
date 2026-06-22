// 学习示例 20 —— 性能:quickTo 高频更新(鼠标跟随)
// 知识点:对频繁更新的属性用 gsap.quickTo 复用单个 tween;只动 transform;will-change
// 参考 skill:gsap-performance

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

const FOLLOWERS = [
    { cls: "f1", size: 48, dur: 0.3, color: "from-cyan-400 to-sky-500" },
    { cls: "f2", size: 32, dur: 0.5, color: "from-fuchsia-500 to-pink-500" },
    { cls: "f3", size: 20, dur: 0.8, color: "from-emerald-400 to-teal-500" },
]

export function Ex20() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP((_ctx, contextSafe) => {
        // quickTo:为每个跟随者各建一个可复用的 x/y setter(不会每帧新建 tween)
        const setters = FOLLOWERS.map((f) => ({
            x: gsap.quickTo(`.${f.cls}`, "x", { duration: f.dur, ease: "power3" }),
            y: gsap.quickTo(`.${f.cls}`, "y", { duration: f.dur, ease: "power3" }),
        }))

        const onMove = contextSafe!((e: PointerEvent) => {
            const rect = container.current!.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            setters.forEach((s) => {
                s.x(x)
                s.y(y)
            })
        })

        const el = container.current!
        el.addEventListener("pointermove", onMove)
        return () => el.removeEventListener("pointermove", onMove) // 清理事件监听
    }, { scope: container })

    return (
        <section ref={container} className="relative p-10 h-96 bg-slate-950 text-white overflow-hidden">
            <h2 className="text-2xl font-bold mb-2">示例 20 · 性能:quickTo 鼠标跟随</h2>
            <p className="text-slate-400">在此区域移动鼠标 —— quickTo 复用 tween,只动 transform,保持 60fps</p>
            <p className="text-slate-500 text-sm mt-1">要点:高频属性用 quickTo;优先 x/y/scale/opacity;will-change 仅给真正动的元素</p>

            {FOLLOWERS.map((f) => (
                <div
                    key={f.cls}
                    className={cn(f.cls, "pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br", f.color)}
                    style={{ width: f.size, height: f.size, willChange: "transform" }}
                />
            ))}
        </section>
    )
}
