module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/projects/[slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/projects.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ProjectDetailView$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/projects/ProjectDetailView.tsx [app-rsc] (ecmascript)");
;
;
;
;
async function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].map((project)=>({
            slug: project.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProjectBySlug"])(slug);
    if (!project) {
        return {
            title: "Project Not Found"
        };
    }
    return {
        title: `${project.title} — ${project.category}`,
        description: project.shortDescription
    };
}
async function ProjectPage({ params }) {
    const { slug } = await params;
    const index = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].findIndex((p)=>p.slug === slug);
    if (index === -1) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][index];
    const prevProject = index > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][index - 1] : undefined;
    const nextProject = index < __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].length - 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][index + 1] : undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ProjectDetailView$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProjectDetailView"], {
        project: project,
        prevProject: prevProject,
        nextProject: nextProject
    }, void 0, false, {
        fileName: "[project]/app/projects/[slug]/page.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/projects/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/projects/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/gallery/ProjectGallery.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectGallery",
    ()=>ProjectGallery
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ProjectGallery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ProjectGallery() from the server but ProjectGallery is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/gallery/ProjectGallery.tsx", "ProjectGallery");
}),
"[project]/components/gallery/ProjectGallery.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gallery$2f$ProjectGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/gallery/ProjectGallery.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gallery$2f$ProjectGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/projects/ArchitectureDiagram.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArchitectureDiagram",
    ()=>ArchitectureDiagram
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ArchitectureDiagram = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ArchitectureDiagram() from the server but ArchitectureDiagram is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/projects/ArchitectureDiagram.tsx", "ArchitectureDiagram");
}),
"[project]/components/projects/ArchitectureDiagram.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ArchitectureDiagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/projects/ArchitectureDiagram.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ArchitectureDiagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/projects/LighthouseAuditStrip.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LighthouseAuditStrip",
    ()=>LighthouseAuditStrip
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const LighthouseAuditStrip = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LighthouseAuditStrip() from the server but LighthouseAuditStrip is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/projects/LighthouseAuditStrip.tsx", "LighthouseAuditStrip");
}),
"[project]/components/projects/LighthouseAuditStrip.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$LighthouseAuditStrip$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/projects/LighthouseAuditStrip.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$LighthouseAuditStrip$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/projects/NpmPackageShowcase.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NpmPackageShowcase",
    ()=>NpmPackageShowcase
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const NpmPackageShowcase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call NpmPackageShowcase() from the server but NpmPackageShowcase is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/projects/NpmPackageShowcase.tsx", "NpmPackageShowcase");
}),
"[project]/components/projects/NpmPackageShowcase.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$NpmPackageShowcase$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/projects/NpmPackageShowcase.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$NpmPackageShowcase$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/projects/ProjectDetailView.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectDetailView",
    ()=>ProjectDetailView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-rsc] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-rsc] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/terminal.mjs [app-rsc] (ecmascript) <export default as Terminal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$commit$2d$horizontal$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GitCommitHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.3.1/node_modules/lucide-react/dist/esm/icons/git-commit-horizontal.mjs [app-rsc] (ecmascript) <export default as GitCommitHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gallery$2f$ProjectGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/gallery/ProjectGallery.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ArchitectureDiagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/projects/ArchitectureDiagram.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$NpmPackageShowcase$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/projects/NpmPackageShowcase.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$LighthouseAuditStrip$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/projects/LighthouseAuditStrip.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$BrandIcons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/BrandIcons.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
function ProjectDetailView({ project, prevProject, nextProject }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "bg-[var(--bg-canvas)] py-12 sm:py-16 lg:py-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#projects",
                            className: "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-lime-text)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Back to All Projects"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]",
                            children: [
                                "ENGINEERING CASE STUDY // ",
                                project.index
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "grid grid-cols-1 gap-8 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]",
                                            children: project.category
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 51,
                                            columnNumber: 15
                                        }, this),
                                        project.featuredMetric ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent-lime-text)]",
                                            children: project.featuredMetric
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 55,
                                            columnNumber: 17
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl",
                                    children: project.title
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg",
                                    children: project.shortDescription
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this),
                                project.slug === "philblocks" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$LighthouseAuditStrip$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LighthouseAuditStrip"], {}, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 67,
                                    columnNumber: 46
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-4 lg:col-span-4 lg:items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2 lg:justify-end",
                                    children: project.platforms.map((platform)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]",
                                            children: platform
                                        }, platform, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 73,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-3",
                                    children: [
                                        project.links.github ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: project.links.github.url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$BrandIcons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GitHubIcon"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 90,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: project.links.github.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 91,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 84,
                                            columnNumber: 17
                                        }, this) : null,
                                        project.links.live ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: project.links.live.url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-lime-ink)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 102,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: project.links.live.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 103,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 96,
                                            columnNumber: 17
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    "aria-label": "Case Study Specifications",
                    className: "grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-x border-b border-[var(--border-strong)] bg-[var(--bg-surface)]/55 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-5 sm:border-b lg:border-b-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                    children: "Role & Ownership"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 font-display text-sm font-bold text-[var(--text-primary)]",
                                    children: project.roleScope
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-5 sm:border-b lg:border-b-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                    children: "Category"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 font-display text-sm font-bold text-[var(--text-primary)]",
                                    children: project.category
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                    children: "Target Platforms"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 132,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 font-mono text-xs text-[var(--text-secondary)]",
                                    children: project.platforms.join(" · ")
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                    children: "Key Outcome"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 font-mono text-xs font-semibold text-[var(--accent-lime-text)]",
                                    children: project.featuredMetric || "Production Shipped"
                                }, void 0, false, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 111,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    "aria-label": project.kind === "npm-package" ? "Interactive Package Flow and Execution Output" : "Project Media",
                    className: "py-10",
                    children: project.kind === "npm-package" && project.npmDemo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$NpmPackageShowcase$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NpmPackageShowcase"], {
                        demo: project.npmDemo,
                        accent: project.accent
                    }, void 0, false, {
                        fileName: "[project]/components/projects/ProjectDetailView.tsx",
                        lineNumber: 159,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gallery$2f$ProjectGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProjectGallery"], {
                        projectTitle: project.title,
                        screenshots: project.screenshots,
                        layout: "editorial",
                        accent: project.accent
                    }, void 0, false, {
                        fileName: "[project]/components/projects/ProjectDetailView.tsx",
                        lineNumber: 164,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] py-12 lg:grid-cols-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-8 lg:col-span-7",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]",
                                            children: "01 // Problem Statement"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 177,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg",
                                            children: project.problemStatement
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 180,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 176,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]",
                                            children: "02 // Solution & Architecture Strategy"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 186,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 text-base leading-relaxed text-[var(--text-primary)] sm:text-lg",
                                            children: project.solutionOverview
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 189,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 185,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]",
                                            children: "03 // Key Engineering Decisions"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-4 space-y-3",
                                            children: project.engineeringDecisions.map((decision)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex items-start gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                            className: "mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-lime-text)]",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 204,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: decision
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 208,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, decision, true, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 198,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 194,
                                    columnNumber: 13
                                }, this),
                                project.tradeoffs.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-lime-text)]",
                                            children: "04 // Architectural Trade-offs & Outcomes"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 217,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 space-y-4",
                                            children: project.tradeoffs.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-start gap-2.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$commit$2d$horizontal$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GitCommitHorizontal$3e$__["GitCommitHorizontal"], {
                                                                    className: "mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-orange)]",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                    lineNumber: 227,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]",
                                                                            children: "Challenge"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 232,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 text-sm font-medium text-[var(--text-primary)]",
                                                                            children: item.challenge
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 235,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                    lineNumber: 231,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 226,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-4 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]",
                                                                            children: "Decision"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 242,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm",
                                                                            children: item.decision
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 245,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                    lineNumber: 241,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-mono text-[10px] uppercase tracking-wider text-[var(--accent-lime-text)]",
                                                                            children: "Verified Outcome"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 250,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm",
                                                                            children: item.outcome
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                            lineNumber: 253,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                                    lineNumber: 249,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 240,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, item.challenge, true, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 222,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 220,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 216,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: "space-y-6 lg:col-span-5",
                            children: [
                                project.openSourceMeta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-lime-text)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$terminal$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Terminal$3e$__["Terminal"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 269,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "NPM Package Details"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 270,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 268,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 font-mono text-lg font-bold text-[var(--text-primary)]",
                                            children: project.openSourceMeta.packageName
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 272,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 font-mono text-xs text-[var(--text-muted)]",
                                            children: [
                                                "Language: ",
                                                project.openSourceMeta.language
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 275,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]",
                                            children: [
                                                "$ ",
                                                project.openSourceMeta.installCommand
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 278,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 267,
                                    columnNumber: 15
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                            children: "Implemented Capabilities"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 285,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-4 space-y-2.5",
                                            children: project.features.map((feat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex items-center gap-2.5 border-b border-[var(--border-hairline)] pb-2 font-mono text-xs text-[var(--text-primary)] last:border-b-0 last:pb-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "h-1.5 w-1.5 bg-[var(--accent-lime)]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 294,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: feat
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                            lineNumber: 295,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, feat, true, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 290,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 288,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 284,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]",
                                            children: "Technology Stack"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 302,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 flex flex-wrap gap-2",
                                            children: project.technologies.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]",
                                                    children: tech
                                                }, tech, false, {
                                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                                    lineNumber: 307,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 305,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 301,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 265,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 174,
                    columnNumber: 9
                }, this),
                project.architecture ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "border-t border-[var(--border-hairline)] py-12",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$projects$2f$ArchitectureDiagram$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArchitectureDiagram"], {
                        architecture: project.architecture
                    }, void 0, false, {
                        fileName: "[project]/components/projects/ProjectDetailView.tsx",
                        lineNumber: 322,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 321,
                    columnNumber: 11
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Project Case Study Navigation",
                    className: "grid grid-cols-1 gap-4 border-t border-[var(--border-strong)] pt-10 sm:grid-cols-2",
                    children: [
                        prevProject ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/projects/${prevProject.slug}`,
                            className: "group flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-lime)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 337,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Previous Case Study"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 338,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 336,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-2 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime-text)]",
                                    children: [
                                        prevProject.index,
                                        " — ",
                                        prevProject.title
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 340,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 332,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 345,
                            columnNumber: 13
                        }, this),
                        nextProject ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/projects/${nextProject.slug}`,
                            className: "group flex flex-col items-end justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--accent-lime)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Next Case Study"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 354,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                            lineNumber: 355,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 353,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-2 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime-text)]",
                                    children: [
                                        nextProject.index,
                                        " — ",
                                        nextProject.title
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                                    lineNumber: 357,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/projects/ProjectDetailView.tsx",
                            lineNumber: 349,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/projects/ProjectDetailView.tsx",
                    lineNumber: 327,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/projects/ProjectDetailView.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/projects/ProjectDetailView.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ui/BrandIcons.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GitHubIcon",
    ()=>GitHubIcon,
    "LinkedInIcon",
    ()=>LinkedInIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_57cb983782682bfea4632b09f015f7c2/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function GitHubIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
function LinkedInIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "4",
                height: "12",
                x: "2",
                y: "9"
            }, void 0, false, {
                fileName: "[project]/components/ui/BrandIcons.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_57cb983782682bfea4632b09f015f7c2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
}),
"[project]/data/projects.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zpr8ej_eq41x._.js.map