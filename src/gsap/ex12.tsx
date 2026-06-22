// 学习示例 12 —— SplitText 文字逐字/逐行动画
// 知识点:SplitText.create 拆分 chars/words/lines + mask 遮罩揭示
// 参考 skill:gsap-plugins「SplitText」

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(useGSAP, SplitText)

export function Ex12() {
    const container = useRef<HTMLDivElement>(null)
    const tl = useRef<gsap.core.Timeline>(null)

    const { contextSafe } = useGSAP(() => {
        // 拆成字符 + 单词;mask:"chars" 给每个字加遮罩容器做上移揭示
        const split = SplitText.create(".headline", { type: "words, chars", mask: "chars" })

        tl.current = gsap.timeline()
        tl.current.from(split.chars, {
            yPercent: 120,   // 从遮罩下方升起
            autoAlpha: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            stagger: { each: 0.03, from: "start" },
        })

        // useGSAP 卸载时自动 revert,SplitText 拆分也会一并还原
    }, { scope: container })

    const replay = contextSafe(() => tl.current?.restart())

    return (
        <section ref={container} className="p-10 bg-slate-950 text-white">
            <h2 className="text-2xl font-bold mb-2">示例 12 · SplitText 逐字动画</h2>
            <p className="text-slate-400 mb-6">拆分 chars + mask 遮罩,逐字升起揭示</p>

            <button onClick={replay} className="px-4 py-2 rounded-lg bg-emerald-500 font-semibold active:scale-95 mb-8">↺ 重播</button>

            <h3 className="headline text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
                逐字揭示的标题动画
            </h3>
        </section>
    )
}
