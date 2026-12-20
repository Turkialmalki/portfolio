// @ts-nocheck
"use client";
import { useSiteGlobals, useSiteReady, useLanguage } from "./Shared"
import { ASSET_BASE as __A } from "./Content"
import * as React2 from "react"
import {
    jsx,
    jsx as jsx2,
    Fragment,
    jsx as jsx3,
    jsxs,
    jsx as jsx4,
} from "react/jsx-runtime"
import {
    motion,
    useInView,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useMotionValueEvent,
} from "framer-motion"
const {
    forwardRef,
    forwardRef: forwardRef2,
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
} = React2
const React = React2

/**
 * Flight-path timeline — Turki portfolio kit. Width: Fill · Height: Fit.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 3000
 */
export default function Journey(overrides) {
    const props = {
        passEn: "Turki Almalki",
        passAr: "تركي المالكي",
        companyEn: "Monsha’at",
        companyAr: "منشآت",
        passCode: "TA",
        headingEn: "From the first line of code to leading digital products",
        headingAr: "من أول سطر كود إلى قيادة منتجات رقمية",
        ...overrides,
    }
    return <JourneyImpl {...props} />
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

// shims/next-link.tsx
var Link = forwardRef2(function Link2(
    { href, prefetch, scroll, replace, ...rest },
    ref
) {
    return /* @__PURE__ */ jsx2("a", {
        ref,
        href: typeof href === "string" ? href : (href.pathname ?? "#"),
        ...rest,
    })
})
var next_link_default = Link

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

// ../node_modules/react-icons/lu/index.mjs
function LuTrophy(props) {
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
                attr: { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" },
                child: [],
            },
            {
                tag: "path",
                attr: { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" },
                child: [],
            },
            { tag: "path", attr: { d: "M4 22h16" }, child: [] },
            {
                tag: "path",
                attr: {
                    d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
                },
                child: [],
            },
            {
                tag: "path",
                attr: {
                    d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
                },
                child: [],
            },
            {
                tag: "path",
                attr: { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" },
                child: [],
            },
        ],
    })(props)
}
function LuSparkles(props) {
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
                    d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
                },
                child: [],
            },
            { tag: "path", attr: { d: "M20 3v4" }, child: [] },
            { tag: "path", attr: { d: "M22 5h-4" }, child: [] },
            { tag: "path", attr: { d: "M4 17v2" }, child: [] },
            { tag: "path", attr: { d: "M5 18H3" }, child: [] },
        ],
    })(props)
}
function LuMedal(props) {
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
                    d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
                },
                child: [],
            },
            { tag: "path", attr: { d: "M11 12 5.12 2.2" }, child: [] },
            { tag: "path", attr: { d: "m13 12 5.88-9.8" }, child: [] },
            { tag: "path", attr: { d: "M8 7h8" }, child: [] },
            { tag: "circle", attr: { cx: "12", cy: "17", r: "5" }, child: [] },
            { tag: "path", attr: { d: "M12 18v-2h-.5" }, child: [] },
        ],
    })(props)
}
function LuGraduationCap(props) {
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
                    d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
                },
                child: [],
            },
            { tag: "path", attr: { d: "M22 10v6" }, child: [] },
            {
                tag: "path",
                attr: { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" },
                child: [],
            },
        ],
    })(props)
}
function LuBadgeCheck(props) {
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
                    d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
                },
                child: [],
            },
            { tag: "path", attr: { d: "m9 12 2 2 4-4" }, child: [] },
        ],
    })(props)
}

// ../node_modules/react-icons/fi/index.mjs
function FiDownload(props) {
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
                attr: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" },
                child: [],
            },
            {
                tag: "polyline",
                attr: { points: "7 10 12 15 17 10" },
                child: [],
            },
            {
                tag: "line",
                attr: { x1: "12", y1: "15", x2: "12", y2: "3" },
                child: [],
            },
        ],
    })(props)
}

// shims/analytics.ts
function trackEvent(name, params = {}) {
    try {
        window.dataLayer?.push({ event: name, ...params })
    } catch {}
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

// ../src/components/sections/FlightPath.tsx
var EASE = [0.16, 1, 0.3, 1]
var DASHBOARD_URL = "https://turkialmalki.github.io/film-accelerator-dashboard/"
var STOPS = [
    {
        id: "aramco",
        layout: "split",
        year: "2018",
        period: { ar: "2018", en: "2018" },
        org: { ar: "أرامكو السعودية", en: "Saudi Aramco" },
        role: {
            ar: "تدريب تعاوني — مطور برمجيات و محلل بيانات",
            en: "Engineering Co-op",
        },
        summary: {
            ar: "من هنا بدأت الرحلة: أساسيات البرمجه، وحل المشكلات البرمجيه بطريقة منظّمة و تحليل البيانات",
            en: "Where the journey began — enterprise foundations, software delivery, and structured engineering problem-solving.",
        },
        ratio: 1.62,
        proof: [
            {
                src: __A + "/aramco.jpeg",
                label: { ar: "أرامكو السعودية", en: "Saudi Aramco" },
                meta: { ar: "طاقة ومؤسسات", en: "Energy & enterprise" },
                pos: "center 58%",
            },
        ],
    },
    {
        id: "awards",
        layout: "award",
        anchor: "trophy",
        period: { ar: "نموّ مستمر", en: "Continuous growth" },
        org: { ar: "بداية طموح", en: "Awards & foundation" },
        role: {
            ar: "مسابقات برمجية وشهادة جامعية",
            en: "Programming competitions & degree",
        },
        summary: {
            ar: "المركز الأول في مسابقة أرامكو «واعد» للبرمجة، والمركز الثاني في مسابقة كاوست، وبكالوريوس علوم حاسب من جامعة الملك فيصل بتكريم خاص من عميد الكلية.",
            en: "1st place at the Aramco Wa'ed programming competition, 2nd at KAUST, and a Computer Science degree from King Faisal University, recognized by the College Dean.",
        },
        badges: [
            {
                icon: "trophy",
                text: { ar: "المركز الأول — واعد", en: "1st — Wa'ed" },
            },
            {
                icon: "medal",
                text: { ar: "المركز الثاني — كاوست", en: "2nd — KAUST" },
            },
            {
                icon: "cap",
                text: { ar: "بكالوريوس علوم حاسب", en: "BSc Computer Science" },
            },
        ],
        ratio: 1.62,
        proof: [
            {
                src: __A + "/IMG-20181201-WA0054.jpg",
                label: { ar: "فريق مسابقة واعد", en: "Wa'ed competition team" },
                meta: { ar: "المركز الأول", en: "1st place" },
                pos: "center 40%",
            },
        ],
    },
    {
        id: "alrajhi",
        layout: "split",
        year: "2019",
        period: { ar: "أغسطس 2019 — يوليو 2022", en: "Aug 2019 — Jul 2022" },
        org: { ar: "مصرف الراجحي", en: "Al Rajhi Bank" },
        role: { ar: "مهندس برمجيات أول", en: "Senior Software Engineer" },
        summary: {
            ar: "قدت تطوير تجربة الجوال للعملاء بـ React Native، وحوّلت متطلبات مصرفية معقّدة إلى رحلات واضحة بالتعاون مع فرق التصميم.",
            en: "Led the customer-facing mobile experience in React Native, turning complex banking requirements into clean mobile journeys with the design team.",
        },
        logo: __A + "/alrajhilogo.png",
        logoFit: "cover",
        metrics: [
            {
                value: "95%",
                label: { ar: "تقييم إيجابي", en: "positive feedback" },
            },
            {
                value: "+90%",
                label: { ar: "زيادة في التحميلات", en: "more downloads" },
            },
        ],
        tags: ["React Native", "JavaScript", "Redux", "Figma"],
        ratio: 1.05,
        proof: [
            {
                /* tighter crop of the same plate: the devices fill the frame instead of
           floating in a field of empty backdrop */
                src: __A + "/hero/alrajhi-pair.jpg",
                label: {
                    ar: "تطبيق مصرف الراجحي",
                    en: "Al Rajhi mobile banking",
                },
                meta: { ar: "خدمات مصرفية للأفراد", en: "Retail banking" },
            },
        ],
    },
    {
        id: "emkan",
        layout: "split",
        year: "2022",
        period: { ar: "يوليو 2022 — أكتوبر 2024", en: "Jul 2022 — Oct 2024" },
        org: { ar: "إمكان", en: "Emkan" },
        role: { ar: "مهندس برمجيات رئيسي", en: "Lead Software Engineer" },
        summary: {
            ar: "قدت تحديث منصات التجار الرقمية على الويب والجوال، مع تحسينات في التجربة وتكاملات مدعومة بالذكاء الاصطناعي.",
            en: "Led the modernization of the core digital merchant platforms across web and mobile, with UX improvements and AI-driven integrations.",
        },
        logo: __A + "/emkanlogo.png",
        logoFit: "contain",
        metrics: [
            {
                value: "+150%",
                label: { ar: "رضا العملاء", en: "customer satisfaction" },
            },
        ],
        tags: ["React", "TypeScript", "Dynatrace", "Countly"],
        ratio: 1.85,
        proof: [
            {
                src: __A + "/hero/emkan.jpg",
                label: { ar: "إمكان", en: "Emkan Finance" },
                meta: { ar: "تقنية مالية", en: "Fintech" },
            },
        ],
    },
    {
        id: "practice",
        anchor: "spark",
        period: { ar: "على امتداد الرحلة", en: "Across the journey" },
        org: { ar: "ورش عمل واستشارات", en: "Workshops & consulting" },
        role: {
            ar: "مستشار و مدرّب",
            en: "Certified business consultant · Instructor",
        },
        summary: {
            ar: "أدرّب الفرق ورواد الأعمال على الطريق من الفكرة إلى MVP، وأقدّم استشارات تقنية رسمية عبر منصة منشآت، وأُدرّس اساسيات البرمجة عبر منصة iHash+.",
            en: "I coach teams and founders on the road from idea to MVP, consult officially through the Monshaat platform, and teach software engineering on iHash+.",
        },
        metrics: [
            { value: "20+", label: { ar: "ورشة عمل", en: "workshops" } },
            {
                value: "1,000+",
                label: { ar: "ساعة استشارية", en: "consultation hours" },
            },
            {
                value: "9+",
                label: { ar: "سنوات خبرة", en: "years of experience" },
            },
        ],
        ratio: 1.5,
        proof: [
            {
                src: __A + "/turki.jpg",
                label: { ar: "ورشة MVP", en: "MVP workshop" },
                meta: {
                    ar: "مركز الابتكار — منشآت",
                    en: "Innovation Center — Monsha'at",
                },
                pos: "58% 38%",
            },
            {
                src: __A + "/speaking-stage.jpg",
                label: { ar: "على المسرح", en: "On stage" },
                meta: {
                    ar: "هيئة الأدب والنشر والترجمة",
                    en: "Literature, Publishing & Translation Commission",
                },
                pos: "center 34%",
            },
            {
                src: __A + "/1.jpg",
                label: { ar: "مدرّب معتمد", en: "Certified instructor" },
                meta: {
                    ar: "برامج تدريب وابتكار",
                    en: "Training & innovation programs",
                },
                pos: "48% 32%",
            },
        ],
        credentials: true,
    },
    {
        id: "monshaat",
        layout: "split",
        year: "2024",
        period: { ar: "أكتوبر 2024 — الآن", en: "Oct 2024 — Today" },
        org: {
            ar: "منشآت — مركز الابتكار",
            en: "Monsha'at — Innovation Center",
        },
        role: { ar: "قائد هندسة برمجيات", en: "Engineering Leader" },
        summary: {
            ar: "أقود المبادرات الرقمية داخل مركز الابتكار: أحوّل احتياجات الأعمال إلى خطط تنفيذية لمنتجات الويب والجوال، وأعمل مع فرق المنتج والتصميم والأنظمة الخلفية حتى الإطلاق.",
            en: "I lead digital initiatives inside the Innovation Center — turning business needs into prioritized roadmaps for web and mobile, and working with product, design and backend teams through to launch.",
        },
        logo: __A + "/monshaat.jpg",
        logoFit: "cover",
        current: true,
        highlights: [
            {
                ar: "تجديد موقع مركز الابتكار",
                en: "Innovation Center website revamp",
            },
            {
                ar: "منصة بيانات NoCoDB ولوحات Metabase",
                en: "NoCoDB data platform & Metabase dashboards",
            },
            {
                ar: "برامج الابتكار ودعم الشركات الناشئة",
                en: "Innovation and startup programs",
            },
            { ar: "استشارات وإرشاد للفرق", en: "Consulting and mentoring" },
        ],
        tags: [
            "Next.js",
            "NoCoDB",
            "Metabase",
            { ar: "أدوات الذكاء الاصطناعي", en: "AI tools" },
        ],
        ratio: 1.62,
        proof: [
            {
                src: __A + "/monshaat.jpg",
                label: {
                    ar: "مركز الابتكار — منشآت",
                    en: "Monsha'at Innovation Center",
                },
                meta: { ar: "ابتكار حكومي", en: "Government innovation" },
                pos: "center 62%",
            },
        ],
    },
    {
        id: "ventures",
        anchor: "spark",
        period: { ar: "بالتوازي مع الرحلة", en: "Alongside the journey" },
        org: {
            ar: "منتجات ومشاريع مستقلة",
            en: "Independent products & ventures",
        },
        role: {
            ar: "عقلية مؤسس · هندسة منتج",
            en: "Founder mindset · product engineering",
        },
        summary: {
            ar: "منتجات بنيتها بالتوازي مع العمل بدوام كامل: خدمات مصرفية مفتوحة، تجربة اجتماعية، ومنصة SaaS مدعومة بالذكاء الاصطناعي.",
            en: "Products built alongside the full-time roles — open banking, a social experience, and an AI-powered SaaS platform.",
        },
        ratio: 2.1,
        proof: [
            {
                src: __A + "/hero/munaseb.jpg",
                label: { ar: "مناسب", en: "Munaseb" },
                meta: { ar: "خدمات مصرفية مفتوحة", en: "Open banking" },
            },
            {
                src: __A + "/hero/ithnain.jpg",
                label: { ar: "اثنين", en: "Ithnain" },
                meta: { ar: "تطبيق اجتماعي", en: "Social app" },
            },
            {
                src: __A + "/hero/basebox.jpg",
                label: { ar: "BaseBox", en: "BaseBox" },
                meta: {
                    ar: "منصة SaaS بالذكاء الاصطناعي",
                    en: "AI-powered SaaS",
                },
            },
        ],
    },
    {
        id: "film",
        layout: "split",
        year: "2026",
        period: { ar: "2026", en: "2026" },
        org: { ar: "مسرّعة أعمال الأفلام", en: "Film Business Accelerator" },
        role: {
            ar: "لوحة متابعة البيانات · هيئة الأفلام",
            en: "Portfolio dashboard · Saudi Film Commission",
        },
        summary: {
            ar: "حوّلت بيانات دفعة من 20 شركة إلى لوحة قرار تنفيذية: الجاهزية، مراحل الاستثمار، ومؤشر صحة البيانات.",
            en: "Turned the raw data of a 20-company batch into an executive decision dashboard — readiness, investment stages, and a portfolio health index.",
        },
        /* No logo tile here on purpose: the accelerator's mark is a pale wordmark
       that reads as an empty box at 44px, and the proof card already carries
       the brand at a size where it is legible. */
        metrics: [
            {
                value: "20",
                label: { ar: "شركة في الدفعة", en: "companies in batch" },
            },
            {
                value: "64%",
                label: { ar: "متوسط الجاهزية", en: "avg. readiness" },
            },
            { value: "118", label: { ar: "وظيفة مباشرة", en: "direct jobs" } },
        ],
        ratio: 1.68,
        proof: [
            {
                src: __A + "/hero/fba.jpg",
                label: {
                    ar: "لوحة متابعة المسرّعة",
                    en: "Accelerator dashboard",
                },
                meta: { ar: "بيانات خام إلى قرار", en: "Raw data to decision" },
                href: DASHBOARD_URL,
            },
        ],
        link: {
            label: { ar: "افتح اللوحة مباشرة", en: "Open the live dashboard" },
            href: DASHBOARD_URL,
            external: true,
        },
    },
]
var COPY = {
    ar: {
        kicker: "خط الرحلة",
        title: "من أول سطر كود إلى قيادة منتجات رقمية",
        span: "2018 — اليوم",
        years: "‎+9 سنوات",
        arrivalKicker: "الوجهة الحالية",
        arrival: "اليوم",
        arrivalLine: "الرحلة مستمرة، والمحطة القادمة قد تكون مشروعك.",
        arrivalCta: "تواصل معي",
        arrivalCv: "تحميل السيرة الذاتية",
        arrivalStats: [
            ["+9", "سنوات خبرة"],
            ["8", "جهات عملت معها"],
            ["3", "جوائز"],
        ],
        credentialsLabel: "اعتمادات",
        proofLabel: "أعمال داعمة",
        now: "الآن",
        aria: "المسار المهني",
    },
    en: {
        kicker: "Flight path",
        title: "From the first line of code to leading digital products",
        span: "2018 — Today",
        years: "9+ years",
        arrivalKicker: "Arrival",
        arrival: "Today",
        arrivalLine: "The journey continues — the next stop could be yours.",
        arrivalCta: "Get in touch",
        arrivalCv: "Download CV",
        arrivalStats: [
            ["9+", "years of experience"],
            ["8", "organisations"],
            ["3", "awards"],
        ],
        credentialsLabel: "Credentials",
        proofLabel: "Supporting work",
        now: "Now",
        aria: "Career path",
    },
}
var BADGE_ICON = {
    trophy: LuTrophy,
    medal: LuMedal,
    cap: LuGraduationCap,
}
function FlightPathInner({ entries, cv, profile }) {
    const STOPS = useMemo(
        () =>
            entries?.length
                ? entries.map((r, i) => {
                      const base = milestones.find((s) => s.id === r.key)
                      return {
                          ...(base || { layout: "stack", proofs: [] }),
                          id: (base?.id || "new") + "-" + i,
                          year: r.year || base?.year,
                          org: { ar: r.ar || r.en, en: r.en || r.ar },
                          role: {
                              ar: r.roleAr || r.role,
                              en: r.role || r.roleAr,
                          },
                          summary: {
                              ar: r.arText || r.text,
                              en: r.text || r.arText,
                          },
                          proof: r.gallery?.some((p) => p.image?.src)
                              ? r.gallery
                                    .filter((p) => p.image?.src)
                                    .map((p) => ({
                                        src: p.image.src,
                                        label: {
                                            ar: p.ar || r.ar,
                                            en: p.en || r.en,
                                        },
                                    }))
                              : r.art?.src
                                ? [
                                      {
                                          src: r.art.src,
                                          label: {
                                              ar: r.ar || r.en,
                                              en: r.en || r.ar,
                                          },
                                          meta: {
                                              ar: r.roleAr || r.role,
                                              en: r.role || r.roleAr,
                                          },
                                      },
                                  ]
                                : base?.proof,
                          period: base?.period || { ar: r.year, en: r.year },
                      }
                  })
                : milestones,
        [entries]
    )
    const { t, lang } = useLanguage()
    const copy = {
        ...COPY[lang],
        title: lang === "ar" ? profile.headingAr : profile.headingEn,
    }
    const reduced = useSafeReducedMotion()
    const routeRef = useRef(null)
    const listRef = useRef(null)
    const dotsRef = useRef([])
    const [rail, setRail] = useState({ top: 0, height: 0, x: 0 })
    const measure = useCallback(() => {
        const route = routeRef.current
        const dots = dotsRef.current.filter(Boolean)
        if (!route || dots.length < 2) return
        const base = route.getBoundingClientRect()
        const first = dots[0].getBoundingClientRect()
        const last = dots[dots.length - 1].getBoundingClientRect()
        const top = first.top + first.height / 2 - base.top
        const bottom = last.top + last.height / 2 - base.top
        const x = first.left + first.width / 2 - base.left
        setRail((prev) =>
            Math.abs(prev.top - top) < 0.5 &&
            Math.abs(prev.height - (bottom - top)) < 0.5 &&
            Math.abs(prev.x - x) < 0.5
                ? prev
                : { top, height: bottom - top, x }
        )
    }, [])
    useLayoutEffect(() => {
        measure()
        const route = routeRef.current
        if (!route) return
        const ro = new ResizeObserver(measure)
        ro.observe(route)
        let lastW = window.innerWidth
        const onWidth = () => {
            if (window.innerWidth === lastW) return
            lastW = window.innerWidth
            measure()
        }
        window.addEventListener("resize", onWidth)
        return () => {
            ro.disconnect()
            window.removeEventListener("resize", onWidth)
        }
    }, [measure])
    useEffect(() => {
        let cancelled = false
        document.fonts?.ready.then(() => {
            if (!cancelled) measure()
        })
        return () => {
            cancelled = true
        }
    }, [measure])
    const progress = useSpring(0, { stiffness: 320, damping: 32, mass: 0.65 })
    const fillScale = useTransform(progress, [0, 1], [0, 1])
    const planeY = useTransform(progress, [0, 1], [0, rail.height])
    const planeOpacity = useTransform(
        progress,
        [0, 0.015, 0.985, 1],
        [0, 1, 1, 0]
    )
    const [activeIndex, setActiveIndex] = useState(-1)
    const [chipOn, setChipOn] = useState(false)
    const rowsRef = useRef([])
    const rowTops = useRef([])
    const lines = useRef({ line: 0, first: 0 })
    useEffect(() => {
        let frame = 0
        const remeasure = () => {
            rowTops.current = rowsRef.current.map((row) =>
                row
                    ? row.getBoundingClientRect().top + window.scrollY
                    : Number.POSITIVE_INFINITY
            )
            lines.current = {
                line: window.innerHeight * 0.42,
                first: window.innerHeight * 0.94,
            }
        }
        const sync = () => {
            frame = 0
            const top = window.scrollY
            const { line, first } = lines.current
            let next = -1
            rowTops.current.forEach((rowTop, index) => {
                if (rowTop - top <= (index === 0 ? first : line)) next = index
            })
            const dots = dotsRef.current.filter(Boolean)
            if (dots.length > 1) {
                const a = dots[0].getBoundingClientRect(),
                    b = dots[dots.length - 1].getBoundingClientRect()
                const p = Math.max(
                    0,
                    Math.min(
                        1,
                        (window.innerHeight * 0.42 - a.top - a.height / 2) /
                            Math.max(1, b.top - a.top)
                    )
                )
                if (reduced || Math.abs(progress.get() - p) > 0.45)
                    progress.jump(p)
                else progress.set(p)
            }
            setActiveIndex((prev) => (prev === next ? prev : next))
        }
        const relayout = () => {
            remeasure()
            sync()
        }
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(sync)
        }
        relayout()
        window.addEventListener("scroll", onScroll, { passive: true })
        let lastW = window.innerWidth
        const onWidth = () => {
            if (window.innerWidth === lastW) return
            lastW = window.innerWidth
            relayout()
        }
        window.addEventListener("resize", onWidth)
        window.addEventListener("orientationchange", relayout)
        window.addEventListener("load", relayout)
        document.fonts?.ready.then(relayout).catch(() => {})
        const ro = new ResizeObserver(relayout)
        rowsRef.current.forEach((row) => row && ro.observe(row))
        return () => {
            if (frame) cancelAnimationFrame(frame)
            ro.disconnect()
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onWidth)
            window.removeEventListener("orientationchange", relayout)
            window.removeEventListener("load", relayout)
        }
    }, [])
    useEffect(() => {
        const node = routeRef.current
        if (!node) return
        const io = new IntersectionObserver(
            ([entry]) => setChipOn(entry.isIntersecting),
            { rootMargin: "-18% 0px -22% 0px" }
        )
        io.observe(node)
        return () => io.disconnect()
    }, [])
    const shownIndex = Math.min(Math.max(activeIndex, 0), STOPS.length - 1)
    const activeStop = STOPS[shownIndex]
    const pad = (n) => String(n).padStart(2, "0")
    return /* @__PURE__ */ jsxs("section", {
        className: "fp",
        id: "journey",
        "aria-label": copy.aria,
        dir: lang === "ar" ? "rtl" : "ltr",
        children: [
            <Departure copy={copy} lang={lang} />,
            /* @__PURE__ */ jsxs("div", {
                className: "fp-field",
                "aria-hidden": "true",
                children: [
                    /* @__PURE__ */ jsx3("div", { className: "fp-dots" }),
                    /* @__PURE__ */ jsx3("div", { className: "fp-glow" }),
                ],
            }),
            /* @__PURE__ */ jsxs("div", {
                className: "fp-progress",
                "data-on": chipOn ? "1" : "0",
                "aria-hidden": "true",
                children: [
                    /* @__PURE__ */ jsxs("span", {
                        className: "fp-progress-count",
                        children: [
                            /* @__PURE__ */ jsx3("b", {
                                children: pad(shownIndex + 1),
                            }),
                            /* @__PURE__ */ jsx3("i", { children: "/" }),
                            pad(STOPS.length),
                        ],
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        className: "fp-progress-label",
                        children: activeStop.org[lang],
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        className: "fp-progress-track",
                        children: /* @__PURE__ */ jsx3("span", {
                            className: "fp-progress-fill",
                            style: {
                                height: `${((shownIndex + 1) / STOPS.length) * 100}%`,
                            },
                        }),
                    }),
                ],
            }),
            /* @__PURE__ */ jsxs("div", {
                className: "fp-inner",
                children: [
                    /* @__PURE__ */ jsx3(RouteEntry, {
                        railX: rail.x,
                        reduced: Boolean(reduced),
                    }),
                    /* @__PURE__ */ jsxs("div", {
                        className: "fp-route",
                        ref: routeRef,
                        children: [
                            /* @__PURE__ */ jsxs("div", {
                                className: "fp-rail",
                                "aria-hidden": "true",
                                style: {
                                    top: rail.top,
                                    height: rail.height || void 0,
                                },
                                children: [
                                    /* @__PURE__ */ jsx3("span", {
                                        className: "fp-rail-base",
                                    }),
                                    /* @__PURE__ */ jsx3(motion.span, {
                                        className: "fp-rail-fill",
                                        style: reduced
                                            ? { scaleY: 1 }
                                            : { scaleY: fillScale },
                                    }),
                                    !reduced &&
                                        rail.height > 0 &&
                                        /* @__PURE__ */ jsx3(motion.span, {
                                            className: "fp-rail-glow",
                                            style: { y: planeY },
                                        }),
                                    !reduced &&
                                        rail.height > 0 &&
                                        /* @__PURE__ */ jsxs(motion.span, {
                                            className: "fp-plane",
                                            style: {
                                                y: planeY,
                                                opacity: planeOpacity,
                                            },
                                            children: [
                                                /* @__PURE__ */ jsx3("span", {
                                                    className: "fp-plane-wake",
                                                }),
                                                /* @__PURE__ */ <Airframe />,
                                            ],
                                        }),
                                ],
                            }),
                            /* @__PURE__ */ jsxs(motion.header, {
                                className: "fp-open",
                                initial: { opacity: 0, y: 10 },
                                whileInView: { opacity: 1, y: 0 },
                                viewport: { once: true, amount: 0.6 },
                                transition: { duration: 0.5, ease: EASE },
                                children: [
                                    /* @__PURE__ */ jsxs("span", {
                                        className: "fp-open-kicker",
                                        children: [
                                            /* @__PURE__ */ jsx3(PlaneGlyph, {
                                                size: 11,
                                            }),
                                            copy.kicker,
                                            /* @__PURE__ */ jsx3("i", {
                                                "aria-hidden": "true",
                                                children: "·",
                                            }),
                                            copy.span,
                                            /* @__PURE__ */ jsx3("i", {
                                                "aria-hidden": "true",
                                                children: "·",
                                            }),
                                            copy.years,
                                        ],
                                    }),
                                    /* @__PURE__ */ jsx3("h2", {
                                        className: "fp-open-title",
                                        children: copy.title,
                                    }),
                                ],
                            }),

                            /* @__PURE__ */ jsx3("ol", {
                                className: "fp-list",
                                ref: listRef,
                                children: STOPS.map((stop, index) =>
                                    /* @__PURE__ */ jsx3(
                                        StopRow,
                                        {
                                            stop,
                                            lang,
                                            copy,
                                            reduced: Boolean(reduced),
                                            t,
                                            state:
                                                index === activeIndex
                                                    ? "active"
                                                    : index < activeIndex
                                                      ? "past"
                                                      : "future",
                                            revealed: index <= activeIndex + 1,
                                            registerRow: (node) => {
                                                rowsRef.current[index] = node
                                            },
                                            registerDot: (node) => {
                                                dotsRef.current[index] = node
                                            },
                                        },
                                        stop.id
                                    )
                                ),
                            }),
                            <ArrivalTerminal
                                profile={profile}
                                cv={cv}
                                lang={lang}
                                reduced={reduced}
                                copy={copy}
                            />,
                            <style key="pass27">
                                {
                                    "\n\n.terminal13 .align14 .ticket15 h2#ruhTitle{font-family:var(--folio27)!important;font-size:clamp(25px,4vw,48px);font-weight:800}\n.terminal13 .align14 .ticket15 .gates13{gap:12px;padding-top:18px}\n.terminal13 .align14 .ticket15 .gates13 a{position:relative;grid-template-columns:minmax(0,1fr) 42px;gap:2px 10px;mask:radial-gradient(circle at 0 50%,transparent 5px,black 6px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 5px,black 6px) right/51% 100% no-repeat;background:linear-gradient(112deg,#173b90,#166bdf);border-radius:8px;padding:11px 15px 11px 18px;box-shadow:none}\n.terminal13 .align14 .ticket15 .gates13 a+a{background:linear-gradient(112deg,#122037,#263f5e);color:white}\n.terminal13 .align14 .ticket15 .gates13 a :is(svg,.exit13){border-inline-start:1px dashed #ffffff8f;padding-inline-start:12px;width:36px;height:34px;box-sizing:border-box;display:grid;place-items:center;font-size:22px}\n.terminal13 .align14 .ticket15 .gates13 small{font-size:11px;font-weight:600;color:white;opacity:.9}\n.terminal13 .align14 .ticket15 .gates13 a:hover{transform:translateY(-3px) rotate(-1deg);filter:brightness(1.18)}\n@media(max-width:600px){.terminal13 .align14 .ticket15 .gates13{gap:6px}.terminal13 .align14 .ticket15 .gates13 a{grid-template-columns:1fr 22px;gap:1px 3px;padding:9px 10px;font-size:11px}.terminal13 .align14 .ticket15 .gates13 a :is(svg,.exit13){width:22px;padding-inline-start:4px;font-size:16px}.terminal13 .align14 .ticket15 .gates13 small{font-size:9px}}\n"
                                }
                            </style>,
                        ],
                    }),
                ],
            }),
            /* @__PURE__ */ jsx3("style", { children: STYLES }),
        ],
    })
}
var ROW = {
    hidden: {},
    shown: { transition: { staggerChildren: 0.025, delayChildren: 0 } },
}
var RISE = {
    hidden: { opacity: 0, y: 18 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.33, ease: EASE } },
}
var POP = {
    hidden: { opacity: 0, scale: 0.6 },
    shown: {
        opacity: 1,
        scale: 1,
        transition: { type: "spring", stiffness: 320, damping: 20 },
    },
}
function ArrivalTerminal({ lang, copy, reduced, cv, profile }) {
    const ar = lang === "ar"
    const root = useRef(null),
        path = useRef(null),
        jet = useRef(null),
        line = useRef(null)
    const [arrived, park] = useState(reduced),
        [busy, loading] = useState(false)
    const [status, setStatus] = useState("")
    const file = cv || __A + "/Turki-Almalki-CV.pdf"

    useLayoutEffect(() => {
        const el = root.current
        const folders = el.parentElement.querySelectorAll(".folderOpen")
        const folder = folders[folders.length - 1]
        if (!folder) return
        const track = el.querySelector(".align14")
        const sync = () => {
            const box = el.getBoundingClientRect(),
                f = folder.getBoundingClientRect()
            if (!box.width || !f.width) return
            const scale = box.width / el.offsetWidth
            const width = Math.min(el.clientWidth, folder.offsetWidth)
            const left = Math.max(
                0,
                Math.min(
                    el.clientWidth - width,
                    (f.left + f.width / 2 - box.left) / scale - width / 2
                )
            )
            track.style.width = width + "px"
            track.style.marginLeft = left + "px"
            track.style.marginRight = "auto"
        }
        sync()
        const observer = new ResizeObserver(sync)
        observer.observe(el)
        observer.observe(folder)
        return () => observer.disconnect()
    }, [lang])
    const route = "M -60 67 H347 C417 67 450 108 450 170 V171"
    useLayoutEffect(() => {
        const n = root.current,
            w = n.ownerDocument.defaultView,
            p = path.current,
            L = p.getTotalLength()
        let frame = 0,
            last = 0,
            value = 0,
            target = 0,
            stamped = false
        const place = (t) => {
            const u = 1 - Math.pow(1 - t, 1.45),
                at = u * L,
                q = p.getPointAtLength(at),
                a = p.getPointAtLength(Math.max(0, at - 3)),
                b = p.getPointAtLength(Math.min(L, at + 3))
            const angle =
                (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90
            jet.current.setAttribute(
                "transform",
                "translate(" +
                    q.x +
                    " " +
                    q.y +
                    ") rotate(" +
                    (t === 1 ? 0 : angle) +
                    ")"
            )
            line.current.style.strokeDashoffset = String(1 - u)
        }
        let tear = 0,
            landedAt = 0
        const stub = n.querySelector(".stub15")
        const apron = n.querySelector(".apron13"),
            ticket = n.querySelector(".ticket15")
        const tick = (time) => {
            frame = 0
            const h = w.innerHeight,
                r = apron.getBoundingClientRect(),
                top = ticket.getBoundingClientRect().top
            const dt = last ? Math.min(42, time - last) : 16
            last = time
            const end = Math.max(0, h * 0.64 - r.height - 16)
            target = Math.min(
                1,
                Math.max(0, (h * 0.93 - r.top) / Math.max(1, h * 0.93 - end))
            )
            const diff = target - value
            value += diff * (1 - Math.exp(-dt / 54))
            if (Math.abs(target - value) < 0.001) value = target
            place(value)
            if (!stamped && value > 0.993 && top <= h * 0.57) {
                stamped = true
                park(true)
            }
            if (stamped && top > h * 0.65) {
                stamped = false
                park(false)
            }

            if (!stamped) landedAt = 0
            else if (!landedAt) landedAt = time
            const goal =
                stamped && time - landedAt > 310
                    ? Math.min(1, Math.max(0, (h * 0.32 - top) / (h * 0.22)))
                    : 0
            tear += (goal - tear) * (1 - Math.exp(-dt / 52))
            if (Math.abs(goal - tear) < 0.001) tear = goal
            const t = tear * tear * (3 - 2 * tear)
            stub.style.transform =
                "translate3d(" +
                -22 * t * t +
                "%," +
                32 * t * t +
                "%,0) rotate(" +
                -10 * t +
                "deg)"
            stub.style.opacity = String(Math.min(1, (1 - t) * 3))
            if (
                value !== target ||
                goal !== tear ||
                (stamped && time - landedAt <= 310)
            )
                frame = w.requestAnimationFrame(tick)
        }
        if (reduced) {
            place(1)
            park(true)
            return
        }
        const schedule = () => {
            if (!frame) frame = w.requestAnimationFrame(tick)
        }
        place(0)
        park(false)
        schedule()
        w.addEventListener("scroll", schedule, { passive: true })
        w.addEventListener("resize", schedule)
        return () => {
            w.removeEventListener("scroll", schedule)
            w.removeEventListener("resize", schedule)
            w.cancelAnimationFrame(frame)
        }
    }, [reduced])
    async function download(e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        if (busy) return
        const doc = e.currentTarget.ownerDocument
        loading(true)
        setStatus("")
        try {
            const res = await fetch(file)
            if (!res.ok) throw Error()
            const blob = await res.blob()
            if ((await blob.slice(0, 5).text()) !== "%PDF-") throw Error()
            const url = URL.createObjectURL(blob),
                a = doc.createElement("a")
            a.href = url
            a.download = "Turki-Almalki-CV.pdf"
            doc.body.appendChild(a)
            a.click()
            a.remove()
            setStatus("ready")
            setTimeout(() => URL.revokeObjectURL(url), 60000)
        } catch {
            setStatus("failed")
        } finally {
            loading(false)
        }
    }
    return (
        <section
            className="terminal13"
            ref={root}
            data-parked={arrived ? "yes" : "no"}
            aria-labelledby="ruhTitle"
        >
            <div className="align14">
                <style>
                    {
                        "\n.terminal13 .jet26{filter:drop-shadow(2px 5px 3px #06132780)}\n.terminal13 .approach26{transform:scaleX(-1)}\n.terminal13 .align14 .ticket15{filter:drop-shadow(0 16px 24px #06143124)}\n.terminal13 .align14 .ticket15 .stub15{background:linear-gradient(165deg,#387aff,#1046c3 68%,#103896);border-radius:20px 0 0 20px}\n.terminal13 .align14 .ticket15 .stub15 div{filter:brightness(0) invert(1);opacity:.94;width:50%}\n.terminal13 .align14 .ticket15 .stub15 b{font:700 15px system-ui;letter-spacing:.04em}\n.terminal13 .align14 .ticket15 .pass15{background:linear-gradient(115deg,#fff,#f0f6ff);border-radius:0 20px 20px 0}\n.terminal13 .align14 .pass15:before{opacity:.63}\n.terminal13 .align14 .ticket15 .seal15{color:#1752bd;margin-inline-end:3%;outline:1px dashed currentColor}\n.terminal13 .align14 .ticket15 .gates13 a{border-radius:13px;background:linear-gradient(110deg,#1750d2,#286aee);box-shadow:0 4px 10px #1b4eae16}\n.terminal13 .align14 .ticket15 .gates13 a+a{background:#fff;box-shadow:inset 0 0 0 1px #d1def2}\n.terminal13 .align14 .ticket15 .gates13 a:is(:hover,:focus-visible){background:#0d295e;color:white}\n.terminal13 .align14 .ticket15 .gates13 small{letter-spacing:.05em}\n.terminal13 .align14 .ticket15 [dir=rtl] small{letter-spacing:0}\n.terminal13 .align14 .ticket15 .gates13 strong{font-weight:650}\n@media(max-width:710px){.terminal13 .align14 .field13{width:154%}.terminal13 .align14 .ticket15 .stub15 b{font-size:11px}.terminal13 .align14 .ticket15 .gates13 a{padding:9px 7px}}\n"
                    }
                </style>
                <div
                    className={ar ? "apron13 approach26" : "apron13"}
                    dir="ltr"
                    aria-hidden="true"
                >
                    <div className="field13">
                        <svg viewBox="0 0 900 260" fill="none">
                            <path
                                d="M0 67H347 C417 67 450 108 450 170 V213"
                                stroke="currentColor"
                                strokeOpacity=".055"
                                strokeWidth="84"
                                strokeLinecap="round"
                            />
                            <path
                                d="M0 26H347 C440 26 491 88 491 170V209 M0 108H347 C393 108 409 131 409 170V209"
                                stroke="currentColor"
                                opacity=".18"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M0 26H347 C440 26 491 88 491 170V209 M0 108H347 C393 108 409 131 409 170V209"
                                stroke="#79bafc"
                                strokeWidth="3.3"
                                strokeDasharray=".1 22"
                                strokeLinecap="round"
                                className="lamp15"
                            />
                            <path
                                d="M0 67H347 C417 67 450 108 450 170V217"
                                stroke="currentColor"
                                opacity=".27"
                                strokeWidth="2"
                                strokeDasharray="11 11"
                            />
                            <path d={route} ref={path} stroke="transparent" />
                            <path
                                d={route}
                                ref={line}
                                pathLength="1"
                                strokeDasharray="1"
                                stroke="#e8ae45"
                                strokeWidth="2.8"
                                strokeLinecap="round"
                            />
                            <path
                                d="M426 220h48"
                                stroke="#e8ae45"
                                strokeWidth="4"
                            />
                            <path
                                d="M450 225v35"
                                stroke="currentColor"
                                opacity=".4"
                                strokeDasharray="3 6"
                                strokeWidth="2"
                            />
                            <defs>
                                <linearGradient id="skin26">
                                    <stop stopColor="#88a2bd" />
                                    <stop offset=".29" stopColor="#f5fbff" />
                                    <stop offset=".48" stopColor="white" />
                                    <stop offset=".82" stopColor="#d4e1ed" />
                                    <stop offset="1" stopColor="#778da9" />
                                </linearGradient>
                                <linearGradient id="wing26" x2="0" y2="1">
                                    <stop stopColor="#839bb9" />
                                    <stop offset=".22" stopColor="#cedcef" />
                                    <stop offset=".85" stopColor="#fbfdff" />
                                    <stop offset="1" stopColor="#aac3db" />
                                </linearGradient>
                            </defs>
                            <g ref={jet} className="jet26">
                                {[-1, 1].map((s) => (
                                    <g key={s} transform={"scale(" + s + " 1)"}>
                                        <rect
                                            x="16"
                                            y="-6"
                                            width="9"
                                            height="17"
                                            rx="3"
                                            fill="url(#skin26)"
                                        />
                                        <path
                                            d="M16 8h9v3h-9z"
                                            fill="#2058bb"
                                        />
                                        <path
                                            d="M4 15L48 -13 51 -19 46 -17 6 -3Z"
                                            fill="url(#wing26)"
                                        />
                                        <path
                                            d="M9 -1L46 -15M20 -5L21 -1M32 -10L33 -7"
                                            stroke="#627fa9"
                                            strokeWidth=".6"
                                        />
                                        <path
                                            d="M45 -14L51 -20 49 -14 45 -11Z"
                                            fill="#307fff"
                                        />
                                        <path
                                            d="M2 -30L20 -43V-46L2 -41Z"
                                            fill="url(#wing26)"
                                        />
                                        <circle
                                            cx="49"
                                            cy="-15"
                                            r="1.3"
                                            fill={s > 0 ? "#ff5952" : "#41efad"}
                                        />
                                    </g>
                                ))}
                                <path
                                    d="M0 50Q-7 46 -7 32V-12Q-7 -26 0 -48Q7 -26 7 -12V32Q7 46 0 50"
                                    fill="url(#skin26)"
                                />
                                <path
                                    d="M-5 39Q0 44 5 39L4 42Q0 46 -4 42Z"
                                    fill="#142945"
                                />
                                <path
                                    d="M-5 -23L0 -51 5 -23 0 -30Z"
                                    fill="#1553cd"
                                />
                                <path
                                    d="M0 -48V-20"
                                    stroke="#85cfff"
                                    strokeWidth="1.5"
                                />
                            </g>
                        </svg>
                    </div>
                </div>
                <div className="ticket15">
                    <div className="stub15" aria-hidden="true">
                        <b dir="ltr">{profile.passCode}</b>
                        <div />
                    </div>
                    <div className="pass15" dir={ar ? "rtl" : "ltr"}>
                        <div className="dest15">
                            <div>
                                <small>
                                    {ar ? "أعمل حاليًا لدى" : "Currently at"}
                                </small>
                                <h2 id="ruhTitle">
                                    {ar ? profile.companyAr : profile.companyEn}
                                </h2>
                                <div className="passenger16">
                                    <small>
                                        {ar ? "المسافر" : "Passenger"}
                                    </small>
                                    {ar ? profile.passAr : profile.passEn}
                                </div>
                            </div>
                            <div className="seal15" aria-hidden={!arrived}>
                                <span dir="ltr">★ {profile.passCode} ★</span>
                                <b>{ar ? "تم الوصول" : "ARRIVED"}</b>
                                <span>{ar ? "اليوم" : "TODAY"}</span>
                            </div>
                        </div>
                        <nav
                            className="gates13"
                            aria-label={ar ? "بوابات الوصول" : "Arrival gates"}
                        >
                            {[2, 3].map((g) => (
                                <a
                                    key={g}
                                    href={g === 2 ? file : "#contact-footer"}
                                    download={
                                        g === 2
                                            ? "Turki-Almalki-CV.pdf"
                                            : undefined
                                    }
                                    onClick={(e) => {
                                        if (g === 2) {
                                            trackEvent("cv_download", { lang })
                                            download(e)
                                        } else {
                                            trackEvent("contact_cta_click", {
                                                lang,
                                                location: "arrival",
                                            })
                                            const target =
                                                e.currentTarget.ownerDocument.getElementById(
                                                    "contact-footer"
                                                )
                                            if (target) {
                                                e.preventDefault()
                                                target.tabIndex = -1
                                                target.focus({
                                                    preventScroll: true,
                                                })
                                                target.scrollIntoView({
                                                    behavior: reduced
                                                        ? "instant"
                                                        : "smooth",
                                                })
                                            }
                                        }
                                    }}
                                >
                                    <small>
                                        {ar ? "بوابة" : "GATE"} 0{g}
                                    </small>
                                    <strong>
                                        {g === 2
                                            ? busy
                                                ? ar
                                                    ? "جارٍ التحميل…"
                                                    : "Downloading…"
                                                : ar
                                                  ? "تحميل السيرة"
                                                  : "Download CV"
                                            : ar
                                              ? "تواصل معي"
                                              : "Contact me"}
                                    </strong>
                                    {g === 2 ? (
                                        <FiDownload size={22} />
                                    ) : (
                                        <span className="exit13">
                                            {ar ? "↙" : "↘"}
                                        </span>
                                    )}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>
                <div role="status" className="pdfHelp">
                    {status && (
                        <>
                            {status === "ready"
                                ? ar
                                    ? "تم تجهيز ملف PDF"
                                    : "PDF ready"
                                : ar
                                  ? "تعذّر التنزيل التلقائي"
                                  : "Automatic download unavailable"}{" "}
                            ·{" "}
                            <a
                                href={
                                    cv ||
                                    "https://github.com/Turkialmalki/portfolio/blob/main/public/Turki-Almalki-CV.pdf"
                                }
                                target="_blank"
                                rel="noreferrer"
                            >
                                {ar ? "فتح السيرة الذاتية" : "Open CV"} ↗
                            </a>
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}

function StopRow({
    stop,
    lang,
    copy,
    reduced,
    t,
    state,
    revealed,
    registerRow,
    registerDot,
}) {
    const [expanded, setExpanded] = useState(true)
    const AnchorIcon = stop.anchor === "trophy" ? LuTrophy : LuSparkles
    const layout = stop.layout ?? "stack"
    const outward = lang === "ar" ? -26 : 26
    return /* @__PURE__ */ jsxs(motion.li, {
        ref: registerRow,
        className: "fp-stop",
        "data-expanded": String(expanded),
        "data-state": state,
        "data-kind": stop.year ? "role" : "interlude",
        "data-layout": layout,
        variants: ROW,
        initial: "hidden",
        animate: revealed || reduced ? "shown" : "hidden",
        children: [
            /* @__PURE__ */ jsx3(motion.span, {
                className: "fp-year",
                "aria-hidden": "true",
                variants: RISE,
                children:
                    stop.year ?? /* @__PURE__ */ jsx3(AnchorIcon, { size: 17 }),
            }),
            /* @__PURE__ */ jsx3("span", {
                className: "fp-node",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsx3(motion.span, {
                    ref: registerDot,
                    className: "fp-dot",
                    variants: POP,
                    children: /* @__PURE__ */ jsx3("span", {
                        className: "fp-dot-core",
                    }),
                }),
            }),
            /* @__PURE__ */ jsxs("div", {
                className: "fp-body",
                children: [
                    /* @__PURE__ */ <FlightFolder
                        stop={stop}
                        lang={lang}
                        details={jsxs("div", {
                            className: "fp-copy",
                            children: [
                                /* @__PURE__ */ jsxs(motion.div, {
                                    className: "fp-org-row",
                                    variants: RISE,
                                    children: [
                                        stop.logo &&
                                            /* @__PURE__ */ jsx3("span", {
                                                className: "fp-logo",
                                                "data-fit":
                                                    stop.logoFit ?? "contain",
                                                children: /* @__PURE__ */ jsx3(
                                                    next_image_default,
                                                    {
                                                        src: stop.logo,
                                                        alt: "",
                                                        fill: true,
                                                        sizes: "48px",
                                                    }
                                                ),
                                            }),
                                        /* @__PURE__ */ jsxs("h3", {
                                            className: "fp-org",
                                            children: [
                                                stop.org[lang],
                                                stop.current &&
                                                    /* @__PURE__ */ jsx3("em", {
                                                        className: "fp-now",
                                                        children: copy.now,
                                                    }),
                                            ],
                                        }),
                                    ],
                                }),
                                /* @__PURE__ */ jsx3(motion.p, {
                                    className: "fp-role",
                                    variants: RISE,
                                    children: stop.role[lang],
                                }),
                                /* @__PURE__ */ jsx3(motion.p, {
                                    className: "fp-period",
                                    variants: RISE,
                                    children: stop.period[lang],
                                }),
                                /* @__PURE__ */ jsx3(motion.p, {
                                    className: "fp-summary",
                                    variants: RISE,
                                    children: stop.summary[lang],
                                }),

                                stop.metrics &&
                                    /* @__PURE__ */ jsx3(motion.div, {
                                        className: "fp-metrics",
                                        variants: ROW,
                                        children: stop.metrics.map((metric) =>
                                            /* @__PURE__ */ jsx3(
                                                motion.div,
                                                {
                                                    variants: RISE,
                                                    className: "fp-metric-slot",
                                                    children:
                                                        /* @__PURE__ */ jsx3(
                                                            MetricCounter,
                                                            {
                                                                metric,
                                                                lang,
                                                                reduced,
                                                            }
                                                        ),
                                                },
                                                metric.value + metric.label.en
                                            )
                                        ),
                                    }),
                                stop.badges &&
                                    /* @__PURE__ */ jsx3(motion.ul, {
                                        className: "fp-badges",
                                        variants: ROW,
                                        children: stop.badges.map((badge) => {
                                            const Icon = BADGE_ICON[badge.icon]
                                            return /* @__PURE__ */ jsxs(
                                                motion.li,
                                                {
                                                    className: "fp-badge",
                                                    variants: POP,
                                                    children: [
                                                        /* @__PURE__ */ jsx3(
                                                            Icon,
                                                            {
                                                                size: 13,
                                                            }
                                                        ),
                                                        badge.text[lang],
                                                    ],
                                                },
                                                badge.text.en
                                            )
                                        }),
                                    }),
                                stop.highlights &&
                                    /* @__PURE__ */ jsx3(motion.ul, {
                                        className: "fp-highlights",
                                        variants: ROW,
                                        children: stop.highlights.map((item) =>
                                            /* @__PURE__ */ jsx3(
                                                motion.li,
                                                {
                                                    variants: RISE,
                                                    children: item[lang],
                                                },
                                                item.en
                                            )
                                        ),
                                    }),
                                stop.tags &&
                                    /* @__PURE__ */ jsx3(motion.ul, {
                                        className: "fp-tags",
                                        variants: ROW,
                                        children: stop.tags.map((tag) => {
                                            const text =
                                                typeof tag === "string"
                                                    ? tag
                                                    : tag[lang]
                                            return /* @__PURE__ */ jsx3(
                                                motion.li,
                                                {
                                                    variants: POP,
                                                    children: text,
                                                },
                                                typeof tag === "string"
                                                    ? tag
                                                    : tag.en
                                            )
                                        }),
                                    }),
                                stop.credentials &&
                                    /* @__PURE__ */ jsxs(motion.div, {
                                        className: "fp-credentials",
                                        variants: RISE,
                                        children: [
                                            /* @__PURE__ */ jsx3("span", {
                                                className: "fp-cred-label",
                                                children: copy.credentialsLabel,
                                            }),
                                            /* @__PURE__ */ jsxs(motion.div, {
                                                className: "fp-cred-row",
                                                variants: ROW,
                                                children: [
                                                    /* @__PURE__ */ jsx3(
                                                        CredentialChip,
                                                        {
                                                            index: 0,
                                                            href: "https://play.google.com/store/apps/details?id=sme.bc.monshaat&hl=ar",
                                                            title: t.hero
                                                                .monshaatTitle,
                                                            body: t.hero
                                                                .monshaatBody,
                                                            tag: t.hero
                                                                .monshaatTag,
                                                            medallion:
                                                                /* @__PURE__ */ jsx3(
                                                                    "span",
                                                                    {
                                                                        className:
                                                                            "fp-cred-logo",
                                                                        children:
                                                                            /* @__PURE__ */ jsx3(
                                                                                next_image_default,
                                                                                {
                                                                                    src:
                                                                                        __A +
                                                                                        "/monshaat.jpg",
                                                                                    alt: "",
                                                                                    fill: true,
                                                                                    sizes: "42px",
                                                                                }
                                                                            ),
                                                                    }
                                                                ),
                                                        }
                                                    ),
                                                    /* @__PURE__ */ jsx3(
                                                        CredentialChip,
                                                        {
                                                            index: 1,
                                                            href: "https://learn.ihashplus.com/teacher",
                                                            title: t.hero
                                                                .ihashTitle,
                                                            body: t.hero
                                                                .ihashBody,
                                                            tag: t.hero
                                                                .ihashTag,
                                                            medallion:
                                                                /* @__PURE__ */ jsx3(
                                                                    "span",
                                                                    {
                                                                        className:
                                                                            "fp-cred-logo fp-cred-logo-mark",
                                                                        children:
                                                                            /* @__PURE__ */ jsx3(
                                                                                LuGraduationCap,
                                                                                {
                                                                                    size: 18,
                                                                                }
                                                                            ),
                                                                    }
                                                                ),
                                                        }
                                                    ),
                                                ],
                                            }),
                                        ],
                                    }),
                                stop.link &&
                                    (stop.link.external
                                        ? /* @__PURE__ */ jsxs(motion.a, {
                                              className: "fp-link",
                                              variants: RISE,
                                              href: stop.link.href,
                                              target: "_blank",
                                              rel: "noopener noreferrer",
                                              onClick: () =>
                                                  trackEvent(
                                                      "flight_path_link_click",
                                                      { stop: stop.id }
                                                  ),
                                              children: [
                                                  stop.link.label[lang],
                                                  /* @__PURE__ */ jsx3(
                                                      LinkArrow,
                                                      {}
                                                  ),
                                              ],
                                          })
                                        : /* @__PURE__ */ jsx3(motion.div, {
                                              variants: RISE,
                                              className: "fp-link-slot",
                                              children: /* @__PURE__ */ jsxs(
                                                  next_link_default,
                                                  {
                                                      className: "fp-link",
                                                      href: stop.link.href,
                                                      onClick: () =>
                                                          trackEvent(
                                                              "flight_path_link_click",
                                                              { stop: stop.id }
                                                          ),
                                                      children: [
                                                          stop.link.label[lang],
                                                          /* @__PURE__ */ jsx3(
                                                              LinkArrow,
                                                              {}
                                                          ),
                                                      ],
                                                  }
                                              ),
                                          })),
                            ],
                        })}
                    />,
                ],
            }),
        ],
    })
}
function proofVariants(outward, clip) {
    return {
        hidden: {
            opacity: 0,
            x: clip ? 0 : -outward,
            y: clip ? 18 : 10,
            scale: 0.97,
        },
        shown: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: { duration: 0.33, ease: EASE },
        },
    }
}
var CLIP_IN = {
    hidden: { clipPath: "inset(0 0 100% 0)", scale: 1.08 },
    shown: {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        transition: { duration: 0.33, ease: EASE },
    },
}
function ProofCard({ proof, lang, index, outward, clip = false }) {
    const body = /* @__PURE__ */ jsxs(Fragment, {
        children: [
            /* @__PURE__ */ jsxs("span", {
                className: "fp-proof-frame",
                children: [
                    /* @__PURE__ */ jsx3(motion.span, {
                        className: "fp-proof-img",
                        variants: clip ? CLIP_IN : void 0,
                        children: /* @__PURE__ */ jsx3(next_image_default, {
                            src: proof.src,
                            alt: `${proof.label[lang]} — ${proof.meta[lang]}`,
                            fill: true,
                            sizes: "(max-width: 760px) 88vw, (max-width: 1080px) 44vw, 340px",
                            style: proof.pos
                                ? { objectPosition: proof.pos }
                                : void 0,
                        }),
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        className: "fp-proof-sheen",
                        "aria-hidden": "true",
                    }),
                ],
            }),
            /* @__PURE__ */ jsxs("span", {
                className: "fp-proof-copy",
                children: [
                    /* @__PURE__ */ jsx3("strong", {
                        children: proof.label[lang],
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        children: proof.meta[lang],
                    }),
                ],
            }),
        ],
    })
    return /* @__PURE__ */ jsx3(motion.div, {
        className: "fp-proof",
        variants: proofVariants(outward, clip),
        transition: { delay: Math.min(index * 0.08, 0.24) },
        children: proof.href
            ? /* @__PURE__ */ jsx3("a", {
                  className: "fp-proof-inner",
                  href: proof.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: body,
              })
            : /* @__PURE__ */ jsx3("div", {
                  className: "fp-proof-inner",
                  children: body,
              }),
    })
}
function parseMetric(value) {
    const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/)
    if (!match) return null
    const numeric = Number(match[2].replace(/,/g, ""))
    if (!Number.isFinite(numeric)) return null
    return {
        prefix: match[1],
        target: numeric,
        suffix: match[3],
        grouped: match[2].includes(","),
    }
}
function MetricCounter({ metric, lang, reduced }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, amount: 0.6 })
    const parsed = useMemo(() => parseMetric(metric.value), [metric.value])
    return /* @__PURE__ */ jsxs("div", {
        className: "fp-metric",
        ref,
        children: [
            /* @__PURE__ */ jsx3(CountUp, {
                parsed,
                final: metric.value,
                run: inView && !reduced && Boolean(parsed),
            }),
            /* @__PURE__ */ jsx3("span", {
                className: "fp-metric-label",
                children: metric.label[lang],
            }),
        ],
    })
}
function CountUp({ parsed, final, run }) {
    const [shown, setShown] = useState(final)
    useEffect(() => {
        if (!run || !parsed) return
        let frame = 0
        const start = performance.now()
        const duration = 950
        const tick = (now) => {
            const ratio = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - ratio, 3)
            const current = Math.round(parsed.target * eased)
            setShown(
                `${parsed.prefix}${parsed.grouped ? current.toLocaleString("en-US") : current}${parsed.suffix}`
            )
            if (ratio < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [run, parsed])
    return /* @__PURE__ */ jsxs(Fragment, {
        children: [
            /* @__PURE__ */ jsx3("b", {
                "aria-hidden": "true",
                children: shown,
            }),
            /* @__PURE__ */ jsx3("span", {
                className: "fp-sr",
                children: final,
            }),
        ],
    })
}
function CredentialChip({ index, href, title, body, tag, medallion }) {
    return /* @__PURE__ */ jsxs(motion.a, {
        href,
        target: "_blank",
        rel: "noopener noreferrer",
        className: `fp-cred fp-cred-${index + 1}`,
        variants: RISE,
        transition: { delay: index * 0.07 },
        onClick: () => trackEvent("credential_card_click", { href }),
        children: [
            /* @__PURE__ */ jsx3("span", {
                className: "fp-cred-medallion",
                children: medallion,
            }),
            /* @__PURE__ */ jsxs("span", {
                className: "fp-cred-copy",
                children: [
                    /* @__PURE__ */ jsxs("strong", {
                        children: [
                            title,
                            /* @__PURE__ */ jsx3(LuBadgeCheck, {
                                size: 13,
                                "aria-hidden": "true",
                            }),
                        ],
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        className: "fp-cred-tag",
                        children: tag,
                    }),
                    /* @__PURE__ */ jsx3("span", {
                        className: "fp-cred-body",
                        children: body,
                    }),
                ],
            }),
        ],
    })
}
function RouteEntry({ railX, reduced }) {
    const ref = useRef(null)
    const [width, setWidth] = useState(0)
    const [entryX, setEntryX] = useState(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.98", "end 0.55"],
    })
    const draw = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 30,
        mass: 0.3,
    })
    useLayoutEffect(() => {
        const node = ref.current
        if (!node) return
        const sync = () => {
            const box = node.getBoundingClientRect()
            setWidth(box.width)
            const published = parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue(
                    "--hero-rail-x"
                )
            )
            setEntryX(Number.isFinite(published) ? published - box.left : null)
        }
        let frame = 0
        let stable = 0
        let seen = ""
        const deadline = performance.now() + 2500
        const step = () => {
            const before = seen
            sync()
            seen = getComputedStyle(document.documentElement).getPropertyValue(
                "--hero-rail-x"
            )
            stable = seen && seen === before ? stable + 1 : 0
            frame =
                stable >= 3 || performance.now() > deadline
                    ? 0
                    : requestAnimationFrame(step)
        }
        frame = requestAnimationFrame(step)
        const ro = new ResizeObserver(sync)
        ro.observe(node)
        window.addEventListener("resize", sync)
        return () => {
            if (frame) cancelAnimationFrame(frame)
            ro.disconnect()
            window.removeEventListener("resize", sync)
        }
    }, [])
    const height = 76
    const startX = entryX ?? width / 2
    const endX = railX || startX
    const ready = width > 0 && railX > 0
    return /* @__PURE__ */ jsx3("div", {
        className: "fp-entry",
        ref,
        "aria-hidden": "true",
        children:
            ready &&
            /* @__PURE__ */ jsxs("svg", {
                width,
                height,
                viewBox: `0 0 ${width} ${height}`,
                fill: "none",
                children: [
                    /* @__PURE__ */ jsx3("defs", {
                        children: /* @__PURE__ */ jsxs("linearGradient", {
                            id: "fp-entry-grad",
                            x1: "0",
                            y1: "0",
                            x2: "0",
                            y2: "1",
                            children: [
                                /* @__PURE__ */ jsx3("stop", {
                                    offset: "0%",
                                    stopColor: "var(--fp-line)",
                                    stopOpacity: "0",
                                }),
                                /* @__PURE__ */ jsx3("stop", {
                                    offset: "45%",
                                    stopColor: "var(--fp-line)",
                                    stopOpacity: "1",
                                }),
                                /* @__PURE__ */ jsx3("stop", {
                                    offset: "100%",
                                    stopColor: "var(--fp-line)",
                                    stopOpacity: "1",
                                }),
                            ],
                        }),
                    }),
                    /* @__PURE__ */ jsx3("path", {
                        d: `M ${startX} 0 C ${startX} ${height * 0.55}, ${endX} ${height * 0.45}, ${endX} ${height}`,
                        stroke: "url(#fp-entry-grad)",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                    }),
                    !reduced &&
                        /* @__PURE__ */ jsx3(motion.path, {
                            d: `M ${startX} 0 C ${startX} ${height * 0.55}, ${endX} ${height * 0.45}, ${endX} ${height}`,
                            stroke: "var(--fp-accent)",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            style: { pathLength: draw, opacity: 0.9 },
                        }),
                ],
            }),
    })
}
function LinkArrow() {
    return /* @__PURE__ */ jsx3("svg", {
        className: "fp-link-arrow",
        width: "15",
        height: "10",
        viewBox: "0 0 15 10",
        fill: "none",
        "aria-hidden": "true",
        focusable: "false",
        children: /* @__PURE__ */ jsx3("path", {
            d: "M1 5h12M9.4 1.2 13.2 5l-3.8 3.8",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
        }),
    })
}
function Airframe({ large = false }) {
    const ref = useRef(null)
    useEffect(() => {
        const c = ref.current,
            w = c.ownerDocument.defaultView
        const gl = c.getContext("webgl", {
            alpha: true,
            antialias: true,
            preserveDrawingBuffer: true,
        })
        if (!gl) return
        const verts = []
        const white = [0.9, 0.945, 1],
            blue = [0.025, 0.18, 0.64],
            navy = [0.012, 0.048, 0.14],
            metal = [0.48, 0.61, 0.78],
            ice = [0.21, 0.83, 0.97]
        function tri(a, b, c, col) {
            const u = b.map((v, i) => v - a[i]),
                v = c.map((v, i) => v - a[i])
            const n = [
                u[1] * v[2] - u[2] * v[1],
                u[2] * v[0] - u[0] * v[2],
                u[0] * v[1] - u[1] * v[0],
            ]
            const l = Math.hypot(...n) || 1
            for (const p of [a, b, c])
                verts.push(...p, ...n.map((x) => x / l), ...col)
        }
        function quad(a, b, c, d, col) {
            tri(a, b, c, col)
            tri(a, c, d, col)
        }
        function hull(x, z, rings, segments = 40) {
            for (let i = 1; i < rings.length; i++)
                for (let j = 0; j < segments; j++) {
                    const pt = (k, t) => {
                        const [y, r, , h = 0] = rings[k],
                            a = (t * 2 * Math.PI) / segments
                        return [x + r * Math.sin(a), y, z + h + r * Math.cos(a)]
                    }
                    quad(
                        pt(i - 1, j),
                        pt(i - 1, j + 1),
                        pt(i, j + 1),
                        pt(i, j),
                        rings[i][2] || white
                    )
                }
        }
        function foil(rows) {
            for (let k = 1; k < rows.length; k++) {
                const point = (i, t) => {
                    const [x, y, len, z, depth] = rows[i],
                        a = (t * Math.PI) / 10
                    return [
                        x,
                        y + (len * (1 - Math.cos(a))) / 2,
                        z + depth * Math.sin(a),
                    ]
                }
                for (let j = 0; j < 20; j++)
                    quad(
                        point(k - 1, j),
                        point(k, j),
                        point(k, j + 1),
                        point(k - 1, j + 1),
                        rows[k][5] || (j === 9 ? metal : white)
                    )
            }
        }
        for (const s of [-1, 1]) {
            foil([
                [s * 4, -29, 49, 0, 3],
                [s * 25, -16, 33, 1, 2.3],
                [s * 62, 12, 18, 5, 1.35],
                [s * 96, 36, 9, 11, 0.7],
                [s * 102, 42, 6, 16, 0.48, blue],
                [s * 105, 49, 1, 23, 0.2, ice],
            ])
            foil([
                [s * 2, 72, 21, 5, 1.5],
                [s * 34, 91, 8, 9, 0.6, blue],
                [s * 39, 96, 3, 10, 0.2, ice],
            ])
            for (let k = 0; k < 3; k++) {
                const x = 37 + 18 * k,
                    y = 18 + 7 * k
                hull(
                    x * s,
                    k * 2,
                    [
                        [y - 8, 0],
                        [y, 1.65, metal],
                        [y + 5, 0, metal],
                    ],
                    10
                )
            }
            hull(
                s * 38,
                -4,
                [
                    [-22, 0],
                    [-22, 6, navy],
                    [-21, 7, metal],
                    [-19, 7.7, white],
                    [-17, 8, metal],
                    [-14, 8, blue],
                    [-11, 8, ice],
                    [2, 7.5, blue],
                    [5, 6, navy],
                    [9, 3, metal],
                    [10, 0, navy],
                ],
                24
            )
            hull(
                s * 39,
                3,
                [
                    [-17, 0],
                    [-11, 1, white],
                    [3, 2, metal],
                    [13, 0, white],
                ],
                12
            )
        }
        hull(
            0,
            3,
            [
                [-112, 0],
                [-111, 2],
                [-109, 4.5],
                [-105, 6.6],
                [-100, 8.5],
                [-93, 9.6],
                [-83, 10.5],
                [38, 10.5],
                [55, 9.9],
                [64, 9, white, 1],
                [70, 8.4, blue, 2],
                [76, 7.3, ice, 3],
                [90, 5, blue, 5],
                [102, 2, blue, 6],
                [105, 0, metal, 6],
            ],
            56
        )
        for (const s of [-1, 1]) {
            for (let k = 0; k < 33; k++) {
                const y = -83 + k * 4.05
                if (k === 2 || k === 17 || k === 31) continue
                hull(
                    s * 9.24,
                    8.1,
                    [
                        [y - 0.8, 0],
                        [y, 0.74, navy],
                        [y + 0.8, 0, navy],
                    ],
                    7
                )
            }
            for (let i = 0; i < 5; i++) {
                const x = i * 1.45,
                    pt = (r, b) => [
                        s * r,
                        -103 + r * 0.64 + b,
                        3 +
                            Math.sqrt(
                                Math.max(
                                    0,
                                    (7.8 + r * 0.19 + b * 0.15) ** 2 - r * r
                                )
                            ) +
                            0.48,
                    ]
                quad(
                    pt(x, 0),
                    pt(x + 1.37, 0),
                    pt(x + 1.37, 3.2),
                    pt(x, 3.2),
                    navy
                )
            }
        }
        const fin = [
            [0, 51, 13],
            [0, 90, 40],
            [0, 100, 40],
            [0, 96, 11],
        ]
        for (const s of [-1, 1]) {
            const base = [s * 2, 78, 17]
            for (let j = 0; j < 4; j++)
                tri(base, fin[j], fin[(j + 1) % 4], j === 1 ? ice : blue)
        }
        const program = gl.createProgram()
        function shader(type, code) {
            const sh = gl.createShader(type)
            gl.shaderSource(sh, code)
            gl.compileShader(sh)
            gl.attachShader(program, sh)
            gl.deleteShader(sh)
        }
        shader(
            gl.VERTEX_SHADER,
            "attribute vec3 p,n,c;uniform float roll;varying vec3 N,C;void main(){float a=cos(roll),b=sin(roll);mat3 r=mat3(a,0.,b,0.,1.,0.,-b,0.,a);vec3 q=r*p;N=r*n;C=c;gl_Position=vec4(q.xy/119.,-q.z/170.,1.-q.z*.0015);}"
        )
        shader(
            gl.FRAGMENT_SHADER,
            "precision mediump float;varying vec3 N,C;void main(){vec3 n=normalize(N);if(n.z<0.)n=-n;vec3 l=normalize(vec3(-.72,.36,.87));float d=max(0.,dot(n,l));float h=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),34.);gl_FragColor=vec4(C*(vec3(.42,.51,.64)+d*.58)+h*.26,1.);}"
        )
        gl.linkProgram(program)
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
        gl.useProgram(program)
        const buf = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buf)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
        ;["p", "n", "c"].forEach((s, i) => {
            const a = gl.getAttribLocation(program, s)
            gl.enableVertexAttribArray(a)
            gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, 12 * i)
        })
        gl.enable(gl.DEPTH_TEST)
        const roll = gl.getUniformLocation(program, "roll"),
            media = w.matchMedia("(prefers-reduced-motion: reduce)")
        let raf = 0
        function draw() {
            raf = 0
            const y = c.getBoundingClientRect().top
            if (y < -c.height || y > w.innerHeight + c.height) return
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
            gl.uniform1f(
                roll,
                media.matches
                    ? 0.23
                    : large
                      ? 0.42 * Math.sin((y / w.innerHeight) * 4)
                      : 0.24 * Math.sin(w.scrollY / 220)
            )
            gl.drawArrays(gl.TRIANGLES, 0, verts.length / 9)
            c.style.opacity = "1"
        }
        const schedule = () => {
            if (!raf) raf = w.requestAnimationFrame(draw)
        }
        draw()
        w.addEventListener("scroll", schedule, { passive: true })
        w.addEventListener("resize", schedule)
        return () => {
            w.removeEventListener("scroll", schedule)
            w.removeEventListener("resize", schedule)
            w.cancelAnimationFrame(raf)
            gl.deleteBuffer(buf)
            gl.deleteProgram(program)
        }
    }, [])
    return (
        <span className="airframe7" aria-hidden="true">
            <PlaneGlyph size="100%" />
            <canvas
                ref={ref}
                width={large ? 840 : 180}
                height={large ? 840 : 180}
            />
        </span>
    )
}

function PlaneGlyph({ size = 36 }) {
    const id = React.useId().replace(/:/g, "")
    const paint = (n) => "url(#" + id + n + ")"
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 240 248"
            aria-hidden="true"
            style={{ overflow: "visible" }}
        >
            <defs>
                <linearGradient id={id + "shell"}>
                    <stop stopColor="#637ca7" />
                    <stop offset=".13" stopColor="#c1d4e8" />
                    <stop offset=".35" stopColor="#fff" />
                    <stop offset=".58" stopColor="#f3f9ff" />
                    <stop offset=".84" stopColor="#b5cae2" />
                    <stop offset="1" stopColor="#49628b" />
                </linearGradient>
                <linearGradient id={id + "wing"} x1="0" y1="0" x2="0.4" y2="1">
                    <stop stopColor="#5e789b" />
                    <stop offset=".45" stopColor="#c5d9f0" />
                    <stop offset=".78" stopColor="white" />
                    <stop offset="1" stopColor="#91aac7" />
                </linearGradient>
                <linearGradient id={id + "blue"}>
                    <stop stopColor="#17287d" />
                    <stop offset=".48" stopColor="#338fff" />
                    <stop offset="1" stopColor="#12378a" />
                </linearGradient>
            </defs>
            {[false, true].map((m) => (
                <g
                    key={String(m)}
                    transform={m ? "translate(240 0) scale(-1 1)" : ""}
                >
                    <path fill={paint("blue")} d="M119 30 80 12l-3 5 41 32Z" />
                    <path
                        fill={paint("wing")}
                        stroke="#b5c8de"
                        d="M118 105 86 104 7 67Q4 68 6 76L109 158Z"
                    />
                    <path
                        fill="none"
                        stroke="#8397b9"
                        strokeWidth=".9"
                        d="m14 74 88 49m-22-12 0-9m-30-8 0-7"
                    />
                    <path
                        fill={paint("blue")}
                        d="M15 72 5 57q-5 9 2 20l10 7Z"
                    />
                    <rect
                        x="65"
                        y="113"
                        width="16"
                        height="32"
                        rx="6"
                        fill={paint("shell")}
                    />
                    <path d="M65 137h16v7q-8 5-16 0Z" fill={paint("blue")} />
                    <path
                        d="M66 144q7 3 14 0"
                        stroke="#11214e"
                        strokeWidth="2"
                    />
                </g>
            ))}
            <path
                d="M120 7Q106 48 106 88v106q0 33 14 46 14-13 14-46V88q0-40-14-81"
                fill={paint("shell")}
                stroke="#b4cbe1"
            />
            <path d="M110 216q10 8 20 0l-2 6q-8 7-16 0Z" fill="#10264b" />
            <path d="M120 219v7" stroke="#c8def3" strokeWidth="1.3" />
            <path d="M120 0q-10 26 0 61 10-35 0-61" fill={paint("blue")} />
            {[109, 131].map((x) => (
                <path
                    key={x}
                    d={"M" + x + " 79v119"}
                    stroke="#537198"
                    strokeWidth="1.8"
                    strokeDasharray="2 4"
                />
            ))}
        </svg>
    )
}
// ---- DEPARTURE START ----
/*
  Departure — the cover that opens the timeline.

  Everything here is scroll-linked through motion values and only ever writes
  `transform` and `opacity`, so the browser composites it on the GPU instead of
  repainting. No CSS variables per frame, no animated filters or radii.
*/
const DP_EASE = [0.16, 1, 0.3, 1]

function DepartureJet() {
    return (
        <svg viewBox="-110 -90 220 180" aria-hidden>
            <defs>
                <linearGradient id="dpj-body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset=".5" stopColor="#f3f6fb" />
                    <stop offset="1" stopColor="#c6d1e2" />
                </linearGradient>
                <linearGradient id="dpj-wing" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#d5deeb" />
                </linearGradient>
                <linearGradient id="dpj-blue" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#1530b8" />
                    <stop offset="1" stopColor="#2c6bff" />
                </linearGradient>
            </defs>
            {/* engines sit under the wings, so they go first */}
            {[-1, 1].map((s) => (
                <g key={s}>
                    <rect
                        x="-9"
                        y={s * 36 - 5.5}
                        width="30"
                        height="11"
                        rx="5.5"
                        fill="url(#dpj-blue)"
                    />
                    <rect
                        x="17"
                        y={s * 36 - 4}
                        width="4"
                        height="8"
                        rx="2"
                        fill="#8fdcff"
                    />
                </g>
            ))}
            {/* wings */}
            {[-1, 1].map((s) => (
                <g key={s}>
                    <path
                        d={`M18 ${s * 6} L-30 ${s * 84} L-42 ${s * 84} L-22 ${s * 6} Z`}
                        fill="url(#dpj-wing)"
                    />
                    <path
                        d={`M18 ${s * 6} L-30 ${s * 84}`}
                        stroke="#ffffff"
                        strokeWidth="1.4"
                    />
                    <path
                        d={`M-30 ${s * 84} L-42 ${s * 84} L-43 ${s * 87} L-31 ${s * 87} Z`}
                        fill="url(#dpj-blue)"
                    />
                </g>
            ))}
            {/* tailplane */}
            {[-1, 1].map((s) => (
                <path
                    key={s}
                    d={`M-64 ${s * 4} L-84 ${s * 30} L-92 ${s * 30} L-86 ${s * 4} Z`}
                    fill="url(#dpj-blue)"
                />
            ))}
            {/* fuselage */}
            <path
                d="M96 0C96-6 88-9 76-9L-70-8C-86-7-98-3-101 0-98 3-86 7-70 8L76 9C88 9 96 6 96 0Z"
                fill="url(#dpj-body)"
            />
            <path
                d="M82-4L-64-4"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity=".9"
            />
            {/* fin, seen from above */}
            <path
                d="M-54-1.6L-99-2.8Q-102 0-99 2.8L-54 1.6Z"
                fill="url(#dpj-blue)"
            />
            {/* cockpit glass */}
            <path
                d="M83-5Q90-3.4 91.5 0 90 3.4 83 5 85.5 0 83-5Z"
                fill="#0d1a3a"
            />
        </svg>
    )
}

function DepartureJetShadow() {
    return (
        <svg viewBox="-110 -90 220 180" aria-hidden>
            <g fill="#06163d">
                <path d="M18-6L-30-84L-42-84L-22-6ZM18 6L-30 84L-42 84L-22 6Z" />
                <path d="M-64-4L-84-30L-92-30L-86-4ZM-64 4L-84 30L-92 30L-86 4Z" />
                <path d="M96 0C96-6 88-9 76-9L-70-8C-86-7-98-3-101 0-98 3-86 7-70 8L76 9C88 9 96 6 96 0Z" />
            </g>
        </svg>
    )
}

function Departure({ copy, lang }) {
    const ref = useRef(null)
    const heightRef = useRef(0)
    const inflightRef = useRef(false)
    const reduced = useSafeReducedMotion()
    const still = !!reduced || !!(globalThis as any).__tmCanvas
    const shown = useInView(ref, { once: true, amount: 0.3 })
    const reveal = still || shown

    // 0 when the cover's top meets the bottom of the screen, 1 when its bottom leaves the top.
    const { scrollYProgress: p } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    })
    const fly = useTransform(p, [0.2, 0.9], [0, 1], { clamp: true })
    const f = useSpring(fly, {
        stiffness: 120,
        damping: 24,
        mass: 0.5,
        restDelta: 0.0005,
    })
    const fixed = useMotionValue(0.5)
    const t = still ? fixed : f

    const jet = {
        x: useTransform(t, [0, 0.5, 1], ["-72vw", "-6vw", "74vw"]),
        y: useTransform(t, [0, 0.5, 1], ["40vh", "4vh", "-50vh"]),
        rotate: useTransform(t, [0, 0.5, 1], [-9, -19, -31]),
        scale: useTransform(t, [0, 0.5, 1], [0.78, 1.04, 0.9]),
    }
    const shadow = {
        x: useTransform(t, [0, 0.5, 1], ["-69vw", "-3vw", "77vw"]),
        y: useTransform(t, [0, 0.5, 1], ["45vh", "10vh", "-43vh"]),
        rotate: jet.rotate,
        scale: useTransform(t, [0, 0.5, 1], [0.74, 0.98, 0.86]),
    }
    const trail = useTransform(t, [0.04, 0.55], [0, 1], { clamp: true })

    // The opening: the sky arrives as a tilted, rounded card and opens out to
    // full screen as it reaches the top — the zoom-out reveal.
    const arriveRaw = useTransform(p, [0, 0.5], [0, 1], { clamp: true })
    const arrive = useSpring(arriveRaw, {
        stiffness: 140,
        damping: 26,
        mass: 0.5,
        restDelta: 0.0005,
    })
    const a = still ? fixed : arrive
    const page = {
        scale: useTransform(a, (v) => 0.82 + 0.18 * (still ? 1 : v)),
        rotateX: useTransform(a, (v) => (1 - (still ? 1 : v)) * 8),
        y: useTransform(a, (v) => `${(1 - (still ? 1 : v)) * -7}svh`),
        transformPerspective: 1500,
        originY: 0,
    }
    const titleY = useTransform([a, p], ([v, q]: number[]) => {
        const arriving = (1 - (still ? 1 : v)) * 65
        const leaving = q > 0.45 ? ((q - 0.45) / 0.55) * -90 : 0
        return arriving + leaving
    })
    // Rounded corners without repainting: four corner caps that shrink away.
    const corner = useTransform(a, (v) => 1 - (still ? 1 : v))
    const titleScale = useTransform(a, (v) => 1.12 - 0.12 * (still ? 1 : v))
    const titleOpacity = useTransform([a, p], ([v, q]: number[]) => {
        const inOp = 0.35 + 0.65 * (still ? 1 : v)
        const outOp = q < 0.6 ? 1 : Math.max(0, 1 - (q - 0.6) / 0.32)
        return inOp * outOp
    })
    const farY = useTransform(p, [0, 1], [40, -60])
    const nearY = useTransform(p, [0, 1], [140, -220])

    // Hand-off from the hero: it eases back as the sky slides over it, and the
    // top bar's window appears once the flight is under way.
    useEffect(() => {
        const node = ref.current
        if (!node) return
        const measure = () => (heightRef.current = node.offsetHeight)
        measure()
        window.addEventListener("resize", measure)
        return () => {
            window.removeEventListener("resize", measure)
            document.body.removeAttribute("data-inflight")
            const hero = document.querySelector(
                ".folio-stage"
            ) as HTMLElement | null
            if (hero)
                for (const k of ["scale", "opacity", "translate"])
                    hero.style.removeProperty(k)
        }
    }, [])

    const handOff = (progress: number) => {
        const h = window.innerHeight
        const top = h - progress * (h + heightRef.current)
        const inflight = top <= 64
        if (inflight !== inflightRef.current) {
            inflightRef.current = inflight
            document.body.toggleAttribute("data-inflight", inflight)
        }
        const hero = document.querySelector(
            ".folio-stage"
        ) as HTMLElement | null
        if (!hero) return
        if (still || top >= h || top <= 0) {
            hero.style.removeProperty("scale")
            hero.style.removeProperty("opacity")
            hero.style.removeProperty("translate")
            return
        }
        const a = Math.min(1, Math.max(0, 1 - top / h))
        const v = a * a * (3 - 2 * a)
        hero.style.scale = String(1 - v * 0.1)
        hero.style.opacity = String(1 - 0.7 * v)
        hero.style.translate = `0 ${(v * h * 0.12).toFixed(1)}px`
    }
    useMotionValueEvent(p, "change", handOff)
    useEffect(() => handOff(p.get()), [])

    const words = String(copy.title).split(" ")
    const ar = lang === "ar"

    return (
        <header className="dp" ref={ref}>
            <style>{DEPARTURE_CSS}</style>
            <motion.div className="dp-page" style={still ? undefined : page}>
                {!still &&
                    ["tl", "tr", "bl", "br"].map((c) => (
                        <motion.i
                            key={c}
                            className={"dp-corner dp-" + c}
                            style={{ scale: corner }}
                            aria-hidden
                        />
                    ))}
                <div className="dp-sky" aria-hidden>
                    <i className="dp-stars" />
                    <motion.div
                        className="dp-clouds dp-far"
                        style={still ? undefined : { y: farY }}
                    >
                        <i style={{ left: "-6%", top: "58%", width: "46%" }} />
                        <i style={{ left: "58%", top: "64%", width: "52%" }} />
                        <i style={{ left: "24%", top: "78%", width: "60%" }} />
                    </motion.div>
                </div>

                <motion.div
                    className="dp-title"
                    style={
                        still
                            ? undefined
                            : {
                                  y: titleY,
                                  scale: titleScale,
                                  opacity: titleOpacity,
                              }
                    }
                >
                    <motion.p
                        className="dp-kicker"
                        initial={false}
                        animate={
                            reveal
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 12 }
                        }
                        transition={{ duration: 0.7, ease: DP_EASE }}
                    >
                        <span>{copy.kicker}</span>
                        <i aria-hidden>/</i>
                        <span>{copy.span}</span>
                    </motion.p>
                    <h2>
                        {words.map((w, i) => (
                            <React.Fragment key={i}>
                                <span className="dp-mask">
                                    <motion.span
                                        className="dp-word"
                                        initial={false}
                                        animate={
                                            reveal ? { y: "0%" } : { y: "112%" }
                                        }
                                        transition={{
                                            duration: 0.95,
                                            delay: 0.08 + i * 0.055,
                                            ease: DP_EASE,
                                        }}
                                    >
                                        {w}
                                    </motion.span>
                                </span>
                                {i < words.length - 1 ? " " : null}
                            </React.Fragment>
                        ))}
                    </h2>
                </motion.div>

                <div
                    className={"dp-flight" + (ar ? " dp-mirror" : "")}
                    aria-hidden
                >
                    <motion.div
                        className="dp-plane dp-plane-shadow"
                        style={shadow}
                    >
                        <DepartureJetShadow />
                    </motion.div>
                    <motion.div className="dp-plane" style={jet}>
                        <motion.i
                            className="dp-trail dp-trail-a"
                            style={{ scaleX: trail }}
                        />
                        <motion.i
                            className="dp-trail dp-trail-b"
                            style={{ scaleX: trail }}
                        />
                        <DepartureJet />
                    </motion.div>
                </div>

                <motion.div
                    className="dp-clouds dp-near"
                    style={still ? undefined : { y: nearY }}
                    aria-hidden
                >
                    <i style={{ left: "-12%", top: "70%", width: "58%" }} />
                    <i style={{ left: "62%", top: "76%", width: "56%" }} />
                </motion.div>

                <div className="dp-foot">
                    <span>{ar ? "بداية الرحلة" : "Departure"}</span>
                    <span className="dp-arrow" aria-hidden>
                        <svg width="18" height="18" viewBox="0 0 18 18">
                            <path
                                d="M9 3v12M4 10l5 5 5-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>
                </div>
            </motion.div>
        </header>
    )
}

const DEPARTURE_CSS = `
.dp{position:relative;z-index:2;height:clamp(560px,100svh,1000px);color:#fff;-webkit-font-smoothing:antialiased}
.dp-page{position:absolute;inset:0;overflow:hidden;isolation:isolate;will-change:transform;
  box-shadow:0 40px 90px -40px rgba(10,30,80,.45)}
.dp-corner{position:absolute;z-index:9;width:64px;height:64px;pointer-events:none;will-change:transform;
  --c:var(--bg-primary,#fff)}
.dp-tl{top:0;left:0;transform-origin:0 0;background:radial-gradient(circle at 100% 100%,transparent 63px,var(--c) 64px)}
.dp-tr{top:0;right:0;transform-origin:100% 0;background:radial-gradient(circle at 0 100%,transparent 63px,var(--c) 64px)}
.dp-bl{bottom:0;left:0;transform-origin:0 100%;background:radial-gradient(circle at 100% 0,transparent 63px,var(--c) 64px)}
.dp-br{bottom:0;right:0;transform-origin:100% 100%;background:radial-gradient(circle at 0 0,transparent 63px,var(--c) 64px)}
.dp-sky{position:absolute;inset:0;z-index:-1;
  background:
    radial-gradient(60% 45% at 50% 108%,rgba(255,255,255,.85),transparent 70%),
    radial-gradient(40% 35% at 96% 92%,rgba(255,255,255,.6),transparent 70%),
    linear-gradient(176deg,#0f3c8c 0%,#2f74df 42%,#8cc4ff 78%,#eef6ff 100%)}
[data-theme=dark] .dp-sky{
  background:
    radial-gradient(70% 50% at 50% 112%,rgba(120,150,220,.45),transparent 70%),
    linear-gradient(180deg,#050915 0%,#0b1631 45%,#24407a 85%,#3d5f9c 100%)}
.dp-stars{position:absolute;inset:0 0 35%;opacity:0;transition:opacity .6s ease;
  background-image:
    radial-gradient(1.2px 1.2px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 28% 42%,#fff,transparent),
    radial-gradient(1.4px 1.4px at 46% 12%,#fff,transparent),radial-gradient(1px 1px at 63% 33%,#fff,transparent),
    radial-gradient(1.2px 1.2px at 79% 16%,#fff,transparent),radial-gradient(1px 1px at 91% 46%,#fff,transparent),
    radial-gradient(1px 1px at 6% 52%,#fff,transparent),radial-gradient(1.3px 1.3px at 37% 64%,#fff,transparent),
    radial-gradient(1px 1px at 71% 58%,#fff,transparent),radial-gradient(1.2px 1.2px at 55% 48%,#fff,transparent);
  background-size:520px 420px;animation:dp-twinkle 5s ease-in-out infinite}
[data-theme=dark] .dp-stars{opacity:.85}
@keyframes dp-twinkle{50%{opacity:.45}}

.dp-clouds{position:absolute;inset:0;pointer-events:none;will-change:transform}
.dp-clouds i{position:absolute;display:block;aspect-ratio:3/1;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,255,.92),rgba(255,255,255,.55) 45%,rgba(255,255,255,0))}
.dp-far i{opacity:.55}
.dp-near{z-index:3}
[data-theme=dark] .dp-clouds i{background:radial-gradient(closest-side,rgba(160,185,240,.22),rgba(160,185,240,.08) 50%,rgba(160,185,240,0))}

.dp-title{position:absolute;z-index:2;top:13%;left:5%;width:90%;text-align:center;will-change:transform,opacity}
.dp-kicker{display:inline-flex;align-items:center;gap:14px;margin:0;font-size:clamp(13px,1.3vw,17px);font-weight:600;
  letter-spacing:.01em;color:rgba(255,255,255,.88)}
.dp-kicker i{font-style:normal;opacity:.5}
.dp-title h2{margin:18px auto 0;max-width:20ch;font-size:clamp(36px,min(6.2vw,9svh),112px);font-weight:800;
  line-height:1.06;letter-spacing:-.045em;text-wrap:balance;text-shadow:0 1px 0 rgba(0,0,0,.04)}
[dir=rtl] .dp-title h2{line-height:1.3;letter-spacing:0;max-width:22ch}
.dp-mask{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .02em .12em;margin-bottom:-.12em}
.dp-word{display:inline-block;will-change:transform}

.dp-flight{position:absolute;inset:0;z-index:2;pointer-events:none}
.dp-mirror{transform:scaleX(-1)}
.dp-plane{--w:clamp(210px,28vw,390px);position:absolute;left:50%;top:62%;width:var(--w);aspect-ratio:220/180;
  margin:calc(var(--w)*-.409) 0 0 calc(var(--w)/-2);will-change:transform}
.dp-plane svg{position:relative;display:block;width:100%;height:100%}
.dp-plane-shadow{opacity:.22;filter:blur(7px)}
[data-theme=dark] .dp-plane-shadow{opacity:.35}
.dp-trail{position:absolute;right:54%;width:300%;height:2px;margin-top:-1px;border-radius:2px;transform-origin:100% 50%;
  background:linear-gradient(270deg,rgba(255,255,255,.95),rgba(255,255,255,.55) 25%,rgba(255,255,255,0));
  box-shadow:0 0 0 2px rgba(255,255,255,.08)}
.dp-trail-a{top:30%}.dp-trail-b{top:70%}

.dp-foot{position:absolute;z-index:4;bottom:5%;inset-inline:6%;display:flex;align-items:center;justify-content:space-between;
  font-size:14px;font-weight:600;color:#0f2f5f}
[data-theme=dark] .dp-foot{color:rgba(255,255,255,.85)}
.dp-arrow{display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:50%;
  border:1px solid currentColor;opacity:.75;animation:dp-bob 2.2s cubic-bezier(.45,0,.55,1) infinite}
@keyframes dp-bob{50%{transform:translateY(6px)}}

@media (max-width:750px){
  .dp-plane{--w:min(64vw,36svh);top:66%}
  .dp-title{top:12%}
  .dp-title h2{font-size:clamp(32px,9vw,56px)}
  .dp-trail{width:220%}
}
@media (prefers-reduced-motion:reduce){.dp-stars,.dp-arrow{animation:none}}
`
// ---- DEPARTURE END ----
function FlightFolder({ stop, lang, details }) {
    const ar = lang === "ar",
        items = stop.proof || [],
        dialog = useRef(null),
        [at, setAt] = useState(0),
        start = useRef(null)
    const pos = Math.min(at, items.length - 1),
        pic = items[pos],
        title = stop.org[lang]
    if (!pic) return details
    const step = (d) => setAt((p) => (p + d + items.length) % items.length)
    return (
        <div className="flightFile">
            <button
                className="folderOpen"
                type="button"
                aria-haspopup="dialog"
                aria-label={(ar ? "فتح قصة " : "Open story for ") + title}
                onClick={() => {
                    setAt(0)
                    dialog.current.showModal()
                    dialog.current.scrollTop = 0
                }}
            >
                <span className="pocketBack" />
                {items.slice(0, 3).map((p, i) => (
                    <span
                        className="flightPrint"
                        key={i}
                        style={{
                            "--s": i - (Math.min(items.length, 3) - 1) / 2,
                        }}
                    >
                        <img
                            src={p.src}
                            alt=""
                            loading="lazy"
                            style={{ objectPosition: p.pos || "center" }}
                        />
                    </span>
                ))}
                <span className="pocketFront">
                    <span>
                        <b>{title}</b>
                        <small>{stop.role[lang]}</small>
                    </span>
                    <i>{ar ? "↖" : "↗"}</i>
                </span>
            </button>
            <dialog
                ref={dialog}
                aria-label={title}
                onClick={(e) => {
                    if (e.target === dialog.current) dialog.current.close()
                }}
                onKeyDown={(e) => {
                    e.stopPropagation()
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.preventDefault()
                        step((e.key === "ArrowRight" ? 1 : -1) * (ar ? -1 : 1))
                    }
                }}
            >
                <div className="fileInside">
                    <header>
                        <strong>{title}</strong>
                        <button
                            type="button"
                            aria-label={ar ? "إغلاق" : "Close"}
                            onClick={() => dialog.current.close()}
                        >
                            ×
                        </button>
                    </header>
                    <img
                        className="fileFull"
                        key={pic.src}
                        src={pic.src}
                        alt={pic.label?.[lang] || title}
                        onTouchStart={(e) => (start.current = e.touches[0])}
                        onTouchEnd={(e) => {
                            const a = start.current,
                                t = e.changedTouches[0]
                            if (
                                a &&
                                Math.abs(t.clientX - a.clientX) >
                                    Math.max(
                                        36,
                                        Math.abs(t.clientY - a.clientY)
                                    )
                            )
                                step(
                                    (t.clientX < a.clientX ? 1 : -1) *
                                        (ar ? -1 : 1)
                                )
                        }}
                    />
                    <div className="fileBar">
                        <span aria-live="polite">
                            {pic.label?.[lang]}　{pic.meta?.[lang]}{" "}
                            {pic.href && (
                                <a
                                    href={pic.href}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    ↗
                                </a>
                            )}
                        </span>
                        <small dir="ltr">
                            {pos + 1} / {items.length}
                        </small>
                    </div>
                    {items.length > 1 && (
                        <nav>
                            {items.map((p, i) => (
                                <button
                                    type="button"
                                    key={i}
                                    aria-pressed={pos === i}
                                    onClick={() => setAt(i)}
                                >
                                    <img
                                        src={p.src}
                                        alt={p.label?.[lang] || String(i + 1)}
                                    />
                                </button>
                            ))}
                        </nav>
                    )}
                    {details}
                </div>
            </dialog>
        </div>
    )
}

var STYLES = `
  .fp {
    --fp-year-w: clamp(66px, 7vw, 96px);
    --fp-node-w: 36px;
    --fp-gap: clamp(14px, 1.7vw, 24px);
    --fp-line: rgba(0,0,0,.10);
    --fp-accent: #1e8fff;
    --fp-accent-soft: rgba(30,143,255,.14);
    --fp-card: rgba(255,255,255,.74);
    --fp-card-border: rgba(0,0,0,.075);
    --fp-card-shadow: 0 18px 40px rgba(15,23,42,.09), 0 2px 8px rgba(15,23,42,.05);
    --fp-dot-color: rgba(0,0,0,.075);
    position: relative;
    width: 100%;
    max-width: 100vw;
    overflow-x: clip;
    padding: 0 0 clamp(80px, 9vw, 132px);
    background: var(--bg-primary, #fff);
    color: var(--text-primary, #0d0e12);
  }

  [data-theme="dark"] .fp {
    --fp-line: rgba(255,255,255,.12);
    --fp-accent: #46a7ff;
    --fp-accent-soft: rgba(70,167,255,.18);
    --fp-card: rgba(24,27,33,.66);
    --fp-card-border: rgba(255,255,255,.09);
    --fp-card-shadow: 0 20px 46px rgba(0,0,0,.44), 0 2px 8px rgba(0,0,0,.3);
    --fp-dot-color: rgba(255,255,255,.06);
  }

  .fp-field { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }

  .fp-dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle, var(--fp-dot-color) 1px, transparent 1.55px);
    background-size: 27px 27px;
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, transparent 34%, transparent 72%, #000 100%);
    mask-image: linear-gradient(to bottom, #000 0%, transparent 34%, transparent 72%, #000 100%);
  }

  .fp-glow {
    position: absolute;
    inset-inline-start: -8%;
    top: 18%;
    width: 46vw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #55a9ff;
    filter: blur(130px);
    opacity: .07;
  }

  .fp-inner {
    position: relative;
    width: min(1080px, calc(100% - 36px));
    margin: 0 auto;
  }

  /* ── entry curve ─────────────────────────────────────── */

  .fp-entry { position: relative; width: 100%; height: 46px; }
  .fp-entry svg { display: block; overflow: visible; }

  /* ── the route's own label ───────────────────────────── */

  /* Aligned to the copy column, so it reads as the first thing written
     alongside the rail rather than as a section that has to be got past. */
  .fp-open {
    margin-inline-start: calc(var(--fp-year-w) + var(--fp-gap) + var(--fp-node-w) + var(--fp-gap));
    margin-bottom: clamp(14px, 1.8vw, 22px);
    max-width: 62ch;
  }

  
.fp-jumps{display:flex;gap:8px;flex-wrap:wrap;margin:22px 0 38px;margin-inline-start:calc(var(--fp-year-w) + var(--fp-node-w) + 2 * var(--fp-gap))}
.fp-jumps button{border:1px solid var(--border-subtle);border-radius:44px;color:var(--text-primary);background:var(--bg-card);font:inherit;font-weight:600;font-size:14px;padding:9px 15px;min-height:44px;cursor:pointer}
.fp-jumps button:is(:hover,[aria-current=step]){background:var(--text-primary);color:var(--bg-primary)}
.fp-jumps button:focus-visible{outline:3px solid #568df3;outline-offset:3px}
.fp-stop .fp-proof-frame{max-height:244px}
.fp-stop .fp-body{border-radius:22px}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.fp-stop .fp-body{transition:box-shadow .28s,background-color .28s}.fp-stop .fp-body:hover{background:var(--bg-card);box-shadow:0 0 0 12px var(--bg-card),0 15px 46px #0b1b340c}.fp-jumps button{transition:background .2s,color .2s}}
@media(max-width:760px){.fp-jumps{margin:15px 0 30px;flex-wrap:nowrap;overflow:auto;scrollbar-width:thin;padding:6px}.fp-jumps button{flex:none}.fp-stop .fp-proof-frame{max-height:180px}}

.fp-toggle{display:inline-flex;align-items:center;gap:10px;min-height:44px;cursor:pointer;background:none;border:none;color:var(--text-primary);font:inherit;font-weight:650;font-size:14px;margin-top:6px;padding:0 3px}
.fp-toggle span{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--fp-accent-soft);font-size:18px}
.fp-toggle:hover span{background:var(--text-primary);color:var(--bg-primary)}
.fp-toggle:focus-visible{outline:3px solid #4e89f8}
.fp-stop[data-expanded=false] :is(.fp-proofs,.fp-credentials,.fp-metrics,.fp-tags){display:none!important}
.fp-stop[data-expanded=false] .fp-body{display:block!important;max-width:780px;border-bottom:1px solid var(--border-subtle);padding-bottom:14px}
.fp-stop[data-expanded=false] .fp-summary{max-width:68ch}
.fp-stop[data-expanded=false]{padding-bottom:20px}
@media(max-width:760px){.fp-stop[data-expanded=false] .fp-summary{display:none}.fp-stop[data-expanded=false] .fp-body{padding-bottom:8px}}
@media(prefers-reduced-motion:no-preference){.fp-toggle span{transition:background .2s,color .2s}.fp-stop[data-expanded=true] .fp-proofs{animation:fpDetails .32s ease-out}@keyframes fpDetails{from{opacity:.2;translate:0 8px}}}
.fp-open-kicker {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    color: var(--text-muted, #888);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .02em;
  }

  .fp-open-kicker svg { color: var(--fp-accent); }
  .fp-open-kicker i { color: var(--fp-line); font-style: normal; }

  .fp-open-title {
    margin: 6px 0 0;
    font-size: clamp(17px, 1.6vw, 21px);
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -.02em;
    text-wrap: balance;
  }

  [dir="rtl"] .fp-open-title { letter-spacing: 0; line-height: 1.55; }

  /* ── route + rail ────────────────────────────────────── */

  .fp-route { position: relative; }

  .fp-rail {
    position: absolute;
    inset-inline-start: calc(var(--fp-year-w) + var(--fp-gap) + var(--fp-node-w) / 2);
    width: 2px;
    margin-inline-start: -1px;
    pointer-events: none;
  }

  .fp-rail-base,
  .fp-rail-fill {
    position: absolute;
    inset: 0;
    border-radius: 2px;
  }

  .fp-rail-base { background: var(--fp-line); }

  .fp-rail-fill {
    background: linear-gradient(to bottom, var(--fp-accent), rgba(30,143,255,.62));
    box-shadow: 0 0 14px rgba(30,143,255,.45);
    transform-origin: top;
  }

  /* The light the marker is carrying — the reason the line reads as being
     drawn rather than as a bar filling up. */
  .fp-rail-glow {
    position: absolute;
    inset-inline-start: 50%;
    top: 0;
    width: 90px;
    height: 180px;
    margin-inline-start: -45px;
    margin-top: -90px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center, var(--fp-accent-soft) 0%, transparent 68%);
    opacity: .85;
    pointer-events: none;
  }

  .fp-plane {
    position: absolute;
    inset-inline-start: 50%;
    top: 0;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    margin-inline-start: -14px;
    margin-top: -14px;
    border-radius: 50%;
    background: var(--bg-primary, #fff);
    border: 1px solid var(--fp-accent-soft);
    color: var(--fp-accent);
    box-shadow: 0 6px 18px rgba(30,143,255,.28);
  }

  /* No \`will-change\` on the rail pieces. They are a thin line, a glow and a
     marker, and they run the whole height of the route: promoting them to their
     own layers makes the browser promote and squash every stop that overlaps
     them, which came to hundreds of megabytes of layer memory on a phone and
     is what made scrolling back up through the timeline stall. */

  .fp-plane-wake {
    position: absolute;
    inset-inline-start: 50%;
    bottom: 100%;
    width: 2px;
    height: 46px;
    margin-inline-start: -1px;
    background: linear-gradient(to top, var(--fp-accent), transparent);
    opacity: .5;
  }

  /* ── one stop ────────────────────────────────────────── */

  .fp-list { list-style: none; margin: 0; padding: 0; }

  .fp-stop {
    display: grid;
    grid-template-columns: var(--fp-year-w) var(--fp-node-w) minmax(0, 1fr);
    column-gap: var(--fp-gap);
    padding-bottom: clamp(23px, 3vw, 40px);
  }

  .fp-stop:last-child { padding-bottom: clamp(30px, 3.4vw, 48px); }

  /* Flown, flying, still ahead. The past stays legible — it is evidence, not
     history to be hidden — it simply stops competing with the live one. */
  .fp-stop { transition: opacity 420ms ease; }
  .fp-stop[data-state="past"] { opacity: .86; }
  .fp-stop[data-state="future"] { opacity: .82; }
  .fp-stop[data-state="active"] { opacity: 1; }

  .fp-year {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    padding-top: 2px;
    color: var(--text-muted, #888);
    font-size: clamp(15px, 1.5vw, 19px);
    font-weight: 700;
    letter-spacing: -.02em;
    font-variant-numeric: tabular-nums;
    transition: color 320ms ease;
  }

  .fp-stop[data-state="active"] .fp-year { color: var(--fp-accent); }
  .fp-stop[data-state="past"] .fp-year { color: var(--text-muted, #888); }

  .fp-node { position: relative; display: flex; justify-content: center; padding-top: 5px; }

  .fp-dot {
    position: relative;
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--bg-primary, #fff);
    border: 2px solid var(--fp-line);
    transition:
      border-color 360ms ease,
      box-shadow 360ms ease,
      transform 420ms cubic-bezier(.16,1,.3,1);
  }

  .fp-dot-core {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--fp-accent);
    opacity: 0;
    transform: scale(.4);
    transition: opacity 320ms ease, transform 420ms cubic-bezier(.16,1,.3,1);
  }

  .fp-stop[data-state="past"] .fp-dot { border-color: var(--fp-accent); }
  .fp-stop[data-state="past"] .fp-dot-core { opacity: .85; transform: scale(1); }

  .fp-stop[data-state="active"] .fp-dot {
    border-color: var(--fp-accent);
    box-shadow: 0 0 0 6px var(--fp-accent-soft), 0 0 18px rgba(30,143,255,.35);
    transform: scale(1.28);
  }

  .fp-stop[data-state="active"] .fp-dot-core { opacity: 1; transform: scale(1); }

  .fp-stop[data-kind="interlude"] .fp-dot {
    width: 10px;
    height: 10px;
    margin-top: 2px;
  }

  .fp-body { min-width: 0; max-width: 880px; padding-top: 0; }

  .fp-copy { min-width: 0; }

  /* A career role keeps its single proof card BESIDE the copy: the evidence
     belongs to the milestone, not to the whitespace under it. */
  .fp-stop[data-layout="split"] .fp-body,
  .fp-stop[data-layout="award"] .fp-body {
    display: grid;
    /* The copy column is capped at its own readable measure so the evidence
       sits right beside the sentence it belongs to, with no corridor of white
       opening up between them on a wide screen. */
    grid-template-columns: minmax(0, 560px) minmax(0, 330px);
    justify-content: start;
    column-gap: clamp(20px, 2.6vw, 38px);
    align-items: start;
    max-width: 1010px;
  }

  .fp-stop[data-layout="award"] .fp-body { align-items: center; }

  .fp-stop[data-layout="split"] .fp-proofs,
  .fp-stop[data-layout="award"] .fp-proofs {
    margin-top: 4px;
    grid-template-columns: minmax(0, 1fr);
  }

  .fp-stop[data-layout="award"] .fp-summary { max-width: 46ch; }

  .fp-metric-slot { display: flex; }
  .fp-link-slot { display: block; }

  .fp-org-row { display: flex; align-items: center; gap: 11px; }

  .fp-logo {
    position: relative;
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    overflow: hidden;
    border-radius: 13px;
    background: #fff;
    border: 1px solid var(--fp-card-border);
    box-shadow: 0 6px 16px rgba(15,23,42,.08);
  }

  [data-theme="dark"] .fp-logo { background: rgba(255,255,255,.94); }

  .fp-logo img { object-fit: contain; }
  .fp-logo[data-fit="cover"] img { object-fit: cover; }
  .fp-logo[data-fit="contain"] img { padding: 6px; }

  .fp-org {
    margin: 0;
    font-size: clamp(19px, 1.9vw, 25px);
    font-weight: 900;
    line-height: 1.2;
    letter-spacing: -.03em;
    text-wrap: balance;
  }

  [dir="rtl"] .fp-org { letter-spacing: 0; }

  .fp-now {
    display: inline-block;
    margin-inline-start: 9px;
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--fp-accent-soft);
    color: var(--fp-accent);
    font-size: 10.5px;
    font-style: normal;
    font-weight: 700;
    letter-spacing: .04em;
    text-transform: uppercase;
    vertical-align: middle;
  }

  [dir="rtl"] .fp-now { letter-spacing: 0; text-transform: none; font-size: 11.5px; }

  .fp-role {
    margin: 9px 0 0;
    color: var(--text-primary, #0d0e12);
    font-size: 14.5px;
    font-weight: 700;
  }

  .fp-period {
    margin: 3px 0 0;
    color: var(--text-muted, #888);
    font-size: 12.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  .fp-summary {
    margin: 11px 0 0;
    max-width: 60ch;
    color: var(--text-secondary, #626262);
    font-size: 14.5px;
    line-height: 1.68;
  }

  /* ── counters ────────────────────────────────────────── */

  .fp-metrics { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }

  .fp-metric {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 15px;
    border-radius: 14px;
    background: var(--fp-card);
    border: 1px solid var(--fp-card-border);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  .fp-metric b {
    color: var(--text-primary, #0d0e12);
    font-size: 20px;
    font-weight: 900;
    letter-spacing: -.035em;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
  }

  .fp-metric-label {
    color: var(--text-muted, #888);
    font-size: 11.5px;
    font-weight: 500;
  }

  .fp-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  /* ── badges, highlights, tags ────────────────────────── */

  .fp-badges,
  .fp-highlights,
  .fp-tags { list-style: none; margin: 16px 0 0; padding: 0; }

  .fp-badges { display: flex; flex-wrap: wrap; gap: 8px; }

  .fp-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 999px;
    background: var(--fp-card);
    border: 1px solid var(--fp-card-border);
    color: var(--text-primary, #0d0e12);
    font-size: 12.5px;
    font-weight: 700;
  }

  .fp-badge svg { color: #d9a441; flex: 0 0 auto; }

  .fp-highlights {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px 22px;
    max-width: 660px;
  }

  .fp-highlights li {
    position: relative;
    padding-inline-start: 17px;
    color: var(--text-secondary, #626262);
    font-size: 13.5px;
    line-height: 1.55;
  }

  .fp-highlights li::before {
    content: "";
    position: absolute;
    inset-inline-start: 2px;
    top: .62em;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--fp-accent);
    opacity: .8;
  }

  .fp-tags { display: flex; flex-wrap: wrap; gap: 6px; }

  .fp-tags li {
    padding: 4px 10px;
    border-radius: 8px;
    background: var(--bg-pill, #f1f1f1);
    color: var(--text-muted, #888);
    font-size: 11.5px;
    font-weight: 700;
  }

  /* ── proof cards ─────────────────────────────────────── */

  /* A lone card carries the stop on its own, so it is given more presence;
     a row of three is read as a set and each one stays compact. */
  .fp-proofs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(0, 268px));
    justify-content: start;
    gap: 14px;
    margin-top: 20px;
  }

  .fp-proofs[data-count="1"] { grid-template-columns: minmax(0, 384px); }
  .fp-proofs[data-count="2"] { grid-template-columns: repeat(2, minmax(0, 300px)); }

  .fp-proof { min-width: 0; }

  .fp-proof-inner {
    display: block;
    text-decoration: none;
    color: inherit;
    padding: 9px 9px 12px;
    border-radius: 20px;
    background: var(--fp-card);
    border: 1px solid var(--fp-card-border);
    box-shadow: var(--fp-card-shadow);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition: transform 340ms cubic-bezier(.16,1,.3,1), box-shadow 340ms ease;
  }

  a.fp-proof-inner:hover,
  a.fp-proof-inner:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 26px 54px rgba(15,23,42,.14);
  }

  .fp-proof-frame {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: var(--fp-ar, 1.6);
    overflow: hidden;
    border-radius: 13px;
    background: var(--bg-card, #f3f3f3);
    border: 1px solid var(--fp-card-border);
  }

  /* The clip-reveal wrapper has to fill the frame itself: a next/image in
     fill mode sizes against its nearest positioned ancestor, which is now
     this span rather than the frame. */
  .fp-proof-img {
    position: absolute;
    inset: 0;
    display: block;
    will-change: clip-path, transform;
  }

  .fp-proof-frame img { object-fit: cover; }

  .fp-proof-sheen {
    position: absolute;
    inset: 0;
    background: linear-gradient(168deg, rgba(255,255,255,.24) 0%, rgba(255,255,255,0) 46%);
    pointer-events: none;
  }

  [data-theme="dark"] .fp-proof-sheen {
    background: linear-gradient(168deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 46%);
  }

  .fp-proof-copy { display: block; padding: 11px 5px 0; }

  .fp-proof-copy strong {
    display: block;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: -.02em;
    line-height: 1.3;
  }

  [dir="rtl"] .fp-proof-copy strong { letter-spacing: 0; }

  .fp-proof-copy span {
    display: block;
    margin-top: 3px;
    color: var(--text-muted, #888);
    font-size: 11.5px;
    font-weight: 500;
    line-height: 1.4;
  }

  /* ── credentials ─────────────────────────────────────── */

  .fp-credentials { margin-top: 22px; }

  .fp-cred-label {
    display: block;
    margin-bottom: 10px;
    color: var(--text-muted, #888);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .09em;
    text-transform: uppercase;
  }

  [dir="rtl"] .fp-cred-label { letter-spacing: 0; text-transform: none; font-size: 12px; }

  .fp-cred-row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(0, 300px));
    justify-content: start;
    gap: 12px;
  }

  .fp-cred {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px;
    border-radius: 18px;
    text-decoration: none;
    color: inherit;
    background: var(--fp-card);
    border: 1px solid var(--fp-card-border);
    box-shadow: var(--fp-card-shadow);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition: transform 320ms cubic-bezier(.16,1,.3,1), box-shadow 320ms ease;
  }

  .fp-cred:hover,
  .fp-cred:focus-visible { transform: translateY(-3px); }

  .fp-cred-medallion { flex: 0 0 auto; }

  .fp-cred-logo {
    position: relative;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    overflow: hidden;
    border-radius: 12px;
    background: #fff;
    border: 1px solid var(--fp-card-border);
  }

  .fp-cred-logo img { object-fit: cover; }

  .fp-cred-logo-mark { background: var(--fp-accent-soft); color: var(--fp-accent); }

  .fp-cred-copy { display: flex; flex-direction: column; min-width: 0; }

  .fp-cred-copy strong {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: -.02em;
  }

  [dir="rtl"] .fp-cred-copy strong { letter-spacing: 0; }
  .fp-cred-copy strong svg { color: var(--fp-accent); flex: 0 0 auto; }

  .fp-cred-tag {
    margin-top: 3px;
    color: var(--fp-accent);
    font-size: 11.5px;
    font-weight: 700;
  }

  .fp-cred-body {
    margin-top: 7px;
    color: var(--text-secondary, #626262);
    font-size: 12.5px;
    line-height: 1.55;
  }

  /* ── link ────────────────────────────────────────────── */

  .fp-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
    padding: 10px 17px;
    border-radius: 999px;
    background: var(--text-primary, #0d0e12);
    color: var(--bg-primary, #fff);
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    transition: transform 280ms cubic-bezier(.16,1,.3,1), box-shadow 280ms ease;
  }

  .fp-link:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(0,0,0,.18); }

  .fp-link-arrow {
    flex: 0 0 auto;
    transition: transform 280ms cubic-bezier(.16,1,.3,1);
  }

  [dir="rtl"] .fp-link-arrow { transform: scaleX(-1); }

  .fp-link:hover .fp-link-arrow { transform: translateX(3px); }
  [dir="rtl"] .fp-link:hover .fp-link-arrow { transform: scaleX(-1) translateX(3px); }

  /* ── arrival ─────────────────────────────────────────── */

  .fp-arrival {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 18px;
    margin-inline-start: calc(var(--fp-year-w) + var(--fp-gap));
  }

  .fp-arrival-card {
    flex: 1 1 320px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px 24px;
    max-width: 880px;
    padding: clamp(20px, 3vw, 30px);
    border-radius: 28px;
    background: linear-gradient(135deg, color-mix(in srgb, var(--fp-accent) 14%, var(--fp-card)), var(--fp-card) 70%);
    border: 1px solid var(--fp-card-border);
    box-shadow: var(--fp-card-shadow);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  .fp-arrival-mark {
    flex: 0 0 auto;
    width: var(--fp-node-w);
    display: block;
    height: 13px;
    position: relative;
  }

  .fp-arrival-card { position: relative; }

  .fp-arrival-mark::before {
    content: "";
    position: absolute;
    inset-inline-start: 50%;
    top: -7px;
    width: 27px;
    height: 27px;
    margin-inline-start: -13.5px;
    border-radius: 50%;
    background: var(--fp-accent);
    box-shadow: 0 0 0 6px var(--fp-accent-soft), 0 8px 20px rgba(30,143,255,.4);
  }

  /* The marker has landed: the plane sits inside the final node. */
  .fp-arrival-mark svg {
    position: absolute;
    inset-inline-start: 50%;
    top: 0;
    margin-inline-start: -6.5px;
    color: #fff;
  }

  .fp-arrival-kicker {
    display: block;
    margin-bottom: 4px;
    color: var(--fp-accent);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
  }

  [dir="rtl"] .fp-arrival-kicker {
    letter-spacing: 0;
    text-transform: none;
    font-size: 12.5px;
  }

  .fp-arrival-copy { min-width: 0; flex: 1 1 240px; }

  .fp-arrival-copy strong {
    display: block;
    font-size: clamp(19px, 1.8vw, 24px);
    font-weight: 900;
    letter-spacing: -.03em;
  }

  [dir="rtl"] .fp-arrival-copy strong { letter-spacing: 0; }

  .fp-arrival-copy p {
    margin: 5px 0 0;
    color: var(--text-secondary, #626262);
    font-size: 14px;
    line-height: 1.6;
  }

  .fp-arrival-cta {
    display: inline-flex;
    align-items: center;
    min-height: 46px;
    padding: 12px 26px;
    border-radius: 999px;
    background: var(--text-primary, #0d0e12);
    color: var(--bg-primary, #fff);
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 13px 30px rgba(0,0,0,.16);
    transition: transform 280ms cubic-bezier(.16,1,.3,1), box-shadow 280ms ease;
  }

  .fp-arrival-kicker i { display: inline-block; width: 8px; height: 8px; margin-inline-end: 8px; border-radius: 50%; background: var(--fp-accent); animation: fp-live 2s ease-out infinite; }
  @keyframes fp-live { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--fp-accent) 55%, transparent); } 100% { box-shadow: 0 0 0 10px transparent; } }
  .fp-arrival-copy strong { font-size: clamp(30px, 5vw, 48px); line-height: 1.1; }
  .fp-arrival-stats { flex: 1 1 100%; list-style: none; margin: 0; padding: 14px 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; border-top: 1px solid var(--fp-card-border); }
  .fp-arrival-stats li { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .fp-arrival-stats b { font-size: clamp(24px, 4vw, 34px); font-weight: 900; letter-spacing: -.03em; line-height: 1.1; }
  .fp-arrival-stats span { font-size: 12.5px; color: var(--text-secondary, #626262); }
  .fp-arrival-actions { flex: 1 1 100%; display: flex; flex-wrap: wrap; gap: 10px; }
  .fp-arrival-cv { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 12px 22px; border-radius: 999px; font-size: 14px; font-weight: 700; text-decoration: none; color: var(--text-primary, #0d0e12); box-shadow: inset 0 0 0 1.5px var(--fp-card-border); transition: transform 280ms cubic-bezier(.16,1,.3,1); }
  .fp-arrival-cv:hover { transform: translateY(-2px); }
  .fp-arrival-cv:focus-visible { outline: 3px solid var(--fp-accent); outline-offset: 3px; }
  .fp-arrival-cta:hover { transform: translateY(-2px); box-shadow: 0 18px 38px rgba(0,0,0,.2); }

  /* ── progress chip ───────────────────────────────────── */

  .fp-progress {
    position: fixed;
    z-index: 40;
    inset-inline-start: clamp(14px, 2vw, 30px);
    top: 50%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 14px;
    border-radius: 999px;
    background: var(--fp-card);
    border: 1px solid var(--fp-card-border);
    box-shadow: var(--fp-card-shadow);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    opacity: 0;
    transform: translateY(-50%) translateX(calc(var(--fp-chip-dir, -1) * 12px));
    pointer-events: none;
    transition: opacity 420ms ease, transform 480ms cubic-bezier(.16,1,.3,1);
  }

  [dir="rtl"] .fp-progress { --fp-chip-dir: 1; }

  .fp-progress[data-on="1"] {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }

  .fp-progress-count {
    display: flex;
    align-items: baseline;
    gap: 2px;
    color: var(--text-muted, #888);
    font-size: 11.5px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    direction: ltr;
  }

  .fp-progress-count b {
    color: var(--fp-accent);
    font-size: 15px;
    font-weight: 900;
  }

  .fp-progress-count i { font-style: normal; opacity: .5; }

  .fp-progress-label {
    max-width: 168px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--text-primary, #0d0e12);
    font-size: 12px;
    font-weight: 700;
  }

  .fp-progress-track {
    position: relative;
    width: 3px;
    height: 26px;
    border-radius: 3px;
    overflow: hidden;
    background: var(--fp-line);
  }

  .fp-progress-fill {
    position: absolute;
    inset-inline: 0;
    top: 0;
    display: block;
    border-radius: 3px;
    background: var(--fp-accent);
    transition: height 480ms cubic-bezier(.16,1,.3,1);
  }

  /* ── tablet ──────────────────────────────────────────── */

  @media (max-width: 1080px) {
    .fp-stop[data-layout="split"] .fp-body,
    .fp-stop[data-layout="award"] .fp-body {
      display: block;
      max-width: 880px;
    }

    .fp-stop[data-layout="split"] .fp-proofs,
    .fp-stop[data-layout="award"] .fp-proofs { margin-top: 20px; }

    .fp-stop[data-layout="split"] .fp-proofs,
    .fp-stop[data-layout="award"] .fp-proofs {
      grid-template-columns: minmax(0, 340px);
    }

    .fp-progress { display: none; }
  }

  @media (max-width: 900px) {
    .fp { --fp-year-w: clamp(54px, 8vw, 74px); --fp-node-w: 30px; }
    .fp-entry { height: 64px; }
    .fp-proofs,
    .fp-proofs[data-count="1"],
    .fp-proofs[data-count="2"] {
      grid-template-columns: repeat(auto-fill, minmax(0, 244px));
    }
    .fp-highlights { grid-template-columns: 1fr; }
  }

  /* ── mobile: one clean column ────────────────────────── */

  @media (max-width: 640px) {
    .fp { --fp-year-w: 0px; --fp-node-w: 22px; --fp-gap: 12px; }

    .fp-inner { width: calc(100% - 30px); }

    .fp-entry { height: 52px; }

    .fp-stop { grid-template-columns: var(--fp-node-w) minmax(0, 1fr); }

    .fp-year { display: none; }

    .fp-rail { inset-inline-start: calc(var(--fp-node-w) / 2); }

    .fp-open { margin-inline-start: calc(var(--fp-node-w) + var(--fp-gap)); }

    .fp-arrival {
      margin-inline-start: 0;
      gap: 12px;
    }

    .fp-arrival-card { padding: 18px; gap: 14px; }
    .fp { padding-bottom: clamp(48px, 9vw, 72px); }
    .fp-highlights { grid-template-columns: 1fr; }
    .fp-proofs,
    .fp-proofs[data-count="1"],
    .fp-proofs[data-count="2"] { grid-template-columns: 1fr; }
    .fp-cred-row { grid-template-columns: 1fr; }

    .fp-arrival-mark { width: var(--fp-node-w); }

    .fp-org { font-size: 20px; }
    .fp-summary, .fp-role { font-size: 14px; }
    .fp-proofs { grid-template-columns: 1fr; gap: 12px; }
    .fp-highlights { grid-template-columns: 1fr; }
    .fp-metric { padding: 9px 13px; }
    .fp-metric b { font-size: 18px; }
    .fp-arrival-actions > * { flex: 1 1 100%; justify-content: center; }
  }

  /* ── phones ─────────────────────────────────────────────
     iOS Safari rasterises a backdrop-filter or a 130px blur as its own
     off-screen texture; a dozen of them down a long page is what leaves the
     tiles blank and the scroll stalling mid-flick. On a phone the cards are
     simply (almost) opaque, and the glow is dropped. */
  @media (max-width: 700px) {
    .fp-glow,
    .fp-dots { display: none; }
    .fp-metric,
    a.fp-proof-inner,
    .fp-proof-inner,
    .fp-cred,
    .fp-arrival-card,
    .fp-progress {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    .fp { --fp-card: rgba(255,255,255,.96); }
    [data-theme="dark"] .fp { --fp-card: rgba(24,27,33,.94); }
    .fp-proof-img { will-change: auto; }
  }

  /* ── reduced motion ──────────────────────────────────── */

  @media (prefers-reduced-motion: reduce) {
    /* A framer \`initial\` has already been written into the markup by the time
       the client knows the preference, so the resting state is restored here
       instead: everything is simply visible, in place, with the route drawn. */
    .fp-open,
    .fp-stop,
    .fp-dot,
    .fp-proof,
    .fp-cred,
    .fp-arrival {
      opacity: 1 !important;
      transform: none !important;
      filter: none !important;
    }

    .fp-plane,
    .fp-rail-glow { display: none; }
    .fp-rail-fill { transform: scaleY(1) !important; }
    .fp-stop { opacity: 1 !important; }
    .fp-entry svg path { opacity: 1 !important; }
    .fp-proof-inner,
    .fp-cred,
    .fp-link,
    .fp-arrival-cta,
    .fp-arrival-cv,
    .fp-dot { transition: none !important; }
    .fp-arrival-kicker i { animation: none; }
  }

.fp .fp-rail{z-index:5}
.fp .fp-plane{width:42px;height:42px;margin-inline-start:-21px;margin-top:-21px;background:var(--bg-card,#fff);box-shadow:0 3px 8px #102b561c,0 8px 22px #197dec35,inset 0 0 0 1px #5787ef26}
.fp .fp-plane svg{width:33px;height:33px;z-index:2;color:#257af6}
.fp .fp-plane-wake{height:68px;width:4px;border-radius:6px;background:linear-gradient(transparent,#2683ff)}
.fp .fp-stop{padding-bottom:clamp(44px,6vw,84px)}
.fp .fp-stop[data-state=active] .fp-year{font-weight:800}
.fp .fp-stop .fp-body{padding:clamp(14px,2vw,28px);border-radius:28px;border:1px solid #8998ac24;box-sizing:border-box}
.fp .fp-stop[data-state=active] .fp-body{background:linear-gradient(130deg,#559cff0d,transparent 70%),var(--bg-card);border-color:#468eff40;box-shadow:0 18px 45px -24px #0d417233}
.fp .fp-stop .fp-summary{line-height:1.65}
@media(max-width:760px){.fp .fp-plane{width:31px;height:31px;margin-inline-start:-15.5px;margin-top:-15.5px}.fp .fp-plane svg{width:25px;height:25px}.fp .fp-stop .fp-body{padding:14px;border-radius:21px}.fp .fp-stop{padding-bottom:32px}}
@media(prefers-reduced-motion:no-preference){.fp .fp-body{transition:box-shadow .35s,background-color .35s,border-color .35s}.fp .fp-proof-img img{transition:scale .5s}.fp .fp-proof-inner:hover img{scale:1.045}}

.fp .fp-open{display:none}.fp .fp-rail .fp-plane{background:transparent;box-shadow:none;border:0}.fp .fp-rail .fp-plane svg{width:56px;height:56px;filter:drop-shadow(2px 4px 3px #12396755);position:absolute}.fp .fp-plane-wake{opacity:.45}
.fp .fp-stop[data-expanded=true] .fp-body:has(.flightFile){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:26px;align-items:center;max-width:none}
.flightFile{min-width:0;width:100%;max-width:500px;justify-self:center}
.flightFile button{font:inherit;cursor:pointer;color:inherit;border:none;background:none;padding:0}
.folderOpen{display:block;position:relative;isolation:isolate;width:94%;aspect-ratio:1.32;margin:0 auto;perspective:900px;border-radius:24px}
.pocketBack,.pocketFront,.flightPrint{position:absolute;display:block;box-sizing:border-box}
.pocketBack{inset:31% 2% 4%;border-radius:22px;background:linear-gradient(145deg,#ffd397,#ea7a19);box-shadow:0 20px 26px -17px #692c0655}
.pocketBack:before{content:"";position:absolute;top:-7%;inset-inline-start:0;width:44%;height:26%;border-radius:18px;background:#ffd093}
.flightPrint{inset:16% 13% 17%;background:#fff;padding:4px;border-radius:18px;box-shadow:0 2px 6px #33180029,0 12px 23px -8px #512b1266;transform-origin:50% 95%;transform:translate(calc(var(--s)*10%),3%) rotate(calc(var(--s)*7deg));overflow:hidden}
.flightPrint img{width:100%;height:100%;object-fit:cover;border-radius:15px}
.pocketFront{inset:53% 0 3%;border-radius:20px;background:linear-gradient(162deg,#ffdfa5bf,#ffac53ca 44%,#ff952cee),#ffb36644;backdrop-filter:blur(17px) saturate(1.25);box-shadow:inset 0 2px 3px #fff9,inset 0 -2px 4px #df720c61,0 7px 12px -9px #8b410b88;transform-origin:bottom;display:flex;align-items:end;justify-content:space-between;padding:6%;text-align:start;color:#402006}
.pocketFront b,.pocketFront small{display:block}.pocketFront b{font-size:clamp(16px,1.6vw,23px);line-height:1.25}.pocketFront small{margin-top:5px;font-size:13px}.pocketFront i{font:20px system-ui;background:#fff8;border-radius:50%;width:36px;height:36px;display:grid;place-items:center}
.flightFile dialog{margin:auto;border:none;background:#10141c;color:#fff;border-radius:24px;padding:0;width:min(980px,94vw);max-height:92svh;overscroll-behavior:contain}
.flightFile dialog::backdrop{background:#071326b5;backdrop-filter:blur(14px)}html:has(.flightFile dialog[open]){overflow:hidden}
.fileInside header,.fileBar,.fileInside nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 18px}.fileInside header button{width:44px;height:44px;border-radius:50%;background:#ffffff1a;font-size:26px}.fileFull{display:block;width:100%;height:56svh;object-fit:contain;background:#090c11}.fileBar a{color:white}.fileBar small{white-space:nowrap}.fileInside nav{justify-content:center;flex-wrap:wrap}.fileInside nav img{width:70px;height:46px;display:block;object-fit:cover;border-radius:9px}.fileInside nav button[aria-pressed=true]{outline:2px solid #ffac53;outline-offset:2px;border-radius:9px}
@media(max-width:880px){.fp .fp-stop[data-expanded=true] .fp-body:has(.flightFile){grid-template-columns:1fr;gap:10px}.jetScene{width:min(39vw,24svh);top:68%}.fp .fp-rail .fp-plane svg{width:38px;height:38px}.pocketFront small{font-size:12px}.skyTitle h2{font-size:clamp(30px,8.5vw,54px)}}
@media(prefers-reduced-motion:no-preference){.flightPrint,.pocketFront{transition:transform .55s cubic-bezier(.17,.84,.18,1.12)}.fp-stop[data-state=active] .flightPrint{transform:translate(calc(var(--s)*13%),-6%) rotate(calc(var(--s)*10deg))}.fp .folderOpen:is(:hover,:focus-visible) .flightPrint{transform:translate(calc(var(--s)*15%),-18%) rotate(calc(var(--s)*13deg))}.folderOpen:is(:hover,:focus-visible) .pocketFront{transform:rotateX(-25deg)}@keyframes filePop{from{opacity:0;transform:translateY(16px) scale(.93)}}.flightFile dialog[open],.fileFull{animation:filePop .34s cubic-bezier(.2,.75,.2,1)}}

body:has(#journey) .folio-index,body:has(#journey) .folio-line,.fp .fp-progress,.fp .fp-jumps{display:none!important}
body:has(#journey) .tb-row .tw{transition:opacity .27s,translate .32s,visibility .27s}
body:has(#journey):not([data-inflight]) .tb-row .tw{opacity:0!important;visibility:hidden!important;pointer-events:none!important;translate:0 -14px}
.airframe7{display:block;width:100%;height:100%;position:relative}
.airframe7 canvas,.airframe7 svg{position:absolute!important;inset:0;width:100%!important;height:100%!important;display:block}
.airframe7 canvas{opacity:0}
.airframe7:has(canvas[style*="opacity: 1"]) svg{display:none!important}
.fp .fp-rail .fp-plane .airframe7{width:60px;height:60px;position:absolute;filter:drop-shadow(0 4px 3px #11345f77)}
.fp .fp-stop[data-expanded=true] .fp-body:has(.flightFile),.fp .fp-stop[data-expanded=true] .fp-body:has(.flightFile):hover{display:block;box-shadow:none;background:none;border:none;padding:0;margin:0;max-width:100%;width:100%}
.fp .flightFile{max-width:675px;margin-inline:auto}
.fp .folderOpen{width:88%;aspect-ratio:1.52;--glass:212;outline-offset:5px}
.fp-stop:nth-child(4n+2) .folderOpen{--glass:245}
.fp-stop:nth-child(4n+3) .folderOpen{--glass:193}
.fp-stop:nth-child(4n+4) .folderOpen{--glass:221}
.fp .pocketBack{inset:29% 1% 3%;border-radius:8% / 15%;background:linear-gradient(145deg,hsl(var(--glass) 85% 85%),hsl(var(--glass) 72% 52%));box-shadow:inset 0 2px 3px #fffc,0 21px 36px -19px hsl(var(--glass) 64% 29%/.52)}
.fp .pocketBack:before{background:hsl(var(--glass) 91% 83%)}
.fp .flightPrint{inset:12% 12% 15%;box-shadow:0 4px 14px #10274b38;border-radius:20px;transition:transform .59s cubic-bezier(.17,.8,.2,1.14)}
.fp .pocketFront{inset:48% 0 2%;align-items:center;padding:5.5%;gap:8px;border:1px solid #fff9;border-radius:7% / 19%;background:linear-gradient(135deg,#ffffff33,transparent 44%),linear-gradient(165deg,hsl(var(--glass) 94% 65%/.32),hsl(var(--glass) 82% 24%/.67) 42%,hsl(var(--glass) 77% 23%/.87));backdrop-filter:blur(22px) saturate(1.42);box-shadow:inset 0 2px 2px #fff9,inset 0 -3px 8px #0c286532,0 6px 12px -7px #0c28654d;color:white;text-shadow:0 1px 5px #081b4599;overflow:hidden}
.fp .pocketFront:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 33%,#ffffff40,transparent 67%);transform:translateX(-105%);transition:transform .85s}
.fp .folderOpen:is(:hover,:focus-visible) .pocketFront:after{transform:translateX(105%)}
.fp .pocketFront b{font-size:clamp(23px,2.7vw,39px);line-height:1.17;text-wrap:balance}
.fp .pocketFront small{font-size:clamp(14px,1.36vw,19px);line-height:1.35}
.fp .pocketFront i{background:#ffffff33;border:1px solid #fff9;flex:none;width:44px;height:44px}
.fp .fp-stop{padding-bottom:clamp(34px,5vw,68px)}
.fp .fp-year{align-self:start}
.fp .flightFile dialog{background:var(--bg-primary);color:var(--text-primary);width:min(920px,94vw)}
.fp .fileInside header{position:sticky;top:0;z-index:2;background:var(--bg-primary);border-bottom:1px solid #8883}.fp .fileInside header button{background:#8195ac24}
.fp .fileFull{height:clamp(160px,38svh,440px);background:#10182a}
.fp .fileBar a{color:inherit}
.fp .fileInside .fp-copy{padding:20px 6% 36px;max-width:none}.fp .fileInside .fp-org-row{display:none}
.fp .fileInside nav button[aria-pressed=true]{outline-color:#579bff}
@media(max-width:750px){.fp .jetScene{width:min(50vw,26svh);top:68%}.fp .fp-rail .fp-plane .airframe7{width:40px;height:40px}.fp .folderOpen{width:96%;aspect-ratio:1.06}.fp .pocketFront{inset:45% 0 1%;border-radius:20px}.fp .pocketFront b{font-size:clamp(17px,4.7vw,24px)}.fp .pocketFront small{font-size:13px}.fp .pocketFront i{width:30px;height:30px;font-size:16px}.fp .flightPrint{inset:12% 8% 22%}.fp .fileInside .fp-copy{padding:14px 16px 26px}}
@media(prefers-reduced-motion:reduce){.fp .flightPrint,.fp .pocketFront:after,body:has(#journey) .tb-row .tw{transition:none}}



.terminal13 .ticket15{background:none;box-shadow:none;max-width:none;margin:0;direction:ltr;filter:drop-shadow(0 14px 17px #030e2026)}
.terminal13 .stub15{order:0;border:none;transform-origin:right bottom;border-radius:17px 0 0 17px;background:linear-gradient(110deg,#fdfcf7,#e3e8ed);mask:radial-gradient(circle at right center,transparent 1.6px,black 2px) right top/100% 8px repeat-y}
.terminal13 .stub15:before,.terminal13 .stub15:after{display:none}
.terminal13 .pass15{background:linear-gradient(125deg,#fffef9,#edf1f5);border-radius:0 17px 17px 0;mask:radial-gradient(circle at left center,transparent 1.6px,black 2px) left top/100% 8px repeat-y}
.terminal13 .apron13{max-width:none}
.terminal13 .lamp15{filter:drop-shadow(0 0 3px #4aafff) drop-shadow(0 0 6px #238bfa)}
.terminal13 .field13>svg path:first-child{stroke:#263749;stroke-opacity:.86;stroke-width:82;stroke-linecap:butt}
.terminal13 .field13>svg path:nth-child(2){stroke:#a9c9ef;opacity:.45;stroke-width:1}
.terminal13 .field13>svg path:nth-child(4){stroke:#ffe09a;opacity:.55;stroke-width:1.4;stroke-dasharray:none}
.terminal13 .field13>svg path:nth-child(6){stroke:#ffcf72;stroke-width:2;filter:drop-shadow(0 0 4px #ffa435aa)}
.terminal13 .field13>svg path:nth-child(7){stroke-width:2}

.terminal13 .ticket15 .pass15{position:relative;isolation:isolate;background:#fcfcfa;padding:clamp(15px,3vw,26px)}
.pass15:before{content:"";position:absolute;inset:5% 3% 26%;background:radial-gradient(#4169a538 1px,transparent 1.2px) 0 0/4px 4px;clip-path:polygon(0 19%,16% 4%,30% 12%,21% 32%,14% 40%,26% 56%,18% 97%,14% 62%,5% 46%,0 19%,38% 23%,49% 6%,57% 17%,81% 7%,100% 17%,84% 36%,77% 60%,68% 43%,62% 61%,55% 34%,49% 39%,56% 54%,44% 90%,40% 61%,33% 46%,41% 34%,38% 23%);z-index:-1}
.terminal13 .ticket15 .stub15{background:linear-gradient(#1756d7 0 21%,#edf3ff 21%);display:flex;flex-direction:column;justify-content:space-between;align-items:center}
.stub15 b{color:white;font:800 13px/1 monospace;margin-block:auto}
.terminal13 .ticket15 .stub15 div{height:65%;margin:6% 0 36%;width:56%}
.terminal13 .ticket15 .dest15{padding:0 0 19px}
.terminal13 .dest15 small,.passenger16 small{font:600 11px/1.6 system-ui;letter-spacing:.1em;text-transform:uppercase;color:#455874}
[dir=rtl] .pass15 small{letter-spacing:0;font-family:inherit;font-size:13px}
.terminal13 .ticket15 h2#ruhTitle{font:900 clamp(36px,5vw,62px)/1.12 system-ui;letter-spacing:-.055em;margin:2px 0 8px;color:#101e38}
.terminal13 .ticket15 [dir=rtl] h2#ruhTitle{letter-spacing:0;font-family:inherit}
.passenger16{display:grid;font-size:17px;font-weight:750}
.terminal13 .ticket15 .seal15{margin-inline-end:2%;color:#1456bb;transform:rotate(-12deg)}
.terminal13 .ticket15 .gates13{gap:9px;border-top:1px dashed #97a7bc;padding-top:15px}
.terminal13 .ticket15 .gates13 a{display:grid;grid-template-columns:1fr auto;gap:2px 5px;padding:10px 14px;text-align:start;border-radius:12px;background:#164fce;color:white;font-size:15px;transition:transform .2s,background .2s;min-width:0}
.terminal13 .ticket15 .gates13 a+a{background:#e6edfa;color:#123577;border:0}
.gates13 a small{font:600 11px/1.3 system-ui;opacity:.88}
.gates13 a strong{grid-row:2}
.gates13 a :is(svg,.exit13){grid-column:2;grid-row:1/3;align-self:center}
.terminal13 .ticket15 .gates13 a:is(:hover,:focus-visible){background:#102445;color:white;transform:translateY(-2px)}
@media(max-width:580px){.terminal13 .ticket15 .gates13 a{padding:8px;font-size:13px;gap:2px}.terminal13 .ticket15 .seal15{width:74px}.terminal13 .ticket15 .seal15 b{font-size:14px}.passenger16{font-size:14px}.terminal13 .ticket15 .gates13{gap:6px}.terminal13 .ticket15 .gates13 a small{font-size:10px}}
@media(prefers-reduced-motion:reduce){.terminal13 .ticket15 .gates13 a{transition:none!important;transform:none!important}}
.terminal13{position:relative;padding:24px 0 clamp(32px,6vw,78px);color:var(--text-primary)}
.apron13{overflow:hidden;mask-image:linear-gradient(to right,transparent,#000 17%,#000);max-width:1020px;margin:auto}
.field13{position:relative;aspect-ratio:900/260;left:50%;transform:translateX(-50%)}
.field13>svg{display:block;width:100%;height:100%}
.lamp15{filter:drop-shadow(0 0 3px #3186ef)}
.taxi13{width:10.5%;aspect-ratio:1;position:absolute;filter:drop-shadow(3px 6px 5px #07183260);pointer-events:none}
.ticket15{position:relative;background:linear-gradient(130deg,#fffef9,#f1f3f6);border-radius:23px;display:flex;max-width:670px;margin:auto;color:#142337;box-shadow:0 18px 38px -18px #06122455,inset 0 0 0 1px #14233715;isolation:isolate}
.stub15{order:2;width:13%;border-inline-start:2px dashed #b7bfca;display:grid;place-items:center;position:relative}
.stub15:before,.stub15:after{content:"";position:absolute;inset-inline-start:-12px;top:-11px;width:22px;height:22px;border-radius:50%;background:var(--bg-primary,#fff)}
.stub15:after{top:auto;bottom:-11px}
.stub15 div{width:49%;height:74%;background:repeating-linear-gradient(0deg,#18283b 0 2px,transparent 2px 4px,#18283b 4px 5px,transparent 5px 7px,#18283b 7px 11px,transparent 11px 13px,#18283b 13px 14px,transparent 14px 18px,#18283b 18px 21px,transparent 21px 22px)}
.pass15{min-width:0;flex:1;padding:clamp(18px,3vw,34px);box-sizing:border-box}
.dest15{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:22px}
.dest15 small{font:600 14px monospace;letter-spacing:.21em;color:#59697d}
.dest15 h2{margin:3px 0 0;font-size:clamp(38px,5.5vw,69px);line-height:1.15;letter-spacing:-.05em;color:inherit}
[dir=rtl] .dest15 h2{letter-spacing:0}
.seal15{display:flex;flex-direction:column;align-items:center;justify-content:center;width:clamp(86px,10vw,123px);aspect-ratio:1;border:2px solid currentColor;border-radius:50%;outline:1px solid currentColor;outline-offset:-7px;transform:rotate(-12deg);color:#116854;opacity:0;margin-inline-end:5%;flex:none}
.seal15 b{border-block:2px solid currentColor;background:#f7f8f7;font:900 clamp(16px,2vw,24px)/1.35 system-ui;letter-spacing:.04em;padding:1px 5px;white-space:nowrap}
[dir=rtl] .seal15 b{font-family:inherit;letter-spacing:0}
.seal15 span{font:700 clamp(9px,1vw,12px)/2.1 system-ui;letter-spacing:.11em}
[dir=rtl] .seal15 span{letter-spacing:0}
[data-parked=yes] .seal15{opacity:.92}
.gates13{display:flex;border-top:1px solid #14233724;padding-top:16px}
.gates13 a{flex:1;min-height:44px;display:flex;align-items:center;justify-content:center;gap:9px;color:#142337;text-decoration:none;font-size:clamp(14px,1.5vw,18px);border-radius:10px}
.gates13 a+a{border-inline-start:1px solid #14233725;border-radius:0 10px 10px 0}
.gates13 a:is(:hover,:focus-visible){background:#dce7ee;color:#06487d}
.gates13 svg,.exit13{width:19px;font-size:21px}
.pdfHelp:not(:empty){text-align:center;margin-top:18px;font-size:15px}.pdfHelp a{color:inherit}
@media(max-width:710px){.field13{width:160%}.ticket15{margin-inline:2px;border-radius:17px}.stub15{width:10%}.pass15{padding:19px 13px 12px}.seal15{margin-inline-end:2%}.gates13 a{gap:4px;font-size:13px}.gates13 svg,.exit13{width:15px;font-size:16px}.gates13{padding-top:8px}.dest15{padding:0 4px 16px}.dest15 h2{font-size:clamp(30px,9vw,44px)}}
@media(prefers-reduced-motion:no-preference){
@keyframes ink15{0%{opacity:0;transform:translateY(-22px) scale(1.7) rotate(-19deg);filter:blur(3px)}55%{opacity:1;transform:scale(.93) rotate(-12deg);filter:none}78%{transform:scale(1.04) rotate(-12deg)}100%{opacity:.92;transform:scale(1) rotate(-12deg)}}
@keyframes press15{0%,100%{transform:translateY(0)}45%{transform:translateY(3px) scale(.992)}}
[data-parked=yes] .seal15{animation:ink15 .48s cubic-bezier(.32,.04,.3,1) both}
[data-parked=yes] .ticket15{animation:press15 .28s .16s both}
.gates13 a{transition:background .2s,color .2s}
}
`
// entries/.Journey.gen.tsx
const milestones = STOPS
function JourneyImpl(props) {
    useSiteGlobals(props.smoothScroll !== false)
    const ready = useSiteReady()
    const onCanvas = false
    return /* @__PURE__ */ jsx4("div", {
        style: { width: "100%", position: "relative" },
        children: [
            jsx4(
                "style",
                {
                    children:
                        (props.showProjects === false
                            ? 'body:has(#journey) [data-framer-name="Work Header"]#work,body:has(#journey) #work + [data-framer-name="Work List"]{display:none!important}'
                            : "") +
                        (props.showImpact === false
                            ? ":has(>#work)>:has(#impact){display:none!important}"
                            : "") +
                        (props.showExperience === false
                            ? ":has(>#work)>:has(#experience){display:none!important}"
                            : "") +
                        (props.showAwards === false
                            ? ":has(>#work)>:has(#credentials){display:none!important}"
                            : ""),
                },
                "visibility"
            ),
            jsx4(
                FlightPathInner,
                {
                    entries: props.entries,
                    profile: props,
                    cv: props.cv,
                },
                "timeline"
            ),
        ],
    })
}
