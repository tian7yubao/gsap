// 学习示例 17 —— Draggable + Inertia 拖拽与惯性
// 知识点:Draggable.create、bounds 约束、inertia 抛掷惯性、拖拽回调
// 参考 skill:gsap-plugins「Draggable / Inertia」

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Draggable } from "gsap/Draggable"
import { InertiaPlugin } from "gsap/InertiaPlugin"

import { cn } from "@/utils/tailwind"

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin)

export function Ex17() {
    const container = useRef<HTMLDivElement>(null)
    const [dragging, setDragging] = useState(false)

    useGSAP(() => {
        // 可在边界内 x,y 拖动,松手后带惯性滑行
        Draggable.create(".drag-card", {
            type: "x,y",
            bounds: ".drag-area",
            inertia: true,
            edgeResistance: 0.65,
            onDragStart: () => setDragging(true),
            onDragEnd: () => setDragging(false),
        })

        // 旋钮:仅旋转,带惯性
        Draggable.create(".knob17", { type: "rotation", inertia: true })
        // useGSAP 卸载时自动 kill 这些 Draggable 实例
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 17 · Draggable + Inertia</h2>
            <p className="text-slate-400 mb-8">拖动卡片(有边界与惯性),或旋转右侧旋钮</p>

            <div className="flex gap-10 flex-wrap">
                <div className="drag-area relative w-80 h-64 rounded-xl border-2 border-dashed border-slate-600">
                    <div
                        className={cn(
                            "drag-card absolute left-4 top-4 w-24 h-24 rounded-xl cursor-grab active:cursor-grabbing",
                            "flex items-center justify-center font-semibold select-none",
                            dragging ? "bg-fuchsia-500" : "bg-cyan-400 text-slate-900",
                        )}
                    >
                        拖我
                    </div>
                </div>

                <div className="knob17 w-28 h-28 rounded-full bg-slate-700 cursor-grab active:cursor-grabbing relative select-none">
                    <span className="absolute left-1/2 top-2 -translate-x-1/2 w-1.5 h-8 rounded bg-cyan-400" />
                </div>
            </div>
        </section>
    )
}
