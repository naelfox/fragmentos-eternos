"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var PageContainer_1 = require("@/components/PageContainer");
function Home() {
    return (React.createElement(PageContainer_1["default"], { className: "items-center justify-between" },
        React.createElement(image_1["default"], { src: "/logo.png", alt: "Fragmentos Eternos", width: 300, height: 400, priority: true, className: "invert dark:invert-0" }),
        React.createElement("div", { className: "flex flex-col items-center gap-6 text-center sm:items-start sm:text-left" },
            React.createElement("h1", { className: "max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50" }, "Aqui est\u00E3o alguns artigos sobre hist\u00F3ria, filosofia e ci\u00EAncia para voc\u00EA explorar."),
            React.createElement("p", { className: "max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400" },
                "Looking for a starting point or more instructions? Head over to",
                " ",
                React.createElement("a", { href: "https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app", className: "font-medium text-zinc-950 dark:text-zinc-50" }, "Templates"),
                " ",
                "or the",
                " ",
                React.createElement("a", { href: "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app", className: "font-medium text-zinc-950 dark:text-zinc-50" }, "Learning"),
                " ",
                "center.")),
        React.createElement("div", { className: "flex flex-col gap-4 text-base font-medium sm:flex-row" },
            React.createElement(link_1["default"], { href: "/blog", className: "flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-39.5" }, "Posts"),
            React.createElement("a", { className: "flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-39.5", href: "https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { className: "dark:invert", src: "/vercel.svg", alt: "Vercel logomark", width: 16, height: 16 }),
                "Deploy Now"),
            React.createElement("a", { className: "flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-39.5", href: "https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app", target: "_blank", rel: "noopener noreferrer" }, "Documentation"))));
}
exports["default"] = Home;
