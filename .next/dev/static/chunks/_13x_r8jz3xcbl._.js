(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/layout/AmbientSpotlight.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AmbientSpotlight",
    ()=>AmbientSpotlight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function AmbientSpotlight() {
    _s();
    const [pos, setPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: -500,
        y: -500
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AmbientSpotlight.useEffect": ()=>{
            const fine = window.matchMedia("(pointer: fine)").matches;
            if (!fine) return;
            const onMove = {
                "AmbientSpotlight.useEffect.onMove": (e)=>{
                    setPos({
                        x: e.clientX,
                        y: e.clientY
                    });
                }
            }["AmbientSpotlight.useEffect.onMove"];
            window.addEventListener("mousemove", onMove, {
                passive: true
            });
            return ({
                "AmbientSpotlight.useEffect": ()=>window.removeEventListener("mousemove", onMove)
            })["AmbientSpotlight.useEffect"];
        }
    }["AmbientSpotlight.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "pointer-events-none fixed inset-0 z-30 hidden lg:block",
        style: {
            background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(200, 255, 0, 0.045), transparent 65%)`
        }
    }, void 0, false, {
        fileName: "[project]/components/layout/AmbientSpotlight.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(AmbientSpotlight, "TDaMjBjTDkXvgM9fK9Fj44c1MUA=");
_c = AmbientSpotlight;
var _c;
__turbopack_context__.k.register(_c, "AmbientSpotlight");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/CommandPalette.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CommandPalette",
    ()=>CommandPalette,
    "OPEN_COMMAND_PALETTE_EVENT",
    ()=>OPEN_COMMAND_PALETTE_EVENT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/copy.mjs [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/terminal.mjs [app-client] (ecmascript) <export default as Terminal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/ThemeProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const OPEN_COMMAND_PALETTE_EVENT = "open-arvind-command-palette";
function CommandPalette() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { theme, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedIdx, setSelectedIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [copiedEmail, setCopiedEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommandPalette.useEffect": ()=>{
            const onKeyDown = {
                "CommandPalette.useEffect.onKeyDown": (e)=>{
                    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                        e.preventDefault();
                        setOpen({
                            "CommandPalette.useEffect.onKeyDown": (prev)=>!prev
                        }["CommandPalette.useEffect.onKeyDown"]);
                    } else if (e.key === "Escape") {
                        setOpen(false);
                    }
                }
            }["CommandPalette.useEffect.onKeyDown"];
            const onOpenEvent = {
                "CommandPalette.useEffect.onOpenEvent": ()=>setOpen(true)
            }["CommandPalette.useEffect.onOpenEvent"];
            window.addEventListener("keydown", onKeyDown);
            window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
            return ({
                "CommandPalette.useEffect": ()=>{
                    window.removeEventListener("keydown", onKeyDown);
                    window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
                }
            })["CommandPalette.useEffect"];
        }
    }["CommandPalette.useEffect"], []);
    const commands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CommandPalette.useMemo[commands]": ()=>{
            const navCommands = [
                {
                    id: "nav-about",
                    group: "Navigate",
                    title: "01 // About & Timeline",
                    subtitle: "Architecture philosophy & compact timeline",
                    keywords: "about bio timeline",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/#about")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "nav-experience",
                    group: "Navigate",
                    title: "02 // Work Experience",
                    subtitle: "Cadillacs Full-Stack & Frontend interactive resume",
                    keywords: "experience cadillacs resume work",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/#experience")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "nav-projects",
                    group: "Navigate",
                    title: "03 // Featured Projects",
                    subtitle: "PhilBlocks, Playrz, RAG Assistant & NPM packages",
                    keywords: "projects portfolio case study",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/#projects")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "nav-skills",
                    group: "Navigate",
                    title: "04 // Technical Skills Matrix",
                    subtitle: "7 architectural engineering layers",
                    keywords: "skills stack tech",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/#skills")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "nav-contact",
                    group: "Navigate",
                    title: "07 // Contact & Hiring",
                    subtitle: "Direct email, phone, and brief dispatch",
                    keywords: "contact hire email phone",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/#contact")
                    }["CommandPalette.useMemo[commands]"]
                }
            ];
            const projectCommands = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["projects"].map({
                "CommandPalette.useMemo[commands].projectCommands": (p)=>({
                        id: `proj-${p.slug}`,
                        group: "Case Study",
                        title: `${p.index} // ${p.title}`,
                        subtitle: p.category,
                        keywords: `${p.title} ${p.category} ${p.technologies.join(" ")}`,
                        run: ({
                            "CommandPalette.useMemo[commands].projectCommands": ()=>router.push(`/projects/${p.slug}`)
                        })["CommandPalette.useMemo[commands].projectCommands"]
                    })
            }["CommandPalette.useMemo[commands].projectCommands"]);
            const actionCommands = [
                {
                    id: "act-pdf",
                    group: "Quick Action",
                    title: "Download Resume (PDF)",
                    subtitle: "Arvind_Varma_Resume.pdf",
                    keywords: "download resume pdf cv",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>{
                            const a = document.createElement("a");
                            a.href = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumePdfPath;
                            a.download = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumeFileName;
                            a.click();
                        }
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "act-web-resume",
                    group: "Quick Action",
                    title: "Open Interactive Web Resume",
                    subtitle: "/resume print-ready view",
                    keywords: "resume web print",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>router.push("/resume")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "act-theme",
                    group: "Quick Action",
                    title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
                    subtitle: "Toggle editorial color theme",
                    keywords: "theme dark light mode switch",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>toggleTheme()
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "act-copy-email",
                    group: "Quick Action",
                    title: copiedEmail ? "Email Copied!" : `Copy Email (${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.email})`,
                    subtitle: "Copy direct recruiter contact address",
                    keywords: "copy email gmail contact",
                    run: {
                        "CommandPalette.useMemo[commands]": async ()=>{
                            try {
                                await navigator.clipboard.writeText(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.email);
                                setCopiedEmail(true);
                                setTimeout({
                                    "CommandPalette.useMemo[commands]": ()=>setCopiedEmail(false)
                                }["CommandPalette.useMemo[commands]"], 1800);
                            } catch  {
                            // ignore
                            }
                        }
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "act-github",
                    group: "Quick Action",
                    title: "Open GitHub Profile",
                    subtitle: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.github,
                    keywords: "github code repos",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>window.open(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.github, "_blank", "noopener,noreferrer")
                    }["CommandPalette.useMemo[commands]"]
                },
                {
                    id: "act-linkedin",
                    group: "Quick Action",
                    title: "Open LinkedIn Profile",
                    subtitle: "Connect with Arvind Varma",
                    keywords: "linkedin profile",
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>window.open(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.linkedin, "_blank", "noopener,noreferrer")
                    }["CommandPalette.useMemo[commands]"]
                }
            ];
            return [
                ...actionCommands,
                ...projectCommands,
                ...navCommands
            ];
        }
    }["CommandPalette.useMemo[commands]"], [
        router,
        theme,
        toggleTheme,
        copiedEmail
    ]);
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CommandPalette.useMemo[filtered]": ()=>{
            const q = query.trim().toLowerCase();
            if (!q) return commands;
            return commands.filter({
                "CommandPalette.useMemo[filtered]": (c)=>c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
            }["CommandPalette.useMemo[filtered]"]);
        }
    }["CommandPalette.useMemo[filtered]"], [
        commands,
        query
    ]);
    const safeIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));
    const execute = (item)=>{
        item.run();
        if (item.id !== "act-copy-email" && item.id !== "act-theme") {
            setOpen(false);
        }
    };
    const handleInputKeyDown = (e)=>{
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIdx((i)=>filtered.length ? (i + 1) % filtered.length : 0);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIdx((i)=>filtered.length ? (i - 1 + filtered.length) % filtered.length : 0);
        } else if (e.key === "Enter" && filtered[safeIdx]) {
            e.preventDefault();
            execute(filtered[safeIdx]);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Quick Command Palette",
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: 0.16
            },
            onClick: ()=>setOpen(false),
            className: "fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-[12vh] backdrop-blur-md",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                initial: {
                    opacity: 0,
                    scale: 0.96,
                    y: -10
                },
                animate: {
                    opacity: 1,
                    scale: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    scale: 0.96,
                    y: -8
                },
                transition: {
                    duration: 0.2,
                    ease: [
                        0.22,
                        1,
                        0.36,
                        1
                    ]
                },
                onClick: (e)=>e.stopPropagation(),
                className: "border-beam w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__["Terminal"], {
                                className: "h-4 w-4 text-[var(--accent-lime-text)]"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 239,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                autoFocus: true,
                                type: "text",
                                value: query,
                                onChange: (e)=>{
                                    setQuery(e.target.value);
                                    setSelectedIdx(0);
                                },
                                onKeyDown: handleInputKeyDown,
                                placeholder: "Type a command, project, or action (e.g. philblocks, pdf, theme)...",
                                className: "w-full bg-transparent font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-sm"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 240,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setOpen(false),
                                "aria-label": "Close command palette",
                                className: "border border-[var(--border-hairline)] p-1 text-[var(--text-muted)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/CommandPalette.tsx",
                                    lineNumber: 258,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 252,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/CommandPalette.tsx",
                        lineNumber: 238,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-hairline)]",
                        children: filtered.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-8 text-center font-mono text-xs text-[var(--text-muted)]",
                            children: [
                                "No commands match “",
                                query,
                                "”."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/CommandPalette.tsx",
                            lineNumber: 265,
                            columnNumber: 17
                        }, this) : filtered.map((item, idx)=>{
                            const active = idx === safeIdx;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onMouseEnter: ()=>setSelectedIdx(idx),
                                onClick: ()=>execute(item),
                                className: `flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors ${active ? "bg-[var(--bg-elevated)]" : "bg-transparent hover:bg-[var(--bg-surface)]"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ${item.group === "Case Study" ? "border-[var(--accent-lime)]/60 text-[var(--accent-lime-text)]" : item.group === "Quick Action" ? "border-[var(--accent-orange)]/60 text-[var(--accent-orange)]" : "border-[var(--border-hairline)] text-[var(--text-muted)]"}`,
                                                children: item.group
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                                lineNumber: 284,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-mono text-xs font-semibold text-[var(--text-primary)]",
                                                        children: item.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                                        lineNumber: 296,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-mono text-[11px] text-[var(--text-muted)]",
                                                        children: item.subtitle
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                                        lineNumber: 299,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                                lineNumber: 295,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 283,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "shrink-0 text-[var(--accent-lime-text)]",
                                        children: item.id === "act-pdf" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 307,
                                            columnNumber: 27
                                        }, this) : item.id === "act-theme" ? theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 310,
                                            columnNumber: 29
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 312,
                                            columnNumber: 29
                                        }, this) : item.id === "act-copy-email" ? copiedEmail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 316,
                                            columnNumber: 29
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 318,
                                            columnNumber: 29
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/CommandPalette.tsx",
                                            lineNumber: 321,
                                            columnNumber: 27
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 305,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 272,
                                columnNumber: 21
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/layout/CommandPalette.tsx",
                        lineNumber: 263,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "↑↓ Navigate"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 333,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "↵ Execute"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 334,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "ESC Close"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 335,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 332,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 text-[var(--accent-lime-text)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                        className: "h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 338,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "ARVIND.CMD"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/CommandPalette.tsx",
                                        lineNumber: 339,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/CommandPalette.tsx",
                                lineNumber: 337,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/CommandPalette.tsx",
                        lineNumber: 331,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/CommandPalette.tsx",
                lineNumber: 229,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/layout/CommandPalette.tsx",
            lineNumber: 218,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/components/layout/CommandPalette.tsx",
        lineNumber: 216,
        columnNumber: 5
    }, this);
}
_s(CommandPalette, "c/i3RoU2QhmSfgQxEsTklqJF/YE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = CommandPalette;
var _c;
__turbopack_context__.k.register(_c, "CommandPalette");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/CustomCursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CustomCursor",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CustomCursor() {
    _s();
    const [dot, setDot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: -100,
        y: -100
    });
    const [ring, setRing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: -100,
        y: -100
    });
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [label, setLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CustomCursor.useEffect": ()=>{
            const finePointer = window.matchMedia("(pointer: fine)").matches;
            if (!finePointer) return;
            let rafId = 0;
            let targetX = -100;
            let targetY = -100;
            let currentX = -100;
            let currentY = -100;
            const tick = {
                "CustomCursor.useEffect.tick": ()=>{
                    currentX += (targetX - currentX) * 0.18;
                    currentY += (targetY - currentY) * 0.18;
                    setRing({
                        x: currentX,
                        y: currentY
                    });
                    rafId = window.requestAnimationFrame(tick);
                }
            }["CustomCursor.useEffect.tick"];
            const handleMove = {
                "CustomCursor.useEffect.handleMove": (e)=>{
                    targetX = e.clientX;
                    targetY = e.clientY;
                    setDot({
                        x: e.clientX,
                        y: e.clientY
                    });
                    setVisible(true);
                    const target = e.target;
                    const labelEl = target?.closest("[data-cursor-label]");
                    const interactive = target?.closest("a, button, [data-cursor='interactive']");
                    setActive(Boolean(interactive || labelEl));
                    setLabel(labelEl?.dataset.cursorLabel ?? null);
                }
            }["CustomCursor.useEffect.handleMove"];
            const handleLeave = {
                "CustomCursor.useEffect.handleLeave": ()=>setVisible(false)
            }["CustomCursor.useEffect.handleLeave"];
            window.addEventListener("mousemove", handleMove, {
                passive: true
            });
            document.addEventListener("mouseleave", handleLeave);
            rafId = window.requestAnimationFrame(tick);
            return ({
                "CustomCursor.useEffect": ()=>{
                    window.removeEventListener("mousemove", handleMove);
                    document.removeEventListener("mouseleave", handleLeave);
                    window.cancelAnimationFrame(rafId);
                }
            })["CustomCursor.useEffect"];
        }
    }["CustomCursor.useEffect"], []);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "pointer-events-none fixed inset-0 z-50 hidden lg:block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200",
                style: {
                    left: `${ring.x}px`,
                    top: `${ring.y}px`,
                    width: label ? "62px" : active ? "42px" : "24px",
                    height: label ? "62px" : active ? "42px" : "24px",
                    borderColor: active ? "var(--accent-lime)" : "var(--border-strong)",
                    backgroundColor: label ? "rgba(200, 255, 0, 0.16)" : active ? "rgba(200, 255, 0, 0.08)" : "transparent"
                },
                children: label ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--accent-lime-text)]",
                    children: label
                }, void 0, false, {
                    fileName: "[project]/components/layout/CustomCursor.tsx",
                    lineNumber: 83,
                    columnNumber: 11
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/components/layout/CustomCursor.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-lime)]",
                style: {
                    left: `${dot.x}px`,
                    top: `${dot.y}px`
                }
            }, void 0, false, {
                fileName: "[project]/components/layout/CustomCursor.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/CustomCursor.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(CustomCursor, "rE0TzsOAki0NNJ5CpJNRzkjBYUI=");
_c = CustomCursor;
var _c;
__turbopack_context__.k.register(_c, "CustomCursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/FloatingDock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingDock",
    ()=>FloatingDock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$command$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Command$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/command.mjs [app-client] (ecmascript) <export default as Command>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/CommandPalette.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function FloatingDock() {
    _s();
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrollPct, setScrollPct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingDock.useEffect": ()=>{
            const onScroll = {
                "FloatingDock.useEffect.onScroll": ()=>{
                    const y = window.scrollY;
                    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                    setVisible(y > 320);
                    setScrollPct(docHeight > 0 ? Math.min(100, Math.round(y / docHeight * 100)) : 0);
                }
            }["FloatingDock.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "FloatingDock.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["FloatingDock.useEffect"];
        }
    }["FloatingDock.useEffect"], []);
    const openPalette = ()=>{
        window.dispatchEvent(new Event(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OPEN_COMMAND_PALETTE_EVENT"]));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: visible ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            initial: {
                opacity: 0,
                y: 24,
                scale: 0.96
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1
            },
            exit: {
                opacity: 0,
                y: 20,
                scale: 0.96
            },
            transition: {
                duration: 0.25,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            className: "no-print fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 border border-[var(--border-strong)] bg-[var(--bg-glass)] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "border-r border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] font-bold tabular-nums text-[var(--accent-lime-text)]",
                    children: [
                        scrollPct,
                        "%"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 41,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/#projects",
                    className: "px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                    children: "Projects"
                }, void 0, false, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 45,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/#skills",
                    className: "px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                    children: "Skills"
                }, void 0, false, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/#contact",
                    className: "px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                    children: "Contact"
                }, void 0, false, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 57,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumePdfPath,
                    download: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumeFileName,
                    className: "inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                            className: "h-3 w-3 text-[var(--accent-lime-text)]"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/FloatingDock.tsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "CV"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/FloatingDock.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 64,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: openPalette,
                    className: "inline-flex items-center gap-1.5 bg-[var(--accent-lime)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$command$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Command$3e$__["Command"], {
                            className: "h-3 w-3"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/FloatingDock.tsx",
                            lineNumber: 78,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "K"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/FloatingDock.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 73,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        }),
                    "aria-label": "Scroll back to top",
                    className: "flex h-7 w-7 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                        className: "h-3.5 w-3.5"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/FloatingDock.tsx",
                        lineNumber: 88,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/FloatingDock.tsx",
                    lineNumber: 82,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout/FloatingDock.tsx",
            lineNumber: 34,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/components/layout/FloatingDock.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_s(FloatingDock, "QkM5pN9CZI4nBuC1RACAIONZ8hA=");
_c = FloatingDock;
var _c;
__turbopack_context__.k.register(_c, "FloatingDock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/Footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$BrandIcons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/BrandIcons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/profile.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const CURRENT_YEAR = new Date().getFullYear();
function Footer() {
    const year = CURRENT_YEAR;
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "no-print border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]",
                                    children: "ARVIND VARMA"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Footer.tsx",
                                    lineNumber: 22,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-lime-text)]",
                                    children: "FULL-STACK / GENAI ENGINEER"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Footer.tsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/Footer.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-4 md:col-span-5 md:justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.github,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$BrandIcons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GitHubIcon"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 37,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "GitHub"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 38,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/Footer.tsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.linkedin,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$BrandIcons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinkedInIcon"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "LinkedIn"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 47,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/Footer.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.email}`,
                                    className: "inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                            className: "h-3.5 w-3.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 53,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Email"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Footer.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/Footer.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/Footer.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex md:col-span-2 md:justify-end",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: scrollToTop,
                                className: "inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Back to top"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Footer.tsx",
                                        lineNumber: 64,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Footer.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/Footer.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout/Footer.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/Footer.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10 flex flex-col justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] sm:flex-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "© ",
                                year,
                                " Arvind Varma. Engineered with Next.js & TypeScript."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/Footer.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.location
                        }, void 0, false, {
                            fileName: "[project]/components/layout/Footer.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/Footer.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout/Footer.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout/Footer.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$command$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Command$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/command.mjs [app-client] (ecmascript) <export default as Command>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/ThemeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/CommandPalette.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const navLinks = [
    {
        id: "about",
        href: "/#about",
        label: "About",
        index: "01"
    },
    {
        id: "experience",
        href: "/#experience",
        label: "Experience",
        index: "02"
    },
    {
        id: "projects",
        href: "/#projects",
        label: "Projects",
        index: "03"
    },
    {
        id: "skills",
        href: "/#skills",
        label: "Skills",
        index: "04"
    },
    {
        id: "education",
        href: "/#education",
        label: "Education",
        index: "05"
    },
    {
        id: "contact",
        href: "/#contact",
        label: "Contact",
        index: "06"
    }
];
function Navbar() {
    _s();
    const { theme, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeId, setActiveId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const onScroll = {
                "Navbar.useEffect.onScroll": ()=>setScrolled(window.scrollY > 24)
            }["Navbar.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "Navbar.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const sections = navLinks.map({
                "Navbar.useEffect.sections": (item)=>document.getElementById(item.id)
            }["Navbar.useEffect.sections"]).filter({
                "Navbar.useEffect.sections": (el)=>el !== null
            }["Navbar.useEffect.sections"]);
            if (sections.length === 0) return;
            const observer = new IntersectionObserver({
                "Navbar.useEffect": (entries)=>{
                    for (const entry of entries){
                        if (entry.isIntersecting) {
                            setActiveId(entry.target.id);
                        }
                    }
                }
            }["Navbar.useEffect"], {
                rootMargin: "-35% 0px -50% 0px",
                threshold: 0.01
            });
            for (const sec of sections)observer.observe(sec);
            return ({
                "Navbar.useEffect": ()=>observer.disconnect()
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `no-print sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? "border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-md" : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-sm"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "group flex items-center gap-3 font-mono text-xs tracking-widest",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-sm font-bold text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--accent-lime)] group-hover:bg-[var(--accent-lime)] group-hover:text-[var(--accent-lime-ink)]",
                                children: "AV"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden font-semibold uppercase text-[var(--text-primary)] sm:inline",
                                children: "Arvind Varma"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/Navbar.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Primary Navigation",
                        className: "hidden items-center gap-1 lg:flex",
                        children: navLinks.map((item)=>{
                            const isActive = activeId === item.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: `relative flex items-baseline gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
                                children: [
                                    isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                        layoutId: "nav-active-pill",
                                        transition: {
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 32
                                        },
                                        className: "absolute inset-0 border border-[var(--accent-lime)]/60 bg-[var(--accent-lime)]/10"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 93,
                                        columnNumber: 19
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `relative z-10 text-[10px] ${isActive ? "text-[var(--accent-lime-text)]" : "text-[var(--text-muted)]"}`,
                                        children: item.index
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 99,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative z-10",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 108,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 83,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/layout/Navbar.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 sm:gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>window.dispatchEvent(new Event(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OPEN_COMMAND_PALETTE_EVENT"])),
                                "aria-label": "Open command palette (Ctrl+K)",
                                className: "hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)] sm:inline-flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$command$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Command$3e$__["Command"], {
                                        className: "h-3 w-3 text-[var(--accent-lime-text)]",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "K"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumePath,
                                className: "hidden items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime-text)] sm:inline-flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Resume"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 131,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/#contact",
                                className: "hidden items-center gap-1 bg-[var(--accent-lime)] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)] transition-transform hover:-translate-y-0.5 md:inline-flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Hire / Contact"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: toggleTheme,
                                "aria-label": theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
                                className: "flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]",
                                children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 151,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 153,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setOpen((prev)=>!prev),
                                "aria-expanded": open,
                                "aria-label": open ? "Close navigation menu" : "Open navigation menu",
                                className: "flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden",
                                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 165,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 167,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/Navbar.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/Navbar.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: prefersReduced ? false : {
                        opacity: 0,
                        height: 0
                    },
                    animate: {
                        opacity: 1,
                        height: "auto"
                    },
                    exit: prefersReduced ? undefined : {
                        opacity: 0,
                        height: 0
                    },
                    transition: {
                        duration: 0.22
                    },
                    className: "overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-6 lg:hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Mobile Navigation",
                        className: "flex flex-col gap-3",
                        children: [
                            navLinks.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: ()=>setOpen(false),
                                    className: "flex items-center justify-between border-b border-[var(--border-hairline)] py-2.5 font-mono text-sm uppercase tracking-wider text-[var(--text-primary)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.label
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Navbar.tsx",
                                            lineNumber: 191,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-[var(--accent-lime-text)]",
                                            children: item.index
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/Navbar.tsx",
                                            lineNumber: 192,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, item.href, true, {
                                    fileName: "[project]/components/layout/Navbar.tsx",
                                    lineNumber: 185,
                                    columnNumber: 17
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 grid grid-cols-2 gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].contact.resumePath,
                                        onClick: ()=>setOpen(false),
                                        className: "flex items-center justify-center gap-2 border border-[var(--border-strong)] py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                className: "h-3.5 w-3.5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/Navbar.tsx",
                                                lineNumber: 203,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Resume"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/Navbar.tsx",
                                                lineNumber: 204,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 198,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/#contact",
                                        onClick: ()=>setOpen(false),
                                        className: "flex items-center justify-center gap-1.5 bg-[var(--accent-lime)] py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-lime-ink)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Let's Talk"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/Navbar.tsx",
                                                lineNumber: 211,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "h-3.5 w-3.5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/layout/Navbar.tsx",
                                                lineNumber: 212,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/layout/Navbar.tsx",
                                        lineNumber: 206,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/Navbar.tsx",
                                lineNumber: 197,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/Navbar.tsx",
                        lineNumber: 183,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/layout/Navbar.tsx",
                    lineNumber: 176,
                    columnNumber: 11
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/components/layout/Navbar.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/Navbar.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s(Navbar, "53bTK+YUJqjy0kB1T4MQxjH5HIM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/ScrollProgress.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollProgress",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-scroll.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ScrollProgress() {
    _s();
    const { scrollYProgress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScroll"])();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    if (prefersReduced) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$motion$40$14$2e$14$2e$0_react$2d$dom$40$19$2e$3$2e$1_react$40$19$2e$3$2e$1_$5f$react$40$19$2e$3$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        "aria-hidden": "true",
        className: "fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent-lime)]",
        style: {
            scaleX: scrollYProgress
        }
    }, void 0, false, {
        fileName: "[project]/components/layout/ScrollProgress.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(ScrollProgress, "v7Hb2h2RdSWxVcAbyTqNYMUsvpA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScroll"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$framer$2d$motion$40$14$2e$14$2e$0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = ScrollProgress;
var _c;
__turbopack_context__.k.register(_c, "ScrollProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/ThemeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    theme: "dark",
    toggleTheme: ()=>{},
    setTheme: ()=>{}
});
const THEME_EVENT = "arvind-theme-change";
function subscribe(callback) {
    window.addEventListener(THEME_EVENT, callback);
    window.addEventListener("storage", callback);
    return ()=>{
        window.removeEventListener(THEME_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}
function getSnapshot() {
    const stored = window.localStorage.getItem("arvind-theme");
    return stored === "light" ? "light" : "dark";
}
function getServerSnapshot() {
    return "dark";
}
function ThemeProvider({ children }) {
    _s();
    const theme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, getSnapshot, getServerSnapshot);
    const setTheme = (next)=>{
        window.localStorage.setItem("arvind-theme", next);
        document.documentElement.classList.remove("dark", "light");
        document.documentElement.classList.add(next);
        window.dispatchEvent(new Event(THEME_EVENT));
    };
    const toggleTheme = ()=>{
        setTheme(theme === "dark" ? "light" : "dark");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: {
            theme,
            toggleTheme,
            setTheme
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/layout/ThemeProvider.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(ThemeProvider, "HbqBb6oWjpQSXathj5kEm7mskTM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = ThemeProvider;
function useTheme() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
}
_s1(useTheme, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/BrandIcons.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GitHubIcon",
    ()=>GitHubIcon,
    "LinkedInIcon",
    ()=>LinkedInIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function GitHubIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 18c-4.51 2-5-2-7-2"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/BrandIcons.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = GitHubIcon;
function LinkedInIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "4",
                height: "12",
                x: "2",
                y: "9"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "4",
                cy: "4",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/BrandIcons.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c1 = LinkedInIcon;
var _c, _c1;
__turbopack_context__.k.register(_c, "GitHubIcon");
__turbopack_context__.k.register(_c1, "LinkedInIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/profile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "profile",
    ()=>profile
]);
const profile = {
    name: "Arvind Varma",
    role: "Full-Stack Engineer / GenAI Engineer",
    availability: "OPEN TO OPPORTUNITIES",
    heroHeadline: [
        "I BUILD DIGITAL PRODUCTS",
        "THAT THINK, SCALE",
        "AND MAKE AN IMPACT."
    ],
    heroIntro: "Full-Stack Engineer with 2+ years of production experience building web, cross-platform mobile, and AI-enabled products with React, Next.js, TypeScript, Node.js, and Go — from architecture to production.",
    aboutHeadline: "ENGINEERING IS MORE THAN WRITING CODE.",
    aboutParagraphs: [
        "I approach software as an end-to-end discipline: shaping modular frontend architecture, hardened backend services, and automated production infrastructure rather than isolated feature tickets.",
        "Across full-stack product engineering, I build responsive web and mobile interfaces in React, Next.js (App Router), RemixJS, and React Native (Expo), backed by REST and GraphQL services in Node.js, Express.js, Go, and Python/FastAPI.",
        "On the backend and security layer, I implement Prisma and Redis caching, Clerk Auth and JWT sessions with granular RBAC, API hardening (Helmet, CORS, CSRF, rate limiting, HPP), and Razorpay payment workflows with HMAC signature verification and idempotent transaction locks.",
        "In Generative AI, I design citation-backed RAG pipelines using LangChain, LangGraph, OpenAI embeddings, and Pinecone vector search—combining recursive chunking with confidence-threshold fallbacks over async FastAPI endpoints—while deploying on Linux, Nginx, Caddy, Docker, GitHub Actions CI/CD, and AWS."
    ],
    contactHeadline: [
        "HAVE AN IDEA?",
        "LET'S ENGINEER IT."
    ],
    contact: {
        email: "av894883@gmail.com",
        phone: "+91 8948837171",
        location: "Chitrakoot, Uttar Pradesh, India",
        github: "https://github.com/arvind78",
        linkedin: "https://www.linkedin.com/in/arvind-varma-884a7423a/",
        resumePath: "/resume",
        resumePdfPath: "/resume/Arvind_Varma_Resume.pdf",
        resumeFileName: "Arvind_Varma_Resume.pdf"
    },
    aboutTimeline: [
        {
            period: "2018 – 2021",
            title: "PGDCA & B.A. — EMAX India & Bundelkhand University",
            context: "Post Graduate Diploma in Computer Applications alongside Bachelor of Arts in Uttar Pradesh, India."
        },
        {
            period: "2021 – 2022",
            title: "Computer Instructor — Rukhmin Dreams Computer Education Institute",
            context: "Taught core computing fundamentals, logic, and practical software skills."
        },
        {
            period: "2022 – 2023",
            title: "Full-Stack Web Development Training — Newton School & Internshala",
            context: "Remote engineering training in full-stack JavaScript, data structures, and web architecture."
        },
        {
            period: "Jun 2024 – Jan 2025",
            title: "Frontend Developer — Cadillacs (Remote)",
            context: "Built modular React, Next.js, and RemixJS UI components with TypeScript, Tailwind CSS, and Redux Toolkit."
        },
        {
            period: "Jan 2025 – Present",
            title: "Full-Stack Engineer — Cadillacs (Remote)",
            context: "Promoted within 7 months to own Node.js/Go APIs, security middleware, Razorpay webhooks, Linux/Nginx/Caddy ops, and CI/CD."
        }
    ],
    snapshotMetrics: [
        {
            id: "experience",
            value: "2+",
            label: "Years Production Experience",
            detail: "Building web, cross-platform mobile, and AI-enabled products with React, Next.js, TypeScript, Node.js, and Go.",
            accent: "lime"
        },
        {
            id: "promotion",
            value: "7MO",
            label: "Promoted to Full-Stack",
            detail: "Promoted from Frontend Developer to Full-Stack Engineer within 7 months at Cadillacs after owning APIs, security, and releases.",
            accent: "neutral"
        },
        {
            id: "packages",
            value: "02",
            label: "Published NPM Packages",
            detail: "Authored fillblocks-client (MongoDB-to-Arweave delta sync SDK) and random-char-gen (zero-dependency token utility).",
            accent: "neutral"
        },
        {
            id: "roles",
            value: "04",
            label: "Personas in PhilBlocks",
            detail: "Clerk Auth, JWT sync webhooks, and granular RBAC serving School, Teachers, Students, and Parents on Web & iOS/Android.",
            accent: "neutral"
        },
        {
            id: "lighthouse",
            value: "5→97",
            label: "PhilBlocks Lighthouse Score",
            detail: "Lifted Lighthouse Performance from 5 to 97 with a 90 Accessibility score via route-level code splitting, lazy loading, and image optimization.",
            accent: "orange"
        }
    ],
    techTicker: [
        "NEXT.JS",
        "REACT",
        "TYPESCRIPT",
        "REACT NATIVE",
        "NODE.JS",
        "GO",
        "PYTHON",
        "FASTAPI",
        "GRAPHQL",
        "PRISMA",
        "POSTGRESQL",
        "MONGODB",
        "REDIS",
        "LANGCHAIN",
        "LANGGRAPH",
        "PINECONE",
        "OPENAI API",
        "DOCKER",
        "AWS EC2 & S3",
        "NGINX",
        "CADDY",
        "THIRDWEB",
        "ARWEAVE"
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getProjectBySlug",
    ()=>getProjectBySlug,
    "projects",
    ()=>projects
]);
const projects = [
    {
        slug: "philblocks",
        index: "01",
        title: "PhilBlocks",
        category: "Multi-Platform School ERP",
        filterGroup: "fullstack",
        kind: "product",
        roleScope: "Full-Stack Web & Mobile Lead Engineer",
        platforms: [
            "Web Application",
            "Android",
            "iOS"
        ],
        featuredMetric: "Lighthouse 5 → 97 • Accessibility 90",
        accent: "lime",
        shortDescription: "Multi-platform school ERP serving 4 user personas (School, Teachers, Students, Parents) across Web and iOS/Android with Razorpay fee workflows and Arweave archival.",
        problemStatement: "Educational institutions struggled with disconnected spreadsheets, slow legacy web portals (initial Lighthouse Performance 5), manual fee reconciliation, and fragmented communication across school admins, teachers, students, and parents.",
        solutionOverview: "Owned full-stack feature development across both Web and React Native (Expo) mobile platforms using Node.js, Go, PostgreSQL, MongoDB, AWS S3, Razorpay webhooks, and permanent decentralized archival via the custom fillblocks-client SDK.",
        engineeringDecisions: [
            "Serving 4 distinct user personas (School, Teachers, Students, Parents) via Clerk Auth, JWT sync webhooks, and granular RBAC.",
            "Delivered integrated attendance, assignments, academic sessions, AWS S3 document uploads, and Razorpay fee payments with HMAC verification & idempotent locks.",
            "Integrated permanent decentralized archival backups on Arweave using the custom fillblocks-client SDK alongside PostgreSQL & MongoDB.",
            "Improved Core Web Vitals and lifted Lighthouse Performance from 5 to 97 and Accessibility to 90 via route-level code splitting, lazy loading, and image optimization."
        ],
        tradeoffs: [
            {
                challenge: "Unverified or duplicate Razorpay fee callbacks under flaky school networks.",
                decision: "Enforced HMAC-SHA256 webhook signature checks paired with idempotent transaction locks before issuing automated fee receipts.",
                outcome: "Eliminated double-settled fee ledgers while keeping parent checkout responsive."
            },
            {
                challenge: "Bloated initial JavaScript bundle and slow renders (Lighthouse score 5).",
                decision: "Applied route-level code splitting, lazy loading for heavy dashboard modules, semantic landmarks, and image optimization.",
                outcome: "Achieved Lighthouse Performance 97 and Accessibility 90 in production audits."
            }
        ],
        features: [
            "School management (4 Personas)",
            "Attendance & Academic sessions",
            "Assignments & AWS S3 uploads",
            "Razorpay webhook-backed fee payments",
            "Automated fee receipts",
            "Arweave archival via fillblocks-client",
            "Web + Android + iOS apps"
        ],
        technologies: [
            "React",
            "React Native",
            "Expo",
            "Node.js",
            "Go",
            "PostgreSQL",
            "MongoDB",
            "AWS S3",
            "Razorpay",
            "Arweave"
        ],
        screenshots: [
            {
                id: "philblocks-desktop-01",
                device: "desktop",
                title: "PhilBlocks Desktop — Screen 1",
                caption: "PhilBlocks school ERP desktop interface.",
                src: "/images/projects/philblocks/desktop/image.png",
                alt: "PhilBlocks school ERP desktop interface, screen 1",
                placeholderLabel: "PhilBlocks desktop screenshot",
                expectedPath: "/public/images/projects/philblocks/desktop/image.png"
            },
            {
                id: "philblocks-desktop-02",
                device: "desktop",
                title: "PhilBlocks Desktop — Screen 2",
                caption: "PhilBlocks school ERP desktop interface.",
                src: "/images/projects/philblocks/desktop/image2.png",
                alt: "PhilBlocks school ERP desktop interface, screen 2",
                placeholderLabel: "PhilBlocks desktop screenshot",
                expectedPath: "/public/images/projects/philblocks/desktop/image2.png"
            },
            {
                id: "philblocks-desktop-03",
                device: "desktop",
                title: "PhilBlocks Desktop — Screen 3",
                caption: "PhilBlocks school ERP desktop interface.",
                src: "/images/projects/philblocks/desktop/image3.png",
                alt: "PhilBlocks school ERP desktop interface, screen 3",
                placeholderLabel: "PhilBlocks desktop screenshot",
                expectedPath: "/public/images/projects/philblocks/desktop/image3.png"
            },
            {
                id: "philblocks-desktop-04",
                device: "desktop",
                title: "PhilBlocks Desktop — Screen 4",
                caption: "PhilBlocks school ERP desktop interface.",
                src: "/images/projects/philblocks/desktop/image4.png",
                alt: "PhilBlocks school ERP desktop interface, screen 4",
                placeholderLabel: "PhilBlocks desktop screenshot",
                expectedPath: "/public/images/projects/philblocks/desktop/image4.png"
            },
            {
                id: "philblocks-desktop-05",
                device: "desktop",
                title: "PhilBlocks Desktop — Screen 5",
                caption: "PhilBlocks school ERP desktop interface.",
                src: "/images/projects/philblocks/desktop/image5.png",
                alt: "PhilBlocks school ERP desktop interface, screen 5",
                placeholderLabel: "PhilBlocks desktop screenshot",
                expectedPath: "/public/images/projects/philblocks/desktop/image5.png"
            },
            {
                id: "philblocks-mobile-01",
                device: "mobile",
                title: "PhilBlocks Mobile — Screen 1",
                caption: "PhilBlocks mobile app interface.",
                src: "/images/projects/philblocks/mobile/image.png",
                alt: "PhilBlocks mobile app interface, screen 1",
                placeholderLabel: "PhilBlocks mobile screenshot",
                expectedPath: "/public/images/projects/philblocks/mobile/image.png"
            },
            {
                id: "philblocks-mobile-02",
                device: "mobile",
                title: "PhilBlocks Mobile — Screen 2",
                caption: "PhilBlocks mobile app interface.",
                src: "/images/projects/philblocks/mobile/image2.png",
                alt: "PhilBlocks mobile app interface, screen 2",
                placeholderLabel: "PhilBlocks mobile screenshot",
                expectedPath: "/public/images/projects/philblocks/mobile/image2.png"
            },
            {
                id: "philblocks-mobile-video",
                device: "mobile",
                title: "PhilBlocks Mobile App Intro",
                caption: "PhilBlocks mobile app introduction video.",
                src: "/images/projects/philblocks/mobile/videro-mobile%20app%20intro.webm",
                mediaType: "video",
                alt: "PhilBlocks mobile app introduction video",
                placeholderLabel: "PhilBlocks mobile app video",
                expectedPath: "/public/images/projects/philblocks/mobile/videro-mobile app intro.webm"
            }
        ],
        architecture: {
            title: "Multi-Platform ERP, Payments & Arweave Archival",
            summary: "Web and React Native clients authenticate via Clerk/JWT into hardened Node.js & Go APIs backed by PostgreSQL, MongoDB, AWS S3, Razorpay webhooks, and Arweave archival.",
            nodes: [
                {
                    id: "clients",
                    label: "Web & Mobile Apps",
                    sublabel: "React + React Native (Expo)",
                    layer: "client"
                },
                {
                    id: "auth",
                    label: "Auth & RBAC Layer",
                    sublabel: "Clerk + JWT (4 Personas)",
                    layer: "api"
                },
                {
                    id: "services",
                    label: "Node.js & Go APIs",
                    sublabel: "Prisma + Redis + Hardening",
                    layer: "api"
                },
                {
                    id: "storage",
                    label: "Data & Object Storage",
                    sublabel: "PostgreSQL + MongoDB + S3",
                    layer: "data"
                },
                {
                    id: "settlement",
                    label: "Payments & Archival",
                    sublabel: "Razorpay Webhooks + Arweave",
                    layer: "infra"
                }
            ],
            steps: [
                "School, Teacher, Student, and Parent clients authenticate via Clerk and attach role-scoped JWT claims.",
                "Hardened Node.js and Go endpoints manage attendance, assignments, sessions, and S3 uploads.",
                "Razorpay fee payments verify via HMAC signatures with idempotent locks and automated receipts.",
                "fillblocks-client delta-syncs MongoDB collections for permanent archival backups on Arweave."
            ]
        },
        links: {
            live: {
                url: "https://philblocks.com",
                label: "philblocks.com",
                verified: true
            },
            github: {
                url: "https://github.com/arvind78",
                label: "GitHub Profile",
                verified: true
            }
        }
    },
    {
        slug: "playrz",
        index: "02",
        title: "Playrz",
        category: "Web3 Sports & Prediction Platform",
        filterGroup: "fullstack",
        kind: "product",
        roleScope: "Core Frontend & Web3 Integration Engineer",
        platforms: [
            "Web Application",
            "Mobile Responsive"
        ],
        featuredMetric: "RemixJS + Thirdweb Embedded Wallets",
        accent: "orange",
        shortDescription: "Real-time Web3 sports feed and prediction platform featuring seamless Thirdweb embedded wallet onboarding and Sentry SSR/runtime monitoring.",
        problemStatement: "Mainstream sports fans face steep onboarding friction with traditional browser-extension Web3 wallets, causing drop-offs before reaching interactive prediction workflows.",
        solutionOverview: "Built core RemixJS and TypeScript frontend architecture with Thirdweb & Embedded Wallet authentication, real-time sports category feeds, interactive prediction flows, and Sentry monitoring for SSR hydration and runtime exceptions.",
        engineeringDecisions: [
            "Built core RemixJS architecture with nested routes and loaders for real-time sports category feeds.",
            "Implemented Web3 wallet authentication using Thirdweb & Embedded Wallets for frictionless user onboarding.",
            "Instrumented Sentry monitoring across SSR hydration boundaries and client/server runtime exceptions."
        ],
        tradeoffs: [
            {
                challenge: "Wallet popups and seed-phrase setup blocked non-crypto sports fans.",
                decision: "Adopted Thirdweb Embedded Wallets alongside external Web3 connectors inside RemixJS auth routes.",
                outcome: "Users authenticate cleanly with familiar onboarding while retaining on-chain wallet capabilities."
            },
            {
                challenge: "SSR hydration mismatches on live sports odds and wallet states.",
                decision: "Isolated client-only wallet hooks behind hydration-safe boundaries and added Sentry SSR/runtime telemetry.",
                outcome: "Immediate visibility into hydration warnings and client exceptions across releases."
            }
        ],
        features: [
            "Web3 wallet authentication",
            "Real-time sports category feeds",
            "Interactive prediction flows",
            "Embedded wallet onboarding",
            "Sentry SSR & runtime monitoring"
        ],
        technologies: [
            "RemixJS",
            "React",
            "TypeScript",
            "Node.js",
            "Thirdweb",
            "Sentry"
        ],
        screenshots: [
            {
                id: "playrz-desktop-01",
                device: "desktop",
                title: "Playrz Desktop — Screen 1",
                caption: "Playrz sports and prediction platform desktop interface.",
                src: "/images/projects/playrz/desktop/image.png",
                alt: "Playrz desktop web interface, screen 1",
                placeholderLabel: "Playrz desktop screenshot",
                expectedPath: "/public/images/projects/playrz/desktop/image.png"
            },
            {
                id: "playrz-desktop-02",
                device: "desktop",
                title: "Playrz Desktop — Screen 2",
                caption: "Playrz sports and prediction platform desktop interface.",
                src: "/images/projects/playrz/desktop/image2.png",
                alt: "Playrz desktop web interface, screen 2",
                placeholderLabel: "Playrz desktop screenshot",
                expectedPath: "/public/images/projects/playrz/desktop/image2.png"
            },
            {
                id: "playrz-desktop-03",
                device: "desktop",
                title: "Playrz Desktop — Screen 3",
                caption: "Playrz sports and prediction platform desktop interface.",
                src: "/images/projects/playrz/desktop/image3.png",
                alt: "Playrz desktop web interface, screen 3",
                placeholderLabel: "Playrz desktop screenshot",
                expectedPath: "/public/images/projects/playrz/desktop/image3.png"
            },
            {
                id: "playrz-desktop-04",
                device: "desktop",
                title: "Playrz Desktop — Screen 4",
                caption: "Playrz sports and prediction platform desktop interface.",
                src: "/images/projects/playrz/desktop/image4.png",
                alt: "Playrz desktop web interface, screen 4",
                placeholderLabel: "Playrz desktop screenshot",
                expectedPath: "/public/images/projects/playrz/desktop/image4.png"
            },
            {
                id: "playrz-desktop-05",
                device: "desktop",
                title: "Playrz Desktop — Screen 5",
                caption: "Playrz sports and prediction platform desktop interface.",
                src: "/images/projects/playrz/desktop/image5.png",
                alt: "Playrz desktop web interface, screen 5",
                placeholderLabel: "Playrz desktop screenshot",
                expectedPath: "/public/images/projects/playrz/desktop/image5.png"
            },
            {
                id: "playrz-mobile-01",
                device: "mobile",
                title: "Playrz Mobile — Screen 1",
                caption: "Playrz mobile sports and prediction interface.",
                src: "/images/projects/playrz/mobile/image.png",
                alt: "Playrz mobile web interface",
                placeholderLabel: "Playrz mobile screenshot",
                expectedPath: "/public/images/projects/playrz/mobile/image.png"
            },
            {
                id: "playrz-mobile-video",
                device: "mobile",
                title: "Playrz Mobile App",
                caption: "Playrz mobile interface video.",
                src: "/images/projects/playrz/mobile/playrz-mobile.webm",
                mediaType: "video",
                alt: "Playrz mobile interface video",
                placeholderLabel: "Playrz mobile video",
                expectedPath: "/public/images/projects/playrz/mobile/playrz-mobile.webm"
            }
        ],
        architecture: {
            title: "Web3 Onboarding & Prediction Pipeline",
            summary: "RemixJS SSR/SPA client paired with Thirdweb embedded wallet abstraction, Node.js prediction APIs, and Sentry SSR/runtime monitoring.",
            nodes: [
                {
                    id: "ui",
                    label: "RemixJS Architecture",
                    sublabel: "React + TypeScript Feeds",
                    layer: "client"
                },
                {
                    id: "wallet",
                    label: "Thirdweb Auth",
                    sublabel: "Embedded & Web3 Wallets",
                    layer: "api"
                },
                {
                    id: "api",
                    label: "Prediction Workflows",
                    sublabel: "Node.js Backend APIs",
                    layer: "api"
                },
                {
                    id: "telemetry",
                    label: "Sentry Monitoring",
                    sublabel: "SSR Hydration & Exceptions",
                    layer: "infra"
                }
            ],
            steps: [
                "Users onboard seamlessly via Thirdweb Embedded Wallets or external Web3 wallets.",
                "RemixJS delivers real-time sports category feeds and interactive prediction flows.",
                "Node.js processes prediction submissions and synchronizes session state.",
                "Sentry captures SSR hydration mismatches and runtime exceptions in real time."
            ]
        },
        links: {
            live: {
                url: "https://app.playrz.io",
                label: "app.playrz.io",
                verified: true
            },
            github: {
                url: "https://github.com/arvind78",
                label: "GitHub Profile",
                verified: true
            }
        }
    },
    {
        slug: "rag-assistant",
        index: "03",
        title: "Document Q&A Assistant",
        category: "Generative AI / Citation-Backed RAG Engine",
        filterGroup: "genai",
        kind: "product",
        roleScope: "GenAI & Backend Pipeline Engineer",
        platforms: [
            "Web Interface",
            "Async FastAPI"
        ],
        featuredMetric: "Source Citations + Confidence Fallbacks",
        accent: "lime",
        shortDescription: "End-to-end document ingestion and semantic Q&A service powered by LangChain, OpenAI embeddings, Pinecone vector retrieval, and async FastAPI endpoints.",
        problemStatement: "Standard LLM chat interfaces hallucinate unsupported answers and lack verifiable traceability when querying technical documents or private knowledge bases.",
        solutionOverview: "Built an end-to-end document ingestion and semantic Q&A service using Python, async FastAPI, LangChain recursive chunking, OpenAI embeddings, and Pinecone vector retrieval—enforcing source-level citations and confidence-threshold fallbacks.",
        engineeringDecisions: [
            "Used recursive chunking with LangChain to preserve context across document sections prior to OpenAI embedding generation.",
            "Indexed dense vector embeddings inside Pinecone for low-latency semantic retrieval.",
            "Reduced unsupported answers by enforcing source-level citations and confidence-threshold fallbacks exposed via async FastAPI endpoints."
        ],
        tradeoffs: [
            {
                challenge: "Fixed-size chunking cuts mid-sentence across tables and headings.",
                decision: "Configured LangChain recursive text splitting with calibrated overlap and source metadata retention.",
                outcome: "Higher semantic cohesion during top-k Pinecone lookup and exact citation mapping."
            },
            {
                challenge: "LLM fabricating plausible answers when retrieved context is weak.",
                decision: "Added a similarity confidence gate prior to prompt synthesis that triggers an explicit abstention fallback.",
                outcome: "Reduced unsupported answers and surfaced verifiable source-level citations."
            }
        ],
        features: [
            "Document ingestion pipeline",
            "Recursive chunking",
            "OpenAI vector embeddings",
            "Pinecone semantic retrieval",
            "Source-level citation answers",
            "Confidence-threshold fallbacks"
        ],
        technologies: [
            "Python",
            "FastAPI",
            "LangChain",
            "OpenAI API",
            "Pinecone"
        ],
        screenshots: [
            {
                id: "rag-desktop-chat",
                device: "desktop",
                title: "AI Chat & Citation Interface",
                caption: "Conversational Q&A workspace displaying grounded answers and source-level citations.",
                alt: "Document Q&A Assistant chat interface screenshot placeholder",
                placeholderLabel: "Add Document Q&A AI chat screenshot here",
                expectedPath: "/public/images/projects/rag-assistant/desktop/chat-ui.png"
            },
            {
                id: "rag-desktop-upload",
                device: "tablet",
                title: "Document Ingestion Interface",
                caption: "Upload workflow showing recursive chunking and Pinecone vector index ingestion.",
                alt: "Document Q&A Assistant upload interface screenshot placeholder",
                placeholderLabel: "Add Document upload interface screenshot here",
                expectedPath: "/public/images/projects/rag-assistant/desktop/upload-ui.png"
            },
            {
                id: "rag-mobile-chat",
                device: "mobile",
                title: "Mobile Query View",
                caption: "Responsive mobile reading layout with source citation references.",
                alt: "Document Q&A Assistant mobile screenshot placeholder",
                placeholderLabel: "Add Document Q&A mobile screenshot here",
                expectedPath: "/public/images/projects/rag-assistant/mobile/chat-mobile.png"
            }
        ],
        architecture: {
            title: "Citation-Backed RAG Ingestion & Retrieval Pipeline",
            summary: "Async FastAPI service separating recursive document chunking/indexing from confidence-gated Pinecone semantic retrieval and citation-backed synthesis.",
            nodes: [
                {
                    id: "ingest",
                    label: "Async FastAPI",
                    sublabel: "Document Upload & Query API",
                    layer: "client"
                },
                {
                    id: "chunk",
                    label: "Recursive Chunking",
                    sublabel: "LangChain Splitters",
                    layer: "ai"
                },
                {
                    id: "embed",
                    label: "Embeddings & Vector DB",
                    sublabel: "OpenAI + Pinecone Index",
                    layer: "data"
                },
                {
                    id: "gate",
                    label: "Confidence Gate",
                    sublabel: "Threshold Fallback Guard",
                    layer: "ai"
                },
                {
                    id: "answer",
                    label: "Source-Cited Answer",
                    sublabel: "Grounded LLM Synthesis",
                    layer: "client"
                }
            ],
            steps: [
                "Documents arrive at async FastAPI endpoints and pass through LangChain recursive chunking.",
                "Chunks are embedded via OpenAI API and stored in Pinecone with source metadata.",
                "Incoming questions run semantic vector search against Pinecone.",
                "Low-similarity queries trigger confidence-threshold fallbacks; passing matches return source-cited answers."
            ]
        },
        links: {
            github: {
                url: "https://github.com/arvind78",
                label: "GitHub Profile",
                verified: true
            }
        }
    },
    {
        slug: "fillblocks-client",
        index: "04",
        title: "fillblocks-client",
        category: "Published Open Source SDK",
        filterGroup: "npm",
        kind: "npm-package",
        roleScope: "Package Author & Maintainer",
        platforms: [
            "NPM Package",
            "Node.js",
            "TypeScript"
        ],
        featuredMetric: "Delta-Diff MongoDB → Arweave Sync",
        accent: "orange",
        shortDescription: "Published TypeScript/JS SDK syncing MongoDB collections to Arweave using delta diff detection (uploading only modified records), CRON scheduling, and CPU/memory telemetry.",
        problemStatement: "Archiving full MongoDB collections to decentralized Arweave storage on every backup cycle wastes bandwidth, compute, and permanent storage costs.",
        solutionOverview: "Published a TypeScript/JS SDK that computes record-level delta diffs, uploads only modified documents to Arweave on a CRON schedule, and emits process CPU and memory telemetry—deployed in production archival backups for PhilBlocks.",
        engineeringDecisions: [
            "Implemented deterministic delta diff detection so only newly modified MongoDB records upload to Arweave.",
            "Built-in CRON scheduling automates unattended decentralized archival runs.",
            "Added CPU and memory telemetry instrumentation to track synchronization resource footprint."
        ],
        tradeoffs: [
            {
                challenge: "Full collection snapshots repeatedly pay Arweave upload costs for unchanged documents.",
                decision: "Added deterministic hash/delta comparison against the previous sync checkpoint before serialization.",
                outcome: "Only newly created or modified records hit Arweave storage."
            },
            {
                challenge: "Silent background CRON jobs can spike Node.js memory on large collections.",
                decision: "Instrumented per-run CPU & heap/RSS telemetry output inside the SDK lifecycle.",
                outcome: "Operators observe exact runtime footprint after every scheduled sync."
            }
        ],
        features: [
            "MongoDB collection synchronization",
            "Delta diff detection",
            "Upload only modified records",
            "CRON scheduling",
            "CPU and memory telemetry"
        ],
        technologies: [
            "TypeScript",
            "Node.js",
            "MongoDB",
            "Arweave"
        ],
        screenshots: [],
        npmDemo: {
            packageName: "fillblocks-client",
            installCommand: "npm install fillblocks-client",
            usageTitle: "SDK Initialization & Scheduled Sync",
            codeSnippet: `import { FillBlocksClient } from "fillblocks-client";

const client = new FillBlocksClient({
  mongoUri: process.env.MONGO_URI!,
  collections: ["students", "fee_receipts"],
  cron: "0 */6 * * *",
  telemetry: true,
});

await client.startSync();`,
            flowTitle: "Animated Package Execution Flow",
            outputTitle: "Animated Runtime & Telemetry Output",
            steps: [
                {
                    id: "cron",
                    title: "01. CRON Trigger",
                    detail: "Schedule fires sync job",
                    metricBadge: "0 */6 * * *",
                    terminalLine: "[fillblocks:cron] Triggered scheduled archival cycle",
                    lineType: "cmd"
                },
                {
                    id: "mongo",
                    title: "02. MongoDB Scan",
                    detail: "Read target collections",
                    metricBadge: "students + receipts",
                    terminalLine: "[fillblocks:mongo] Connected & indexed 2 collections",
                    lineType: "info"
                },
                {
                    id: "diff",
                    title: "03. Delta Diff",
                    detail: "Isolate modified records",
                    metricBadge: "changed only",
                    terminalLine: "[fillblocks:diff] Unchanged skipped -> uploading modified records only",
                    lineType: "diff"
                },
                {
                    id: "arweave",
                    title: "04. Arweave Commit",
                    detail: "Permanent archival upload",
                    metricBadge: "Arweave TX",
                    terminalLine: "[fillblocks:arweave] Committed delta batch to decentralized storage",
                    lineType: "success"
                },
                {
                    id: "telemetry",
                    title: "05. Telemetry",
                    detail: "Report CPU & memory",
                    metricBadge: "CPU + RSS",
                    terminalLine: "[fillblocks:telemetry] Sampled process CPU & memory usage | cycle complete",
                    lineType: "telemetry"
                }
            ]
        },
        architecture: {
            title: "Incremental MongoDB → Arweave Sync Loop",
            summary: "CRON-triggered Node.js SDK scans MongoDB collections, detects delta diffs, uploads only modified records to Arweave, and emits CPU/memory telemetry.",
            nodes: [
                {
                    id: "cron",
                    label: "CRON Scheduler",
                    sublabel: "Automated Sync Trigger",
                    layer: "infra"
                },
                {
                    id: "mongo",
                    label: "MongoDB Reader",
                    sublabel: "Collection Scan",
                    layer: "data"
                },
                {
                    id: "diff",
                    label: "Delta Diff Engine",
                    sublabel: "Modified Records Only",
                    layer: "api"
                },
                {
                    id: "arweave",
                    label: "Arweave Uploader",
                    sublabel: "Decentralized Backup",
                    layer: "infra"
                },
                {
                    id: "telemetry",
                    label: "Runtime Telemetry",
                    sublabel: "CPU & Memory Metrics",
                    layer: "client"
                }
            ],
            steps: [
                "CRON scheduler invokes MongoDB collection synchronization at configured intervals.",
                "Delta diff engine isolates only records modified since the previous checkpoint.",
                "Modified records commit permanently to Arweave decentralized storage.",
                "SDK logs CPU and memory telemetry metrics for operational monitoring."
            ]
        },
        links: {
            github: {
                url: "https://github.com/arvind78",
                label: "Author GitHub",
                verified: true
            },
            npm: {
                packageName: "fillblocks-client",
                installCommand: "npm install fillblocks-client",
                verified: false
            }
        },
        openSourceMeta: {
            packageName: "fillblocks-client",
            language: "TypeScript / JavaScript",
            installCommand: "npm install fillblocks-client",
            kind: "Published Open Source SDK",
            highlights: [
                "Delta diff detection uploading only modified MongoDB records",
                "Built-in CRON scheduling and CPU/memory telemetry"
            ]
        }
    },
    {
        slug: "random-char-gen",
        index: "05",
        title: "random-char-gen",
        category: "Open Source NPM Package",
        filterGroup: "npm",
        kind: "npm-package",
        roleScope: "Package Author & Maintainer",
        platforms: [
            "NPM Package",
            "TypeScript",
            "Zero-Dependency"
        ],
        featuredMetric: "Zero-Dependency Token Utility",
        accent: "lime",
        shortDescription: "Authored and published zero-dependency TypeScript/Node.js utility package for secure random character and token generation.",
        problemStatement: "Lightweight token generation tasks frequently pull unnecessary transitive dependencies or rely on non-configurable helper snippets.",
        solutionOverview: "Authored and published a zero-dependency TypeScript utility package designed for secure random character and token generation across Node.js and web applications.",
        engineeringDecisions: [
            "Zero external runtime dependencies for minimal footprint and clean supply-chain hygiene.",
            "TypeScript-first API surface with ergonomic token length and character-set controls."
        ],
        tradeoffs: [
            {
                challenge: "Third-party string helpers introduce large dependency trees for simple token needs.",
                decision: "Built strictly on native runtime primitives with zero external dependencies.",
                outcome: "Minimal install weight and predictable TypeScript typing."
            }
        ],
        features: [
            "Zero-dependency utility package",
            "Secure random token generation"
        ],
        technologies: [
            "TypeScript",
            "Node.js"
        ],
        screenshots: [],
        npmDemo: {
            packageName: "random-char-gen",
            installCommand: "npm install random-char-gen",
            usageTitle: "Zero-Dependency Token Generation",
            codeSnippet: `import { generateToken } from "random-char-gen";

const apiKey = generateToken({
  length: 24,
  uppercase: true,
  numbers: true,
  symbols: false,
});`,
            flowTitle: "Animated Package Execution Flow",
            outputTitle: "Animated Output Result Diagram",
            steps: [
                {
                    id: "config",
                    title: "01. Parse Options",
                    detail: "Length & charset rules",
                    metricBadge: "length: 24",
                    terminalLine: "[random-char-gen] Config validated: length=24, charset=alphanumeric",
                    lineType: "cmd"
                },
                {
                    id: "entropy",
                    title: "02. Crypto Entropy",
                    detail: "Native CSPRNG bytes",
                    metricBadge: "0 deps",
                    terminalLine: "[random-char-gen] Sampling native cryptographic random bytes",
                    lineType: "info"
                },
                {
                    id: "map",
                    title: "03. Uniform Mapping",
                    detail: "Unbiased character pick",
                    metricBadge: "strict TS",
                    terminalLine: "[random-char-gen] Mapping byte indices across configured character pool",
                    lineType: "diff"
                },
                {
                    id: "token",
                    title: "04. Token Output",
                    detail: "Return generated token",
                    metricBadge: "24 chars",
                    terminalLine: "[random-char-gen] Output -> 'K9M4X7Q2R8V3P6N1W5J8T4B2'",
                    lineType: "success"
                }
            ]
        },
        architecture: {
            title: "Zero-Dependency Token Generation Flow",
            summary: "Configuration options pass through native cryptographic randomness and unbiased character-set mapping to emit typed random tokens with zero external dependencies.",
            nodes: [
                {
                    id: "opts",
                    label: "Options Input",
                    sublabel: "Length & Charset Flags",
                    layer: "client"
                },
                {
                    id: "csprng",
                    label: "Native Entropy",
                    sublabel: "Crypto Random Source",
                    layer: "api"
                },
                {
                    id: "pool",
                    label: "Character Mapper",
                    sublabel: "Zero-Dependency Pool",
                    layer: "data"
                },
                {
                    id: "result",
                    label: "Typed Token",
                    sublabel: "String Output",
                    layer: "infra"
                }
            ],
            steps: [
                "Caller supplies desired token length and character-set constraints.",
                "Native cryptographic random source generates uniform byte indices.",
                "Indices map cleanly onto the allowed character pool without third-party dependencies.",
                "Returns a strictly typed token string ready for IDs, invite codes, or session tokens."
            ]
        },
        links: {
            github: {
                url: "https://github.com/arvind78",
                label: "Author GitHub",
                verified: true
            },
            npm: {
                packageName: "random-char-gen",
                installCommand: "npm install random-char-gen",
                verified: false
            }
        },
        openSourceMeta: {
            packageName: "random-char-gen",
            language: "TypeScript",
            installCommand: "npm install random-char-gen",
            kind: "Open Source Utility",
            highlights: [
                "Zero runtime dependencies",
                "Secure random token and character generation"
            ]
        }
    }
];
function getProjectBySlug(slug) {
    return projects.find((project)=>project.slug === slug);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_13x_r8jz3xcbl._.js.map