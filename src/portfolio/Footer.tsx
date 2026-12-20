// @ts-nocheck
"use client";
import { useSiteGlobals, useSiteReady, useLanguage } from "./Shared"
import { ASSET_BASE as __A, CONTACT, MEETING_URL } from "./Content"
import * as React2 from "react"
import {
    jsx,
    jsx as jsx2,
    jsx as jsx3,
    jsxs,
    jsx as jsx4,
} from "react/jsx-runtime"
const {
    forwardRef,
    useEffect: useEffect2,
    useRef: useRef2,
    useEffect,
    useRef,
} = React2
const React = React2

/**
 * FAQ + contact footer — Turki portfolio kit. Width: Fill · Height: Fit.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 900
 */
export default function Footer(overrides) {
    const props = {
        nameEn: "Turki Almalki",
        nameAr: "تركي المالكي",
        contactEmail: "turkialmalki202200@gmail.com",
        bookingUrl: "https://cal.com/turki-almalki/15min",
        linkedIn: "https://www.linkedin.com/in/turki-almalki",
        github: "https://github.com/Turkialmalki",
        ...overrides,
    }
    if (false) {
        return (
            <div
                style={{
                    width: "100%",
                    height: 900,
                    overflow: "hidden",
                    position: "relative",
                }}
            >
                <FooterImpl {...props} />
            </div>
        )
    }
    return <FooterImpl {...props} />
}

// shims/next-image.tsx
var Image = forwardRef(function Image2(
    {
        src,
        fill,
        priority,
        quality,
        placeholder,
        blurDataURL,
        unoptimized,
        loader,
        style,
        sizes,
        ...rest
    },
    ref
) {
    const s = fill
        ? {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              ...style,
          }
        : { ...style }
    return /* @__PURE__ */ jsx("img", {
        ref,
        src: typeof src === "string" ? src : src.src,
        sizes,
        loading: priority ? "eager" : "lazy",
        decoding: "async",
        style: s,
        ...rest,
    })
})
var next_image_default = Image

// ../node_modules/react-icons/lib/iconContext.mjs
var DefaultContext = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
}
var IconContext =
    React.createContext && /* @__PURE__ */ React.createContext(DefaultContext)

// ../node_modules/react-icons/lib/iconBase.mjs
var _excluded = ["attr", "size", "title"]
function _objectWithoutProperties(e, t) {
    if (null == e) return {}
    var o,
        r,
        i = _objectWithoutPropertiesLoose(e, t)
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e)
        for (r = 0; r < n.length; r++)
            ((o = n[r]),
                -1 === t.indexOf(o) &&
                    {}.propertyIsEnumerable.call(e, o) &&
                    (i[o] = e[o]))
    }
    return i
}
function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {}
    var t = {}
    for (var n in r)
        if ({}.hasOwnProperty.call(r, n)) {
            if (-1 !== e.indexOf(n)) continue
            t[n] = r[n]
        }
    return t
}
function _extends() {
    return (
        (_extends = Object.assign
            ? Object.assign.bind()
            : function (n) {
                  for (var e = 1; e < arguments.length; e++) {
                      var t = arguments[e]
                      for (var r in t)
                          ({}).hasOwnProperty.call(t, r) && (n[r] = t[r])
                  }
                  return n
              }),
        _extends.apply(null, arguments)
    )
}
function ownKeys(e, r) {
    var t = Object.keys(e)
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e)
        ;(r &&
            (o = o.filter(function (r2) {
                return Object.getOwnPropertyDescriptor(e, r2).enumerable
            })),
            t.push.apply(t, o))
    }
    return t
}
function _objectSpread(e) {
    for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {}
        r % 2
            ? ownKeys(Object(t), true).forEach(function (r2) {
                  _defineProperty(e, r2, t[r2])
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
              : ownKeys(Object(t)).forEach(function (r2) {
                    Object.defineProperty(
                        e,
                        r2,
                        Object.getOwnPropertyDescriptor(t, r2)
                    )
                })
    }
    return e
}
function _defineProperty(e, r, t) {
    return (
        (r = _toPropertyKey(r)) in e
            ? Object.defineProperty(e, r, {
                  value: t,
                  enumerable: true,
                  configurable: true,
                  writable: true,
              })
            : (e[r] = t),
        e
    )
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string")
    return "symbol" == typeof i ? i : i + ""
}
function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t
    var e = t[Symbol.toPrimitive]
    if (void 0 !== e) {
        var i = e.call(t, r || "default")
        if ("object" != typeof i) return i
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return ("string" === r ? String : Number)(t)
}
function Tree2Element(tree) {
    return (
        tree &&
        tree.map((node, i) =>
            /* @__PURE__ */ React2.createElement(
                node.tag,
                _objectSpread(
                    {
                        key: i,
                    },
                    node.attr
                ),
                Tree2Element(node.child)
            )
        )
    )
}
function GenIcon(data) {
    return (props) =>
        /* @__PURE__ */ React2.createElement(
            IconBase,
            _extends(
                {
                    attr: _objectSpread({}, data.attr),
                },
                props
            ),
            Tree2Element(data.child)
        )
}
function IconBase(props) {
    var elem = (conf) => {
        var { attr, size, title } = props,
            svgProps = _objectWithoutProperties(props, _excluded)
        var computedSize = size || conf.size || "1em"
        var className
        if (conf.className) className = conf.className
        if (props.className)
            className = (className ? className + " " : "") + props.className
        return /* @__PURE__ */ React2.createElement(
            "svg",
            _extends(
                {
                    stroke: "currentColor",
                    fill: "currentColor",
                    strokeWidth: "0",
                },
                conf.attr,
                attr,
                svgProps,
                {
                    className,
                    style: _objectSpread(
                        _objectSpread(
                            {
                                color: props.color || conf.color,
                            },
                            conf.style
                        ),
                        props.style
                    ),
                    height: computedSize,
                    width: computedSize,
                    xmlns: "http://www.w3.org/2000/svg",
                }
            ),
            title && /* @__PURE__ */ React2.createElement("title", null, title),
            props.children
        )
    }
    return IconContext !== void 0
        ? /* @__PURE__ */ React2.createElement(
              IconContext.Consumer,
              null,
              (conf) => elem(conf)
          )
        : elem(DefaultContext)
}

// ../node_modules/react-icons/fi/index.mjs
function FiMail(props) {
    return GenIcon({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
                },
                child: [],
            },
            { tag: "polyline", attr: { points: "22,6 12,13 2,6" }, child: [] },
        ],
    })(props)
}
function FiLinkedin(props) {
    return GenIcon({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
                },
                child: [],
            },
            {
                tag: "rect",
                attr: { x: "2", y: "9", width: "4", height: "12" },
                child: [],
            },
            { tag: "circle", attr: { cx: "4", cy: "4", r: "2" }, child: [] },
        ],
    })(props)
}
function FiGithub(props) {
    return GenIcon({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
                },
                child: [],
            },
        ],
    })(props)
}
function FiCalendar(props) {
    return GenIcon({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "4",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2",
                },
                child: [],
            },
            {
                tag: "line",
                attr: { x1: "16", y1: "2", x2: "16", y2: "6" },
                child: [],
            },
            {
                tag: "line",
                attr: { x1: "8", y1: "2", x2: "8", y2: "6" },
                child: [],
            },
            {
                tag: "line",
                attr: { x1: "3", y1: "10", x2: "21", y2: "10" },
                child: [],
            },
        ],
    })(props)
}
function FiArrowUp(props) {
    return GenIcon({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        },
        child: [
            {
                tag: "line",
                attr: { x1: "12", y1: "19", x2: "12", y2: "5" },
                child: [],
            },
            { tag: "polyline", attr: { points: "5 12 12 5 19 12" }, child: [] },
        ],
    })(props)
}

// shims/analytics.ts
function trackEvent(name, params = {}) {
    try {
        window.dataLayer?.push({ event: name, ...params })
    } catch {}
}

// ../src/components/story/Reveal.tsx
function RevealInner({ children, i = 0, as: Tag = "div", className = "" }) {
    const ref = useRef(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (typeof IntersectionObserver === "undefined") {
            el.dataset.in = "1"
            return
        }
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    el.dataset.in = "1"
                    io.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    const T = Tag
    return /* @__PURE__ */ jsx2(T, {
        ref,
        className: `rv ${className}`,
        style: { "--rv": i },
        children,
    })
}

// ../src/components/sections/Footer.tsx
var COPY = {
    ar: {
        title: "تواصل معي",
        line: "عندك فكرة أو منتج تبنيه؟ أخبرني، وأرد عليك بنفسي.",
        mail: "راسلني",
        book: "احجز مكالمة",
        top: "للأعلى",
        name: "تركي المالكي",
    },
    en: {
        title: "Get in touch",
        line: "Got an idea or a product to build? Tell me, and I'll reply myself.",
        mail: "Email me",
        book: "Book a call",
        top: "Back to top",
        name: "Turki Almalki",
    },
}
var COL_A = [
    __A + "/wall/basebox.jpg",
    __A + "/wall/alrajhi-pair.jpg",
    __A + "/wall/fba.jpg",
    __A + "/wall/basebox-dash.jpg",
]
var COL_B = [
    __A + "/wall/munaseb.jpg",
    __A + "/wall/emkan.jpg",
    __A + "/wall/ithnain.jpg",
    __A + "/wall/alrajhi.jpg",
]
function Column({ srcs, reverse }) {
    return /* @__PURE__ */ jsx3("div", {
        className: `ft-col${reverse ? " ft-rev" : ""}`,
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx3("div", {
            className: "ft-track",
            children: [...srcs, ...srcs].map((src, i) =>
                /* @__PURE__ */ jsx3(
                    "span",
                    {
                        className: "ft-tile",
                        children: /* @__PURE__ */ jsx3(next_image_default, {
                            src,
                            alt: "",
                            fill: true,
                            sizes: "(max-width: 800px) 44vw, 260px",
                            className: "ft-img",
                        }),
                    },
                    i
                )
            ),
        }),
    })
}
function PortfolioMap({ lang, settings }) {
    const ar = lang === "ar"
    const groups = [
        [
            ar ? "استكشف" : "Explore",
            [
                ["portfolio-home", "الرئيسية", "Home"],
                ["journey", "رحلتي", "Journey"],
                ["work", "المشاريع", "Projects"],
                ["impact", "الأثر", "Impact"],
                ["experience", "الخبرات", "Experience"],
            ],
        ],
        [
            ar ? "المزيد" : "More",
            [
                ["stack", "الأدوات", "Tools"],
                ["credentials", "الجوائز والشهادات", "Awards & certificates"],
                ["mentoring", "الاستشارات والتدريس", "Consulting & teaching"],
            ],
        ],
        [
            ar ? "تواصل" : "Connect",
            [
                ["life", "خارج الشاشة", "Off screen"],
                ["contact-footer", "تواصل معي", "Contact"],
                [settings.linkedIn, "لينكدإن", "LinkedIn"],
                [settings.github, "جيت هب", "GitHub"],
            ],
        ],
    ]
    useEffect2(() => {
        const header = document.querySelector(
            '[data-framer-name="Work Header"]'
        )
        if (header && !header.id) header.id = "work"
        const nav = document.querySelector("#contact-footer .ft-map")
        if (!nav) return
        const targets = ["work", "impact", "experience", "credentials"].map(
            (id) => [
                nav.querySelector('a[href="#' + id + '"]')?.closest("li"),
                id === "work"
                    ? document.querySelector('[data-framer-name="Work List"]')
                    : document.getElementById(id),
            ]
        )
        const sync = () =>
            targets.forEach(([li, target]) => {
                if (li) li.hidden = !target?.getClientRects().length
            })
        sync()
        const obs = new ResizeObserver(sync)
        targets.forEach(([, target]) => {
            if (target) obs.observe(target)
        })
        return () => obs.disconnect()
    }, [lang])
    function navigate(e, id) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
            return
        const d = e.currentTarget.ownerDocument
        const target =
            d.getElementById(id) ||
            (id === "work" &&
                d.querySelector('[data-framer-name="Work Header"]'))
        if (!target) return
        e.preventDefault()
        const h = target.querySelector("h1,h2") || target
        h.tabIndex = -1
        h.focus({ preventScroll: true })
        const win = d.defaultView
        if (win.location.hash !== "#" + id)
            try {
                win.history.pushState(win.history.state, "", "#" + id)
            } catch {}
        target.scrollIntoView({
            block: "start",
            behavior: win.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
        })
    }
    return (
        <nav
            aria-label={ar ? "تصفح الموقع" : "Footer navigation"}
            className="ft-map"
            dir={ar ? "rtl" : "ltr"}
        >
            {groups.map(([label, items]) => (
                <div key={label}>
                    <h3>{label}</h3>
                    <ul>
                        {items
                            .filter((x) => x[0])
                            .map(([id, arabic, english]) => {
                                const external = /^https?:/.test(id)
                                return (
                                    <li key={id}>
                                        <a
                                            href={external ? id : "#" + id}
                                            target={
                                                external ? "_blank" : undefined
                                            }
                                            rel={
                                                external
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            onClick={
                                                external
                                                    ? undefined
                                                    : (e) => navigate(e, id)
                                            }
                                        >
                                            {external && (
                                                <b
                                                    className="net28"
                                                    style={{
                                                        background:
                                                            english ===
                                                            "LinkedIn"
                                                                ? "#0a66c2"
                                                                : "#10192b",
                                                    }}
                                                >
                                                    {english === "LinkedIn" ? (
                                                        <FiLinkedin />
                                                    ) : (
                                                        <FiGithub />
                                                    )}
                                                </b>
                                            )}
                                            {ar ? arabic : english}
                                            {external && (
                                                <span aria-hidden="true">
                                                    ↗
                                                </span>
                                            )}
                                        </a>
                                    </li>
                                )
                            })}
                    </ul>
                </div>
            ))}
        </nav>
    )
}

function SiteInfo({ lang, settings, owner }) {
    const ar = lang === "ar",
        dialog = useRef2(null),
        email = settings.contactEmail
    const title = ar ? "سياسة الخصوصية" : "Privacy policy"
    const note = ar ? settings.privacyAr : settings.privacyEn
    return (
        <div className="ft-info">
            <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => dialog.current?.showModal()}
            >
                {title}
            </button>
            <a href="/404.html">{ar ? "صفحة 404" : "404 page"}</a>

            <dialog
                onKeyDown={(e) => {
                    if (e.key === "Escape") e.stopPropagation()
                }}
                ref={dialog}
                aria-labelledby="privacy-title"
                dir={ar ? "rtl" : "ltr"}
                onClick={(e) => {
                    if (e.target === dialog.current) dialog.current.close()
                }}
            >
                <div>
                    <form method="dialog">
                        <button aria-label={ar ? "إغلاق" : "Close"}>×</button>
                    </form>
                    <h2 id="privacy-title">{title}</h2>
                    <p>{owner}</p>
                    {note ? (
                        <p style={{ whiteSpace: "pre-line" }}>{note}</p>
                    ) : (
                        <>
                            <h3>{ar ? "تفضيلاتك" : "Your preferences"}</h3>
                            <p>
                                {ar
                                    ? "يحفظ هذا الموقع اختيار اللغة والمظهر في متصفحك لتذكّر تفضيلاتك عند العودة. يمكنك مسح هذه الإعدادات من بيانات الموقع في المتصفح."
                                    : "This site stores your language and theme choices in your browser so they are remembered on your next visit. Clearing site data removes those settings."}
                            </p>
                            <h3>
                                {ar
                                    ? "استضافة الموقع والروابط"
                                    : "Hosting and external services"}
                            </h3>
                            <p>
                                {ar
                                    ? "يستضيف Framer هذا الموقع، ويحمّل المتصفح بعض الصور والخطوط من GitHub. يتلقى مزوّدو هذه الخدمات بيانات تقنية مثل عنوان IP عند تحميل الملفات. عند فتح روابط الحجز أو المنصات الخارجية تسري سياسات تلك الخدمات."
                                    : "Framer hosts this site. Some images and fonts load from GitHub. These providers receive technical information such as your IP address when delivering files. Booking and social links open external services with their own privacy policies."}
                            </p>
                            <h3>
                                {ar
                                    ? "التواصل وطلبات الخصوصية"
                                    : "Messages and privacy requests"}
                            </h3>
                            <p>
                                {ar
                                    ? "عند إرسال بريد إلكتروني، تُستخدم معلومات التواصل ومحتوى الرسالة للرد على استفسارك. لطلب الاطلاع على بياناتك أو تصحيحها أو حذفها، تواصل عبر البريد أدناه."
                                    : "If you email me, I use your contact details and message to respond. To ask about access, correction or deletion of your information, contact me below."}
                            </p>
                        </>
                    )}
                    {email && (
                        <a dir="ltr" href={"mailto:" + email}>
                            {email}
                        </a>
                    )}
                </div>
            </dialog>
        </div>
    )
}
function FooterInner(settings) {
    const { lang } = useLanguage()
    const copy = COPY[lang]
    const owner =
        (lang === "ar" ? settings.nameAr : settings.nameEn) || copy.name

    const ar = lang === "ar"
    return (
        <footer
            id="contact-footer"
            dir={ar ? "rtl" : "ltr"}
            className="landing24"
        >
            <style>{`
 .ft-map{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;border-top:1px solid var(--border-subtle);margin:24px clamp(22px,5vw,64px) 0;padding:36px 0 24px;text-align:start}
.ft-map h3{margin:0 0 10px;font:inherit;font-weight:700;font-size:14px;color:var(--text-secondary);line-height:1.6}
.ft-map ul{margin:0;padding:0;list-style:none}
.ft-map a{display:inline-flex;align-items:center;gap:7px;min-height:44px;text-decoration:none;font-size:17px;line-height:1.45;font-weight:560;color:var(--text-primary);position:relative}
.ft-map a span{font-size:.8em;color:var(--text-secondary)}
.ft-map a:after{content:"";position:absolute;bottom:5px;inset-inline-start:0;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left}
.ft-map[dir=rtl] a:after{transform-origin:right}
.ft-map a:is(:hover,:focus-visible):after{transform:scaleX(1)}
.ft-map a:focus-visible{outline:2px solid #4986ef;outline-offset:3px;border-radius:4px}
@media(prefers-reduced-motion:no-preference){.ft-map a:after{transition:transform .32s cubic-bezier(.16,1,.3,1)}}
@media(max-width:650px){.ft-map{grid-template-columns:.85fr 1.15fr;gap:20px 12px;padding:24px 0 10px;margin-top:18px}.ft-map a{font-size:15px}.ft-map>div:last-child{grid-column:1/-1;border-top:1px solid var(--border-subtle);padding-top:18px}.ft-map>div:last-child ul{display:grid;grid-template-columns:.85fr 1.15fr;gap:0 12px}.ft-map h3{font-size:13px;margin:0 0 5px}}

.ft-info{display:flex;justify-content:center;align-items:center;gap:22px;border-top:1px solid var(--border-subtle);margin-inline:clamp(22px,5vw,64px);padding-top:8px}
.ft-info :is(a,button){font:inherit;font-size:14px;text-decoration:none;cursor:pointer;color:var(--text-secondary);background:none;border:none;padding:0;display:inline-flex;align-items:center;min-height:44px}
.ft-info :is(a,button):hover{color:var(--text-primary);text-decoration:underline}
.ft-info dialog{margin:auto;width:min(92vw,570px);max-height:80svh;overscroll-behavior:contain;overflow:auto;padding:0;border:1px solid var(--border-subtle);border-radius:26px;background:var(--bg-card);color:var(--text-primary);text-align:start}
.ft-info dialog::backdrop{background:#08112499;backdrop-filter:blur(6px)}
.ft-info dialog>div{padding:clamp(20px,4vw,38px)}
.ft-info dialog form{float:inline-end}
.ft-info dialog button{font-size:26px;justify-content:center;width:44px;border-radius:50%;background:var(--bg-primary)}
.ft-info dialog h2{font-size:30px;margin:0 0 12px}
.ft-info dialog h3{font-size:18px;margin:22px 0 8px}
.ft-info dialog p{font-size:16px;line-height:1.65;margin:0}
.ft-info dialog a{overflow-wrap:anywhere;max-width:100%;text-decoration:underline}
@media(prefers-reduced-motion:no-preference){
@keyframes portfolio-rise{from{opacity:.6;translate:0 14px}to{opacity:1;translate:0 0}}
.ft-info dialog[open]{animation:portfolio-rise .28s ease-out}
 .landing24{background:radial-gradient(ellipse 55% 28% at 80% 2%,#fff9,transparent),linear-gradient(167deg,#acd1ff,#e6f0ff 46%,#f8fbff 75%);--text-primary:#112848;--text-secondary:#405679;--border-subtle:#18376227;--bg-primary:#fff;color:#112848;min-height:96svh;padding:clamp(64px,10vh,135px) max(6%,(100% - 1190px)/2) 40px;box-sizing:border-box;position:relative;overflow:hidden}
 .landing24 .ft-map{margin:54px 0 8px;gap:20px}
 .landing24 .ft-info{margin:0;justify-content:start}
 .landing24 .end24{display:flex;align-items:center;justify-content:space-between;gap:20px;border-top:1px solid var(--border-subtle);padding-top:20px;font-size:14px}
 .landing24 h2{font-size:clamp(50px,9vw,132px);letter-spacing:-.075em;line-height:1.06;margin:18px 0;text-wrap:balance}
 .landing24[dir=rtl] h2{line-height:1.35;letter-spacing:0}
 .landing24 .note24{font-size:clamp(17px,2vw,24px);max-width:42ch;line-height:1.55;margin:0 0 26px}
 .landing24 .action24{display:flex;flex-wrap:wrap;gap:10px}
 .landing24 .action24 a,.landing24 .end24 a{color:#112848;background:#ffffff99;border:1px solid #fff;border-radius:50px;text-decoration:none;padding:15px 24px;font-weight:600;display:inline-flex;align-items:center;gap:18px;transition:.3s}
 .landing24 .action24 a:first-child{background:#123cbd;color:white;border-color:transparent}
 .landing24 .end24 a{padding:10px 17px}
 .landing24 .action24 a:hover,.landing24 .end24 a:hover{background:#14294e;color:white;transform:translateY(-4px)}
 .landing24 .flight25{position:absolute;inset-inline-end:2%;top:0;width:34%;height:auto;color:#2354c7;pointer-events:none}.landing24[dir=rtl] .flight25{transform:scaleX(-1)}.landing24 .invite24{position:relative}.landing24 .invite24 h2{max-width:74%}@media(max-width:850px){.landing24 .flight25{display:none}.landing24 .invite24 h2{max-width:none}}@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){.flight25 .trail25{animation:trail25 linear both;animation-timeline:view();animation-range:entry 0% entry 100%}}}@keyframes trail25{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.landing24 .stamp24{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:650}
 .landing24 .stamp24:before{content:"";height:9px;width:9px;border-radius:50%;background:#174bce;box-shadow:0 0 0 5px #174bce1f}
 @media(max-width:650px){.landing24 .ft-map{grid-template-columns:1fr 1fr}.landing24 .ft-map a{font-size:15px}.landing24 .action24 a{font-size:15px;padding:13px 16px;gap:10px}.landing24 .end24{font-size:12px;gap:6px}.landing24 .ft-info{flex-wrap:wrap}.landing24 .end24 a{padding:11px 13px}}
 @media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){.landing24 .invite24{animation:rise24 linear both;animation-timeline:view();animation-range:entry 0% entry 95%}}}
 @keyframes rise24{from{opacity:.25;transform:translateY(45px) scale(.95)}to{opacity:1;transform:none}}
 `}</style>
            <style>
                {
                    '.landing24#contact-footer{background:linear-gradient(165deg,#93c3ff,#e6f1ff 49%,#f9fbff 76%);isolation:isolate}.landing24:before,.landing24:after{content:"";position:absolute;z-index:-1;inset:-16% -20% 38%;background:radial-gradient(ellipse 30% 24% at 68% 52%,#ffffffc4,transparent),radial-gradient(ellipse 32% 26% at 20% 30%,#fff9,transparent);pointer-events:none}.landing24:after{transform:scaleX(-1);opacity:.68}.landing24 .invite24{animation:none}.landing24 .flight25 .trail25{animation:none;stroke-dasharray:.009 .012;stroke-width:2.4;stroke-linecap:round}.landing24 .flight25 .plane28{offset-path:path("M35 243C120 261 264 190 211 122C153 49 94 180 209 154Q277 140 326 76");offset-distance:100%;offset-rotate:auto 90deg;filter:drop-shadow(2px 7px 5px #1d489b40)}\n.landing24 .ft-map{background:#ffffff85;backdrop-filter:blur(15px);border:1px solid white;border-radius:26px;padding:30px 5%;box-shadow:0 18px 55px -36px #22375e66}.landing24 .ft-map h3{font-size:14px;color:#456087}.landing24 .ft-map a{font-size:16px;gap:9px}.net28{display:grid;place-items:center;color:white;background:#10192b;border-radius:9px;width:32px;height:32px;transition:transform .22s}.net28 svg{width:19px;height:19px}.ft-map a:hover .net28{transform:rotate(-8deg) scale(1.12)}\n@media(max-width:850px){.landing24 .flight25{display:block;width:132px;top:-43px;inset-inline-end:0}.landing24 .invite24{padding-top:24px}.landing24 .ft-map{padding:22px 6%}.landing24 .ft-map a{font-size:14px}.landing24 .ft-map>div:last-child ul{display:flex;flex-wrap:wrap;gap:14px}}\n@media(prefers-reduced-motion:no-preference){.landing24:before{animation:sky28 9s ease-in-out infinite alternate}.landing24 .plane28{animation:fly28 6s cubic-bezier(.4,.05,.3,1) infinite}.landing24 .action24 a:hover span{transform:translateY(-3px)}@supports(animation-timeline:view()){.landing24 .ft-map>div,.landing24 .invite24 h2,.landing24 .action24{animation:up28 linear both;animation-timeline:view();animation-range:entry 0% entry 90%}}}\n@keyframes up28{from{opacity:.25;transform:translateY(26px)}to{opacity:1;transform:none}}@keyframes sky28{to{transform:translate3d(12%,6%,0) scale(1.1)}}@keyframes fly28{0%{offset-distance:0;opacity:0}8%,84%{opacity:1}76%,100%{offset-distance:100%}97%,100%{opacity:0}}'
                }
            </style>
            <div className="invite24">
                <svg
                    aria-hidden="true"
                    className="flight25"
                    viewBox="0 0 400 300"
                    fill="none"
                >
                    <circle cx="35" cy="243" r="7" fill="currentColor" />
                    <circle
                        cx="35"
                        cy="243"
                        r="16"
                        stroke="currentColor"
                        opacity=".24"
                    />
                    <path
                        className="trail25"
                        d="M35 243C120 261 264 190 211 122C153 49 94 180 209 154Q277 140 326 76"
                        stroke="currentColor"
                        pathLength="1"
                        strokeDasharray="1"
                        opacity=".58"
                        strokeWidth="2"
                    />
                    <path
                        d="M0 -32Q5 -31 5 -13L33 5V11L5 3 3 22 13 29V33L0 30 -13 33V29L-3 22 -5 3 -33 11V5L-5 -13Q-5 -31 0 -32"
                        fill="currentColor"
                        className="plane28"
                    />
                </svg>
                <div className="stamp24">{owner}</div>
                <h2>{copy.title}</h2>
                <p className="note24">{copy.line}</p>
                <div className="action24">
                    {settings.contactEmail && (
                        <a href={"mailto:" + settings.contactEmail}>
                            {copy.mail} <span>{ar ? "↖" : "↗"}</span>
                        </a>
                    )}
                    {settings.bookingUrl && (
                        <a
                            href={settings.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {copy.book} <span>{ar ? "↖" : "↗"}</span>
                        </a>
                    )}
                </div>
            </div>
            <PortfolioMap lang={lang} settings={settings} />
            <SiteInfo lang={lang} settings={settings} owner={owner} />
            <div className="end24">
                <span>
                    © {new Date().getFullYear()} {owner}
                </span>
                <a href="#portfolio-home">{copy.top} ↑</a>
            </div>
        </footer>
    )
}
function settingsForFooter({
    privacyAr,
    privacyEn,
    nameAr,
    nameEn,
    contactEmail,
    bookingUrl,
    linkedIn,
    github,
}) {
    return {
        privacyAr,
        privacyEn,
        nameAr,
        nameEn,
        contactEmail,
        bookingUrl,
        linkedIn,
        github,
    }
}
function FooterImpl(props) {
    useSiteGlobals(props.smoothScroll !== false)
    const ready = useSiteReady()
    const onCanvas = false
    return /* @__PURE__ */ jsx4("div", {
        style: { width: "100%", position: "relative" },
        children: /* @__PURE__ */ jsx4(FooterInner, settingsForFooter(props)),
    })
}
