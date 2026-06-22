// 学习示例 4 —— Stagger 交错进阶
// 知识点:stagger 对象语法(grid / from / amount)、gsap.utils.distribute
// 参考 skill:gsap-core「Stagger」、gsap-utils「distribute」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

const COLS = 10
const ROWS = 6
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => i)

export function Ex4() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        gsap.from(".cell", {
            scale: 0,
            autoAlpha: 0,
            // stagger 对象语法:按网格、从中心向外扩散
            stagger: {
                grid: [ROWS, COLS],
                from: "center",
                amount: 1.2,       // 全部元素总共在 1.2s 内错开
                ease: "power2.inOut",
            },
            duration: 0.5,
            ease: "back.out(2)",
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.8,
        })

        // distribute:按网格位置把颜色「色相」从中心分配到四周
        gsap.set(".cell", {
            "--hue": gsap.utils.distribute({
                base: 180,
                amount: 160,
                from: "center",
                grid: [ROWS, COLS],
            }),
        })
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 4 · Stagger 交错进阶</h2>
            <p className="text-slate-400 mb-8">网格 stagger + from:"center" + distribute 分配色相</p>

            <div
                className="grid gap-2 w-fit"
                style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
            >
                {CELLS.map((i) => (
                    <div
                        key={i}
                        className={cn("cell w-8 h-8 rounded")}
                        // 用 CSS 变量驱动颜色,GSAP 可直接动画 --hue
                        style={{ backgroundColor: "hsl(var(--hue, 200) 80% 60%)" }}
                    />
                ))}
            </div>
        </section>
    )
}
