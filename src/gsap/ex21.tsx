// 学习示例 21 —— Observer 插件:统一手势(滚轮 / 触摸 / 拖拽)分页切换
// 知识点:Observer.create 用一套 API 归一化 wheel/touch/pointer;tolerance 去抖;
//        用 onUp/onDown 翻页,动画进行中加锁避免连续触发
// 参考 skill:gsap-plugins「Observer」

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Observer } from "gsap/Observer"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, Observer)

const PANELS = [
    { title: "向下滑动", desc: "滚轮、触摸、按住拖拽都能翻页", color: "from-cyan-500 to-blue-600" },
    { title: "统一手势", desc: "Observer 把多种输入归一成 up/down", color: "from-fuchsia-500 to-purple-600" },
    { title: "去抖与加锁", desc: "tolerance 过滤微动,动画中忽略新事件", color: "from-amber-400 to-orange-600" },
    { title: "到底了", desc: "继续向上滑可回到第一屏", color: "from-emerald-400 to-teal-600" },
]

export function Ex21() {
    const container = useRef<HTMLDivElement>(null)
    const indexRef = useRef(0)
    const animating = useRef(false)
    const [active, setActive] = useState(0)

    useGSAP(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".panel")
        // 初始:第 0 屏可见,其余移到下方
        gsap.set(panels, { yPercent: (i) => (i === 0 ? 0 : 100) })

        const go = (dir: 1 | -1) => {
            const next = indexRef.current + dir
            if (animating.current || next < 0 || next >= panels.length) return
            animating.current = true // 加锁:动画期间忽略后续手势

            const cur = indexRef.current
            gsap.to(panels[cur], { yPercent: dir === 1 ? -100 : 100, duration: 0.7, ease: "power2.inOut" })
            gsap.fromTo(
                panels[next],
                { yPercent: dir === 1 ? 100 : -100 },
                {
                    yPercent: 0,
                    duration: 0.7,
                    ease: "power2.inOut",
                    onComplete: () => (animating.current = false), // 解锁
                },
            )
            indexRef.current = next
            setActive(next)
        }

        // 一套配置覆盖滚轮 / 触摸 / 指针拖拽;tolerance 过滤抖动
        const obs = Observer.create({
            target: container.current!,
            type: "wheel,touch,pointer",
            tolerance: 10,
            preventDefault: true,
            onUp: () => go(-1),   // 向上手势 → 上一屏
            onDown: () => go(1),  // 向下手势 → 下一屏
        })

        return () => obs.kill() // 清理:移除全部监听
    }, { scope: container })

    return (
        <section className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 21 · Observer 统一手势分页</h2>
            <p className="text-slate-400 mb-1">在下方框内滚动 / 触摸 / 按住拖拽 —— 一套 Observer 处理所有输入</p>
            <p className="text-slate-500 text-sm mb-4">要点:type 归一化多种手势;tolerance 去抖;动画中加锁避免连击</p>

            <div
                ref={container}
                className="relative h-80 max-w-2xl rounded-2xl overflow-hidden touch-none select-none cursor-grab"
            >
                {PANELS.map((p) => (
                    <div
                        key={p.title}
                        className={cn(
                            "panel absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br",
                            p.color,
                        )}
                    >
                        <h3 className="text-3xl font-bold">{p.title}</h3>
                        <p className="mt-2 text-white/80">{p.desc}</p>
                    </div>
                ))}

                {/* 右侧进度圆点 */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                    {PANELS.map((p, i) => (
                        <span
                            key={p.title}
                            className={cn(
                                "h-2.5 w-2.5 rounded-full transition-all",
                                i === active ? "bg-white scale-125" : "bg-white/40",
                            )}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
