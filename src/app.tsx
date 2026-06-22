// GSAP 学习示例总入口 —— 按学习逻辑由浅入深依次展示
// 顺序:核心 → 时间轴 → 工具/响应式 → 插件(文字/滚动/交互/SVG)→ 性能

import { Ex1 } from "@/gsap/ex1"
import { Ex2 } from "@/gsap/ex2"
import { Ex3 } from "@/gsap/ex3"
import { Ex4 } from "@/gsap/ex4"
import { Ex5 } from "@/gsap/ex5"
import { Ex6 } from "@/gsap/ex6"
import { Ex7 } from "@/gsap/ex7"
import { Ex8 } from "@/gsap/ex8"
import { Ex9 } from "@/gsap/ex9"
import { Ex10 } from "@/gsap/ex10"
import { Ex11 } from "@/gsap/ex11"
import { Ex12 } from "@/gsap/ex12"
import { Ex13 } from "@/gsap/ex13"
import { Ex14 } from "@/gsap/ex14"
import { Ex15 } from "@/gsap/ex15"
import { Ex16 } from "@/gsap/ex16"
import { Ex17 } from "@/gsap/ex17"
import { Ex18 } from "@/gsap/ex18"
import { Ex19 } from "@/gsap/ex19"
import { Ex20 } from "@/gsap/ex20"
import { Ex21 } from "@/gsap/ex21"
import { Ex22 } from "@/gsap/ex22"

const TOC = [
    "核心补间(to/from/fromTo)",
    "时间轴与播放控制",
    "缓动 ease 对比",
    "Stagger 交错进阶",
    "时间轴 position 与 label",
    "Keyframes 关键帧",
    "函数式与相对值",
    "gsap.utils 数学工具",
    "matchMedia 响应式/无障碍",
    "自定义缓动",
    "文字插件(打字机/乱码)",
    "SplitText 逐字动画",
    "ScrollTrigger 基础",
    "scrub 擦除 + pin 钉住",
    "ScrollTrigger.batch 批量",
    "ScrollToPlugin 平滑滚动",
    "Draggable + Inertia 拖拽",
    "Flip 布局动画",
    "SVG 路径(MotionPath/DrawSVG)",
    "性能:quickTo 鼠标跟随",
    "Observer 统一手势分页",
    "MorphSVG 形状变形",
]

export function App() {
    return (
        <div className="bg-slate-950">
            <header className="p-10 bg-cyan-400 text-slate-900">
                <h1 className="text-4xl font-bold">GSAP 动画学习 · 22 例</h1>
                <p className="mt-2 text-slate-800">从核心补间到插件与性能,按学习顺序逐步深入</p>
                <ol className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1 text-sm list-decimal list-inside">
                    {TOC.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ol>
            </header>

            <Ex1 />
            <Ex2 />
            <Ex3 />
            <Ex4 />
            <Ex5 />
            <Ex6 />
            <Ex7 />
            <Ex8 />
            <Ex9 />
            <Ex10 />
            <Ex11 />
            <Ex12 />
            <Ex13 />
            <Ex14 />
            <Ex15 />
            <Ex16 />
            <Ex17 />
            <Ex18 />
            <Ex19 />
            <Ex20 />
            <Ex21 />
            <Ex22 />
        </div>
    )
}
