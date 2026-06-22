// 学习示例 6 —— Keyframes 关键帧动画
// 知识点:在单个 tween 内用 keyframes 串联多个状态(数组式 / 百分比式)
// 参考 skill:gsap-core

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

export function Ex6() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // 数组式 keyframes:依次经过每个状态,每段可单独设置 duration/ease
        gsap.to(".square", {
            keyframes: [
                { x: 180, duration: 0.6, ease: "power1.inOut" },
                { y: 120, rotation: 180, duration: 0.6 },
                { x: 0, duration: 0.6 },
                { y: 0, rotation: 360, duration: 0.6, ease: "back.inOut(2)" },
            ],
            repeat: -1,
            repeatDelay: 0.3,
        })

        // 百分比式 keyframes:像 CSS @keyframes,用 easeEach 统一段间缓动
        gsap.to(".dot", {
            keyframes: {
                "0%": { scale: 1, backgroundColor: "#22d3ee" },
                "50%": { scale: 1.8, backgroundColor: "#f472b6" },
                "100%": { scale: 1, backgroundColor: "#22d3ee" },
                easeEach: "sine.inOut",
            },
            duration: 1.6,
            repeat: -1,
            stagger: { each: 0.15, from: "center" },
        })
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 6 · Keyframes 关键帧</h2>
            <p className="text-slate-400 mb-8">单个 tween 串联多个状态(数组式 / 百分比式)</p>

            <div className="relative h-48 mb-10">
                <div className="square absolute left-0 top-0 w-16 h-16 rounded-lg bg-amber-400" />
            </div>

            <div className="flex gap-3">
                {Array.from({ length: 7 }, (_, i) => (
                    <div key={i} className={cn("dot w-10 h-10 rounded-full bg-cyan-400")} />
                ))}
            </div>
        </section>
    )
}
