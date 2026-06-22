// 学习示例 11 —— 文字插件:TextPlugin 打字机 + ScrambleText 乱码
// 知识点:用 text 渐变替换文本;scrambleText 乱码揭示
// 参考 skill:gsap-plugins「Text」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { TextPlugin } from "gsap/TextPlugin"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"

gsap.registerPlugin(useGSAP, TextPlugin, ScrambleTextPlugin)

export function Ex11() {
    const container = useRef<HTMLDivElement>(null)
    const tl = useRef<gsap.core.Timeline>(null)

    const { contextSafe } = useGSAP(() => {
        tl.current = gsap.timeline({ paused: true })

        // TextPlugin:逐字「打字」出目标文本
        tl.current
            .to(".typer", { duration: 1.5, text: "GSAP 让动画变得简单", ease: "none" })
            .to(".typer", { duration: 1, text: "也让交互充满乐趣 ✨", ease: "none" }, "+=0.6")

        // ScrambleText:用字符乱码逐步揭示最终文本
        tl.current.to(".scramble", {
            duration: 2,
            scrambleText: { text: "SCRAMBLE 揭示效果", chars: "01アイウ#$%", revealDelay: 0.3, speed: 0.4 },
        }, 0)
    }, { scope: container })

    const play = contextSafe(() => tl.current?.restart())

    return (
        <section ref={container} className="p-10 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 11 · 文字插件</h2>
            <p className="text-slate-400 mb-6">TextPlugin 打字机 · ScrambleTextPlugin 乱码揭示</p>

            <button onClick={play} className="px-4 py-2 rounded-lg bg-emerald-500 font-semibold active:scale-95 mb-8">▶ 播放</button>

            <p className="typer text-2xl font-mono min-h-[2.5rem] text-cyan-300" />
            <p className="scramble text-2xl font-mono min-h-[2.5rem] text-fuchsia-400 mt-4" />
        </section>
    )
}
