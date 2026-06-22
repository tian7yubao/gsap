// 学习示例 9 —— matchMedia 响应式与无障碍
// 知识点:gsap.matchMedia() 按断点/偏好运行,失配时自动 revert;prefers-reduced-motion
// 参考 skill:gsap-core「Accessibility and responsive」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

export function Ex9() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        // 用对象式条件:一次声明多个具名查询,handler 内读取 conditions
        mm.add(
            {
                isDesktop: "(min-width: 800px)",
                isMobile: "(max-width: 799px)",
                reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (ctx) => {
                const { isDesktop, reduceMotion } = ctx.conditions!

                gsap.to(".rm-box", {
                    // 桌面转更大幅度;移动端收敛
                    rotation: isDesktop ? 360 : 180,
                    x: isDesktop ? 220 : 80,
                    // 尊重「减少动态效果」:时长归零 = 直接到位,不做动画
                    duration: reduceMotion ? 0 : 2,
                    ease: "power2.inOut",
                    repeat: reduceMotion ? 0 : -1,
                    yoyo: true,
                })
            },
            container, // 第三参:scope,handler 内选择器限定在本组件
        )

        // useGSAP 卸载时会自动 revert(matchMedia 内部也是 context)
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 9 · matchMedia 响应式 / 无障碍</h2>
            <p className="text-slate-400 mb-2">缩放窗口跨过 800px,或在系统中开启「减少动态效果」观察差异</p>
            <p className="text-slate-500 mb-8 text-sm">桌面端大幅旋转移动;窄屏小幅;reduce-motion 时直接到位不动画</p>

            <div className="h-32 flex items-center">
                <div className={cn("rm-box w-20 h-20 rounded-xl", "bg-gradient-to-br from-emerald-400 to-cyan-500")} />
            </div>
        </section>
    )
}
