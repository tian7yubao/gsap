// 学习示例 22 —— MorphSVG 插件:SVG 形状之间平滑变形
// 知识点:morphSVG 让一个 path 的 d 平滑过渡到另一个形状;shapeIndex 调整顶点对应避免扭转;
//        多形状可串成时间轴循环;type:"rotational" 让旋转更自然
// 参考 skill:gsap-plugins「MorphSVG」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"

gsap.registerPlugin(useGSAP, MorphSVGPlugin)

// 三个目标形状(隐藏的参考 path),主 path 依次变形到它们的 d
const SHAPES = [
    { id: "blob", color: "#22d3ee", d: "M150,40 C220,40 260,90 260,150 C260,210 210,260 150,260 C90,260 40,210 40,150 C40,90 80,40 150,40 Z" },
    { id: "star", color: "#f472b6", d: "M150,30 L180,115 L270,115 L198,168 L225,255 L150,205 L75,255 L102,168 L30,115 L120,115 Z" },
    { id: "heart", color: "#fb7185", d: "M150,250 C60,180 40,120 90,85 C130,58 150,100 150,110 C150,100 170,58 210,85 C260,120 240,180 150,250 Z" },
]

export function Ex22() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 1, ease: "power2.inOut" } })

        // 从当前形状依次变形到 star → heart;shapeIndex:"auto" 自动对齐顶点减少扭转
        tl.to("#morph", { morphSVG: { shape: "#star", shapeIndex: "auto" }, fill: SHAPES[1].color })
            .to("#morph", { morphSVG: { shape: "#heart", shapeIndex: "auto" }, fill: SHAPES[2].color })
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-rose-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 22 · MorphSVG 形状变形</h2>
            <p className="text-rose-200/70 mb-1">水滴 → 星形 → 爱心,路径在不同形状间平滑过渡并循环往返</p>
            <p className="text-rose-200/50 text-sm mb-6">要点:morphSVG.shape 指定目标;shapeIndex 调顶点对应;yoyo 往返循环</p>

            <svg viewBox="0 0 300 300" className="w-64 h-64 mx-auto">
                {/* 主形状:动画作用对象 */}
                <path id="morph" d={SHAPES[0].d} fill={SHAPES[0].color} />
                {/* 隐藏的目标形状,仅作为 morphSVG 的参考 d */}
                {SHAPES.slice(1).map((s) => (
                    <path key={s.id} id={s.id} d={s.d} className="hidden" />
                ))}
            </svg>
        </section>
    )
}
