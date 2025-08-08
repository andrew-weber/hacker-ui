"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  Alert: () => Alert,
  Avatar: () => Avatar,
  Badge: () => Badge,
  Breadcrumbs: () => Breadcrumbs,
  Button: () => Button,
  Checkbox: () => Checkbox,
  Divider: () => Divider,
  GlitchText: () => GlitchText,
  Input: () => Input,
  MatrixRain: () => MatrixRain,
  Modal: () => Modal,
  Navbar: () => Navbar,
  NeonCard: () => NeonCard,
  Pagination: () => Pagination,
  Progress: () => Progress,
  Radio: () => Radio,
  Select: () => Select,
  Skeleton: () => Skeleton,
  TBody: () => TBody,
  TD: () => TD,
  TH: () => TH,
  THead: () => THead,
  TR: () => TR,
  Table: () => Table,
  Tabs: () => Tabs,
  Terminal: () => Terminal,
  Textarea: () => Textarea,
  Toggle: () => Toggle,
  Tooltip: () => Tooltip
});
module.exports = __toCommonJS(index_exports);

// src/components/GlitchText.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function GlitchText({ children, className = "" }) {
  const base = "relative inline-block text-neon";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `${base} ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "absolute left-0 top-0 translate-x-0.5 text-crt opacity-20 mix-blend-screen", style: { clipPath: "inset(0 0 20% 0)" }, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "absolute left-0 top-0 -translate-x-0.5 text-terminal opacity-20 mix-blend-screen", style: { clipPath: "inset(20% 0 0 0)" }, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative", children })
  ] });
}

// src/components/NeonCard.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function NeonCard({ title, children, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `scanlines rounded-md border border-neon/25 bg-black/30 p-4 ${className}`, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mb-2 font-mono text-neon/80", children: [
      "\u258A\u258A ",
      title
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-sm text-green-200/85", children })
  ] });
}

// src/components/MatrixRain.tsx
var import_react = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
function MatrixRain({ className = "", speed = 2, density = 40, opacity = 0.5 }) {
  const canvasRef = (0, import_react.useRef)(null);
  const animationRef = (0, import_react.useRef)();
  (0, import_react.useEffect)(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const glyphs = "\u30A2\u30A1\u30AB\u30B5\u30BF\u30CA\u30CF\u30DE\u30E4\u30E3\u30E9\u30EF0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    const columnCount = Math.max(10, density);
    const columnY = Array.from({ length: columnCount }, () => Math.random() * canvas.height);
    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < columnCount; i++) {
        const text = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * canvas.width / columnCount;
        const y = columnY[i];
        ctx.fillStyle = `rgba(57, 255, 20, ${opacity})`;
        ctx.font = "16px VT323, monospace";
        ctx.fillText(text, x, y);
        columnY[i] = y > canvas.height + Math.random() * 80 ? 0 : y + speed + Math.random() * 2;
      }
      animationRef.current = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [density, opacity, speed]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("canvas", { ref: canvasRef, className: `block w-full ${className}` });
}

// src/components/Terminal.tsx
var import_react2 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
function Terminal({
  lines,
  prompt = "guest@hacker:~$ ",
  typingSpeedMsPerChar = 20,
  className = ""
}) {
  const [displayed, setDisplayed] = (0, import_react2.useState)([]);
  const frames = (0, import_react2.useMemo)(() => {
    const seq = [];
    for (const line of lines) {
      for (let i = 0; i <= line.length; i++) {
        seq.push(line.slice(0, i));
      }
      seq.push("\n");
    }
    return seq;
  }, [lines]);
  (0, import_react2.useEffect)(() => {
    let i = 0;
    setDisplayed([]);
    const id = setInterval(() => {
      const next = frames[i++];
      if (next === void 0) {
        clearInterval(id);
        return;
      }
      if (next === "\n") {
        setDisplayed((prev) => [...prev, ""]);
      } else {
        setDisplayed((prev) => {
          const copy = [...prev];
          if (copy.length === 0) copy.push("");
          copy[copy.length - 1] = next;
          return copy;
        });
      }
    }, typingSpeedMsPerChar);
    return () => clearInterval(id);
  }, [frames, typingSpeedMsPerChar]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: `scanlines rounded-md border border-neon/20 bg-black/50 p-4 font-mono text-sm text-green-200/90 ${className}`, children: displayed.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-neon/70", children: prompt }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: line })
  ] }, idx)) });
}

// src/components/Button.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function classesFor(variant, size, disabled) {
  const base = "inline-flex items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neon/40";
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-2 text-sm",
    lg: "px-4 py-2 text-base"
  };
  const variants = {
    primary: "bg-primary text-black border-primary/30 hover:bg-primary/90 disabled:opacity-60",
    secondary: "bg-secondary text-black border-secondary/30 hover:bg-secondary/90 disabled:opacity-60",
    accent: "bg-accent text-black border-accent/30 hover:bg-accent/90 disabled:opacity-60",
    neutral: "bg-base-300 text-green-200 border-base-300 hover:bg-base-300/80 disabled:opacity-60",
    outline: "bg-transparent text-primary border-primary hover:bg-primary/10 disabled:opacity-60",
    ghost: "bg-transparent text-neon border-transparent hover:bg-white/5 disabled:opacity-60"
  };
  return [base, sizes[size], variants[variant], disabled ? "cursor-not-allowed" : ""].join(" ").trim();
}
function Button(props) {
  const { as = "button", variant = "primary", size = "md", className = "", disabled, children, ...rest } = props;
  const cls = `${classesFor(variant, size, disabled)} ${className}`.trim();
  if (as === "a") {
    const aProps = rest;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { ...aProps, className: cls, "aria-disabled": disabled, children });
  }
  const bProps = rest;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { ...bProps, disabled, className: cls, children });
}

// src/components/Badge.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Badge({ children, color = "primary", className = "" }) {
  const colorCls = {
    primary: "bg-primary text-black",
    secondary: "bg-secondary text-black",
    accent: "bg-accent text-black",
    neutral: "bg-base-300 text-green-200"
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: `inline-flex items-center rounded-full px-2 py-0.5 text-xs ${colorCls[color]} ${className}`, children });
}

// src/components/Alert.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Alert({ children, type = "info", className = "" }) {
  const map = {
    info: "border-sky-400/40 bg-sky-900/20 text-sky-200",
    success: "border-emerald-400/40 bg-emerald-900/20 text-emerald-200",
    warning: "border-amber-400/40 bg-amber-900/20 text-amber-200",
    error: "border-rose-400/40 bg-rose-900/20 text-rose-200"
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `rounded-md border p-3 ${map[type]} ${className}`, children });
}

// src/components/Input.tsx
var import_react3 = __toESM(require("react"), 1);
var import_jsx_runtime8 = require("react/jsx-runtime");
var Input = import_react3.default.forwardRef(function Input2({ className = "", ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "input",
    {
      ref,
      ...rest,
      className: `w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 text-green-200 placeholder-green-200/40 outline-none focus:border-neon/50 ${className}`
    }
  );
});

// src/components/Textarea.tsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime9 = require("react/jsx-runtime");
var Textarea = import_react4.default.forwardRef(function Textarea2({ className = "", ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "textarea",
    {
      ref,
      ...rest,
      className: `w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 text-green-200 placeholder-green-200/40 outline-none focus:border-neon/50 ${className}`
    }
  );
});

// src/components/Select.tsx
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime10 = require("react/jsx-runtime");
var Select = import_react5.default.forwardRef(function Select2({ className = "", children, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: `relative inline-block w-full`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "select",
      {
        ref,
        ...rest,
        className: `appearance-none w-full rounded-md border border-neon/20 bg-black/40 px-3 py-2 pr-9 outline-none focus:border-neon/50 ${className}`,
        children
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "svg",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neon/80",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.2l3.71-2.97a.75.75 0 0 1 1.04 1.08l-4.24 3.39a.75.75 0 0 1-.94 0L5.21 8.31a.75.75 0 0 1 .02-1.1z" })
      }
    )
  ] });
});

// src/components/Checkbox.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function Checkbox({ className = "", ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    "input",
    {
      type: "checkbox",
      ...rest,
      style: { accentColor: "var(--glow)" },
      className: `h-4 w-4 align-middle ${className}`
    }
  );
}

// src/components/Radio.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function Radio({ className = "", ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "input",
    {
      type: "radio",
      ...rest,
      style: { accentColor: "var(--glow)" },
      className: `h-4 w-4 align-middle ${className}`
    }
  );
}

// src/components/Toggle.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function Toggle({ className = "", ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: `relative inline-flex cursor-pointer items-center ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("input", { type: "checkbox", className: "peer sr-only", ...rest }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "h-5 w-9 rounded-full bg-base-300 transition-colors peer-checked:bg-primary/80" }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "pointer-events-none absolute ml-1 h-3 w-3 translate-x-0 rounded-full bg-white transition-transform peer-checked:translate-x-4" })
  ] });
}

// src/components/Tooltip.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function Tooltip({ content, children, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: `group relative inline-block ${className}`, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-xs text-green-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100", children: content })
  ] });
}

// src/components/Progress.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function Progress({ value, className = "" }) {
  const clamped = Math.max(0, Math.min(100, value));
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: `h-2 w-full rounded-md border border-neon/20 bg-black/40 ${className}`, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "h-full rounded-md bg-primary", style: { width: `${clamped}%` } }) });
}

// src/components/Tabs.tsx
var import_react6 = __toESM(require("react"), 1);
var import_jsx_runtime16 = require("react/jsx-runtime");
function Tabs({ items, initialId, className = "" }) {
  const [active, setActive] = import_react6.default.useState(initialId ?? items[0]?.id);
  const current = items.find((i) => i.id === active) ?? items[0];
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "mb-2 flex gap-2", children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "button",
      {
        onClick: () => setActive(i.id),
        className: `rounded-md border px-3 py-1 text-sm ${i.id === active ? "border-primary text-primary bg-primary/10" : "border-base-300 text-green-200/80 hover:bg-white/5"}`,
        children: i.label
      },
      i.id
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "rounded-md border border-base-300 bg-black/30 p-3", children: current?.content })
  ] });
}

// src/components/Modal.tsx
var import_react7 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
function Modal({ isOpen, onClose, title, children, className = "" }) {
  (0, import_react7.useEffect)(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: `w-full max-w-lg rounded-md border border-neon/20 bg-base-200 p-4 shadow-xl`, onClick: (e) => e.stopPropagation(), children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mb-2 font-mono text-neon/80", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className, children })
  ] }) });
}

// src/components/Navbar.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function Navbar({ left, center, right, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("nav", { className: `flex items-center justify-between rounded-md border border-base-300 bg-black/30 px-3 py-2 ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "min-w-0 shrink-0", children: left }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "mx-4 flex-1 text-center", children: center }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "min-w-0 shrink-0", children: right })
  ] });
}

// src/components/Breadcrumbs.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function Breadcrumbs({ items, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("nav", { className: `text-sm ${className}`, "aria-label": "Breadcrumb", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ol", { className: "flex items-center gap-2 text-green-200/80", children: items.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { className: "flex items-center gap-2", children: [
    c.href ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { className: "text-primary hover:underline", href: c.href, children: c.label }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: c.label }),
    idx < items.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "opacity-50", children: "/" })
  ] }, idx)) }) });
}

// src/components/Pagination.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function Pagination({ page, totalPages, onChange, className = "" }) {
  const go = (p) => () => onChange(Math.max(1, Math.min(totalPages, p)));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 7);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: `flex items-center gap-2 ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { onClick: go(page - 1), className: "rounded-md border border-base-300 px-2 py-1 text-sm hover:bg-white/5", disabled: page <= 1, children: "Prev" }),
    pages.map((p) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      "button",
      {
        onClick: go(p),
        className: `rounded-md border px-2 py-1 text-sm ${p === page ? "border-primary text-primary bg-primary/10" : "border-base-300 hover:bg-white/5"}`,
        children: p
      },
      p
    )),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { onClick: go(page + 1), className: "rounded-md border border-base-300 px-2 py-1 text-sm hover:bg-white/5", disabled: page >= totalPages, children: "Next" })
  ] });
}

// src/components/Table.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
function Table({ className = "", children, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: `overflow-x-auto rounded-md border border-base-300 ${className}`, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("table", { ...rest, className: "w-full border-collapse text-sm", children }) });
}
var THead = ({ children, className = "", ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("thead", { ...rest, className: `bg-base-300/40 text-green-200 ${className}`, children });
var TBody = ({ children, className = "", ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("tbody", { ...rest, className, children });
var TR = ({ children, className = "", ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("tr", { ...rest, className: `border-b border-base-300/60 ${className}`, children });
var TH = ({ children, className = "", ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("th", { ...rest, className: `px-3 py-2 text-left font-medium ${className}`, children });
var TD = ({ children, className = "", ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("td", { ...rest, className: `px-3 py-2 ${className}`, children });

// src/components/Divider.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function Divider({ label, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: `flex items-center gap-3 ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "h-px flex-1 bg-base-300/70" }),
    label && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "text-xs text-green-200/70", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "h-px flex-1 bg-base-300/70" })
  ] });
}

// src/components/Avatar.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function Avatar({ src, alt = "", name, size = 40, className = "" }) {
  const initials = (name ?? "?").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "div",
    {
      className: `flex items-center justify-center overflow-hidden rounded-full border border-base-300 bg-base-200 text-green-200 ${className}`,
      style: { width: size, height: size },
      children: src ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("img", { src, alt, className: "h-full w-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "text-xs", children: initials })
    }
  );
}

// src/components/Skeleton.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
function Skeleton({ className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `animate-pulse rounded-md bg-base-300/40 ${className}` });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Checkbox,
  Divider,
  GlitchText,
  Input,
  MatrixRain,
  Modal,
  Navbar,
  NeonCard,
  Pagination,
  Progress,
  Radio,
  Select,
  Skeleton,
  TBody,
  TD,
  TH,
  THead,
  TR,
  Table,
  Tabs,
  Terminal,
  Textarea,
  Toggle,
  Tooltip
});
//# sourceMappingURL=index.cjs.map