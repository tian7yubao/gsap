// 学习示例 10 —— 自定义缓动 CustomEase / CustomWiggle / CustomBounce
// 知识点:用 CustomEase 创建任意曲线;Wiggle 抖动、Bounce 弹跳
// 参考 skill:gsap-plugins「Easing」、gsap-core「Custom ease」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { CustomEase } from "gsap/CustomEase"
import { CustomWiggle } from "gsap/CustomWiggle"
import { CustomBounce } from "gsap/CustomBounce"

import { cn } from "@/utils/tailwind"

// 注册所有用到的插件(见 gsap-plugins)
gsap.registerPlugin(useGSAP, CustomEase, CustomWiggle, CustomBounce)

// 创建一次即可全局复用
CustomEase.create("hop", "M0,0 C0.14,0 0.27,1 0.5,1 0.73,1 0.86,0 1,0")
CustomWiggle.create("wiggle", { wiggles: 6, type: "easeOut" })
CustomBounce.create("myBounce", { strength: 0.6, squash: 2 })

export function Ex10() {
    const container = useRef<HTMLDivElement>(null)
    const tl = useRef<gsap.core.Timeline>(null)

    const { contextSafe } = useGSAP(() => {
        tl.current = gsap.timeline({ paused: true })
        // hop:自定义曲线驱动上下跳跃
        tl.current.to(".c-hop", { y: -80, duration: 1, ease: "hop" }, 0)
        // wiggle:左右抖动
        tl.current.to(".c-wiggle", { x: 60, duration: 1, ease: "wiggle" }, 0)
        // bounce:落地弹跳(CustomBounce 会附带生成 "myBounce-squash" 给挤压用)
        tl.current.to(".c-bounce", { y: 90, duration: 1.2, ease: "myBounce" }, 0)
    }, { scope: container })

    const play = contextSafe(() => tl.current?.restart())

    return (
        <section ref={container} className="p-10 bg-indigo-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 10 · 自定义缓动</h2>
            <p className="text-slate-400 mb-6">CustomEase 任意曲线 · CustomWiggle 抖动 · CustomBounce 弹跳</p>

            <button onClick={play} className="px-4 py-2 rounded-lg bg-emerald-500 font-semibold active:scale-95 mb-10">▶ 播放</button>

            <div className="flex gap-12 items-start h-40">
                {[
                    { cls: "c-hop", label: "hop", color: "bg-cyan-400" },
                    { cls: "c-wiggle", label: "wiggle", color: "bg-fuchsia-500" },
                    { cls: "c-bounce", label: "bounce", color: "bg-amber-400" },
                ].map((it) => (
                    <div key={it.label} className="text-center">
                        <div className={cn(it.cls, "w-16 h-16 rounded-xl mx-auto", it.color)} />
                        <code className="block mt-3 text-sm text-slate-300">{it.label}</code>
                    </div>
                ))}
            </div>
        </section>
    )
}
