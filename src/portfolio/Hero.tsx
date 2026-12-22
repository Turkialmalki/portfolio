// @ts-nocheck
"use client";
import * as React from "react"

import { useLanguage, useSiteGlobals, useSiteReady } from "./Shared"
import { ASSET_BASE } from "./Content"

const slides = [
    "/speaking-stage.jpg",
    "/hero/archive/room.jpg",
    "/turki.jpg",
    "/hero/basebox.jpg",
    "/hero/munaseb.jpg",
    "/hero/fba.jpg",
    "/life/21.jpg",
    "/life/17.jpg",
    "/hero/alrajhi-pair.jpg",
    "/hero/emkan.jpg",
]
function Fan({ props, ar, products }) {
    const [pos, set] = React.useState(2),
        [hot, hover] = React.useState(-1)
    const dialog = React.useRef<HTMLDialogElement>(null),
        start = React.useRef<any>(null)
    const ids = products ? [8, 3, 5, 4, 9] : [6, 0, 2, 1, 7]
    const labels = ar
        ? [
              "على المسرح",
              "ورش العمل",
              "تركي",
              "بيس بوكس",
              "مناسب",
              "مسرّعة أعمال الأفلام",
              "ميلانو",
              "بحيرة كومو",
              "مصرف الراجحي",
              "إمكان",
          ]
        : [
              "On stage",
              "Workshop",
              "Turki",
              "BaseBox",
              "Munaaseb",
              "Film Business Accelerator",
              "Milan",
              "Lake Como",
              "Al Rajhi Bank",
              "Emkan",
          ]
    const asset = (i) => props["art" + ids[i]]
    const title = (i) => {
        const label = props[(ar ? "arCap" : "enCap") + ids[i]] || asset(i)?.alt || labels[ids[i]]
        if (ids[i] === 2 && (label === "Turki Almalki" || label === "تركي المالكي")) return ar ? "تركي" : "Turki"
        return !ar && /[\u0600-\u06ff]/.test(label) ? labels[ids[i]] : label
    }
    const move = (n) => {
        hover(-1)
        set((v) => (v + n + 5) % 5)
    }
    React.useEffect(() => {
        const root = dialog.current?.parentElement
        if (root?.querySelector(".tcard:focus"))
            root.querySelector<HTMLButtonElement>(
                ".tcard[aria-pressed=true]"
            )?.focus({ preventScroll: true })
    }, [pos])
    const keys = (e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault()
            move(e.key === "ArrowRight" ? 1 : -1)
        }
    }
    const touch = {
        onTouchStart: (e) => {
            const t = e.touches[0]
            start.current = [t.clientX, t.clientY]
        },
        onTouchEnd: (e) => {
            if (!start.current) return
            const t = e.changedTouches[0],
                dx = t.clientX - start.current[0],
                dy = t.clientY - start.current[1]
            start.current = null
            if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.3)) {
                if (e.cancelable) e.preventDefault()
                move(dx < 0 ? 1 : -1)
            }
        },
    }
    const pic = (i, big = false) => (
        <img
            draggable={false}
            alt={big ? title(i) : ""}
            src={asset(i)?.src || ASSET_BASE + slides[ids[i]]}
            srcSet={asset(i)?.srcSet}
            sizes={big ? "90vw" : "(max-width:740px) 55vw, 36vw"}
            decoding="async"
            fetchPriority={!products && i === 2 ? "high" : "auto"}
        />
    )
    return (
        <div
            className="tfan"
            dir="ltr"
            role="group"
            aria-label={
                products
                    ? ar
                        ? "المنتجات"
                        : "Products"
                    : ar
                      ? "الميدان"
                      : "Field"
            }
            onKeyDown={keys}
            {...touch}
            onPointerLeave={() => hover(-1)}
        >
            {ids.map((id, i) => {
                const d = ((i - pos + 7) % 5) - 2,
                    k = Math.abs(d),
                    s = Math.sign(d),
                    active = i === hot
                const slot = s * (k === 2 ? 1.04 : 0.59)
                return (
                    <button
                        type="button"
                        key={id}
                        className="tcard"
                        aria-label={title(i)}
                        aria-pressed={!k}
                        tabIndex={k ? -1 : 0}
                        style={
                            {
                                "--slot": slot,
                                "--sign": s,
                                "--depth": k,
                                zIndex: active ? 8 : 5 - k,
                                "--nudge":
                                    hot < 0 || active
                                        ? 0
                                        : Math.sign(
                                              d - (((hot - pos + 7) % 5) - 2)
                                          ) * 0.07,
                            } as any
                        }
                        onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") hover(i)
                        }}
                        onPointerLeave={() => hover(-1)}
                        onPointerMove={(e) => {
                            if (e.pointerType !== "mouse") return
                            const b = e.currentTarget,
                                r = b.getBoundingClientRect(),
                                x = (e.clientX - r.left) / r.width,
                                y = (e.clientY - r.top) / r.height
                            b.style.setProperty("--px", x * 100 + "%")
                            b.style.setProperty("--py", y * 100 + "%")
                            b.style.setProperty("--rx", (0.5 - y) * 9 + "deg")
                            b.style.setProperty("--ry", (x - 0.5) * 12 + "deg")
                        }}
                        onClick={(e) => {
                            if (k) {
                                hover(-1)
                                set(i)
                                e.currentTarget.focus({ preventScroll: true })
                            } else {
                                hover(-1)
                                dialog.current?.showModal()
                            }
                        }}
                    >
                        <span
                            className={
                                products && id !== 8 ? "tface wideArt" : "tface"
                            }
                        >
                            {products && id !== 8 && (
                                <span aria-hidden="true">{pic(i)}</span>
                            )}
                            {pic(i)}
                            <span className="tcap" dir="auto">
                                {title(i)} {k ? "" : " ↗"}
                            </span>
                        </span>
                    </button>
                )
            })}
            <div className="tdots">
                {ids.map((id, i) => (
                    <button
                        key={id}
                        type="button"
                        aria-label={title(i)}
                        aria-pressed={i === pos}
                        onClick={() => set(i)}
                    >
                        <i />
                    </button>
                ))}
            </div>
            <dialog
                onKeyDown={(e) => {
                    if (e.key === "Escape") {
                        e.stopPropagation()
                        e.preventDefault()
                        dialog.current?.close()
                    }
                }}
                ref={dialog}
                aria-label={title(pos)}
                onClick={(e) => {
                    if (e.target === dialog.current) dialog.current.close()
                }}
            >
                {pic(pos, true)}
                <div>
                    <button
                        type="button"
                        aria-label={ar ? "السابق" : "Previous"}
                        onClick={() => move(-1)}
                    >
                        ←
                    </button>
                    <span aria-live="polite" dir="auto">
                        {title(pos)}
                    </span>
                    <button
                        type="button"
                        aria-label={ar ? "التالي" : "Next"}
                        onClick={() => move(1)}
                    >
                        →
                    </button>
                    <button
                        type="button"
                        aria-label={ar ? "إغلاق" : "Close"}
                        onClick={() => dialog.current.close()}
                    >
                        ×
                    </button>
                </div>
            </dialog>
        </div>
    )
}
const clamp = (x: number) => Math.max(0, Math.min(1, x))
const ease = (x: number) => {
    const t = clamp(x)
    return t * t * (3 - 2 * t)
}

// The timeline is reversible. The scroll handler only schedules one paint per frame.
function animatePortfolio(root: HTMLElement) {
    const win = root.ownerDocument.defaultView!
    const panel = root.querySelector<HTMLElement>(".folio-stage")!
    const photos = Array.from(panel.querySelectorAll<HTMLElement>(".tfan"))
    const title = panel.querySelector<HTMLElement>(".folio-title")!
    const intro = panel.querySelector<HTMLElement>(".folio-intro")!
    const bar = panel.querySelector<HTMLElement>(".folio-line i")!
    const decks = photos.map(node => Array.from(node.querySelectorAll<HTMLElement>(".tcard")))
    const thoughts = Array.from(panel.querySelectorAll<HTMLElement>(".idea"))
    const media = win.matchMedia("(prefers-reduced-motion: reduce)")
    let current = -1,
        lastTime = 0,
        lastStep = ""
    const steps = Array.from(panel.querySelectorAll(".folio-index button"))
    let raf = 0,
        visible = true
    function draw() {
        raf = 0
        const box = root.getBoundingClientRect(),
            w = panel.clientWidth,
            h = panel.clientHeight
        const mobile = w < 740,
            short = h < 570
        const target =
            h <= 550 || media.matches || root.dataset.static === "true"
                ? 0
                : clamp(-box.top / Math.max(1, box.height - h))
        const now = win.performance.now()
        const dt = Math.max(1, Math.min(40, now - lastTime))
        lastTime = now
        if (
            current < 0 ||
            media.matches ||
            Math.abs(current - target) > 0.6 ||
            box.bottom < 0 ||
            box.top > h
        )
            current = target
        current += (target - current) * (1 - Math.exp(-dt / 65))
        if (Math.abs(target - current) > 0.00015) schedule()
        else current = target
        const p = current
        const calm = media.matches || root.dataset.static === "true" || h <= 550
        const ramp = (start:number, end:number) => ease((p-start)/(end-start))
        const leave = ramp(.015,.265), enter = ramp(.68,.94)
        const reveal = ramp(.12,.31), exit = ramp(.61,.76)
        panel.style.setProperty("--light-x", (p * 23) + "%")
        panel.style.setProperty("--cue-alpha", String(1-ramp(.015,.12)))
        panel.toggleAttribute("data-cue-away",p>.12)
        photos.forEach((node,i)=>{
            const opacity = i ? enter : 1-leave
            node.style.opacity=String(opacity)
            node.style.visibility=opacity===0?"hidden":"visible"
            node.style.pointerEvents=opacity>.94?"auto":"none"
            node.toggleAttribute("inert",opacity<.94)
            if(!opacity)return
            decks[i].forEach(card=>{
                const sign=Number(card.style.getPropertyValue("--sign"))
                const depth=Number(card.style.getPropertyValue("--depth"))
                const z=i?1-ramp(.67+depth*.035,.9+depth*.04):leave
                const x=sign*z*w*(i?-.12:.25)
                const y=(i?1:-1)*z*h*(.36-depth*.055)
                card.style.transform="translate3d("+x+"px,"+y+"px,0) rotate("+sign*z*(i?-11:15)+"deg) scale("+(1-z*.12)+")"
            })
        })
        title.style.opacity=String(calm?1:reveal*(1-exit))
        intro.style.opacity=String(calm?1:ramp(.19,.36)*(1-exit))
        title.style.transform=calm?"translate(-50%,-50%)":"translate(-50%,-50%) translateY("+((1-reveal)*40-exit*45)+"px) scale("+(.88+.12*reveal)+")"
        intro.style.transform=calm?"translate(-50%,-50%)":"translate(-50%,-50%) translateY("+((1-ramp(.19,.36))*32-exit*28)+"px)"
        thoughts.forEach((bubble,i)=>{
            const at=.275 + i*.057
            const t=clamp((p-at)/.115)
            const out=ramp(.555+i*.018,.675+i*.018)
            const pop=1-Math.pow(1-t,3)*Math.cos(5*t)
            bubble.style.opacity=String(calm?0:ease(t*2)*(1-out))
            bubble.style.transform="translateY("+((1-pop)*19-out*32)+"px) scale("+(.64+.36*pop-out*.14)+") rotate("+([-6,5,4,-5][i])+"deg)"
        })
        bar.style.transform = "scaleX(" + p + ")"
        const stage = p < 0.24 ? "1" : p < 0.69 ? "2" : "3"
        if (lastStep !== stage) {
            lastStep = panel.dataset.step = stage
            steps.forEach((b, i) =>
                b.setAttribute("aria-pressed", String(i + 1 === Number(stage)))
            )
        }
    }
    function schedule() {
        if (visible && !raf) raf = win.requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([v]) => {
        visible = v.isIntersecting
        schedule()
    })
    const resize = new ResizeObserver(schedule)
    io.observe(root)
    resize.observe(panel)
    win.addEventListener("scroll", schedule, { passive: true })
    media.addEventListener("change", schedule)
    draw()
    return () => {
        io.disconnect()
        resize.disconnect()
        win.removeEventListener("scroll", schedule)
        media.removeEventListener("change", schedule)
        win.cancelAnimationFrame(raf)
    }
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 820
 */
export default function Hero(props) {
    useSiteGlobals(props.smoothScroll !== false)
    const revealed = useSiteReady()
    const { lang } = useLanguage()
    const ar = lang === "ar"
    const el = React.useRef<HTMLElement>(null)
    const still =
        false || props.motion === false
    React.useEffect(() => {
        if (el.current) return animatePortfolio(el.current)
    }, [still, lang])
    const name = ar
        ? (props.arName !== "تركي المالكي" && props.arName) || "تركي"
        : (props.enName !== "Turki Almalki" && props.enName) || "Turki"
    const subtitle = ar
        ? props.arLine || "فكرتك اللي مأجلها؟ خلني أبنيها لك"
        : (props.enLine !== "I lead engineering teams and build digital products." && props.enLine) || "That idea you’ve been putting off? Let me build it for you."
    const jump = (e, contact) => {
        const d = e.currentTarget.ownerDocument
        const target = d.querySelector(contact ? "#contact-footer" : "#journey")
        if (!target) return
        const h = target.querySelector("h2") || target
        h.tabIndex = -1
        h.focus({ preventScroll: true })
        target.scrollIntoView({
            behavior: d.defaultView.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
                ? "instant"
                : "smooth",
        })
    }
    return (
        <section
            id="portfolio-home"
            dir={ar ? "rtl" : "ltr"}
            ref={el}
            data-revealed={String(revealed && !still)}
            data-static={String(still)}
            className="folio-film"
            aria-label={name}
        >
            <style>{styles}</style>
            <style>
                {
                    ':root{--folio27:var(--font-thmanyah)}\n:is(#portfolio-home,#journey,#mentoring,#life,#contact-footer,#stack,.story18),:is(#portfolio-home,#journey,#mentoring,#life,#contact-footer,#stack,.story18) :is(h1,h2,h3,p,button,a,small,strong){font-family:var(--folio27)!important}\n:is(#portfolio-home,#journey,#mentoring,#life,#contact-footer,#stack,.story18)[dir=rtl]{--folio27:var(--font-thmanyah)}\n#portfolio-home h1{font-weight:700;letter-spacing:-.044em}\n:is(#portfolio-home,#journey,#mentoring,#life,#contact-footer,#stack,.story18)[dir=rtl] :is(h1,h2,h3,p,button){letter-spacing:normal!important;line-height:1.42}\n#portfolio-home .folio-intro p{font-weight:400;line-height:1.5}\n'
                }
            </style>
            <style>
                {
                    "@media (orientation:landscape) and (min-width:520px) and (max-height:570px){#portfolio-home.folio-film,#portfolio-home .folio-stage{height:auto!important;min-height:max(100svh,310px)}#portfolio-home .folio-stage{position:relative;display:grid;grid-template-columns:48% 52%;align-content:center;box-sizing:border-box;padding:58px 4% 28px;row-gap:14px}#portfolio-home .folio-stage :is(.folio-title,.folio-intro,.folio-paths){position:static;transform:none!important;grid-column:2;width:100%;align-self:center;min-width:0;overflow-wrap:anywhere}#portfolio-home .folio-title h1{font-size:clamp(27px,4.25vw,44px)}#portfolio-home .folio-intro p{font-size:clamp(14px,1.9vw,17px);max-width:35ch}#portfolio-home .folio-stage .tfan{--size:min(15vw,35svh);--gap:64%;top:49%;left:25%}#portfolio-home[dir=rtl] .folio-stage .tfan{left:75%}#portfolio-home .folio-paths button{max-width:100%;min-height:46px}#portfolio-home .tdots button{width:28px}}"
                }
            </style>
            <div className="folio-stage" data-step="1">
                <div className="folio-art">
                    <Fan props={props} ar={ar} products={false} />
                    <Fan props={props} ar={ar} products={true} />
                </div>
                <div className="folio-title">
                    <h1>{name}</h1>
                </div>
                <div className="folio-intro">
                    <p>{subtitle}</p>
                </div>
                <div className="ideas" aria-hidden="true">
                    {(ar ? ["وش لو؟", "نجرّبها؟", "كيف نبسّطها؟", "يلا نبنيها!"] : ["What if…", "Try it?", "Can it be simpler?", "Let’s build it!"]).map((line,i) => <span className="idea" key={i}>{line}</span>)}
                </div>
                <a className="folio-paths" href="#journey" aria-label={ar ? "انتقل إلى الرحلة" : "Skip to the journey"} onClick={(e)=>{e.preventDefault();jump(e,false)}}>
                    <i className="scrollGlass" aria-hidden="true" />
                </a>
                <div
                    className="folio-index"
                    role="group"
                    aria-label={ar ? "مشاهد المقدمة" : "Intro chapters"}
                >
                    {(ar
                        ? ["الميدان", "من أنا", "المنتجات"]
                        : ["Field", "About", "Products"]
                    ).map((v, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={(e) => {
                                const node = el.current,
                                    win = node.ownerDocument.defaultView
                                const distance =
                                    node.offsetHeight -
                                    node.querySelector(".folio-stage")
                                        .clientHeight
                                win.scrollTo({
                                    top:
                                        win.scrollY +
                                        node.getBoundingClientRect().top +
                                        distance * [0, 0.435, 0.95][i],
                                    behavior: "smooth",
                                })
                            }}
                        >
                            {v}
                        </button>
                    ))}
                </div>
                <div className="folio-line" aria-hidden="true">
                    <i />
                </div>
            </div>
        </section>
    )
}

const styles = `
#portfolio-home .folio-stage{background:radial-gradient(ellipse 72% 70% at 88% 14%,#ffe5cd 0%,transparent 84%),radial-gradient(ellipse 75% 87% at 4% 8%,#c2d9fa 0%,transparent 87%),linear-gradient(167deg,#dedafa 4%,#faf1e9 53%,#edf0f8 88%,#dfe7f6)}
#portfolio-home .folio-stage::before{content:"";position:absolute;inset:-10%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 46% 42% at 50% 61%,#fffaf3c9,transparent),radial-gradient(ellipse 40% 40% at 25% 90%,#d5cefa77,transparent);transform:translate3d(var(--light-x,0%),0,0)}
[data-theme=dark] #portfolio-home .folio-stage{background:radial-gradient(ellipse at 70% 5%,#493a45,transparent 62%),linear-gradient(150deg,#243858,#111522 70%,#181e30)}
[data-theme=dark] #portfolio-home .folio-stage::before{opacity:.07}
#portfolio-home .folio-stage .tfan{--gap:82%}
#portfolio-home .folio-line{display:none}
.folio-stage[data-cue-away] .folio-paths:not(:focus-visible){visibility:hidden}
@media(prefers-reduced-motion:no-preference){
#portfolio-home[data-revealed=true] .tfan:first-child .tcard{animation:unfoldPortraits 1.35s cubic-bezier(.16,.8,.2,1) backwards}
@keyframes unfoldPortraits{from{translate:calc(var(--slot)*10%) 6%;rotate:calc(var(--sign)*-5deg)}}
}
@media(orientation:landscape) and (min-width:520px) and (max-height:570px){#portfolio-home .folio-stage a.folio-paths{position:static;justify-self:center;transform:none;min-height:38px}.folio-paths::before,.folio-paths::after{display:none}}
.folio-film{width:100%;height:213svh;min-height:550px;background:var(--bg-primary,#fbfbfc);color:var(--text-primary,#101114);font-family:var(--font-thmanyah,"Thmanyah Sans",system-ui,sans-serif);position:relative}
.folio-stage{position:sticky;top:0;height:100svh;min-height:550px;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 50% 35%,rgba(117,151,204,.13),transparent 66%)}
.folio-art{position:absolute;inset:0;pointer-events:none}
.folio-art figure{margin:0;position:absolute;top:50%;left:50%;width:min(38vw,61svh,720px);aspect-ratio:1.58;transform:translate(-50%,-88%);border-radius:clamp(14px,1.7vw,28px);overflow:hidden;background:#e1e5eb;box-shadow:0 2px 3px #0b1e3815,0 18px 42px -12px #0811234a;backface-visibility:hidden}
.folio-art figure:nth-child(n+4){opacity:0}
.folio-art img{width:100%;height:100%;object-fit:cover;display:block}
.folio-art figure:nth-child(3) img{object-position:50% 38%}
.folio-art figure:nth-child(4) img,.folio-art figure:nth-child(5) img{object-position:left center}
.folio-title,.folio-intro,.folio-paths,.folio-index{position:absolute;left:50%;transform:translate(-50%,-50%);text-align:center;width:96%}
.folio-title{top:50%;pointer-events:none}
.folio-title h1{font-size:clamp(42px,min(5.6vw,8.7svh),110px);line-height:1.18;letter-spacing:-.055em;font-weight:850;margin:0;color:inherit;text-wrap:balance}
.folio-film[dir=rtl] h1{letter-spacing:0;line-height:1.38}
.folio-intro{top:74.5%;pointer-events:none}
.folio-intro p{font-size:clamp(15px,1.44vw,21px);line-height:1.6;color:var(--text-secondary,#545761);margin:0 auto;max-width:46ch;text-wrap:balance}
.folio-paths{top:84%;display:flex;align-items:center;justify-content:center;gap:10px}



.folio-index{top:94%;font-size:12px;color:var(--text-secondary);font-weight:600}

.folio-index{display:flex;justify-content:center;align-items:center;gap:4px;top:93%;width:auto}
.folio-index button{font:inherit;color:var(--text-secondary);height:44px;min-width:56px;padding:0 12px;border:0;background:transparent;cursor:pointer;border-radius:24px;white-space:nowrap}
.folio-index button[aria-pressed=true],.folio-index button:hover{color:var(--text-primary);background:color-mix(in srgb,currentColor 6%,transparent)}
.folio-index button:focus-visible{outline:3px solid #508dfd}
.folio-film[data-static=true] .folio-index,.folio-film[data-static=true] .folio-line{display:none}
.folio-art figcaption{position:absolute;bottom:14px;inset-inline-start:14px;max-width:90%;background:#0c1426e6;color:white;border-radius:18px;padding:6px 14px;font-weight:600;font-size:14px;opacity:0;transform:translateY(6px)}
@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
.folio-art figure{pointer-events:auto}
.folio-art img,.folio-art figcaption{transition:transform .48s cubic-bezier(.2,.73,.2,1),opacity .25s}
.folio-art figure:hover img{transform:scale(1.045)}
.folio-art figure:hover figcaption{opacity:1;transform:none}
}
@media(max-height:640px){.folio-index{top:94%}.folio-line{display:none}}

.folio-stage[data-step="1"] span:nth-child(1),.folio-stage[data-step="2"] span:nth-child(2),.folio-stage[data-step="3"] span:nth-child(3){display:inline}
.folio-line{position:absolute;bottom:2.6%;width:72px;left:calc(50% - 36px);height:2px;background:#9096a447}
.folio-line i{display:block;background:currentColor;height:100%;transform-origin:left;transform:scaleX(0)}
[dir=rtl] .folio-line i{transform-origin:right}
.folio-film[data-static=true]{height:820px}
.folio-film[data-static=true] .folio-stage{height:100%}
@media(max-width:739px){
.folio-art figure{width:min(59vw,49svh);aspect-ratio:1.17}
.folio-title h1{font-size:clamp(32px,10.2vw,57px)}
.folio-intro{top:71%;width:88%}
.folio-paths{top:83%}

}
@media(max-height:570px){.folio-film{height:550px}.folio-stage{position:relative}.folio-art figure{width:min(44vw,275px)}.folio-title h1{font-size:34px}.folio-intro{top:74%}.folio-paths{top:85%}.folio-index,.folio-line{display:none}}
@media(prefers-reduced-motion:no-preference){
@keyframes folio-enter{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}
.folio-art,.folio-paths{animation:folio-enter .65s cubic-bezier(.2,.8,.2,1) backwards}
.folio-paths{animation-delay:.14s}


}
@media(prefers-reduced-motion:reduce){.folio-film{height:100svh}.folio-stage{position:relative}.folio-index,.folio-line{display:none}}

.tfan{--size:min(30vw,36svh,435px);--gap:100%;position:absolute;top:32%;left:50%;width:var(--size);height:var(--size);transform:translate(-50%,-50%);touch-action:pan-y;pointer-events:auto}
.tfan:nth-child(2){opacity:0;pointer-events:none}
.tfan button{background:none;border:0;padding:0;color:inherit;cursor:pointer;font:inherit}
.tcard{position:absolute;inset:0;width:100%;height:100%;translate:calc(var(--slot)*var(--gap) + var(--nudge)*0%) calc(var(--depth)*4%);transition:translate .52s cubic-bezier(.21,.84,.23,1);border-radius:9%}
.tface{position:absolute;inset:0;overflow:hidden;border-radius:inherit;background:#ddd;pointer-events:none;box-shadow:0 2px 4px #07102120,0 18px 34px -15px #09192965;transform:perspective(950px) translateX(calc(var(--nudge)*100%)) rotateZ(calc(var(--sign)*var(--depth)*6deg)) rotateY(calc(var(--sign)*-12deg)) scale(calc(1 - var(--depth)*.115));transition:transform .5s cubic-bezier(.18,.86,.18,1.12),box-shadow .4s}
.tface img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 38%}
.wideArt>span:first-child{position:absolute;inset:-18%;filter:blur(22px) saturate(1.3)}.wideArt>img{position:absolute;top:50%;left:5%;transform:translateY(-50%);width:90%;height:auto;max-height:94%;object-fit:contain;border-radius:6%;box-shadow:0 12px 24px -7px #0006,0 0 0 1px #fff4}.tface:after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.5px #ffffff85;background:radial-gradient(circle at var(--px,25%) var(--py,0%),#fff4,transparent 55%),#07132a;opacity:calc(var(--depth)*.105);transition:opacity .25s}
.tcap{position:absolute;bottom:6%;left:50%;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:7px 14px;color:white;background:#11172498;backdrop-filter:blur(18px);border:1px solid #fff4;font-size:14px;border-radius:44px;transform:translate(-50%,12px);opacity:0;transition:all .24s;z-index:1}
@media(hover:hover) and (pointer:fine){
.tcard:hover .tface{transform:perspective(950px) translateY(-7%) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.045);box-shadow:0 4px 7px #07102120,0 28px 44px -14px #09192970;transition-duration:.23s}
.tcard:hover .tface:after{background:radial-gradient(circle at var(--px) var(--py),#fff3,transparent 58%);opacity:1}
.tcard:hover .tcap{opacity:1;transform:translate(-50%,0)}
}
.tcard:focus-visible .tcap{opacity:1;transform:translate(-50%,0)}
.tdots{position:absolute;top:103%;display:flex;left:50%;transform:translateX(-50%);z-index:10}
.tdots button{width:26px;height:42px;display:grid;place-items:center}
.tdots i{height:9px;width:3px;border-radius:6px;background:currentColor;opacity:.24;transition:all .28s}
.tdots button:is(:hover,[aria-pressed=true]) i{height:19px;opacity:1}
.tfan dialog{position:fixed;margin:auto;padding:6px;max-width:94vw;border:0;border-radius:24px;color:var(--text-primary);background:var(--bg-card,#fff)}
.tfan dialog::backdrop{background:#080d19b8;backdrop-filter:blur(16px)}
.tfan dialog img{display:block;max-width:88vw;max-height:72svh;border-radius:19px;margin:auto;object-fit:contain}
.tfan dialog div{display:flex;align-items:center;justify-content:center;gap:6px}
.tfan dialog button{min-width:44px;height:48px;font-size:24px}
.tfan dialog span{flex:1;text-align:center}
html:has(.tfan dialog[open]){overflow:hidden}
.folio-index{border:1px solid var(--border-subtle,#ddd);border-radius:40px;padding:3px;background:color-mix(in srgb,var(--text-primary) 4%,transparent);backdrop-filter:blur(16px)}
.folio-index button{height:36px}
.folio-index button[aria-pressed=true]{background:var(--bg-card,#fff);box-shadow:0 2px 6px #0001}
@media(max-width:740px){.tfan{--size:min(46vw,32svh);--gap:64%;top:33%}.tdots button{width:28px}.tcap{font-size:12px}}
@media(max-height:650px){.tfan{--size:min(42vw,29svh)}.tdots{top:99%}}
@media(prefers-reduced-motion:reduce){.tfan *{transition:none!important}.tcard:hover .tface{transform:none}}
@font-face{font-family:TurkiSans;src:url("/fonts/thmanyahsans-Light.woff2") format("woff2");font-weight:300;font-display:swap}
@font-face{font-family:TurkiSans;src:url("/fonts/thmanyahsans-Regular.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:TurkiSans;src:url("/fonts/thmanyahsans-Medium.woff2") format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:TurkiSans;src:url("/fonts/thmanyahsans-Bold.woff2") format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:TurkiSans;src:url("/fonts/thmanyahsans-Black.woff2") format("woff2");font-weight:900;font-display:swap}
html body #portfolio-home,html body #portfolio-home .folio-stage :is(h1,p,span,button,a,div){font-family:TurkiSans,var(--font-thmanyah,system-ui)!important}
#portfolio-home .folio-stage .idea{position:absolute;pointer-events:none;opacity:0;background:#ffffffdf;color:#202536;box-shadow:0 12px 34px -12px #30345333,inset 0 1px 0 #fff;border:1px solid #ffffffc9;padding:.55em 1.05em;border-radius:2em;font-size:clamp(16px,1.5vw,23px);font-weight:500;line-height:1.5;white-space:nowrap;transform-origin:bottom center}
.idea:before,.idea:after{content:"";position:absolute;background:inherit;border-radius:50%;width:.49em;height:.49em;bottom:-.55em;right:18%}
.idea:after{width:.25em;height:.25em;bottom:-1em;right:13%}
.idea:nth-child(even):before{left:18%;right:auto}.idea:nth-child(even):after{left:13%;right:auto}
#portfolio-home .idea:nth-child(1){left:19%;top:24%;background:#fffcf5}
#portfolio-home .idea:nth-child(2){right:17%;top:19%;background:#daeaff}
#portfolio-home .idea:nth-child(3){left:16%;top:67%;background:#e4f6ed}
#portfolio-home .idea:nth-child(4){right:20%;top:73%;background:#fff1dd}
#portfolio-home .folio-stage a.folio-paths{width:50px;height:68px;top:auto;bottom:4%;display:grid;place-items:center;opacity:var(--cue-alpha,1);animation:none}
#portfolio-home a.folio-paths:before,#portfolio-home a.folio-paths:after{display:none}
.scrollGlass{display:block;position:relative;width:24px;height:41px;border:1.4px solid currentColor;border-radius:20px;opacity:.62;background:#ffffff26}
.scrollGlass:after{content:"";position:absolute;left:50%;top:7px;width:4px;height:8px;margin-left:-2px;border-radius:8px;background:currentColor}
@media(prefers-reduced-motion:no-preference){
#portfolio-home[data-revealed=true] .scrollGlass:after{animation:glideWheel 2.1s ease-in-out infinite}
@keyframes glideWheel{0%,12%{opacity:0;transform:translateY(0) scaleY(.5)}27%{opacity:1}72%,100%{opacity:0;transform:translateY(17px) scaleY(.55)}}
}
@media(min-height:571px) and (prefers-reduced-motion:no-preference){
#portfolio-home[data-static=false]{height:303svh}
#portfolio-home[data-static=false] .folio-stage .tfan{top:46%;--size:min(33vw,47svh,510px);--gap:77%}
#portfolio-home[data-static=false] .folio-title{top:45%;opacity:0}
#portfolio-home[data-static=false]:is([dir=rtl],:lang(ar)) .folio-title{top:41.5%}
#portfolio-home[data-static=false] .folio-title h1{font-size:clamp(min(74px,11svh),min(10vw,13svh),148px);font-weight:700;line-height:1.18!important}
#portfolio-home[data-static=false] .folio-intro{top:58%;opacity:0;width:90%}
#portfolio-home[data-static=false] .folio-intro p{font-size:clamp(18px,1.65vw,25px);line-height:1.5;color:inherit;max-width:38ch}
}
@media(max-width:740px) and (min-height:571px) and (prefers-reduced-motion:no-preference){
#portfolio-home[data-static=false] .folio-stage .tfan{--size:min(49vw,39svh);--gap:49%}
#portfolio-home .folio-stage .idea{font-size:15px}
#portfolio-home .idea:nth-child(1){left:7%;top:24%}
#portfolio-home .idea:nth-child(2){right:8%;top:14%}
#portfolio-home .idea:nth-child(3){left:6%;top:69%}
#portfolio-home .idea:nth-child(4){right:7%;top:79%}
#portfolio-home[data-static=false] .folio-intro p{font-size:17px;max-width:31ch}
}
@media(max-height:570px),(prefers-reduced-motion:reduce){
#portfolio-home .folio-title,#portfolio-home .folio-intro{opacity:1!important}
#portfolio-home .ideas{display:none}
#portfolio-home .folio-stage a.folio-paths{bottom:0;height:48px}
}

`
