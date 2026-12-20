// @ts-nocheck
"use client";
// NotFound — animated 404 page ("Flight 404").
//
// The "0" is a cabin window and it is also the theme switch, the same idea as
// the window on the home page: pull the shade down and the lights go off
// (dark), lift it and the day comes back. A small plane loops across the sky
// and a boarding pass tilts with the cursor.
//
// Language and theme use the same storage keys as the rest of the site
// ("portfolio-lang", "portfolio-theme"), so they stay in sync across pages.

import * as React from "react"
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

import {
    AnimatePresence,
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion"

type Lang = "ar" | "en"
type Theme = "light" | "dark"

const EASE = [0.16, 1, 0.3, 1] as const

// ---------- site-wide settings stored in localStorage ----------

function storedSetting<T extends string>(
    key: string,
    allowed: readonly T[],
    apply: (value: T) => void
) {
    const listeners = new Set<() => void>()

    const read = (): T | null => {
        try {
            const v = localStorage.getItem(key) as T
            return allowed.includes(v) ? v : null
        } catch {
            return null
        }
    }

    const write = (value: T) => {
        try {
            localStorage.setItem(key, value)
        } catch {}
        apply(value)
        listeners.forEach((l) => l())
    }

    const subscribe = (cb: () => void) => {
        listeners.add(cb)
        window.addEventListener("storage", cb)
        return () => {
            listeners.delete(cb)
            window.removeEventListener("storage", cb)
        }
    }

    return function useSetting(
        fallback: T,
        locked: boolean
    ): [T, (v: T) => void] {
        const saved = useSyncExternalStore(subscribe, read, () => null)
        return [locked ? fallback : (saved ?? fallback), write]
    }
}

const useLang = storedSetting<Lang>("portfolio-lang", ["ar", "en"], (lang) => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.setAttribute("data-lang", lang)
})

const useTheme = storedSetting<Theme>(
    "portfolio-theme",
    ["light", "dark"],
    (theme) => {
        document.documentElement.setAttribute("data-theme", theme)
    }
)

// ---------- font ----------

const FONT_BASE =
    "/fonts/thmanyahsans-"

function useThmanyah(enabled: boolean) {
    useEffect(() => {
        if (!enabled || document.getElementById("nf-thmanyah")) return
        const faces: [string, number][] = [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700],
            ["Black", 900],
        ]
        const style = document.createElement("style")
        style.id = "nf-thmanyah"
        style.textContent = faces
            .map(
                ([name, weight]) =>
                    `@font-face{font-family:"Thmanyah";src:url(${FONT_BASE}${name}.woff2) format("woff2");font-weight:${weight};font-display:swap}`
            )
            .join("")
        document.head.appendChild(style)
    }, [enabled])
}

// Circular reveal from a point, using the View Transitions API when the
// browser has it. Without it the colours simply cross-fade.
function revealFrom(
    el: HTMLElement | null,
    update: () => void,
    animate: boolean
) {
    const doc = document as any
    if (!animate || !el || !doc.startViewTransition) {
        update()
        return
    }
    const r = el.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y)
    )
    const transition = doc.startViewTransition(() => flushSync(update))
    transition.ready.then(() => {
        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${radius}px at ${x}px ${y}px)`,
                ],
            },
            {
                duration: 750,
                easing: "cubic-bezier(.16,1,.3,1)",
                pseudoElement: "::view-transition-new(root)",
            }
        )
    })
}

// ---------- copy ----------

const TEXT = {
    ar: {
        passTitle: "بطاقة صعود",
        from: "الصفحة السابقة",
        to: "غير معروفة",
        gate: "البوابة",
        seat: "المقعد",
        status: "الحالة",
        statuses: ["تم تحويل المسار", "نبحث عن البوابة", "جاهزين للعودة"],
        lightsOff: "أطفئ الأنوار",
        lightsOn: "افتح النافذة",
        language: "تغيير اللغة",
    },
    en: {
        passTitle: "Boarding pass",
        from: "Previous page",
        to: "Unknown",
        gate: "Gate",
        seat: "Seat",
        status: "Status",
        statuses: ["Rerouted", "Finding your gate", "Ready to return"],
        lightsOff: "Lights off",
        lightsOn: "Open the window",
        language: "Change language",
    },
}

// ---------- small pieces ----------

function Cloud() {
    return (
        <svg viewBox="0 0 200 90" width="100%" height="100%" aria-hidden>
            <path
                d="M34 82a26 26 0 0 1 4-52 36 36 0 0 1 68-14 30 30 0 0 1 52 18 25 25 0 0 1 12 48z"
                style={{ fill: "var(--nf-cloud)", transition: "fill .6s ease" }}
            />
        </svg>
    )
}

const PLANE_SHAPES = (
    <>
        <path d="M-14-2.2H7L15 0 7 2.2H-14z" />
        <path d="M-1-2-7-13h4l9 11zM-1 2-7 13h4l9-11z" />
        <path d="M-14-2-17-8h3l4 6zM-14 2-17 8h3l4-6z" />
    </>
)

function PlaneIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="-18 -14 36 28" aria-hidden>
            <g fill="var(--nf-accent)">{PLANE_SHAPES}</g>
        </svg>
    )
}

function ArrowIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

// Stars only show in the dark theme.
const STARS = Array.from({ length: 46 }, (_, i) => ({
    x: (i * 37.3) % 100,
    y: (i * 61.7) % 62,
    s: i % 7 === 0 ? 2 : 1,
    d: (i % 9) * 0.45,
}))

function Stars() {
    return (
        <div className="nf-stars" aria-hidden>
            {STARS.map((s, i) => (
                <i
                    key={i}
                    style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        width: s.s,
                        height: s.s,
                        animationDelay: `${s.d}s`,
                    }}
                />
            ))}
        </div>
    )
}

// The "0": a cabin window. Its shade is the theme switch.
function CabinWindow({
    dark,
    onToggle,
    still,
    label,
}: {
    dark: boolean
    onToggle: (el: HTMLElement) => void
    still: boolean
    label: string
}) {
    const ref = useRef<HTMLButtonElement>(null)
    const [hover, setHover] = useState(false)
    const [hinted, setHinted] = useState(still)

    // One small dip of the shade after the intro, so people know it moves.
    useEffect(() => {
        if (still) return
        const id = setTimeout(() => setHinted(true), 3200)
        return () => clearTimeout(id)
    }, [still])

    const shadeY = dark ? "0%" : hover ? "-74%" : "-91%"

    return (
        <motion.button
            ref={ref}
            type="button"
            className="nf-window"
            aria-label={label}
            aria-pressed={dark}
            onClick={() => ref.current && onToggle(ref.current)}
            onHoverStart={() => setHover(true)}
            onHoverEnd={() => setHover(false)}
            initial={still ? false : { opacity: 0, scale: 0.7, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 150,
                damping: 16,
            }}
            whileTap={{ scale: 0.97 }}
        >
            <span className="nf-hull">
                <span className="nf-bezel">
                    <span className="nf-glass">
                        <span className="nf-sky nf-sky-day">
                            <motion.span
                                className="nf-glass-clouds"
                                animate={
                                    still ? undefined : { x: ["0%", "-50%"] }
                                }
                                transition={{
                                    duration: 10,
                                    ease: "linear",
                                    repeat: Infinity,
                                }}
                            >
                                {[0, 1].map((i) => (
                                    <span key={i} className="nf-glass-strip">
                                        <i className="nf-puff nf-puff-a" />
                                        <i className="nf-puff nf-puff-b" />
                                    </span>
                                ))}
                            </motion.span>
                        </span>
                        <span className="nf-sky nf-sky-night">
                            <i className="nf-moon" />
                        </span>
                        <motion.span
                            className="nf-shade"
                            initial={false}
                            animate={
                                !hinted && !dark
                                    ? { y: ["-91%", "-91%", "-55%", "-91%"] }
                                    : { y: shadeY }
                            }
                            transition={
                                !hinted && !dark
                                    ? {
                                          duration: 1.6,
                                          times: [0, 0.55, 0.75, 1],
                                          delay: 1.6,
                                          ease: "easeInOut",
                                      }
                                    : {
                                          type: "spring",
                                          stiffness: 170,
                                          damping: 22,
                                      }
                            }
                        >
                            <i className="nf-grip" />
                        </motion.span>
                        <span className="nf-gloss" />
                    </span>
                </span>
            </span>
            <AnimatePresence>
                {hover && (
                    <motion.span
                        className="nf-tip"
                        initial={{ opacity: 0, y: 6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE }}
                    >
                        {label}
                    </motion.span>
                )}
            </AnimatePresence>
        </motion.button>
    )
}

// A dashed trail drawn behind a plane that loops across the page.
const FLIGHT_PATH =
    "M -80 300 C 160 170, 330 380, 540 270 S 830 100, 910 200 C 970 280, 1075 250, 1055 165 C 1035 90, 925 115, 945 195 C 965 270, 1110 310, 1290 225"

function FlightPath({ still }: { still: boolean }) {
    const pathRef = useRef<SVGPathElement>(null)
    const planeRef = useRef<SVGGElement>(null)
    const maskRef = useRef<SVGPathElement>(null)
    const trailRef = useRef<SVGGElement>(null)
    const maskId = "nf-trail-" + useId().replace(/:/g, "")

    const place = (progress: number) => {
        const path = pathRef.current
        if (!path || !planeRef.current || !maskRef.current || !trailRef.current)
            return
        const length = path.getTotalLength()
        const at = Math.min(progress, 0.999) * length
        const p = path.getPointAtLength(at)
        const q = path.getPointAtLength(Math.min(at + 2, length))
        const angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI

        // Keep the plane about the same size on screen, whatever the viewport.
        const svg = path.ownerSVGElement
        const unit = svg?.getScreenCTM()?.a || 1
        const target = (svg?.clientWidth || 1200) < 700 ? 28 : 40
        planeRef.current.setAttribute(
            "transform",
            `translate(${p.x} ${p.y}) rotate(${angle}) scale(${target / (32 * unit)})`
        )
        maskRef.current.style.strokeDasharray = `${length}`
        maskRef.current.style.strokeDashoffset = `${length * (1 - progress)}`
        trailRef.current.style.opacity =
            progress > 0.9 ? `${(1 - progress) * 10}` : "1"
    }

    useEffect(() => {
        if (still) place(0.62)
    }, [still])

    const CYCLE = 12 // seconds per loop, including a short pause
    const FLY = 10
    useAnimationFrame((t) => {
        if (still) return
        const s = (t / 1000 + CYCLE - 0.6) % CYCLE
        place(Math.min(s / FLY, 1))
    })

    return (
        <svg
            className="nf-flight"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
        >
            <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse">
                    <path
                        ref={maskRef}
                        d={FLIGHT_PATH}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="12"
                    />
                </mask>
            </defs>
            <path ref={pathRef} d={FLIGHT_PATH} fill="none" stroke="none" />
            <g ref={trailRef} mask={`url(#${maskId})`}>
                <path
                    d={FLIGHT_PATH}
                    fill="none"
                    stroke="var(--nf-accent)"
                    strokeOpacity="0.5"
                    strokeWidth="1.6"
                    strokeDasharray="1.5 9"
                    strokeLinecap="round"
                />
            </g>
            <g ref={planeRef}>
                <g fill="var(--nf-accent)">{PLANE_SHAPES}</g>
                <circle className="nf-navlight" cx="-3" cy="-12" r="1.6" />
            </g>
        </svg>
    )
}

function Barcode({ seed }: { seed: string }) {
    const bars = Array.from({ length: 38 }, (_, i) => {
        const c = seed.charCodeAt(i % seed.length) + i * 7
        return { w: 1 + (c % 3), gap: 1 + ((c >> 2) % 2) }
    })
    return (
        <span className="nf-barcode" aria-hidden>
            {bars.map((b, i) => (
                <motion.i
                    key={i}
                    style={{ width: b.w, marginInlineEnd: b.gap }}
                    variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
                    transition={{
                        delay: 1.35 + i * 0.012,
                        duration: 0.4,
                        ease: EASE,
                    }}
                />
            ))}
        </span>
    )
}

function MagneticLink({
    href,
    className,
    children,
    still,
}: {
    href: string
    className: string
    children: React.ReactNode
    still: boolean
}) {
    const ref = useRef<HTMLAnchorElement>(null)
    const x = useSpring(0, { stiffness: 260, damping: 18 })
    const y = useSpring(0, { stiffness: 260, damping: 18 })

    const onMove = (e: React.PointerEvent) => {
        if (still || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * 0.18)
        y.set((e.clientY - (r.top + r.height / 2)) * 0.26)
    }
    const reset = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.a
            ref={ref}
            href={href}
            className={className}
            style={{ x, y }}
            onPointerMove={onMove}
            onPointerLeave={reset}
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
        >
            {children}
        </motion.a>
    )
}

function StatusTicker({ items, still }: { items: string[]; still: boolean }) {
    const [i, setI] = useState(0)
    useEffect(() => {
        if (still) return
        const id = setInterval(() => setI((n) => (n + 1) % items.length), 2600)
        return () => clearInterval(id)
    }, [still, items.length])

    return (
        <span className="nf-ticker">
            <span className="nf-pulse" />
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={items[i]}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                >
                    {items[i]}
                </motion.span>
            </AnimatePresence>
        </span>
    )
}

// Same pill as the home page: both options side by side, a filled knob slides
// to the live one.
function LanguagePill({
    lang,
    setLang,
    label,
}: {
    lang: Lang
    setLang: (l: Lang) => void
    label: string
}) {
    return (
        <span className="nf-lang" role="group" aria-label={label}>
            <span className="nf-lang-knob" aria-hidden />
            {(["ar", "en"] as Lang[]).map((value) => (
                <button
                    key={value}
                    type="button"
                    className="nf-lang-opt"
                    lang={value}
                    aria-pressed={lang === value}
                    onClick={() => setLang(value)}
                >
                    {value === "ar" ? "ع" : "E"}
                </button>
            ))}
        </span>
    )
}

// ---------- page ----------

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 820
 */
export default function NotFound(props) {
    const {
        language = "ar",
        theme: themeOnCanvas = "light",
        titleAr = "يبدو أن الرحلة غيّرت مسارها",
        titleEn = "Looks like this flight changed course",
        messageAr = "الصفحة اللي تدور عليها غير موجودة أو انتقلت لمكان ثاني. خلّنا نرجعك لنقطة البداية.",
        messageEn = "The page you're looking for doesn't exist or has moved. Let's get you back to the start.",
        homeAr = "العودة للرئيسية",
        homeEn = "Back to home",
        homeLink = "/",
        contactAr = "تواصل معي",
        contactEn = "Contact me",
        contactLink = "mailto:turkialmalki202200@gmail.com",
        showContact = true,
        showPass = true,
        showPlane = true,
        showToggle = true,
        accent = "#1495FF",
        ink = "#0D0E12",
        background = "#F7F9FC",
        inkDark = "#F0F0EF",
        backgroundDark = "#0B0E14",
        font = '"Thmanyah", "IBM Plex Sans Arabic", system-ui, sans-serif',
        minHeight = 820,
    } = props

    const isCanvas = false
    const reduce = useReducedMotion()
    const still = isCanvas || !!reduce

    const [lang, setLang] = useLang(language, isCanvas)
    const [theme, setTheme] = useTheme(themeOnCanvas, isCanvas)
    const dark = theme === "dark"
    const dir = lang === "ar" ? "rtl" : "ltr"
    const t = TEXT[lang]
    const title = lang === "ar" ? titleAr : titleEn

    useThmanyah(font.includes("Thmanyah"))

    const toggleTheme = (from: HTMLElement) =>
        revealFrom(from, () => setTheme(dark ? "light" : "dark"), !still)

    // Cursor parallax: -1..1 on both axes, smoothed.
    const mx = useMotionValue(0)
    const my = useMotionValue(0)
    const sx = useSpring(mx, { stiffness: 60, damping: 18 })
    const sy = useSpring(my, { stiffness: 60, damping: 18 })
    const far = {
        x: useTransform(sx, (v) => v * -14),
        y: useTransform(sy, (v) => v * -10),
    }
    const near = {
        x: useTransform(sx, (v) => v * 26),
        y: useTransform(sy, (v) => v * 16),
    }
    const digits = {
        x: useTransform(sx, (v) => v * -6),
        y: useTransform(sy, (v) => v * -5),
    }
    const tiltX = useTransform(sy, [-1, 1], [6, -6])
    const tiltY = useTransform(sx, [-1, 1], [-8, 8])

    const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
        if (still || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
        my.set(((e.clientY - r.top) / r.height) * 2 - 1)
    }

    const words = title.split(" ")
    const afterTitle = 0.55 + words.length * 0.06
    const rise = (delay: number) => ({
        initial: still ? false : { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { delay, duration: 0.8, ease: EASE },
    })

    return (
        <section
            className={"nf" + (isCanvas ? " nf-canvas" : "")}
            dir={dir}
            lang={lang}
            data-lang={lang}
            data-theme={theme}
            onPointerMove={onPointerMove}
            onPointerLeave={() => {
                mx.set(0)
                my.set(0)
            }}
            style={
                {
                    "--nf-accent": accent,
                    "--nf-ink-light": ink,
                    "--nf-bg-light": background,
                    "--nf-ink-dark": inkDark,
                    "--nf-bg-dark": backgroundDark,
                    "--nf-min": `${minHeight}px`,
                    fontFamily: font,
                } as React.CSSProperties
            }
        >
            <style>{CSS}</style>
            <div className="nf-glow" aria-hidden />
            <div className="nf-dots" aria-hidden />
            <Stars />

            <motion.div
                className="nf-clouds"
                style={still ? undefined : far}
                aria-hidden
            >
                {[
                    { l: "5%", t: "15%", w: 150, d: 26 },
                    { l: "72%", t: "9%", w: 118, d: 32 },
                    { l: "84%", t: "60%", w: 176, d: 22 },
                ].map((c, i) => (
                    <motion.span
                        key={i}
                        className="nf-cloud"
                        style={{ left: c.l, top: c.t, width: c.w }}
                        animate={still ? undefined : { x: [0, 32, 0] }}
                        transition={{
                            duration: c.d,
                            ease: "easeInOut",
                            repeat: Infinity,
                        }}
                    >
                        <Cloud />
                    </motion.span>
                ))}
            </motion.div>

            {showPlane && (
                <motion.div
                    className={
                        "nf-flight-wrap" + (dir === "rtl" ? " nf-flip" : "")
                    }
                    initial={still ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <FlightPath still={still} />
                </motion.div>
            )}

            <motion.div
                className="nf-clouds nf-clouds-near"
                style={still ? undefined : near}
                aria-hidden
            >
                {[
                    { l: "-2%", t: "72%", w: 210, d: 18 },
                    { l: "40%", t: "86%", w: 160, d: 24 },
                ].map((c, i) => (
                    <motion.span
                        key={i}
                        className="nf-cloud"
                        style={{ left: c.l, top: c.t, width: c.w }}
                        animate={still ? undefined : { x: [0, -28, 0] }}
                        transition={{
                            duration: c.d,
                            ease: "easeInOut",
                            repeat: Infinity,
                        }}
                    >
                        <Cloud />
                    </motion.span>
                ))}
            </motion.div>

            <div className="nf-grain" aria-hidden />

            {showToggle && (
                <motion.div className="nf-bar" {...rise(0.1)}>
                    <LanguagePill
                        lang={lang}
                        setLang={setLang}
                        label={t.language}
                    />
                </motion.div>
            )}

            <main className="nf-main">
                <motion.div
                    className="nf-digits"
                    style={still ? undefined : digits}
                >
                    {[0, 2].map((i) => (
                        <motion.span
                            key={i}
                            className="nf-digit"
                            style={{ order: i }}
                            aria-hidden
                            initial={
                                still
                                    ? false
                                    : { opacity: 0, y: 60, rotate: i ? 6 : -6 }
                            }
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{
                                delay: 0.1 + i * 0.08,
                                type: "spring",
                                stiffness: 130,
                                damping: 15,
                            }}
                        >
                            4
                        </motion.span>
                    ))}
                    <span style={{ order: 1 }}>
                        <CabinWindow
                            dark={dark}
                            onToggle={toggleTheme}
                            still={still}
                            label={dark ? t.lightsOn : t.lightsOff}
                        />
                    </span>
                </motion.div>
                <span className="nf-sr">404</span>

                <h1 className="nf-title" key={"t" + lang}>
                    {words.map((w, i) => (
                        <React.Fragment key={i}>
                            <span className="nf-word-mask">
                                <motion.span
                                    className="nf-word"
                                    initial={still ? false : { y: "110%" }}
                                    animate={{ y: "0%" }}
                                    transition={{
                                        delay: 0.55 + i * 0.06,
                                        duration: 0.9,
                                        ease: EASE,
                                    }}
                                >
                                    {w}
                                </motion.span>
                            </span>
                            {i < words.length - 1 ? " " : null}
                        </React.Fragment>
                    ))}
                </h1>

                <motion.p
                    key={"m" + lang}
                    className="nf-message"
                    {...rise(afterTitle + 0.05)}
                >
                    {lang === "ar" ? messageAr : messageEn}
                </motion.p>

                <motion.div className="nf-actions" {...rise(afterTitle + 0.15)}>
                    <MagneticLink
                        href={homeLink || "/"}
                        className="nf-btn nf-btn-main"
                        still={still}
                    >
                        <span>{lang === "ar" ? homeAr : homeEn}</span>
                        <motion.span
                            className="nf-arrow"
                            variants={{ hover: { x: dir === "rtl" ? -4 : 4 } }}
                        >
                            <ArrowIcon />
                        </motion.span>
                    </MagneticLink>
                    {showContact && (
                        <MagneticLink
                            href={contactLink || "mailto:"}
                            className="nf-btn nf-btn-ghost"
                            still={still}
                        >
                            {lang === "ar" ? contactAr : contactEn}
                        </MagneticLink>
                    )}
                </motion.div>

                {showPass && (
                    <motion.div
                        className="nf-pass-stage"
                        initial={
                            still
                                ? false
                                : {
                                      opacity: 0,
                                      y: 40,
                                      rotate: dir === "rtl" ? -4 : 4,
                                  }
                        }
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ delay: 1.05, duration: 1, ease: EASE }}
                    >
                        <motion.div
                            className="nf-pass"
                            style={
                                still
                                    ? undefined
                                    : { rotateX: tiltX, rotateY: tiltY }
                            }
                            initial={still ? false : "hidden"}
                            animate="show"
                        >
                            <div className="nf-pass-main">
                                <div className="nf-pass-top">
                                    <span className="nf-pass-label">
                                        <PlaneIcon size={13} /> {t.passTitle}
                                    </span>
                                    <span className="nf-mono">TA 404</span>
                                </div>
                                <div className="nf-route">
                                    <div className="nf-stop">
                                        <b className="nf-mono">PRV</b>
                                        <small>{t.from}</small>
                                    </div>
                                    <div className="nf-route-line">
                                        <motion.span
                                            className={
                                                "nf-route-plane" +
                                                (dir === "rtl"
                                                    ? " nf-flip"
                                                    : "")
                                            }
                                            animate={
                                                still
                                                    ? undefined
                                                    : {
                                                          left: [
                                                              "6%",
                                                              "80%",
                                                              "6%",
                                                          ],
                                                      }
                                            }
                                            transition={{
                                                duration: 6,
                                                ease: "easeInOut",
                                                repeat: Infinity,
                                            }}
                                        >
                                            <PlaneIcon size={18} />
                                        </motion.span>
                                    </div>
                                    <div className="nf-stop">
                                        <b className="nf-mono">???</b>
                                        <small>{t.to}</small>
                                    </div>
                                </div>
                                <div className="nf-fields">
                                    <div>
                                        <small>{t.gate}</small>
                                        <b className="nf-mono">404</b>
                                    </div>
                                    <div>
                                        <small>{t.seat}</small>
                                        <b className="nf-mono">4A</b>
                                    </div>
                                    <div>
                                        <small>{t.status}</small>
                                        <StatusTicker
                                            items={t.statuses}
                                            still={still}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="nf-pass-stub">
                                <Barcode seed="TURKI404" />
                                <span className="nf-mono nf-stub-code">
                                    TA404 · 4A
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </main>
        </section>
    )
}

// ---------- styles ----------

const CSS = `
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}

.nf{
  --nf-bg:var(--nf-bg-light);--nf-ink:var(--nf-ink-light);
  --nf-surface:#ffffff;--nf-surface-glass:rgba(255,255,255,.92);
  --nf-hair:rgba(13,14,18,.08);--nf-hair-strong:rgba(13,14,18,.12);
  --nf-muted:color-mix(in srgb,var(--nf-ink) 58%,transparent);
  --nf-cloud:#ffffff;--nf-cloud-shadow:rgba(20,149,255,.10);
  --nf-lift:0 10px 30px -16px rgba(15,23,42,.34),0 2px 8px -5px rgba(15,23,42,.16);
  --nf-lift-hi:0 30px 70px -30px rgba(15,23,42,.35),0 8px 20px -12px rgba(15,23,42,.18);
  position:relative;width:100%;height:100%;min-height:max(var(--nf-min),100svh);overflow:hidden;overflow:clip;isolation:isolate;
  display:flex;align-items:center;justify-content:center;
  background:var(--nf-bg);color:var(--nf-ink);
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;
  transition:background-color .6s ease,color .6s ease}
.nf[data-theme=dark]{
  --nf-bg:var(--nf-bg-dark);--nf-ink:var(--nf-ink-dark);
  --nf-surface:#151922;--nf-surface-glass:rgba(28,31,39,.92);
  --nf-hair:rgba(255,255,255,.08);--nf-hair-strong:rgba(255,255,255,.14);
  --nf-cloud:rgba(255,255,255,.05);--nf-cloud-shadow:transparent;
  --nf-lift:0 12px 32px -16px rgba(0,0,0,.75),0 2px 8px -5px rgba(0,0,0,.5);
  --nf-lift-hi:0 30px 80px -30px rgba(0,0,0,.85),0 8px 20px -12px rgba(0,0,0,.6)}
.nf.nf-canvas{min-height:var(--nf-min)}
.nf *{box-sizing:border-box}
.nf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.nf-mono{font-family:"SF Mono",ui-monospace,"JetBrains Mono",Menlo,monospace;font-feature-settings:"tnum";direction:ltr;unicode-bidi:isolate}

/* ---- atmosphere ---- */
.nf-glow{position:absolute;inset:-25% -10% auto;height:75%;z-index:-2;pointer-events:none;
  background:radial-gradient(55% 60% at 50% 32%,color-mix(in srgb,var(--nf-accent) 13%,transparent),transparent 72%);
  transition:opacity .6s}
.nf[data-theme=dark] .nf-glow{background:radial-gradient(50% 55% at 50% 30%,color-mix(in srgb,var(--nf-accent) 16%,transparent),transparent 70%)}
.nf-dots{position:absolute;inset:0;z-index:-1;pointer-events:none;
  background-image:radial-gradient(color-mix(in srgb,var(--nf-ink) 9%,transparent) .8px,transparent 1.1px);
  background-size:24px 24px;
  -webkit-mask-image:radial-gradient(ellipse 70% 65% at 50% 45%,#000 25%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 65% at 50% 45%,#000 25%,transparent 80%)}
.nf-grain{position:absolute;inset:0;z-index:4;pointer-events:none;opacity:.035;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.nf[data-theme=dark] .nf-grain{opacity:.06;mix-blend-mode:screen}

.nf-stars{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity .8s ease}
.nf[data-theme=dark] .nf-stars{opacity:1}
.nf-stars i{position:absolute;border-radius:50%;background:#fff;opacity:.7;animation:nf-twinkle 3.6s ease-in-out infinite}
@keyframes nf-twinkle{50%{opacity:.15}}

.nf-clouds{position:absolute;inset:0;pointer-events:none}
.nf-clouds-near{z-index:2}
.nf-cloud{position:absolute;display:block;aspect-ratio:200/90;
  filter:drop-shadow(0 12px 22px var(--nf-cloud-shadow));transition:filter .6s}

.nf-flight-wrap{position:absolute;inset:0;pointer-events:none}
.nf-flight{width:100%;height:100%;display:block}
.nf-flip{transform:scaleX(-1)}
.nf-navlight{fill:#ff5a5f;animation:nf-blink 1.4s steps(1) infinite}
@keyframes nf-blink{50%{opacity:0}}

/* ---- language pill (same as the home page) ---- */
.nf-bar{position:absolute;z-index:6;top:calc(12px + env(safe-area-inset-top,0px));left:clamp(14px,4vw,32px)}
.nf-lang{position:relative;display:inline-flex;align-items:center;gap:2px;padding:4px;border-radius:999px;direction:ltr;
  background:var(--nf-surface-glass);border:1px solid var(--nf-hair-strong);box-shadow:var(--nf-lift);
  backdrop-filter:blur(12px) saturate(150%);-webkit-backdrop-filter:blur(12px) saturate(150%);
  transition:background-color .4s ease,border-color .4s ease}
.nf-lang-knob{position:absolute;z-index:0;top:4px;left:4px;width:36px;height:36px;border-radius:50%;
  background:var(--nf-ink);transform:translate3d(0,0,0);
  transition:transform .42s cubic-bezier(.16,1,.3,1),background-color .45s ease}
.nf[data-lang=en] .nf-lang-knob{transform:translate3d(38px,0,0)}
.nf-lang-opt{position:relative;z-index:1;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:none;
  color:var(--nf-ink);font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;opacity:.58;
  -webkit-tap-highlight-color:transparent;transition:color .3s ease,opacity .3s ease}
.nf-lang-opt[aria-pressed=true]{color:var(--nf-bg);opacity:1;font-weight:700}
.nf-lang-opt:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--nf-accent) 45%,transparent)}

/* ---- main ---- */
.nf-main{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;text-align:center;
  padding:108px 24px 72px;width:100%;max-width:920px}

.nf-digits{display:flex;align-items:center;justify-content:center;gap:clamp(4px,1vw,14px);direction:ltr;
  font-size:clamp(108px,19vw,236px);line-height:.86;font-weight:900;letter-spacing:-.045em}
.nf-digit{display:inline-block;padding:0 .02em;
  background:linear-gradient(180deg,var(--nf-ink) 0%,var(--nf-ink) 55%,color-mix(in srgb,var(--nf-ink) 72%,var(--nf-bg)) 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent}

/* ---- cabin window ---- */
.nf-window{all:unset;position:relative;display:block;cursor:pointer;width:.6em;height:.84em;-webkit-tap-highlight-color:transparent}
.nf-window:focus-visible .nf-hull{box-shadow:0 0 0 3px var(--nf-accent),var(--nf-lift-hi)}
.nf-hull{position:absolute;inset:0;border-radius:44% / 34%;padding:.04em;
  background:linear-gradient(160deg,#ffffff 0%,#eef1f6 45%,#d9dee7 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(13,14,18,.06),0 1px 1px rgba(13,14,18,.06),var(--nf-lift-hi);
  transition:background .6s ease,box-shadow .6s ease}
.nf[data-theme=dark] .nf-hull{background:linear-gradient(160deg,#323846 0%,#232833 50%,#191d26 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.10),inset 0 -1px 0 rgba(0,0,0,.4),var(--nf-lift-hi)}
.nf-bezel{position:relative;display:block;width:100%;height:100%;border-radius:42% / 32%;padding:.03em;
  background:linear-gradient(180deg,#e3e7ee,#f7f8fa);
  box-shadow:inset 0 2px 6px rgba(13,14,18,.18),inset 0 -1px 0 rgba(255,255,255,.8)}
.nf[data-theme=dark] .nf-bezel{background:linear-gradient(180deg,#141821,#262b36);box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}
.nf-glass{position:relative;display:block;width:100%;height:100%;overflow:hidden;border-radius:40% / 30%;
  box-shadow:inset 0 3px 10px rgba(13,14,18,.28)}
.nf-sky{position:absolute;inset:0;transition:opacity .6s ease}
.nf-sky-day{background:linear-gradient(180deg,#4aa6ff 0%,#8fcaff 50%,#e4f2ff 100%)}
.nf-sky-night{opacity:0;background:radial-gradient(120% 90% at 30% 20%,#1b2a4a 0%,#0b1222 70%)}
.nf[data-theme=dark] .nf-sky-night{opacity:1}
.nf[data-theme=dark] .nf-sky-day{opacity:0}
.nf-moon{position:absolute;top:22%;left:28%;width:22%;aspect-ratio:1;border-radius:50%;
  box-shadow:inset -.06em .02em 0 0 #f5f1e6;filter:drop-shadow(0 0 6px rgba(255,248,220,.5))}
.nf-glass-clouds{position:absolute;inset:0;display:flex;width:200%}
.nf-glass-strip{position:relative;width:50%;height:100%}
.nf-puff{position:absolute;display:block;border-radius:999px;background:#fff;box-shadow:0 4px 10px rgba(20,90,160,.15)}
.nf-puff::before,.nf-puff::after{content:"";position:absolute;border-radius:50%;background:#fff}
.nf-puff-a{left:10%;top:30%;width:52%;height:11%}
.nf-puff-a::before{width:46%;aspect-ratio:1;left:14%;bottom:30%}
.nf-puff-a::after{width:34%;aspect-ratio:1;left:48%;bottom:20%}
.nf-puff-b{left:58%;top:62%;width:38%;height:8%;opacity:.85}
.nf-puff-b::before{width:48%;aspect-ratio:1;left:20%;bottom:30%}
.nf-shade{position:absolute;inset:0;
  background:
    repeating-linear-gradient(180deg,transparent 0 9px,rgba(13,14,18,.025) 9px 10px),
    linear-gradient(180deg,#fbfbfc 0%,#eceef2 70%,#e2e5eb 100%);
  box-shadow:0 6px 12px rgba(13,14,18,.22);transition:background .6s ease}
.nf[data-theme=dark] .nf-shade{background:
    repeating-linear-gradient(180deg,transparent 0 9px,rgba(255,255,255,.025) 9px 10px),
    linear-gradient(180deg,#2a2f3b 0%,#1f232d 100%)}
.nf-grip{position:absolute;left:34%;right:34%;bottom:6%;height:3.2%;border-radius:9px;background:rgba(13,14,18,.2);
  box-shadow:inset 0 1px 1px rgba(0,0,0,.2)}
.nf[data-theme=dark] .nf-grip{background:rgba(255,255,255,.22)}
.nf-gloss{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(125deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,.08) 34%,transparent 35%)}
.nf-tip{position:absolute;left:50%;bottom:calc(100% + 14px);translate:-50% 0;white-space:nowrap;pointer-events:none;
  padding:7px 12px;border-radius:999px;font-size:13px;font-weight:600;letter-spacing:0;line-height:1;
  background:var(--nf-ink);color:var(--nf-bg);box-shadow:var(--nf-lift)}

/* ---- text ---- */
.nf-title{margin:30px 0 0;font-size:clamp(28px,4vw,46px);line-height:1.22;font-weight:700;letter-spacing:-.015em;
  max-width:16em;text-wrap:balance}
.nf-word-mask{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
.nf-word{display:inline-block}
.nf-message{margin:14px 0 0;max-width:33em;font-size:clamp(15px,1.4vw,17px);line-height:1.75;color:var(--nf-muted)}

/* ---- buttons ---- */
.nf-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:30px}
.nf-btn{position:relative;display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 24px;border-radius:999px;
  font-weight:700;font-size:15px;letter-spacing:-.005em;text-decoration:none;white-space:nowrap;
  transition:background-color .4s ease,color .4s ease,box-shadow .3s ease}
.nf-btn-main{background:var(--nf-ink);color:var(--nf-bg);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 1px 2px rgba(13,14,18,.2),0 12px 28px -12px color-mix(in srgb,var(--nf-accent) 70%,transparent)}
.nf-btn-main:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 1px 2px rgba(13,14,18,.2),0 18px 36px -12px color-mix(in srgb,var(--nf-accent) 85%,transparent)}
.nf-btn-ghost{background:var(--nf-surface-glass);color:var(--nf-ink);border:1px solid var(--nf-hair-strong);
  box-shadow:0 1px 2px rgba(13,14,18,.05);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.nf-btn:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--nf-accent) 45%,transparent)}
.nf-arrow{display:inline-flex}
[dir=rtl] .nf-arrow svg{transform:scaleX(-1)}

/* ---- boarding pass ---- */
.nf-pass-stage{margin-top:52px;perspective:1100px;width:min(540px,100%)}
.nf-pass{display:flex;border-radius:20px;background:var(--nf-surface);text-align:start;transform-style:preserve-3d;
  border:1px solid var(--nf-hair);box-shadow:var(--nf-lift-hi);transition:background-color .6s ease,border-color .6s ease}
.nf-pass-main{flex:1;padding:18px 22px 18px}
.nf-pass-top{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--nf-muted)}
.nf-pass-label{display:inline-flex;align-items:center;gap:6px;font-weight:600}
.nf-pass-top .nf-mono{font-size:11px;letter-spacing:.14em;font-weight:600}
.nf-route{display:flex;align-items:center;gap:14px;margin-top:12px}
.nf-stop b{display:block;font-size:28px;font-weight:700;letter-spacing:.02em;line-height:1.1}
.nf-stop small{font-size:11.5px;color:var(--nf-muted)}
.nf-route-line{position:relative;flex:1;height:22px;
  background:linear-gradient(90deg,var(--nf-hair-strong) 55%,transparent 0) center/7px 1px repeat-x}
.nf-route-plane{position:absolute;top:2px;display:inline-flex}
.nf-fields{display:flex;gap:24px;margin-top:14px;padding-top:12px;border-top:1px solid var(--nf-hair)}
.nf-fields small{display:block;font-size:10.5px;margin-bottom:2px;color:var(--nf-muted)}
.nf-fields b{font-size:15px;font-weight:600}
.nf-ticker{display:inline-flex;align-items:center;gap:7px;font-weight:600;font-size:14px;height:20px;overflow:hidden}
.nf-ticker>span:last-child{display:inline-block}
.nf-pulse{width:7px;height:7px;border-radius:50%;background:var(--nf-accent);flex:none;animation:nf-pulse 1.8s infinite}
@keyframes nf-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--nf-accent) 60%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}

.nf-pass-stub{position:relative;width:140px;flex:none;padding:18px 16px;display:flex;flex-direction:column;
  justify-content:space-between;align-items:center;gap:10px;border-inline-start:1.5px dashed var(--nf-hair-strong)}
.nf-pass-stub::before,.nf-pass-stub::after{content:"";position:absolute;inset-inline-start:-10px;width:18px;height:18px;
  border-radius:50%;background:var(--nf-bg);transition:background-color .6s ease}
.nf-pass-stub::before{top:-10px;box-shadow:inset 0 -1px 0 var(--nf-hair)}
.nf-pass-stub::after{bottom:-10px;box-shadow:inset 0 1px 0 var(--nf-hair)}
.nf-barcode{display:flex;align-items:stretch;height:60px;direction:ltr}
.nf-barcode i{display:block;background:var(--nf-ink);transform-origin:bottom;transition:background-color .6s}
.nf-stub-code{font-size:10.5px;font-weight:600;letter-spacing:.14em;color:var(--nf-muted)}

@media (max-width:640px){
  .nf-main{padding:96px 18px 56px}
  .nf-btn{height:46px;padding:0 20px;font-size:14.5px}
  .nf-pass{flex-direction:column}
  .nf-pass-stub{width:auto;flex-direction:row;gap:14px;border-inline-start:0;border-top:1.5px dashed var(--nf-hair-strong)}
  .nf-pass-stub::before,.nf-pass-stub::after{top:-10px;bottom:auto;inset-inline-start:auto}
  .nf-pass-stub::before{left:-10px}.nf-pass-stub::after{right:-10px}
  .nf-barcode{height:36px}
  .nf-stop b{font-size:22px}
  .nf-cloud{max-width:40vw}
}
@media (max-width:480px){
  .nf-lang-opt,.nf-lang-knob{width:34px;height:34px}
  .nf[data-lang=en] .nf-lang-knob{transform:translate3d(36px,0,0)}
}
@media (prefers-reduced-motion:reduce){
  .nf-pulse,.nf-stars i,.nf-navlight{animation:none}
}
`

// ---------- right-panel controls ----------
