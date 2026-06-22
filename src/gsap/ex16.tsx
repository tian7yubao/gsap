// 学习示例 16 —— ScrollToPlugin 平滑滚动
// 知识点:gsap.to(window, { scrollTo }) 滚动到坐标/元素,带 offset
// 参考 skill:gsap-plugins「ScrollToPlugin」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, ScrollToPlugin)

const SECTIONS = ["section-a", "section-b", "section-c"]
const COLORS = ["bg-cyan-600", "bg-fuchsia-600", "bg-emerald-600"]

export function Ex16() {
    const container = useRef<HTMLDivElement>(null)

    // contextSafe 包裹滚动回调(滚动 window 而非组件内元素)
    const { contextSafe } = useGSAP(() => {}, { scope: container })

    const scrollTo = contextSafe((id: string) => {
        gsap.to(window, {
            duration: 1,
            ease: "power2.inOut",
            scrollTo: { y: `#${id}`, offsetY: 20 }, // 滚到目标元素,顶部留 20px
        })
    })

    return (
        <section ref={container} className="bg-slate-950 text-white">
            <div className="p-10 sticky top-0 z-10 bg-slate-950/90 backdrop-blur">
                <h2 className="text-2xl font-bold mb-2">示例 16 · ScrollToPlugin 平滑滚动</h2>
                <p className="text-slate-400 mb-4">点击按钮平滑滚动到对应区块</p>
                <div className="flex gap-3">
                    {SECTIONS.map((id, i) => (
                        <button
                            key={id}
                            onClick={() => scrollTo(id)}
                            className={cn("px-4 py-2 rounded-lg font-semibold active:scale-95", COLORS[i])}
                        >
                            跳到 {String.fromCharCode(65 + i)}
                        </button>
                    ))}
                </div>
            </div>

            {SECTIONS.map((id, i) => (
                <div
                    key={id}
                    id={id}
                    className={cn("h-80 flex items-center justify-center text-5xl font-extrabold", COLORS[i])}
                >
                    {String.fromCharCode(65 + i)}
                </div>
            ))}
        </section>
    )
}
