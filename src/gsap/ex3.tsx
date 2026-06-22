// 学习示例 3 —— 缓动 ease 可视化对比
// 知识点:内置 ease(power/back/elastic/bounce…)、ease 的 in/out/inOut 区别
// 参考 skill:gsap-core「Easing」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

// 常用内置 ease——同一段位移,不同曲线观感完全不同
const EASES = [
    "none",
    "power1.out",
    "power3.inOut",
    "back.out(1.7)",
    "elastic.out(1, 0.3)",
    "bounce.out",
    "expo.out",
    "circ.inOut",
]

export function Ex3() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // ease 不支持「按目标」的函数式取值,因此为每条轨道单独建补间,各用各的 ease
        const runners = gsap.utils.toArray<HTMLElement>(".runner")
        runners.forEach((runner, i) => {
            gsap.to(runner, {
                x: () => (runner.parentElement?.clientWidth ?? 320) - 44,
                duration: 2,
                ease: EASES[i],
                repeat: -1,
                yoyo: true,
                repeatDelay: 0.4,
            })
        })
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 3 · 缓动对比</h2>
            <p className="text-slate-400 mb-8">同样的位移,不同的 ease 曲线</p>

            <div className="space-y-3">
                {EASES.map((ease) => (
                    <div key={ease} className="flex items-center gap-4">
                        <code className="w-44 shrink-0 text-sm text-cyan-300">{ease}</code>
                        <div className="relative flex-1 h-10 rounded bg-slate-800">
                            <div
                                className={cn(
                                    "runner absolute left-1 top-1 w-8 h-8 rounded-full",
                                    "bg-gradient-to-br from-cyan-400 to-fuchsia-500",
                                )}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
