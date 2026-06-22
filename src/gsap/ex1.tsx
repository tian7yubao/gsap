// 学习示例 1 —— GSAP 核心补间(Tween)
// 知识点:useGSAP + scope、gsap.to/from/fromTo、stagger、ease
// 参考 skill:gsap-react、gsap-core

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

// 在跑任何 GSAP/useGSAP 代码前先注册插件(见 gsap-react skill)
gsap.registerPlugin(useGSAP)

export function Ex1() {
    // 用 ref 作为 scope:让下面的 ".box"、".item" 等选择器只在本组件内匹配
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // 1) to():从当前状态补间到目标状态(最常用)
        gsap.to(".box", {
            x: 200,
            rotation: 360,
            borderRadius: "50%",
            duration: 1.5,
            ease: "power3.inOut",
            repeat: -1,   // 无限循环
            yoyo: true,   // 往返
        })

        // 2) from():入场动画——从 vars 补间到元素当前状态
        gsap.from(".item", {
            autoAlpha: 0,        // 优于 opacity:为 0 时同时隐藏并屏蔽点击
            y: 30,
            duration: 0.6,
            ease: "back.out(1.7)",
            stagger: 0.12,       // 每个元素依次延迟 0.12s
        })

        // 3) fromTo():显式指定起点和终点,不读取当前值
        gsap.fromTo(".bar",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 1, ease: "power2.out", stagger: 0.1 },
        )
    }, { scope: container }) // useGSAP 在卸载时自动 revert,无需手写清理

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 1 · 核心补间</h2>
            <p className="text-slate-400 mb-8">to / from / fromTo + stagger + ease</p>

            {/* to():循环移动并旋转的方块 */}
            <div className="box w-16 h-16 bg-cyan-400 mb-10" />

            {/* from():交错入场的卡片 */}
            <div className="flex gap-3 mb-10">
                {["A", "B", "C", "D"].map((label) => (
                    <div
                        key={label}
                        className={cn(
                            "item w-20 h-20 rounded-lg",
                            "flex items-center justify-center text-xl font-bold",
                            "bg-fuchsia-500",
                        )}
                    >
                        {label}
                    </div>
                ))}
            </div>

            {/* fromTo():从左侧展开的进度条 */}
            <div className="space-y-2 max-w-md">
                {[1, 2, 3].map((n) => (
                    <div key={n} className="bar h-4 rounded bg-emerald-400" />
                ))}
            </div>
        </section>
    )
}
