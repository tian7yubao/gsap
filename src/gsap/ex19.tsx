// 学习示例 19 —— SVG 路径动画:MotionPath 沿路径运动 + DrawSVG 描边
// 知识点:motionPath 让元素沿 SVG 路径移动并自动转向;drawSVG 描边「画出」路径
// 参考 skill:gsap-plugins「MotionPath / DrawSVG」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(useGSAP, MotionPathPlugin, DrawSVGPlugin)

const PATH_D = "M20,140 C80,20 200,20 260,140 S440,260 480,140"

export function Ex19() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 })

        // 1) DrawSVG:把路径从无到有「画」出来
        tl.from("#route", { drawSVG: 0, duration: 1.2, ease: "power1.inOut" })

        // 2) MotionPath:小火箭沿同一条路径飞行,自动沿切线转向
        tl.to("#rocket", {
            duration: 2,
            ease: "power1.inOut",
            motionPath: {
                path: "#route",
                align: "#route",
                alignOrigin: [0.5, 0.5],
                autoRotate: true,
            },
        }, "-=0.3")
    }, { scope: container })

    return (
        <section ref={container} className="p-10 bg-indigo-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 19 · SVG 路径动画</h2>
            <p className="text-slate-400 mb-8">DrawSVG 描边画出路径 · MotionPath 沿路径飞行并自动转向</p>

            <svg viewBox="0 0 500 220" className="w-full max-w-2xl">
                {/* 路径:描边可见才能被 DrawSVG「画」出来 */}
                <path
                    id="route"
                    d={PATH_D}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    strokeDasharray="0"
                />
                {/* 沿路径运动的小火箭 */}
                <g id="rocket">
                    <circle r="12" fill="#f472b6" />
                    <path d="M-6,0 L8,0 M3,-4 L8,0 L3,4" stroke="#fff" strokeWidth={2} fill="none" />
                </g>
            </svg>
        </section>
    )
}
