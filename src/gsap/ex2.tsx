// 学习示例 2 —— 时间轴(Timeline)与播放控制
// 知识点:gsap.timeline、position 参数、play/pause/reverse/restart、seek、contextSafe
// 参考 skill:gsap-timeline、gsap-react

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP)

export function Ex2() {
    const container = useRef<HTMLDivElement>(null)
    // 保存 timeline 实例,供按钮控制播放(见 gsap-core「Returning and Controlling Tweens」)
    const tl = useRef<gsap.core.Timeline>(null)
    const [progress, setProgress] = useState(0)

    const { contextSafe } = useGSAP(() => {
        // paused:true —— 创建时暂停,交给按钮驱动
        tl.current = gsap.timeline({
            paused: true,
            defaults: { duration: 0.6, ease: "power2.out" }, // 子补间统一继承
            onUpdate: () => setProgress(tl.current!.progress()),
        })

        tl.current
            .to(".ball", { x: 240, ease: "power1.in" })
            .to(".ball", { y: 120, backgroundColor: "#f472b6" })
            .to(".ball", { rotation: 360, scale: 1.5 })
            // position 参数 "<" —— 与上一个动画同时开始(并行)
            .to(".label", { autoAlpha: 1, y: 0 }, "<")
            .to(".ball", { x: 0, y: 0, scale: 1, backgroundColor: "#22d3ee" })
    }, { scope: container })

    // contextSafe 包裹事件回调:卸载后自动失效,避免对已销毁实例操作
    const play = contextSafe(() => tl.current?.play())
    const pause = contextSafe(() => tl.current?.pause())
    const reverse = contextSafe(() => tl.current?.reverse())
    const restart = contextSafe(() => tl.current?.restart())

    // 拖动进度条 -> seek 时间轴(progress 取值 0~1)
    const seek = contextSafe((value: number) => {
        tl.current?.pause()
        tl.current?.progress(value)
    })

    return (
        <section ref={container} className="p-10 bg-slate-800 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 2 · 时间轴与播放控制</h2>
            <p className="text-slate-400 mb-8">timeline + play / pause / reverse / seek</p>

            {/* 动画舞台 */}
            <div className="relative h-48 mb-6">
                <div className="ball absolute left-0 top-0 w-16 h-16 rounded-full bg-cyan-400" />
                <span className="label absolute right-0 top-2 text-lg font-semibold opacity-0">
                    🎬 播放中
                </span>
            </div>

            {/* 控制按钮 */}
            <div className="flex flex-wrap gap-3 mb-6">
                {[
                    { text: "▶ 播放", onClick: play, color: "bg-emerald-500" },
                    { text: "⏸ 暂停", onClick: pause, color: "bg-amber-500" },
                    { text: "◀ 反向", onClick: reverse, color: "bg-sky-500" },
                    { text: "↺ 重播", onClick: restart, color: "bg-fuchsia-500" },
                ].map((btn) => (
                    <button
                        key={btn.text}
                        onClick={btn.onClick}
                        className={cn(
                            "px-4 py-2 rounded-lg font-semibold",
                            "transition active:scale-95",
                            btn.color,
                        )}
                    >
                        {btn.text}
                    </button>
                ))}
            </div>

            {/* 进度条:既反映播放进度,也能拖动跳转 */}
            <input
                type="range"
                min={0}
                max={1}
                step={0.001}
                value={progress}
                onChange={(e) => seek(Number(e.target.value))}
                className="w-full max-w-md accent-cyan-400"
            />
            <p className="text-slate-400 mt-1">进度:{Math.round(progress * 100)}%</p>
        </section>
    )
}
