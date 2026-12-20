// @ts-nocheck
"use client";
import {
    useSiteGlobals,
    useSiteReady,
    setSiteReady,
    useLanguage,
} from "./Shared"
import {
    useEffect,
    useState,
    useCallback,
    useEffect as useEffect2,
    useRef,
    useSyncExternalStore as useSyncExternalStore2,
    useSyncExternalStore,
} from "react"
import { motion, motion as motion2 } from "framer-motion"
import {
    Fragment,
    jsx,
    jsxs,
    jsx as jsx2,
    jsxs as jsxs2,
    Fragment as Fragment2,
    jsx as jsx3,
    jsxs as jsxs3,
} from "react/jsx-runtime"

/**
 * Intro + top bar — Turki portfolio kit. Width: Fill · Height: Fit.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 80
 */
export default function SiteChrome(props) {
    if (false) {
        return (
            <div
                style={{
                    width: "100%",
                    height: 80,
                    overflow: "hidden",
                    position: "relative",
                }}
            >
                <SiteChromeImpl {...props} />
            </div>
        )
    }
    return <SiteChromeImpl {...props} />
}

// ../src/components/Preloader.tsx
const SESSION_KEY = "portfolio-greeting-v4"
var STROKES = [
    {
        d: "M-202,22 C-299,32 -349,105.01170349121094 -349,189 C-349,279.2278137207031 -284,351 -197,351 C-101,351 -49,282 -49,199 C-49,87 -129,20 -270.5666198730469,10.96383285522461 C-485.8713073730469,-2.779020309448242 -658.30517578125,133.63600158691406 -703,350",
        at: 0,
        dur: 0.88,
    },
    {
        d: "M-703,350 C-686,248 -678,176 -684,85 C-692,-61 -793,-147 -918,-147 C-941,-147 -962,-144 -984,-138",
        at: 0.16,
        dur: 0.52,
    },
    {
        d: "M-1530,-91 C-1595,156 -1525,310 -1388,310 C-1315.687744140625,310 -1262.238037109375,272.46649169921875 -1199,197 C-1130.620849609375,115.39820098876953 -1077.489990234375,84 -1021.38720703125,84 C-950.3372802734375,84 -955,140 -1035,143 C-1160,147 -1340,0 -1567.0089111328125,0 C-1721.65283203125,0 -1803.455078125,97.49241638183594 -1819,263",
        at: 0.7,
        dur: 0.84,
    },
    {
        d: "M-1819,263 C-1802,84 -1872,0 -1998.6746826171875,0 C-2103.025634765625,0 -2159.83447265625,93.25064086914062 -2183.973388671875,245.12478637695312 C-2207,390 -2224,549 -2233,703",
        at: 1.36,
        dur: 0.58,
    },
    // Degenerate single-point path (dot diacritic) — animated via opacity only
    {
        d: "M-1967,-177 C-1967,-177 -1967,-177 -1967,-177",
        at: 1.44,
        dur: 0.18,
        dot: true,
    },
    {
        d: "M-1776,628 C-1834,613 -1914,589 -1975,566",
        at: 1.68,
        dur: 0.24,
    },
    {
        d: "M-1748,512 C-1807,497 -1888,473 -1948,450",
        at: 1.82,
        dur: 0.22,
    },
]

const helloInk =
    "M12 90 C41 79 78 10 57 10 C41 10 32 64 24 95 C39 59 60 43 55 70 C49 98 60 102 80 84 C121 51 90 41 80 66 C68 99 99 110 130 67 C156 30 157 1 143 12 C129 22 115 84 131 94 C146 104 168 75 180 51 C207 -4 176 -4 165 54 C154 110 184 104 202 73 C213 50 234 51 233 69 C231 96 201 107 201 82 C201 71 209 59 220 57 C221 78 241 81 257 62"
const greetingCSS = `
.taWelcome{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;pointer-events:none;overflow:hidden;

--mist:#c6e2ff;--blush:#fbd8e4;--iris:#d8d3fb;
background:
radial-gradient(ellipse 58% 64% at 49% 46%,#fffcf9 0%,#fffaf6ad 36%,transparent 92%),
radial-gradient(ellipse 78% 88% at 4% 92%,var(--blush),transparent 90%),
radial-gradient(ellipse 78% 90% at 96% 6%,var(--mist),transparent 92%),
linear-gradient(145deg,#f3eaf9 8%,var(--iris) 80%,#e1efff);
box-shadow:0 14px 36px rgba(34,37,74,.085);
will-change:transform;
animation:taWelcomeOut .96s cubic-bezier(.62,.015,.22,1) 1.8s both}
.taWelcome[lang=ar]{--mist:#c7eceb;--blush:#ffe0d6;--iris:#d9defb}
.taWelcome svg{width:min(62vw,54vh,420px);height:auto;overflow:visible;animation:taSettle 1.68s cubic-bezier(.2,.7,.25,1) both}
.taWelcome path{stroke-dasharray:1 1;animation:taWrite var(--dur) var(--curve,linear) var(--at) both}
.taWelcome path[data-dot]{stroke-dasharray:none;animation-name:taDot}
@keyframes taWrite{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}to{stroke-dashoffset:0;opacity:1}}
@keyframes taDot{from{opacity:0}to{opacity:1}}
@keyframes taSettle{from{transform:scale(.95) translateY(5px)}to{transform:none}}
@keyframes taWelcomeOut{
  from{transform:translate3d(0,0,0)}
  to{transform:translate3d(0,calc(-100% - 64px),0)}
}
@keyframes taQuietExit{to{opacity:0}}
.taWelcome[data-calm]{animation:taQuietExit .14s ease .34s both;box-shadow:none}
.taWelcome[data-calm] svg,.taWelcome[data-calm] path{animation:none;stroke-dasharray:none}
`
function PreloaderInner({ onComplete }) {
    const { lang } = useLanguage()
    const reduced = useSafeReducedMotion()
    const previous = useRef(null)
    const [active, setActive] = useState(null)
    useEffect(() => {
        if (previous.current === null) {
            let seen = false
            try {
                seen = sessionStorage.getItem(SESSION_KEY) === lang
            } catch {}
            if (seen) {
                onComplete()
                return
            }
        }
        previous.current = lang
        setActive(lang)
        // Start the hero under the lifting panel.
        const reveal = window.setTimeout(onComplete, reduced ? 340 : 1850)
        const done = window.setTimeout(
            () => {
                try {
                    sessionStorage.setItem(SESSION_KEY, lang)
                } catch {}
                setActive(null)
            },
            reduced ? 490 : 2820
        )
        return () => {
            window.clearTimeout(reveal)
            window.clearTimeout(done)
        }
    }, [lang, reduced, onComplete])
    if (active !== lang) return null
    const arabic = lang === "ar"
    const ink = arabic ? STROKES : [{ d: helloInk, at: 0, dur: 2.04 }]
    return (
        <div
            key={lang}
            className="taWelcome"
            lang={lang}
            data-calm={reduced || undefined}
            aria-hidden="true"
        >
            <style>{greetingCSS}</style>
            <svg
                viewBox={arabic ? "-2300 -230 2320 990" : "0 0 270 110"}
                aria-label={arabic ? "مرحبا" : "hello"}
            >
                <g
                    transform={
                        arabic ? "scale(1,-1) translate(0,-526)" : undefined
                    }
                    fill="none"
                    stroke="#19182d"
                    strokeWidth={arabic ? 64 : 8.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {ink.map((s, i) => (
                        <path
                            key={i}
                            pathLength="1"
                            d={s.d}
                            data-dot={s.dot || undefined}
                            style={{
                                "--at": 0.055 + s.at * 0.65 + "s",
                                "--dur": s.dur * 0.65 + "s",
                                "--curve": arabic
                                    ? "ease-in-out"
                                    : "cubic-bezier(.27,.12,.68,.97)",
                            }}
                        />
                    ))}
                </g>
            </svg>
        </div>
    )
}

// ../src/hooks/useSafeReducedMotion.ts
var QUERY = "(prefers-reduced-motion: reduce)"
function subscribe(onChange) {
    const media = window.matchMedia(QUERY)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
}
var getSnapshot = () =>
    window.matchMedia(QUERY).matches ||
    /[?&]calm=1\b/.test(window.location.search)
var getServerSnapshot = () => false
function useSafeReducedMotion() {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

// ../src/components/TopBar.tsx
var themeListeners = /* @__PURE__ */ new Set()
function subscribeToTheme(notify) {
    themeListeners.add(notify)
    return () => {
        themeListeners.delete(notify)
    }
}
var readTheme = () =>
    document.documentElement.getAttribute("data-theme") === "dark"
function applyTheme(dark, remember = true) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light")
    if (remember)
        localStorage.setItem("portfolio-theme", dark ? "dark" : "light")
    themeListeners.forEach((notify) => notify())
}
var TRAVEL_MAX_MS = 420
var TRAVEL_MIN_MS = 140
var COMMIT_AT = 0.42
var DRAG_SLOP = 3
var EASE_PULL = "cubic-bezier(.36,0,.16,1)"
var EASE_LIFT = "cubic-bezier(.16,1,.3,1)"
function TopBarInner() {
    const { t, lang, setLang } = useLanguage()
    const dark = useSyncExternalStore2(subscribeToTheme, readTheme, () => false)
    const reduced = useSafeReducedMotion()
    useEffect2(() => {
        if (localStorage.getItem("portfolio-theme") === "dark") applyTheme(true)
    }, [])
    return /* @__PURE__ */ jsxs2(motion2.header, {
        className: "tb-root",
        style: { "--doc-dir": lang === "ar" ? "rtl" : "ltr" },
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: reduced
            ? { duration: 0 }
            : { duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
        children: [
            /* @__PURE__ */ jsxs2("div", {
                className: "tb-row",
                children: [
                    /* @__PURE__ */ jsx2("span", {
                        className: "tb-solo",
                        children: /* @__PURE__ */ jsx2(LanguagePill, {
                            lang,
                            setLang,
                            label: t.topbar.switchLanguage,
                        }),
                    }),
                    /* @__PURE__ */ jsx2(CabinWindow, {
                        dark,
                        label: t.topbar.toggleTheme,
                        reduced,
                    }),
                ],
            }),
            /* @__PURE__ */ jsx2("style", { children: TOPBAR_CSS }),
        ],
    })
}
function LanguagePill({ lang, setLang }) {
    const en = lang === "en"
    return (
        <button
            type="button"
            className="countrySlide"
            dir="ltr"
            data-lang={lang}
            aria-label={en ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
            onClick={() => setLang(en ? "ar" : "en")}
            onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault()
                    setLang(e.key === "ArrowRight" ? "en" : "ar")
                }
            }}
        >
            <span className="csWell" aria-hidden="true">
                <span className="csPearl">
                    {["gb", "sa"].map((code) => (
                        <span key={code} className={"csFlag cs" + code}>
                            <span>{code === "gb" ? "🇬🇧" : "🇸🇦"}</span>
                            <img
                                alt=""
                                draggable={false}
                                referrerPolicy="no-referrer"
                                src={
                                    "https://flagcdn.com/w160/" + code + ".png"
                                }
                                onError={(e) =>
                                    (e.currentTarget.style.display = "none")
                                }
                            />
                        </span>
                    ))}
                </span>
            </span>
        </button>
    )
}
function CabinWindow({ dark, label, reduced }) {
    const btnRef = useRef(null)
    const userChoice = useRef(false)
    const autoCancel = useRef(null)
    useEffect2(() => {
        const node = btnRef.current
        if (!node || false) return
        const doc = node.ownerDocument,
            win = doc.defaultView,
            body = doc.body
        let settleTimer = 0,
            delay = 0,
            entered = false,
            automatic = false
        const cancel = () => {
            win.clearTimeout(delay)
            win.clearTimeout(settleTimer)
            node.removeAttribute("data-departure")
        }
        autoCancel.current = () => {
            userChoice.current = true
            automatic = false
            cancel()
        }
        function sync() {
            const inside = body.hasAttribute("data-inflight")
            if (inside === entered) return
            entered = inside
            cancel()
            if (userChoice.current) return
            if (!inside) {
                if (automatic) applyTheme(false, false)
                automatic = false
                return
            }
            if (readTheme()) return
            const close = () => {
                if (
                    userChoice.current ||
                    !entered ||
                    readTheme() ||
                    node.dataset.busy
                )
                    return
                automatic = true
                if (!reduced) node.setAttribute("data-departure", "")
                applyTheme(true, false)
                settleTimer = win.setTimeout(
                    () => node.removeAttribute("data-departure"),
                    950
                )
            }
            if (reduced) close()
            else delay = win.setTimeout(close, 380)
        }
        const observer = new win.MutationObserver(sync)
        observer.observe(body, {
            attributes: true,
            attributeFilter: ["data-inflight"],
        })
        sync()
        return () => {
            observer.disconnect()
            cancel()
            autoCancel.current = null
            if (automatic && !userChoice.current) applyTheme(false, false)
        }
    }, [reduced])

    const shadeRef = useRef(null)
    const drag = useRef(null)
    const timers = useRef([])
    const clearTimers = useCallback(() => {
        timers.current.forEach((id) => window.clearTimeout(id))
        timers.current = []
    }, [])
    useEffect2(() => clearTimers, [clearTimers])
    const restFor = (isDark, travel) => (isDark ? 0 : -travel)
    const setY = (px, ms, ease) => {
        const shade = shadeRef.current
        if (!shade) return
        if (ms !== void 0) {
            shade.style.transitionDuration = `${ms}ms`
            shade.style.transitionTimingFunction = ease ?? EASE_LIFT
        }
        shade.style.transform = `translate3d(0, ${px}px, 0)`
    }
    const handBack = useCallback(() => {
        const node = btnRef.current
        const shade = shadeRef.current
        node?.removeAttribute("data-busy")
        if (!shade) return
        shade.style.transform = ""
        shade.style.transitionDuration = ""
        shade.style.transitionTimingFunction = ""
    }, [])
    const legMs = (fromPx, toPx, travel) =>
        Math.round(
            TRAVEL_MIN_MS +
                (Math.abs(toPx - fromPx) / travel) *
                    (TRAVEL_MAX_MS - TRAVEL_MIN_MS)
        )
    const settle = useCallback(
        (fromPx, travel, toDark) => {
            const node = btnRef.current
            if (!node || travel <= 0) return
            clearTimers()
            node.dataset.busy = "1"
            node.removeAttribute("data-drag")
            const target = restFor(toDark, travel)
            const ms = legMs(fromPx, target, travel)
            if (toDark) {
                requestAnimationFrame(() => setY(target, ms, EASE_PULL))
                timers.current.push(
                    window.setTimeout(() => {
                        applyTheme(true)
                        handBack()
                    }, ms + 30)
                )
            } else {
                applyTheme(false)
                requestAnimationFrame(() => setY(target, ms, EASE_LIFT))
                timers.current.push(window.setTimeout(handBack, ms + 30))
            }
        },
        [clearTimers, handBack]
    )
    const abort = useCallback(
        (fromPx, travel, isDark) => {
            const node = btnRef.current
            if (!node || travel <= 0) return
            clearTimers()
            node.removeAttribute("data-drag")
            node.dataset.busy = "1"
            const target = restFor(isDark, travel)
            const ms = legMs(fromPx, target, travel)
            requestAnimationFrame(() => setY(target, ms, EASE_LIFT))
            timers.current.push(window.setTimeout(handBack, ms + 30))
        },
        [clearTimers, handBack]
    )
    const onPointerDown = (event) => {
        const node = btnRef.current
        const shade = shadeRef.current
        if (reduced || !node || !shade) return
        if (drag.current || node.dataset.busy === "1") return
        if (event.button !== void 0 && event.button !== 0) return
        clearTimers()
        const travel = shade.getBoundingClientRect().height
        if (travel <= 0) return
        const from = restFor(readTheme(), travel)
        node.setPointerCapture(event.pointerId)
        node.dataset.drag = "1"
        node.dataset.busy = "1"
        setY(from, 0)
        drag.current = {
            id: event.pointerId,
            startY: event.clientY,
            travel,
            from,
            moved: false,
        }
    }
    const onPointerMove = (event) => {
        const d = drag.current
        if (!d || event.pointerId !== d.id) return
        const dy = event.clientY - d.startY
        if (!d.moved && Math.abs(dy) > DRAG_SLOP) d.moved = true
        setY(Math.max(-d.travel, Math.min(0, d.from + dy)))
    }
    const endDrag = (event, cancelled) => {
        const d = drag.current
        if (!d || event.pointerId !== d.id) return
        drag.current = null
        btnRef.current?.releasePointerCapture?.(d.id)
        const isDark = readTheme()
        const y = Math.max(
            -d.travel,
            Math.min(0, d.from + (event.clientY - d.startY))
        )
        if (cancelled) abort(y, d.travel, isDark)
        else if (!d.moved) settle(y, d.travel, !isDark)
        else if (Math.abs(y - d.from) / d.travel >= COMMIT_AT)
            settle(y, d.travel, !isDark)
        else abort(y, d.travel, isDark)
    }
    const onClick = (event) => {
        if (reduced) {
            applyTheme(!readTheme())
            return
        }
        if (event.detail !== 0) return
        const node = btnRef.current
        const shade = shadeRef.current
        if (!node || !shade || node.dataset.busy === "1") return
        const travel = shade.getBoundingClientRect().height
        const isDark = readTheme()
        settle(restFor(isDark, travel), travel, !isDark)
    }
    return /* @__PURE__ */ jsx2("button", {
        ref: btnRef,
        type: "button",
        className: "tw",
        onPointerDownCapture: () => autoCancel.current?.(),
        onClickCapture: () => autoCancel.current?.(),
        onClick,
        onPointerDown,
        onPointerMove,
        onPointerUp: (e) => endDrag(e, false),
        onPointerCancel: (e) => endDrag(e, true),
        "aria-label": label,
        "aria-pressed": dark,
        children: /* @__PURE__ */ jsx2("span", {
            className: "tw-hull",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxs2("span", {
                className: "tw-bezel",
                children: [
                    /* @__PURE__ */ jsxs2("span", {
                        className: "tw-glass",
                        children: [
                            /* @__PURE__ */ jsxs2("span", {
                                className: "tw-sky tw-day",
                                children: [
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-cloud tw-cloud-a",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-cloud tw-cloud-b",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-cloud tw-cloud-c",
                                    }),
                                ],
                            }),
                            /* @__PURE__ */ jsxs2("span", {
                                className: "tw-sky tw-night",
                                children: [
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-moon",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-star tw-star-a",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-star tw-star-b",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-star tw-star-c",
                                    }),
                                    /* @__PURE__ */ jsx2("i", {
                                        className: "tw-star tw-star-d",
                                    }),
                                ],
                            }),
                            /* @__PURE__ */ jsx2("span", {
                                className: "tw-gloss",
                            }),
                            /* @__PURE__ */ jsx2("span", {
                                ref: shadeRef,
                                className: "tw-shade",
                                children: /* @__PURE__ */ jsx2("i", {
                                    className: "tw-grip",
                                }),
                            }),
                        ],
                    }),
                    /* @__PURE__ */ jsx2("span", { className: "tw-lip" }),
                ],
            }),
        }),
    })
}
var TOPBAR_CSS = `
body[data-inflight] .tw[data-departure] .tw-shade{transition:transform 790ms cubic-bezier(.42,.04,.18,1);transform:translate3d(0,0,0)}
#journey .skyPage:before,#journey .skyPage:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;z-index:-1}
#journey .skyPage:before{background:radial-gradient(ellipse at 72% 106%,#6787b7 0%,transparent 51%),linear-gradient(170deg,#040919 0%,#0c2047 53%,#203e67 85%,#101827);transition:opacity 990ms cubic-bezier(.32,0,.18,1)}
#journey .skyPage:after{background-image:radial-gradient(circle at 15% 19%,#ffffffbb .8px,transparent 1.3px),radial-gradient(circle at 68% 64%,#c7e3ffb3 .7px,transparent 1px),radial-gradient(circle at 48% 13%,#ffffff77 1px,transparent 1.6px);background-size:143px 151px,197px 193px,317px 283px;mask-image:linear-gradient(#000,transparent 94%);transition:opacity .75s .15s}
html[data-theme=dark] #journey .skyPage:before,html[data-theme=dark] #journey .skyPage:after{opacity:1}
html[data-theme=dark] #journey .skyFoot{color:#f0f6ff}
html[data-theme=dark] #journey .jetBody{filter:drop-shadow(5px 12px 12px #03081980) drop-shadow(0 0 8px #accfff40)}
#journey .skyFoot{transition:color .7s}
#journey .skyPage{isolation:isolate}
@media(prefers-reduced-motion:reduce){#journey .skyPage:before,#journey .skyPage:after,#journey .skyFoot{transition:none}}

.tb-solo button.countrySlide{position:relative;display:block;width:60px;height:44px;border:0;background:none;appearance:none;cursor:pointer;touch-action:manipulation;padding:0;border-radius:28px;-webkit-tap-highlight-color:transparent}
.countrySlide .csWell{position:absolute;inset:6px 0;border-radius:99px;isolation:isolate;background:#e6e9ee;box-shadow:inset 0 1px 3px #10213924,inset 0 0 0 1px #12243d0c,0 1px 2px #10213912;transition:background .4s}
.countrySlide[data-lang=ar] .csWell{background:#dfeee8}
.countrySlide[data-lang=en] .csWell{background:#e2e9f7}
[data-theme=dark] .countrySlide .csWell{background:#38404d}
.countrySlide .csPearl{display:block;position:absolute;left:2px;top:2px;width:28px;height:28px;border-radius:50%;background:white;box-shadow:0 1px 2px #10233b35,0 3px 6px #10233b25;transition:transform .43s cubic-bezier(.25,.85,.26,1.06),scale .18s}
.countrySlide[data-lang=en] .csPearl{transform:translate3d(28px,0,0)}
.countrySlide .csFlag{position:absolute;inset:1.5px;overflow:hidden;border-radius:50%;clip-path:circle(50%);display:grid;place-items:center;font:19px/1 "Apple Color Emoji","Segoe UI Emoji",sans-serif;transition:opacity .23s ease .07s,transform .42s cubic-bezier(.2,.76,.23,1)}
.countrySlide .csFlag img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.countrySlide .cssa{background:#006c35}
.countrySlide .cssa img{height:80%;top:10%;object-position:45% 50%}
.countrySlide[data-lang=ar] .csgb{opacity:0;transform:scale(.78) rotate(-24deg)}
.countrySlide[data-lang=en] .cssa{opacity:0;transform:scale(.78) rotate(24deg)}
.countrySlide:focus-visible{outline:2px solid #358cfa;outline-offset:2px}
@media(hover:hover){.countrySlide:hover .csPearl{scale:1.045}}
.countrySlide:active .csPearl{scale:.91}
@media(prefers-reduced-motion:reduce){.countrySlide .csFlag,.countrySlide .csPearl,.countrySlide .csWell{transition:none}}

  .tb-root {
    position: fixed;
    top: 0;
    inset-inline: 0;
    z-index: 100;
    pointer-events: none;

    /* ONE surface system for both objects in the bar: the same glass, the
       same hairline, the same two depths. */
    --tb-surface:    rgba(255,255,255,.74);
    --tb-surface-hi: rgba(255,255,255,.92);
    --tb-border:     rgba(13,14,18,.10);
    --tb-border-hi:  rgba(13,14,18,.16);
    --tb-chip:       rgba(13,14,18,.055);
    --tb-chip-hi:    rgba(13,14,18,.10);
    /* the pill's own surface: opaque, so its width can animate for free */
    --tb-solid:      #ffffff;
    --tb-edge:       rgba(13,14,18,.07);
    --tb-ink:        var(--text-primary, #0d0e12);
    --tb-ink-soft:   var(--text-secondary, #626262);
    --tb-lift:       0 10px 30px -16px rgba(15,23,42,.34), 0 2px 8px -5px rgba(15,23,42,.16);
    --tb-lift-hi:    0 18px 44px -18px rgba(15,23,42,.40), 0 3px 10px -5px rgba(15,23,42,.18);
    --tb-ring:       0 0 0 3px rgba(20,149,255,.42);
    --tb-ease:       cubic-bezier(.16,1,.3,1);
    --tb-blur:       blur(12px) saturate(150%);

    /* ---- the window's own palette ---- */
    /* the fuselage: warm off-white, lit from above, exactly as a cabin wall */
    --tw-hull-a:   #fdfcfb;
    --tw-hull-b:   #e7e3de;
    --tw-hull-ring:rgba(13,14,18,.13);
    --tw-bezel-a:  #f6f3f0;
    --tw-bezel-b:  #dcd8d2;
    --tw-shade-a:  #f7f5f2;
    --tw-shade-b:  #e2ded8;
    --tw-grip:     rgba(13,14,18,.16);
    --tw-ease:     cubic-bezier(.16,1,.3,1);
  }

  [data-theme="dark"] .tb-root {
    --tb-surface:    rgba(24,26,33,.74);
    --tb-surface-hi: rgba(28,31,39,.92);
    --tb-border:     rgba(255,255,255,.11);
    --tb-border-hi:  rgba(255,255,255,.18);
    --tb-chip:       rgba(255,255,255,.07);
    --tb-chip-hi:    rgba(255,255,255,.13);
    --tb-solid:      #191c23;
    --tb-edge:       rgba(255,255,255,.09);
    --tb-ink-soft:   rgba(240,240,239,.62);
    --tb-lift:       0 12px 32px -16px rgba(0,0,0,.75), 0 2px 8px -5px rgba(0,0,0,.5);
    --tb-lift-hi:    0 20px 48px -18px rgba(0,0,0,.82), 0 3px 10px -5px rgba(0,0,0,.55);

    /* the cabin at night: the same panel, lit by the reading light instead */
    --tw-hull-a:   #333844;
    --tw-hull-b:   #1b1f28;
    --tw-hull-ring:rgba(255,255,255,.13);
    --tw-bezel-a:  #2b303b;
    --tw-bezel-b:  #171b23;
    --tw-shade-a:  #454c5b;
    --tw-shade-b:  #2d323d;
    --tw-grip:     rgba(255,255,255,.34);
  }

  .tb-row {
    /* the one rule that pins the composition to physical sides */
    direction: ltr;
    max-width: 1240px;
    margin: 0 auto;
    padding: 12px clamp(14px, 4vw, 32px);
    padding-top: calc(12px + env(safe-area-inset-top, 0px));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .tb-sr {
    position: absolute;
    width: 1px; height: 1px;
    margin: -1px; padding: 0; border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ══════════════ the identity card ══════════════ */

  .tb-card {
    /*
      ONE number, and the portrait is derived from it.

      Now that the card is a disc rather than a pill with words in it, "is it
      round?" is a question with an arithmetic answer: the portrait has to be
      the card's height less its border and less twice its padding, or the
      shut card comes out a couple of pixels wider than it is tall — which is
      not a pill and not a circle, and is exactly what it used to be at three
      of the four sizes here. Every breakpoint below sets these two and the
      portrait follows.
    */
    --tb-h: 48px;
    --tb-pad: 5px;
    pointer-events: auto;
    position: relative;
    display: flex;
    align-items: center;
    flex: 0 1 auto;
    min-width: 0;
    /* fixed, so opening it can never change the strip the hero reserves */
    height: var(--tb-h);
    padding: var(--tb-pad);
    /* A PILL, not a squircle. The radius is half the height at every size, so
       the card is one continuous capsule around a circular portrait rather
       than a rounded box with a rounded box inside it. */
    border-radius: 999px;
    border: 1px solid var(--tb-edge);
    /*
      Solid, not glass. Two reasons, and the second is the important one:
      the reference this is modelled on is a clean white pill, and a
      backdrop-filter on an element whose WIDTH animates forces the browser to
      re-blur everything behind it on every frame of the open. That single
      property was most of why this transition stuttered.
    */
    background: var(--tb-solid);
    box-shadow: var(--tb-lift);
    transition:
      background-color .4s ease,
      border-color .4s ease,
      box-shadow .4s var(--tb-ease),
      transform .4s var(--tb-ease);
  }

  .tb-card[data-open="1"] {
    box-shadow: var(--tb-lift-hi);
    transform: translate3d(0,-1px,0);
  }

  @media (hover: hover) and (pointer: fine) {
    .tb-card:hover { box-shadow: var(--tb-lift-hi); transform: translate3d(0,-1px,0); }
  }

  /*
    The card is pinned physically left; its CONTENTS are not.
    In Arabic the portrait moves to the trailing side so the text's right edge
    sits against it, and the chevron lands at the end of the reading order on
    the far left. That is what closes the hole this used to have between the
    portrait and a right-aligned name: the two lines are ragged on the side
    away from the photograph, in both scripts, instead of only in English.
    The card itself stays LTR, so the fold is always physically last and the
    card can only ever grow toward the middle of the screen.
  */
  .tb-id {
    position: relative;
    direction: var(--doc-dir, rtl);
    display: flex;
    align-items: center;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--tb-ink);
    font-family: inherit;
    cursor: pointer;
    text-align: start;
    -webkit-tap-highlight-color: transparent;
  }

  /* Open on a phone this button is just the portrait, so the target is the
     portrait plus the card's own padding — 44 in both directions, stopping
     short of the first action rather than overlapping it. */
  .tb-id::after {
    content: "";
    position: absolute;
    /* symmetric, because the portrait sits on the leading side in English and
       the trailing side in Arabic — the target has to be right either way */
    inset: -6px -4px;
    border-radius: 999px;
  }

  .tb-id:focus-visible { outline: none; box-shadow: var(--tb-ring); }

  .tb-portrait {
    position: relative;
    flex: 0 0 auto;
    /*
      Sized so the SHUT card is a circle, not a pill with one thing in it.

      The card is 48 tall with 5px of padding, so a 38px portrait makes it 48
      wide as well — one white disc with a face in it, which is what it is now
      that the name and the role are no longer printed beside it. Every larger
      breakpoint already worked this way; only the base size did not, and it
      came out 50x48 — two pixels of pill nobody could name.
    */
    width: calc(var(--tb-h) - 2px - var(--tb-pad) * 2);
    height: calc(var(--tb-h) - 2px - var(--tb-pad) * 2);
    /* a circle, always — not a squircle that rounds up when the card opens */
    border-radius: 50%;
    overflow: hidden;
    background: var(--tb-chip);
    box-shadow: 0 0 0 1px var(--tb-border), inset 0 0 0 1px rgba(255,255,255,.28);
    transition: box-shadow .45s ease;
  }

  .tb-portrait-img {
    width: 100%;
    height: 100%;
    /* A real photograph, cut on purpose: the derivative is already a square
       crop of the head and shoulders off the full-resolution original, so the
       frame receives a 1:1 picture and has nothing left to decide. */
    object-fit: cover;
    object-position: 50% 50%;
    display: block;
  }

  /* the portrait is the anchor of the fold: it lifts a hair and rounds as the
     card opens, so the move starts AT the face */
  .tb-card[data-open="1"] .tb-portrait {
    box-shadow: 0 0 0 1px var(--tb-border-hi), inset 0 0 0 1px rgba(255,255,255,.34);
  }

  /* the fold itself */
  /*
    The fold, and the reason its shut track is a minmax rather than a bare 0fr.

    A bare 0fr track is still at least as wide as its item's automatic minimum
    size, and the row inside this one carries a leading padding — so shut, the
    card was eight pixels wider than it was tall and the disc was not a disc.
    minmax(0, 0fr) says the track may genuinely be nothing, and the row is
    already clipped, so what is clipped is clipped.
  */
  .tb-fold {
    display: grid;
    grid-template-columns: minmax(0, 0fr);
    height: 100%;
    transition: grid-template-columns .55s var(--tb-ease);
  }

  .tb-card[data-open="1"] .tb-fold { grid-template-columns: minmax(0, 1fr); }

  .tb-fold-in {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    height: 100%;
    overflow: hidden;
    padding-inline-start: 6px;
  }

  /* the stagger. Each child carries its own index, so the order the actions
     arrive in is data on the element rather than a chain of nth-child rules.
     The card is pinned to the physical left, so they always unfold physically
     rightward — this offset is not mirrored by script. */
  .tb-fold-in > * {
    opacity: 0;
    transform: translate3d(-10px, 0, 0) scale(.86);
    transition: opacity .3s ease, transform .5s var(--tb-ease);
  }

  .tb-card[data-open="1"] .tb-fold-in > * {
    opacity: 1;
    transform: none;
    transition-delay: calc(80ms + var(--i, 0) * 70ms);
  }

  .tb-act {
    position: relative;
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 38px;
    min-width: 38px;
    padding: 0;
    border: 0;
    /* round chips inside a pill — one shape language, not two */
    border-radius: 50%;
    background: var(--tb-chip);
    color: var(--tb-ink);
    font-family: inherit;
    font-size: var(--chrome-action, 13px);
    font-weight: var(--chrome-action-weight, 600);
    text-decoration: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background-color .3s ease, color .3s ease;
  }

  /* the visual chip is 40px and the target is 44 — the 4px gap between chips
     is spent entirely on the two targets either side of it, so every pixel of
     the row belongs to precisely one action and no seam is ambiguous */
  .tb-act::after {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 50%;
  }

  .tb-act svg { width: 17px; height: 17px; display: block; }

  /* ══════════════ the booking chip ══════════════ */

  /*
    The one action on this card that is not a message but a TIME, so it is the
    one that is filled rather than tinted — a reader glancing at the row should
    be able to tell without reading the labels which of the two is the offer.
  */
  .tb-act.tb-act-book {
    background: var(--tb-ink);
    color: var(--tb-solid);
    transition: background-color .3s ease, color .3s ease, transform .35s var(--tb-ease);
  }

  /*
    It keeps its fill under the pointer.

    The generic chip lightens on hover because it is a tinted plate going a
    shade brighter; this one is already the darkest thing on the card, and
    lightening it would read as it being switched OFF at the moment it is
    being reached for. It lifts instead — the same gesture the card itself
    makes when it opens. The selector carries the class twice on purpose: the
    generic rule below it is equally specific, and source order is not
    something a later edit should have to remember.
  */
  @media (hover: hover) and (pointer: fine) {
    .tb-act.tb-act-book:hover,
    .tb-act.tb-act-book:focus-visible {
      background: var(--tb-ink);
      transform: translate3d(0, -1.5px, 0);
    }
  }

  /*
    The calendar, drawn rather than iconised.

    Every part is stroked from the chip's own colour, so there is no second
    palette to keep in step with the theme — the glyph is whatever the chip's
    foreground is, in both themes and in both states.
  */
  .tb-cal {
    width: 18px;
    height: 18px;
    display: block;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* every moving part scales and turns about ITS OWN centre — without this an
     SVG child transforms about the viewBox's origin and the dates grow out of
     the corner of the icon */
  .tb-cal-ring,
  .tb-cal-page,
  .tb-cal-band,
  .tb-cal-day {
    transform-box: fill-box;
    transform-origin: center;
    transition: transform .38s var(--tb-ease), opacity .24s ease;
  }

  /* At rest the calendar is shut: the page is whole, the rings are down, and
     the dates are not on it yet. */
  .tb-cal-day {
    fill: currentColor;
    stroke: none;
    opacity: 0;
    transform: scale(.2);
  }

  .tb-cal-day-on { opacity: 0; }

  /*
    And it opens under the pointer.

    The rings lift off the page, the page settles a hair, and the four dates
    arrive in the order they are read — which is what a date being chosen looks
    like, and what pressing this chip is about to do. The delay is carried on
    each date as its own index rather than in a chain of nth-child rules, the
    same way the fold's actions carry theirs.
  */
  @media (hover: hover) and (pointer: fine) {
    .tb-act-book:hover .tb-cal-ring,
    .tb-act-book:focus-visible .tb-cal-ring {
      transform: translateY(-1.4px);
    }

    .tb-act-book:hover .tb-cal-page,
    .tb-act-book:focus-visible .tb-cal-page {
      transform: translateY(.5px) scale(1.03);
    }

    .tb-act-book:hover .tb-cal-day,
    .tb-act-book:focus-visible .tb-cal-day {
      opacity: 1;
      transform: none;
      transition-delay: calc(50ms + var(--d, 0) * 42ms);
    }

    /* the one that is being booked lands last and lands bigger */
    .tb-act-book:hover .tb-cal-day-on,
    .tb-act-book:focus-visible .tb-cal-day-on {
      transform: scale(1.45);
    }
  }

  /*
    Touch has no hover to open it with, so the dates are simply ON there — the
    glyph reads as a calendar with a date chosen rather than as an empty page
    waiting for a pointer that is never coming.
  */
  @media not all and (hover: hover) and (pointer: fine) {
    .tb-cal-day { opacity: 1; transform: none; }
    .tb-cal-day-on { opacity: 1; transform: scale(1.45); }
  }

  /* nothing travels, and the calendar is drawn in the state it settles in */
  @media (prefers-reduced-motion: reduce) {
    .tb-cal-day { opacity: 1 !important; transform: none !important; }
    .tb-cal-day-on { transform: scale(1.45) !important; }
  }
  .tb-act:focus-visible { outline: none; box-shadow: var(--tb-ring); }

  @media (hover: hover) and (pointer: fine) {
    .tb-act:hover { background: var(--tb-chip-hi); }
  }

  .tb-langslot { flex: 0 0 auto; display: flex; align-items: center; }

  .tb-lang {
    position: relative;
    display: none;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: 999px;
    background: var(--tb-chip);
  }

  .tb-lang-knob {
    position: absolute;
    z-index: 0;
    top: 3px;
    left: 3px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--tb-ink);
    transform: translate3d(0,0,0);
    transition: transform .42s var(--tb-ease), background-color .45s ease;
  }

  /* the pill is laid out physically (the card is), so the knob travels
     physically too — no direction term to get wrong */
  :root[data-lang="en"] .tb-lang-knob { transform: translate3d(34px,0,0); }

  .tb-lang-opt {
    position: relative;
    z-index: 1;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--tb-ink);
    font-family: inherit;
    font-size: var(--chrome-action, 13px);
    font-weight: var(--chrome-action-weight, 600);
    cursor: pointer;
    opacity: .58;
    -webkit-tap-highlight-color: transparent;
    transition: color .3s ease, opacity .3s ease;
  }

  .tb-lang-opt[aria-pressed="true"] {
    color: var(--bg-primary, #fff);
    opacity: 1;
    font-weight: 700;
  }

  .tb-lang-opt:focus-visible { outline: none; box-shadow: var(--tb-ring); }

  .tb-langflip { font-weight: 700; letter-spacing: .02em; }

  /* ══════════════ the cabin window ══════════════ */

  .tw {
    pointer-events: auto;
    position: relative;
    flex: 0 0 auto;
    width: 36px;
    height: 50px;
    padding: 0;
    border: 0;
    background: none;
    /* it is pulled, so it says so — and it never selects the page behind it */
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    /* the browser must not steal a downward drag for scrolling: on a phone,
       that gesture IS the control */
    touch-action: none;
    -webkit-tap-highlight-color: transparent;
  }

  .tw[data-drag="1"] { cursor: grabbing; }

  /* the visual window is 36 wide; the target around it is 44 */
  .tw::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 20px;
  }

  /* The ring goes on the target box, not on the hull — putting it on the hull
     would replace the frame's own five-layer shadow and flatten the window
     for as long as it had focus. */
  .tw:focus-visible { outline: none; }
  .tw:focus-visible::after { box-shadow: var(--tb-ring); }

  /* The fuselage panel. Two rounded rectangles nested inside each other with
     a highlight along the top lip and a shadow along the bottom is the whole
     illusion — no filters, no blend modes, nothing that repaints per frame. */
  .tw-hull {
    position: absolute;
    inset: 0;
    display: block;
    padding: 4px;
    border-radius: 40% / 28%;
    background: linear-gradient(172deg, var(--tw-hull-a) 0%, var(--tw-hull-b) 100%);
    box-shadow:
      inset 0 1.5px 0 rgba(255,255,255,.85),
      inset 0 -1.5px 2px rgba(13,14,18,.10),
      0 0 0 1px var(--tw-hull-ring),
      0 10px 20px -12px rgba(15,23,42,.55),
      0 2px 5px -2px rgba(15,23,42,.16);
    transition: transform .4s var(--tw-ease);
  }

  [data-theme="dark"] .tw-hull {
    box-shadow:
      inset 0 1.5px 0 rgba(255,255,255,.10),
      inset 0 -1.5px 2px rgba(0,0,0,.5),
      0 0 0 1px var(--tw-hull-ring),
      0 10px 22px -12px rgba(0,0,0,.85),
      0 2px 5px -2px rgba(0,0,0,.5);
  }

  /* the recessed inner frame — the second ring in the reference */
  .tw-bezel {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    padding: 2px;
    border-radius: 38% / 27%;
    background: linear-gradient(172deg, var(--tw-bezel-b) 0%, var(--tw-bezel-a) 100%);
    box-shadow:
      inset 0 1px 2px rgba(13,14,18,.22),
      0 1px 0 rgba(255,255,255,.6);
  }

  [data-theme="dark"] .tw-bezel {
    box-shadow:
      inset 0 1px 2px rgba(0,0,0,.6),
      0 1px 0 rgba(255,255,255,.07);
  }

  .tw-glass {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 37% / 26%;
    box-shadow: inset 0 0 0 1px rgba(13,14,18,.16);
  }

  .tw-sky {
    position: absolute;
    inset: 0;
    opacity: 0;
  }

  /* Daylight at altitude: a deep blue overhead falling to haze, with the
     cloud deck below. */
  .tw-day {
    background: linear-gradient(180deg,
      #6fb0ea 0%,
      #93c8f3 34%,
      #c4e0f8 62%,
      #e9f2fb 82%,
      #f7fbfe 100%);
  }

  /* Night at altitude: no city, no horizon glow — just the dark and the stars. */
  .tw-night {
    background: linear-gradient(180deg,
      #070c1a 0%,
      #0e1730 42%,
      #1a2747 74%,
      #24365e 100%);
  }

  html:not([data-theme="dark"]) .tw-day,
  [data-theme="light"] .tw-day,
  [data-theme="dark"] .tw-night { opacity: 1; }

  /* Clouds: soft radial puffs, which cost one gradient each. A blur filter
     here would be a per-frame repaint of the whole pane for the same look. */
  .tw-cloud {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(closest-side,
      rgba(255,255,255,.98) 0%,
      rgba(255,255,255,.82) 52%,
      rgba(255,255,255,0) 100%);
  }

  /* the deck below, then two banks standing off it — three puffs is enough
     to read as weather rather than as a white smudge */
  .tw-cloud-a { left: -24%; bottom: -6%; width: 96%; height: 40%; }
  .tw-cloud-b { right: -28%; bottom: 2%;  width: 92%; height: 36%; }
  .tw-cloud-c { left: 10%;  bottom: 20%; width: 70%; height: 24%; opacity: .78; }

  .tw-moon {
    position: absolute;
    top: 15%;
    right: 20%;
    width: 26%;
    height: 19%;
    border-radius: 50%;
    background: radial-gradient(closest-side,
      #fdfcf4 0%,
      #f2eddb 62%,
      rgba(242,237,219,.30) 82%,
      rgba(242,237,219,0) 100%);
  }

  .tw-star {
    position: absolute;
    width: 1.5px;
    height: 1.5px;
    border-radius: 50%;
    background: rgba(255,255,255,.92);
  }

  .tw-star-a { top: 22%; left: 24%; }
  .tw-star-b { top: 38%; left: 62%; opacity: .7; }
  .tw-star-c { top: 54%; left: 32%; opacity: .55; }
  .tw-star-d { top: 30%; left: 44%; opacity: .85; }

  /* the light falling across the pane, and the seal darkening its lower edge */
  .tw-gloss {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(148deg,
        rgba(255,255,255,.42) 0%,
        rgba(255,255,255,.12) 24%,
        rgba(255,255,255,0) 44%),
      linear-gradient(0deg, rgba(13,14,18,.16) 0%, rgba(13,14,18,0) 34%);
  }

  /* The shade. Parked above the glass, clipped by it, and pulled down over
     it — transform only, so the whole move is one composited layer. */
  /*
    The shade rides on ONE number: --sh, how many pixels down the glass it has
    been drawn. Parked is 0. During a drag the pointer handler writes it every
    frame; for the machine-driven legs the same property is transitioned. That
    is why a dragged shade and a tapped one cannot disagree — there is one
    position in the system, and everything writes to it.
  */
  /*
    THE SHADE'S POSITION IS THE THEME.
    Up and the sky is out there: that is light. Down and the window is closed:
    that is dark. Nothing here is a "state plus an animation" — there is one
    position, the stylesheet derives it from data-theme, and a gesture moves
    it. Both values are plain transforms with no custom property in them, so
    the browser can hand the whole move to the compositor.
  */
  .tw-shade {
    position: absolute;
    inset: -1px;
    display: block;
    border-radius: 4px;
    background: linear-gradient(178deg, var(--tw-shade-a) 0%, var(--tw-shade-b) 100%);
    box-shadow:
      /* the drop it casts onto the glass just below its edge */
      0 3px 7px -2px rgba(13,14,18,.55),
      /* and the housing's own shadow falling across its head */
      inset 0 3px 5px -3px rgba(13,14,18,.75);
    transform: translate3d(0,-100%,0);
    transition: transform 420ms cubic-bezier(.16,1,.3,1);
  }

  /* closed for the night */
  [data-theme="dark"] .tw-shade { transform: translate3d(0,0,0); }

  /* A hand on the shade beats any curve: while the pointer is down the shade
     is wherever the finger is, this frame, with nothing interpolating. */
  .tw[data-drag="1"] .tw-shade { transition: none; }

  /* the pull-grip along the shade's lower lip */
  .tw-grip {
    position: absolute;
    left: 50%;
    bottom: 4px;
    width: 42%;
    height: 2px;
    border-radius: 2px;
    background: var(--tw-grip);
    box-shadow: 0 1px 0 rgba(255,255,255,.35);
    transform: translateX(-50%);
  }

  /* The parked shade, sitting proud at the head of the glass. It is a sibling
     of the pane and declared after it, so it paints on top — which is what
     makes the shade look like it comes out from UNDER this lip rather than
     appearing at the top edge from nowhere. */
  .tw-lip {
    position: absolute;
    z-index: 2;
    top: 2px;
    left: 50%;
    width: 62%;
    height: 7%;
    min-height: 3px;
    border-radius: 0 0 3px 3px / 0 0 2px 2px;
    background: linear-gradient(178deg, var(--tw-hull-a) 0%, var(--tw-hull-b) 100%);
    box-shadow:
      0 1px 2px rgba(13,14,18,.34),
      inset 0 1px 0 rgba(255,255,255,.8);
    transform: translateX(-50%);
  }

  [data-theme="dark"] .tw-lip {
    box-shadow:
      0 1px 2px rgba(0,0,0,.6),
      inset 0 1px 0 rgba(255,255,255,.10);
  }

  /* will-change, gated: only while the shade is actually travelling */
  .tw[data-busy="1"] .tw-shade,
  .tw[data-drag="1"] .tw-shade { will-change: transform; }

  /* The affordance, and it points the way the shade can actually go: an open
     window peeks its shade down, a closed one lifts a sliver to show the night
     behind it. An inline transform from a real gesture always outranks both. */
  @media (hover: hover) and (pointer: fine) {
    .tw:hover .tw-shade { transform: translate3d(0, calc(-100% + 7px), 0); }
    [data-theme="dark"] .tw:hover .tw-shade { transform: translate3d(0,-7px,0); }
    .tw:hover .tw-hull { transform: translate3d(0,-1.5px,0); }
    .tw[data-drag="1"] .tw-hull { transform: scale(.975); }
  }

  /* ══════════════ widths ══════════════ */

  /* Below the tablet the card folds its own words away when it opens: the
     actions need that width more than the bar needs to repeat a name the hero
     is about to say in 96px type. The portrait stays, so the identity never
     disappears — it just gets out of the way of what it is offering. */
  @media (max-width: 767px) {
    .tb-root { --tb-blur: blur(8px) saturate(130%); }
    /* a phone has no hover, so the only thing these shadows ever animated for
       is a theme change — a repaint of a blurred box for no gain */
    .tb-card {
      transition: background-color .45s ease, border-color .45s ease, transform .45s var(--tb-ease);
    }
  }

  /* The narrowest phones. The chips do not shrink — they are the one thing a
     thumb has to hit — so the width comes out of the type and the window. */
  @media (max-width: 379px) {
    .tb-row { gap: 8px; padding-inline: 12px; }
    .tw { width: 33px; height: 46px; }
    .tw::after { inset: -6px -6px; }
  }

  @media (min-width: 768px) {
    .tb-row { padding-block: 14px; padding-top: calc(14px + env(safe-area-inset-top, 0px)); }
    .tb-card { --tb-h: 54px; --tb-pad: 6px; }
    .tb-id::after { inset: -6px -3px; }
    .tb-fold-in { gap: 6px; padding-inline-start: 8px; }
    .tb-act { height: 42px; min-width: 42px; }
    /* room to spare on a pointer device, so the targets take it */
    .tb-act::after { inset: -1px; }
    .tb-act svg { width: 19px; height: 19px; }
    .tb-lang { display: flex; }
    .tb-langflip { display: none; }
    .tb-lang-knob { width: 36px; height: 36px; }
    :root[data-lang="en"] .tb-lang-knob { transform: translate3d(38px,0,0); }
    .tb-lang-opt { width: 36px; height: 36px; }
    .tw { width: 46px; height: 64px; }
    .tw::after { inset: -6px 0; }
    .tw-hull { padding: 5px; }
    .tw-bezel { padding: 2.5px; }
    .tw-star { width: 1.8px; height: 1.8px; }
  }

  /* The window at full size is 72px inside 10px of padding, which is the same
     92px strip this bar has always occupied — the hero's reserve did not have
     to move for any of this. */
  @media (min-width: 1024px) {
    .tb-row { padding-block: 10px; padding-top: calc(10px + env(safe-area-inset-top, 0px)); }
    .tb-card { --tb-h: 58px; --tb-pad: 6px; }
    .tw { width: 52px; height: 72px; }
    .tw-hull { padding: 5.5px; }
    .tw-grip { bottom: 5px; }
  }

  /* ══════════════ reduced motion ══════════════ */

  /* Every pose still resolves — the card still opens, the sky is still the
     right sky — but nothing travels to get there. */
  @media (prefers-reduced-motion: reduce) {
    .tb-root { opacity: 1 !important; transform: none !important; }
    .tb-card,
    .tb-card[data-open="1"],
    .tb-portrait,
    .tb-cal-ring,
    .tb-cal-page,
    .tb-cal-band,
    .tb-cal-day,
    .tb-fold,
    .tb-fold-in > *,
    .tb-act,
    .tb-lang-knob,
    .tb-lang-opt,
    .tw-hull,
    .tw-shade {
      transition: none !important;
      animation: none !important;
      transition-delay: 0ms !important;
      will-change: auto !important;
    }
    .tb-card[data-open="1"],
    .tb-card:hover { transform: none !important; }
    .tb-card[data-open="1"] .tb-portrait { transform: none !important; }
    .tw:hover .tw-hull,
    .tw[data-drag="1"] .tw-hull { transform: none !important; }
    .tw:hover .tw-shade { --sh: 0px !important; }
  }
  /* The header is two things now: a language pill and the window. The pill is a
     small solid capsule with the same hairline and lift as the glass beside it. */
  .tb-solo { pointer-events: auto; display: inline-flex; }
  .tb-solo .tb-lang {
    display: inline-flex;
    padding: 4px;
    background: var(--tb-surface-hi);
    border: 1px solid var(--tb-border);
    box-shadow: var(--tb-lift);
    backdrop-filter: var(--tb-blur);
    -webkit-backdrop-filter: var(--tb-blur);
  }
  .tb-solo .tb-lang-knob { top: 4px; left: 4px; }
  .tb-solo .tb-lang-opt { width: 36px; height: 36px; }
  .tb-solo .tb-lang-knob { width: 36px; height: 36px; }
  :root[data-lang="en"] .tb-solo .tb-lang-knob { transform: translate3d(38px,0,0); }
  .tb-solo .tb-lang-knob { background: var(--tb-ink); }
  .tb-solo .tb-lang-opt[aria-pressed="true"] { color: var(--bg-primary, #fff); opacity: 1; }
  @media (max-width: 480px) {
    .tb-solo .tb-lang-opt, .tb-solo .tb-lang-knob { width: 34px; height: 34px; }
    :root[data-lang="en"] .tb-solo .tb-lang-knob { transform: translate3d(36px,0,0); }
  }
`

// entries/.SiteChrome.gen.tsx
function SiteChromeImpl(props) {
    useSiteGlobals(props.smoothScroll !== false)
    const ready = useSiteReady()
    const onCanvas = false
    return /* @__PURE__ */ jsx3("div", {
        style: { width: "100%", position: "relative" },
        children: /* @__PURE__ */ jsxs3(Fragment2, {
            children: [
                !onCanvas &&
                    /* @__PURE__ */ jsx3(PreloaderInner, {
                        onComplete: setSiteReady,
                    }),
                /* @__PURE__ */ jsx3(TopBarInner, {}),
                jsx3("style", {
                    children:
                        "\n#impact .ix-body{display:flex;flex-direction:column;gap:20px}\n#impact .ix-menu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;padding:6px;box-sizing:border-box;border-radius:24px;background:#8797b017}\n#impact .ix-menu button{border:0;border-radius:19px;padding:12px;min-height:54px;font-size:clamp(14px,1.45vw,20px);justify-content:center;text-align:center;color:inherit;transition:background .24s,box-shadow .24s}\n#impact .ix-menu button b{display:none}#impact .ix-menu button[aria-pressed=true]{background:var(--bg-card,#fff);color:var(--text-primary);box-shadow:0 3px 8px #18243a1a}\n#impact .ix-feature{display:grid;grid-template-columns:1.4fr 1fr;align-items:stretch;width:100%;border-radius:32px}\n#impact .ix-visual{height:auto;min-height:390px;aspect-ratio:auto}\n#impact .ix-summary{display:flex;flex-direction:column;align-items:start;justify-content:center;gap:28px;padding:clamp(24px,3vw,48px)}\n#impact .ix-stats{display:grid;gap:24px}#impact .ix-stats strong{font-size:clamp(40px,5vw,74px)}\n#impact .ix-stats>div{transition:translate .3s}#impact .ix-stats>div:hover{translate:0 -5px}\n#credentials .cr-certs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#credentials .cr-cert{height:auto;min-height:0;aspect-ratio:auto}\n#credentials .cr-card{display:flex;flex-direction:row;align-items:stretch;border-radius:20px;height:100%;min-height:104px;box-sizing:border-box}\n#credentials .cr-banner{flex:0 0 22%;height:auto;min-height:100%;display:grid;place-items:center}\n#credentials .cr-banner b{font-size:32px}\n#credentials .cr-text{padding:17px;display:flex;flex-direction:column;justify-content:center;gap:4px}\n#credentials .cr-text strong{font-size:17px;line-height:1.4}\n#mentoring .mt-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}\n#mentoring .mt-card{border-radius:32px;box-shadow:0 14px 36px -26px #12305d50}\n#mentoring .mt-shot{height:clamp(210px,26vw,330px);overflow:hidden}\n#mentoring .mt-img{transition:scale .7s cubic-bezier(.2,.7,.2,1)}\n#mentoring .mt-card:hover .mt-img{scale:1.07}\n#contact-footer .ft-main{display:flex;flex-direction:column-reverse;align-items:center;gap:0;padding:0 0 48px;min-height:0}\n#contact-footer .ft-card{border-radius:36px;overflow:hidden}\n#contact-footer .ft-copy{display:flex;align-items:center;text-align:center;padding:10px 5%;max-width:100%;gap:18px}\n#contact-footer .ft-copy h2{font-size:clamp(46px,8.4vw,116px);line-height:1.19;margin:0}\n#contact-footer .ft-copy p{max-width:46ch;margin:auto;text-wrap:balance}\n#contact-footer .ft-actions{justify-content:center}\n#contact-footer .ft-wall{position:relative;display:block;width:100%;height:clamp(160px,23vw,303px);mask-image:none;overflow:hidden;transform:none;direction:ltr}\n#contact-footer .ft-wall:after,#contact-footer .ft-wall:before{display:none}\n#contact-footer .ft-col,#contact-footer .ft-track{display:contents;animation:none}\n#contact-footer .ft-col:nth-child(n+2),#contact-footer .ft-track:nth-child(n+2),#contact-footer .ft-tile:nth-child(n+6){display:none}\n#contact-footer .ft-tile{--p:0;position:absolute;display:block;top:17%;left:50%;width:clamp(110px,19vw,244px);height:64%;border:3px solid #fff;border-radius:17px;overflow:hidden;transform:translateX(calc(-50% + var(--p)*71%)) rotate(calc(var(--p)*9deg));box-shadow:0 10px 22px -8px #0611224d;transition:transform .45s cubic-bezier(.18,.85,.24,1.15)}\n#contact-footer .ft-tile:nth-child(1){--p:-2;top:28%}#contact-footer .ft-tile:nth-child(2){--p:-1;top:21%;z-index:2}#contact-footer .ft-tile:nth-child(3){z-index:3}#contact-footer .ft-tile:nth-child(4){--p:1;top:21%;z-index:2}#contact-footer .ft-tile:nth-child(5){--p:2;top:28%}\n#contact-footer .ft-wall .ft-tile:hover{z-index:5;transform:translate(calc(-50% + var(--p)*71%),-9%) scale(1.1)}\n#contact-footer .ft-map{padding-block:32px;border-top:1px solid #898e9a38}\n#contact-footer .ft-map a{transition:translate .24s}#contact-footer .ft-map a:hover{translate:0 -3px}\n@media(min-width:850px){.portfolio-story-card:nth-child(1){transition:box-shadow .4s,translate .4s}.portfolio-story-card:hover{translate:0 -5px;box-shadow:0 20px 48px -20px #1425484a!important}.portfolio-story-card>div:nth-child(2){transition:rotate .42s,scale .42s}.portfolio-story-card:hover>div:nth-child(2){rotate:-2deg;scale:1.025}}\n@media(max-width:800px){#impact .ix-menu{grid-template-columns:1fr 1fr}#impact .ix-menu button{white-space:normal;min-height:44px;padding:8px}#impact .ix-feature,#credentials .cr-certs,#mentoring .mt-grid{grid-template-columns:1fr}#impact .ix-visual{min-height:0;height:clamp(190px,47vw,320px)}#impact .ix-stats{display:flex;flex-wrap:wrap;gap:15px}#impact .ix-summary{gap:12px}#impact .ix-stats strong{font-size:35px}#contact-footer .ft-actions{flex-wrap:wrap}}\n@media(prefers-reduced-motion:no-preference){@keyframes sheetUp{from{opacity:.18;transform:translateY(24px)}to{opacity:1;transform:none}}#impact .ix-visual img[data-on=true]{animation:sheetUp .4s} @supports(animation-timeline:view()){.portfolio-story-card,.career .cvGrid,.album .prints,.photoCases,.ft-wall .ft-tile img{animation:sheetUp linear both;animation-timeline:view();animation-range:entry 0% entry 48%}}}\n@media(prefers-reduced-motion:reduce){#contact-footer .ft-tile,#mentoring .mt-img,.portfolio-story-card,.portfolio-story-card>div{transition:none!important}}\n",
                }),
            ],
        }),
    })
}
