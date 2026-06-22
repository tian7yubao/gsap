// 学习示例 8 —— gsap.utils 数学工具
// 知识点:clamp / mapRange / snap / wrap 的「省略值 = 返回函数」用法
// 参考 skill:gsap-utils

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

// 省略最后一个值参数 -> 得到可复用的转换函数
const toRotation = gsap.utils.mapRange(0, 100, 0, 360) // 滑块 0~100 映射到 0~360°
const toHue = gsap.utils.mapRange(0, 100, 200, 360)    // 映射到色相
const snap10 = gsap.utils.snap(10)                     // 吸附到最近的 10 的倍数
const clampScale = gsap.utils.clamp(0.5, 2)            // 缩放限制在 0.5~2

export function Ex8() {
    const container = useRef<HTMLDivElement>(null)
    const box = useRef<HTMLDivElement>(null)
    const [value, setValue] = useState(0)

    useGSAP(() => {
        gsap.set(box.current, { transformOrigin: "center" })
    }, { scope: container })

    const onInput = (raw: number) => {
        const v = snap10(raw) // 先吸附到 10 的整数倍
        setValue(v)
        gsap.to(box.current, {
            rotation: toRotation(v),
            scale: clampScale(0.5 + v / 50),
            backgroundColor: `hsl(${toHue(v)} 80% 60%)`,
            duration: 0.5,
            ease: "power3.out",
        })
    }

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 8 · gsap.utils 数学工具</h2>
            <p className="text-slate-400 mb-8">mapRange / snap / clamp —— 把滑块输入映射成动画值</p>

            <div className="flex items-center justify-center h-48 mb-6">
                <div ref={box} className="w-24 h-24 rounded-xl bg-cyan-400" />
            </div>

            <input
                type="range"
                min={0}
                max={100}
                value={value}
                onChange={(e) => onInput(Number(e.target.value))}
                className="w-full max-w-md accent-cyan-400"
            />
            <p className="text-slate-400 mt-1">
                滑块(吸附 10):{value} → 旋转 {Math.round(toRotation(value))}° · 缩放 {clampScale(0.5 + value / 50).toFixed(2)}
            </p>
        </section>
    )
}
