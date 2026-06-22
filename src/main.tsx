import "@/tailwind.css";

import { createRoot } from "react-dom/client";
import { App } from "@/app";

import { NuqsAdapter } from "nuqs/adapters/react"

const root: HTMLElement = document.getElementById("root")!
createRoot(root).render(
    <NuqsAdapter>
        <App/>
    </NuqsAdapter>
)