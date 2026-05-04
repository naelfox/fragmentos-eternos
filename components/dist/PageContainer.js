"use strict";
exports.__esModule = true;
function PageContainer(_a) {
    var children = _a.children, className = _a.className;
    return (React.createElement("main", { className: "mx-auto flex w-full max-w-3xl flex-1 flex-col py-8 " + (className !== null && className !== void 0 ? className : '') }, children));
}
exports["default"] = PageContainer;
