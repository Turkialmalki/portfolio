// @ts-nocheck
"use client";
// Mentoring — consulting & teaching, as two event badges on lanyards.
//
// When the section scrolls into view the badges drop in from above, swing on
// their straps and settle. Hover a badge (or tap it on a phone) and it flips
// over to show the details and the link.

import * as React from "react"
import { useRef, useState } from "react"

import {
    motion,
    useInView,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion"
import { useLanguage, useSiteGlobals } from "./Shared"
import { ASSET_BASE as __A } from "./Content"

const EASE = [0.16, 1, 0.3, 1] as const
const HASHPLUS_URL =
    "https://learn.ihashplus.com/platform/teacher/turkialmalki202200"

const COPY = {
    ar: {
        title: "الاستشارات والتدريس",
        sub: "ناقش معي فكرة منتجك أو تعلّم معي أساسيات البرمجة.",
        nTag: "استشارات",
        nTitle: "مستشار تقني على Nawafeth",
        nBody: "جلسات استشارية في التقنية وبناء المنتجات. ابحث عن اسمي في تطبيق Nawafeth واحجز موعدك.",
        nRate: "تقييم 5.0 من 77 مراجعة",
        hTag: "تدريس",
        hTitle: "مدرّس على Hash+",
        hBody: "أشارك خبرتي مع المتعلمين على منصة Hash+.",
        hCta: "عرض ملفي",
    },
    en: {
        title: "Consulting & teaching",
        sub: "Bring a product question to a session or learn to code with me.",
        nTag: "Consulting",
        nTitle: "Tech consultant on Nawafeth",
        nBody: "Advisory sessions on technology and building products. Find my name in the Nawafeth app and pick a time.",
        nRate: "5.0 rating from 77 reviews",
        hTag: "Teaching",
        hTitle: "Teacher on Hash+",
        hBody: "I share what I know with learners on the Hash+ platform.",
        hCta: "View my profile",
    },
}
type CopyKey = keyof (typeof COPY)["en"]

const UI = {
    ar: {
        details: "اعرف أكثر",
        back: "رجوع",
        book: "احجز مكالمة",
        hint: "مرّر على البطاقة لتقلبها",
    },
    en: {
        details: "Learn more",
        back: "Flip back",
        book: "Book a call",
        hint: "Hover a badge to flip it",
    },
}

// ---------- small pieces ----------

function Arrow() {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path
                d="M4 10 10 4M5 4h5v5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function FlipIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path
                d="M13 6.5A5.5 5.5 0 0 0 3.2 4.3M3 9.5a5.5 5.5 0 0 0 9.8 2.2M3 2v2.6h2.6M13 14v-2.6h-2.6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function Stars() {
    return (
        <span className="mt-stars" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="13" height="13" viewBox="0 0 20 20">
                    <path
                        fill="currentColor"
                        d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"
                    />
                </svg>
            ))}
        </span>
    )
}

// ---------- one badge ----------

type BadgeProps = {
    index: number
    tag: string
    title: string
    body: string
    rate?: string
    cta: string
    href: string
    front: string
    back: string
    accent: string
    strap: number
    show: boolean
    still: boolean
    ui: (typeof UI)["en"]
}

function Badge(props: BadgeProps) {
    const {
        index,
        tag,
        title,
        body,
        rate,
        cta,
        href,
        front,
        back,
        accent,
        strap,
        show,
        still,
        ui,
    } = props
    const [flipped, setFlipped] = useState(false)
    const [landed, setLanded] = useState(still)
    const backLink = useRef<HTMLAnchorElement>(null)

    // Tilt and sheen follow the cursor while hovering.
    const rx = useMotionValue(0)
    const ry = useMotionValue(0)
    const tiltX = useSpring(rx, { stiffness: 200, damping: 18 })
    const tiltY = useSpring(ry, { stiffness: 200, damping: 18 })
    const sheenX = useTransform(tiltY, [-10, 10], [20, 80])
    const sheenY = useTransform(tiltX, [10, -10], [20, 80])
    const sheen = useMotionTemplate`radial-gradient(60% 50% at ${sheenX}% ${sheenY}%, rgba(255,255,255,.55), transparent 70%)`

    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (still || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        ry.set(px * 14)
        rx.set(-py * 10)
    }
    const reset = () => {
        rx.set(0)
        ry.set(0)
    }

    const drop = -(strap + 640)
    const swing = index % 2 ? 9 : -7

    return (
        <motion.div
            className="mt-hang"
            style={
                {
                    "--accent": accent,
                    "--strap": `${strap}px`,
                } as React.CSSProperties
            }
            initial={false}
            animate={
                show
                    ? { y: 0, rotate: 0, opacity: 1 }
                    : { y: drop, rotate: swing, opacity: 0 }
            }
            transition={
                still
                    ? { duration: 0 }
                    : {
                          y: {
                              type: "spring",
                              stiffness: 70,
                              damping: 11,
                              mass: 1.1,
                              delay: 0.15 + index * 0.22,
                          },
                          rotate: {
                              type: "spring",
                              stiffness: 60,
                              damping: 4.5,
                              mass: 1,
                              delay: 0.25 + index * 0.22,
                          },
                          opacity: {
                              duration: 0.2,
                              delay: 0.15 + index * 0.22,
                          },
                      }
            }
            onAnimationComplete={() => show && setLanded(true)}
        >
            <div
                className={"mt-sway" + (landed && !still ? " is-on" : "")}
                style={{ animationDelay: `${index * -2.3}s` }}
            >
                <i className="mt-strap" aria-hidden />
                <i className="mt-clip" aria-hidden>
                    <b />
                </i>

                <div
                    className="mt-stage"
                    onPointerMove={onMove}
                    onPointerEnter={(e) =>
                        e.pointerType !== "touch" && landed && setFlipped(true)
                    }
                    onPointerLeave={(e) => {
                        reset()
                        if (e.pointerType !== "touch") setFlipped(false)
                    }}
                >
                    <motion.div
                        className="mt-tilt"
                        style={{ rotateX: tiltX, rotateY: tiltY }}
                    >
                        <motion.div
                            className="mt-card"
                            initial={false}
                            animate={{ rotateY: flipped ? 180 : 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 140,
                                damping: 17,
                                mass: 0.9,
                            }}
                        >
                            {/* front */}
                            <div
                                className="mt-face mt-front"
                                aria-hidden={flipped}
                            >
                                <span className="mt-slot" aria-hidden />
                                <header>
                                    <span className="mt-tag">
                                        <i />
                                        {tag}
                                    </span>
                                    <small dir="ltr">0{index + 1} / 02</small>
                                </header>
                                <div className="mt-photo">
                                    <img
                                        src={front}
                                        alt=""
                                        draggable={false}
                                        loading="lazy"
                                    />
                                </div>
                                <h3>{title}</h3>
                                <footer>
                                    <span>{ui.details}</span>
                                    <button
                                        type="button"
                                        className="mt-flip"
                                        aria-label={ui.details}
                                        tabIndex={flipped ? -1 : 0}
                                        onClick={() => {
                                            setFlipped(true)
                                            requestAnimationFrame(() =>
                                                backLink.current?.focus({
                                                    preventScroll: true,
                                                })
                                            )
                                        }}
                                    >
                                        <FlipIcon />
                                    </button>
                                </footer>
                                <motion.span
                                    className="mt-sheen"
                                    style={{ background: sheen }}
                                    aria-hidden
                                />
                            </div>

                            {/* back */}
                            <div
                                className="mt-face mt-back"
                                aria-hidden={!flipped}
                            >
                                <span
                                    className="mt-back-photo"
                                    style={{
                                        backgroundImage: `url(${JSON.stringify(back)})`,
                                    }}
                                />
                                <span className="mt-slot" aria-hidden />
                                <header>
                                    <span className="mt-tag">
                                        <i />
                                        {tag}
                                    </span>
                                    <small dir="ltr">0{index + 1} / 02</small>
                                </header>
                                <div className="mt-back-body">
                                    <p>{body}</p>
                                    {rate && (
                                        <span className="mt-rate">
                                            <Stars />
                                            {rate}
                                        </span>
                                    )}
                                </div>
                                <footer>
                                    <a
                                        ref={backLink}
                                        className="mt-cta"
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        tabIndex={flipped ? 0 : -1}
                                    >
                                        {cta}
                                        <Arrow />
                                    </a>
                                    <button
                                        type="button"
                                        className="mt-flip"
                                        aria-label={ui.back}
                                        tabIndex={flipped ? 0 : -1}
                                        onClick={() => setFlipped(false)}
                                    >
                                        <FlipIcon />
                                    </button>
                                </footer>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    )
}

// ---------- section ----------

/**
 * Consulting & teaching — Turki portfolio kit. Width: Fill · Height: Fit.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 860
 */
export default function Mentoring(overrides) {
    const props = {
        consultUrl: "https://cal.com/turki-almalki/15min",
        consultAccent: "#2F5BD3",
        profile: HASHPLUS_URL,
        teachAccent: "#2E7D5B",
        strapA: 190,
        strapB: 270,
        ...overrides,
    }
    useSiteGlobals(true)
    const { lang } = useLanguage()
    const ar = lang === "ar"
    const isCanvas = false
    const reduce = useReducedMotion()
    const still = isCanvas || !!reduce

    const text = (k: CopyKey) => props[lang + k] || COPY[lang][k]
    const ui = UI[lang]

    const ref = useRef<HTMLElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.3 })
    const show = still || inView

    const consultAccent = props.consultAccent || "#2F5BD3"
    const teachAccent = props.teachAccent || "#2E7D5B"
    const words = text("title").split(" ")

    return (
        <section
            ref={ref}
            id="mentoring"
            className="mt"
            dir={ar ? "rtl" : "ltr"}
            lang={lang}
        >
            <style>{CSS}</style>
            <div className="mt-bg" aria-hidden />
            <div className="mt-bar" aria-hidden />

            <div className="mt-copy">
                <h2 key={lang}>
                    {words.map((w, i) => (
                        <React.Fragment key={i}>
                            <span className="mt-mask">
                                <motion.span
                                    className="mt-word"
                                    initial={false}
                                    animate={show ? { y: "0%" } : { y: "110%" }}
                                    transition={{
                                        duration: 0.9,
                                        delay: 0.05 + i * 0.06,
                                        ease: EASE,
                                    }}
                                >
                                    {w}
                                </motion.span>
                            </span>
                            {i < words.length - 1 ? " " : null}
                        </React.Fragment>
                    ))}
                </h2>
                <motion.p
                    initial={false}
                    animate={
                        show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                    }
                    transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                >
                    {text("sub")}
                </motion.p>
                <motion.span
                    className="mt-hint"
                    initial={false}
                    animate={show ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                >
                    <FlipIcon />
                    {ui.hint}
                </motion.span>
            </div>

            <div className="mt-badges">
                <Badge
                    index={0}
                    tag={text("nTag")}
                    title={text("nTitle")}
                    body={text("nBody")}
                    rate={text("nRate")}
                    cta={ui.book}
                    href={
                        props.consultUrl ||
                        "https://cal.com/turki-almalki/15min"
                    }
                    front={props.portrait?.src || __A + "/turki.jpg"}
                    back={props.photo?.src || __A + "/life/nawafeth.jpg"}
                    accent={consultAccent}
                    strap={props.strapA ?? 190}
                    show={show}
                    still={still}
                    ui={ui}
                />
                <Badge
                    index={1}
                    tag={text("hTag")}
                    title={text("hTitle")}
                    body={text("hBody")}
                    cta={text("hCta")}
                    href={props.profile || HASHPLUS_URL}
                    front={props.teachPhoto?.src || __A + "/speaking-stage.jpg"}
                    back={props.teachPhoto?.src || __A + "/speaking-stage.jpg"}
                    accent={teachAccent}
                    strap={props.strapB ?? 270}
                    show={show}
                    still={still}
                    ui={ui}
                />
            </div>
        </section>
    )
}

const CSS = `
.mt{--mt-ink:var(--text-primary,#14233c);--mt-muted:var(--text-secondary,#5b6b84);
  --mt-card:#ffffff;--mt-card-2:#f3f6fb;--mt-hair:rgba(20,35,60,.08);
  position:relative;isolation:isolate;box-sizing:border-box;width:100%;min-height:max(100svh,820px);
  display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);align-items:center;gap:clamp(24px,4vw,64px);
  padding:0 clamp(20px,6vw,96px) clamp(60px,8vw,110px);overflow:hidden;overflow:clip;color:var(--mt-ink);
  font-family:var(--font-thmanyah,inherit);-webkit-font-smoothing:antialiased}
[data-theme=dark] .mt{--mt-card:#171b24;--mt-card-2:#11151d;--mt-hair:rgba(255,255,255,.08)}
.mt *{box-sizing:border-box}
.mt-bg{position:absolute;inset:0;z-index:-2;
  background:
    radial-gradient(50% 45% at 72% 35%,rgba(47,91,211,.12),transparent 70%),
    radial-gradient(40% 40% at 30% 80%,rgba(46,125,91,.08),transparent 70%),
    linear-gradient(180deg,#eaf2ff 0%,#f7f9ff 60%,#fbfcff 100%)}
[data-theme=dark] .mt-bg{background:
    radial-gradient(50% 45% at 72% 35%,rgba(70,110,230,.16),transparent 70%),
    linear-gradient(180deg,#0e1320 0%,#0d0f15 100%)}
.mt-bg::after{content:"";position:absolute;inset:0;
  background:radial-gradient(circle,rgba(20,35,60,.09) .8px,transparent 1.1px) 0 0/24px 24px;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 60% 50%,#000 30%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 70% at 60% 50%,#000 30%,transparent 80%)}
[data-theme=dark] .mt-bg::after{background-image:radial-gradient(circle,rgba(255,255,255,.07) .8px,transparent 1.1px)}
/* the rail the lanyards hang from */
.mt-bar{position:absolute;top:0;left:0;right:0;height:10px;z-index:3;
  background:linear-gradient(180deg,rgba(20,35,60,.10),transparent)}

/* ---- copy ---- */
.mt-copy{position:relative;z-index:2;padding-top:clamp(80px,12vw,140px)}
.mt-copy h2{margin:0;font-size:clamp(40px,5.6vw,84px);line-height:1.05;font-weight:800;letter-spacing:-.045em;text-wrap:balance}
[dir=rtl] .mt-copy h2{line-height:1.25;letter-spacing:0}
.mt-mask{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}
.mt-word{display:inline-block}
.mt-copy p{margin:18px 0 0;max-width:26em;font-size:clamp(16px,1.5vw,19px);line-height:1.75;color:var(--mt-muted)}
.mt-hint{display:inline-flex;align-items:center;gap:8px;margin-top:26px;padding:8px 14px;border-radius:999px;font-size:13px;font-weight:600;
  color:var(--mt-muted);background:color-mix(in srgb,var(--mt-card) 70%,transparent);border:1px solid var(--mt-hair);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}

/* ---- badges ---- */
.mt-badges{position:relative;z-index:2;display:flex;justify-content:center;align-items:flex-start;gap:clamp(18px,3vw,44px);
  align-self:start;min-height:100%}
.mt-hang{position:relative;width:clamp(260px,25vw,350px);transform-origin:50% 0;will-change:transform}
.mt-sway{transform-origin:50% 0;padding-top:var(--strap)}
.mt-sway.is-on{animation:mt-sway 7s ease-in-out infinite}
@keyframes mt-sway{0%,100%{transform:rotate(-1.1deg)}50%{transform:rotate(1.1deg)}}

.mt-strap{position:absolute;top:-20px;left:50%;width:30px;height:calc(var(--strap) + 20px - 18px);margin-left:-15px;border-radius:0 0 6px 6px;
  background:
    repeating-linear-gradient(0deg,rgba(255,255,255,.08) 0 2px,transparent 2px 4px),
    linear-gradient(90deg,rgba(0,0,0,.22),transparent 22%,transparent 78%,rgba(0,0,0,.22)),
    var(--accent);
  box-shadow:0 2px 6px rgba(0,0,0,.18)}
.mt-strap::after{content:"";position:absolute;left:8px;right:8px;top:0;bottom:8px;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.22) 0 10px,transparent 10px 20px);opacity:.25}
.mt-clip{position:absolute;left:50%;top:calc(var(--strap) - 30px);width:42px;height:44px;margin-left:-21px;z-index:2}
.mt-clip::before{content:"";position:absolute;left:8px;right:8px;top:0;height:16px;border-radius:5px;
  background:linear-gradient(180deg,#e9edf3,#aab3c0);box-shadow:inset 0 1px 0 #fff,0 2px 4px rgba(0,0,0,.25)}
.mt-clip b{position:absolute;left:50%;top:12px;width:22px;height:32px;margin-left:-11px;border-radius:11px;
  border:3.5px solid #b8c0cc;border-top-color:#eef1f5;box-shadow:0 2px 4px rgba(0,0,0,.2)}

.mt-stage{position:relative;perspective:1300px;cursor:pointer}
.mt-tilt{transform-style:preserve-3d}
.mt-card{position:relative;display:grid;transform-style:preserve-3d;will-change:transform}
.mt-face{grid-area:1/1;position:relative;overflow:hidden;border-radius:22px;padding:30px 18px 18px;
  -webkit-backface-visibility:hidden;backface-visibility:hidden;
  box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 0 0 1px var(--mt-hair),0 2px 4px rgba(20,35,60,.06),0 30px 60px -28px rgba(20,35,60,.45)}
.mt-front{background:linear-gradient(180deg,var(--mt-card),var(--mt-card-2))}
.mt-back{transform:rotateY(180deg);color:#fff;display:flex;flex-direction:column;
  background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 88%,#fff 12%),color-mix(in srgb,var(--accent) 80%,#000 20%))}
.mt-back-photo{position:absolute;inset:0;z-index:-1;background-size:cover;background-position:center;opacity:.1;filter:grayscale(1);
  -webkit-mask-image:linear-gradient(180deg,transparent 35%,#000);mask-image:linear-gradient(180deg,transparent 35%,#000)}
.mt-slot{position:absolute;top:10px;left:50%;width:46px;height:8px;margin-left:-23px;border-radius:6px;
  background:rgba(20,35,60,.16);box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}
.mt-back .mt-slot{background:rgba(0,0,0,.28)}

.mt-face header{display:flex;align-items:center;justify-content:space-between;gap:10px}
.mt-tag{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:800;color:var(--accent)}
.mt-tag i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px color-mix(in srgb,currentColor 18%,transparent)}
.mt-back .mt-tag{color:#fff}
.mt-face header small{font-family:"SF Mono",ui-monospace,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:.12em;opacity:.6}

.mt-photo{margin-top:14px;aspect-ratio:16/11;border-radius:14px;overflow:hidden;background:var(--mt-card-2);
  box-shadow:inset 0 0 0 1px var(--mt-hair)}
.mt-photo img{display:block;width:100%;height:100%;object-fit:cover}
.mt-face h3{margin:16px 2px 0;font-size:clamp(19px,1.8vw,23px);line-height:1.3;font-weight:800;letter-spacing:-.01em}
[dir=rtl] .mt-face h3{letter-spacing:0}
.mt-face footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;padding-top:14px;
  border-top:1px solid var(--mt-hair);font-size:13.5px;font-weight:700;color:var(--mt-muted)}
.mt-back footer{border-top-color:rgba(255,255,255,.2);color:#fff;margin-top:auto}
.mt-flip{display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;cursor:pointer;
  background:var(--accent);color:#fff;box-shadow:0 6px 16px -6px var(--accent);transition:transform .4s cubic-bezier(.16,1,.3,1)}
.mt-flip:hover{transform:rotate(-30deg)}
.mt-back .mt-flip{background:rgba(255,255,255,.18);box-shadow:none}
.mt-flip:focus-visible,.mt-cta:focus-visible{outline:2px solid #fff;outline-offset:2px}
.mt-front .mt-flip:focus-visible{outline-color:var(--accent)}
.mt-sheen{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;opacity:.9}

.mt-back-body{margin-top:18px}
.mt-back-body p{margin:0;font-size:clamp(16px,1.5vw,18px);line-height:1.7;font-weight:600}
.mt-rate{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13px;font-weight:700;opacity:.95}
.mt-stars{display:inline-flex;gap:2px;color:#FFD166}
.mt-cta{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:999px;text-decoration:none;
  font-size:14px;font-weight:800;background:#fff;color:var(--accent);box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
.mt-cta svg{transition:transform .35s cubic-bezier(.16,1,.3,1)}
.mt-cta:hover svg{transform:translate(2px,-2px)}
[dir=rtl] .mt-cta svg{transform:scaleX(-1)}
[dir=rtl] .mt-cta:hover svg{transform:scaleX(-1) translate(2px,-2px)}

@media (max-width:900px){
  .mt{grid-template-columns:1fr;gap:8px;padding-bottom:70px}
  .mt-copy{padding-top:72px;text-align:center}
  .mt-copy p{margin-inline:auto}
  .mt-hint{display:none}
  .mt-badges{flex-direction:column;align-items:center;gap:0}
  .mt-badges .mt-hang + .mt-hang .mt-sway{padding-top:90px}
  .mt-badges .mt-hang + .mt-hang .mt-strap{height:90px}
  .mt-badges .mt-hang + .mt-hang .mt-clip{top:60px}
  .mt-hang{width:min(320px,84vw)}
  .mt-badges .mt-hang:first-child .mt-sway{padding-top:110px}
  .mt-badges .mt-hang:first-child .mt-strap{height:112px;top:-20px}
  .mt-badges .mt-hang:first-child .mt-clip{top:80px}
}
@media (prefers-reduced-motion:reduce){.mt-sway.is-on{animation:none}}
`

// ---------- right-panel controls ----------

const LABELS: Record<CopyKey, string> = {
    title: "Heading",
    sub: "Intro",
    nTag: "Service 1",
    nTitle: "Title 1",
    nBody: "Details 1",
    nRate: "Rating",
    hTag: "Service 2",
    hTitle: "Title 2",
    hBody: "Details 2",
    hCta: "Link label",
}
