// @ts-nocheck
"use client";
import { useSiteGlobals, useSiteReady, useLanguage } from "./Shared"
import { ASSET_BASE as __A } from "./Content"
import {
    useState,
    forwardRef,
    useEffect as useEffect2,
    useRef as useRef2,
    useSyncExternalStore,
    useEffect,
    useRef,
} from "react"
import {
    jsx,
    jsx as jsx2,
    jsx as jsx3,
    jsxs,
    jsx as jsx4,
} from "react/jsx-runtime"

/**
 * Off-screen photo wall — Turki portfolio kit. Width: Fill · Height: Fit.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 1000
 */
export default function Life(overrides) {
    const props = {
        headingEn: "Off screen",
        headingAr: "خارج الشاشة",
        travelEn: "Travel",
        travelAr: "السفر",
        readingEn: "Books",
        readingAr: "الكتب",
        ...overrides,
    }
    return <LifeImpl {...props} />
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

// ../src/components/story/Life.tsx
var PHOTOS = [
    { n: 21, place: "milan", ratio: "4 / 5" },
    { n: 9, place: "milan", ratio: "3 / 4", pos: "50% 60%" },
    { n: 15, place: "swiss", ratio: "3 / 4", pos: "50% 35%" },
    { n: 14, place: "swiss", ratio: "4 / 5", pos: "50% 55%" },
    { n: 17, place: "como", ratio: "4 / 5" },
    { n: 13, place: "swiss", ratio: "4 / 5" },
    { n: 22, place: "milan", ratio: "3 / 4" },
    { n: 24, place: "swiss", ratio: "4 / 5" },
    { n: 19, place: "milan", ratio: "3 / 4" },
    { n: 20, place: "milan", ratio: "4 / 5" },
]
var COPY = {
    ar: { title: "خارج الشاشة", sub: "سفر · كتب" },
    en: { title: "Off screen", sub: "Travel · Books" },
}
var WIDE = "(min-width: 700px)"
function useColumns() {
    const wide = useSyncExternalStore(
        (cb) => {
            const m = window.matchMedia(WIDE)
            m.addEventListener("change", cb)
            return () => m.removeEventListener("change", cb)
        },
        () => window.matchMedia(WIDE).matches,
        () => true
    )
    return wide ? 3 : 2
}
var DRIFT = { 3: [-70, 50, -30], 2: [-34, 28] }
function LifeInner({ pictures, objects, labels }) {
    const touch87 = useRef(null)
    const [slide, setSlide] = useState(0),
        dialog = useRef2(null)
    const items = (pictures || photosForPanel)
        .filter((p) => p.image?.src || p.n)
        .map((p, i) => ({
            ...p,
            idx: i,
            src: p.image?.src || __A + "/life/" + p.n + ".jpg",
        }))
    const { lang } = useLanguage()
    const copy = COPY[lang]
    const ar = lang === "ar",
        [which, pick] = useState(0)
    const urls = [
        "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20900%22%20width%3D%22600%22%20height%3D%22900%22%3E%3Crect%20width%3D%22600%22%20height%3D%22900%22%20fill%3D%22%23193a37%22%2F%3E%3Cg%20fill%3D%22%23d1f3aa%22%20font-family%3D%22sans-serif%22%3E%3Ctext%20x%3D%2246%22%20y%3D%2266%22%20font-size%3D%2220%22%20letter-spacing%3D%224%22%3EREADING%20NOTES%20%20%20%2F%20%20%2003%3C%2Ftext%3E%3Cpath%20d%3D%22M46%2093H554%22%20stroke%3D%22%23d1f3aa%22%20stroke-width%3D%222%22%2F%3E%3Cg%20font-size%3D%2264%22%20font-weight%3D%22700%22%20letter-spacing%3D%22-2%22%3E%3Ctext%20x%3D%2240%22%20y%3D%22201%22%3EThe%20Psychology%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22300%22%3Eof%20Money%3C%2Ftext%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23d1f3aa%22%20stroke-width%3D%223%22%20fill%3D%22none%22%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22495%22%20rx%3D%22174%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22510%22%20rx%3D%22169%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22525%22%20rx%3D%22164%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22540%22%20rx%3D%22159%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22154%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22570%22%20rx%3D%22149%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22585%22%20rx%3D%22144%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22600%22%20rx%3D%22139%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22615%22%20rx%3D%22134%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22630%22%20rx%3D%22129%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22645%22%20rx%3D%22124%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22660%22%20rx%3D%22119%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22675%22%20rx%3D%22114%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22690%22%20rx%3D%22109%22%20ry%3D%2278%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22705%22%20rx%3D%22104%22%20ry%3D%2278%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2246%22%20y%3D%22851%22%20font-size%3D%2232%22%3EMorgan%20Housel%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20900%22%20width%3D%22600%22%20height%3D%22900%22%3E%3Crect%20width%3D%22600%22%20height%3D%22900%22%20fill%3D%22%23ffba51%22%2F%3E%3Cg%20fill%3D%22%23382135%22%20font-family%3D%22sans-serif%22%3E%3Ctext%20x%3D%2246%22%20y%3D%2266%22%20font-size%3D%2220%22%20letter-spacing%3D%224%22%3EREADING%20NOTES%20%20%20%2F%20%20%2001%3C%2Ftext%3E%3Cpath%20d%3D%22M46%2093H554%22%20stroke%3D%22%23382135%22%20stroke-width%3D%222%22%2F%3E%3Cg%20font-size%3D%22106%22%20font-weight%3D%22700%22%20letter-spacing%3D%22-2%22%3E%3Ctext%20x%3D%2240%22%20y%3D%22201%22%3EAtomic%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22300%22%3EHabits%3C%2Ftext%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23382135%22%20stroke-width%3D%223%22%20fill%3D%22none%22%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(0%20300%20550)%20scale(1)%20translate(0%200)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(12%20300%20550)%20scale(1.045)%20translate(-12.918660287081341%20-23.68421052631579)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(24%20300%20550)%20scale(1.09)%20translate(-24.77064220183486%20-45.412844036697244)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(36%20300%20550)%20scale(1.135)%20translate(-35.68281938325991%20-65.41850220264317)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(48%20300%20550)%20scale(1.18)%20translate(-45.76271186440678%20-83.89830508474577)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(60%20300%20550)%20scale(1.225)%20translate(-55.10204081632653%20-101.0204081632653)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(72%20300%20550)%20scale(1.27)%20translate(-63.77952755905512%20-116.92913385826772)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(84%20300%20550)%20scale(1.315)%20translate(-71.86311787072243%20-131.7490494296578)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(96%20300%20550)%20scale(1.3599999999999999)%20translate(-79.41176470588236%20-145.58823529411765)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(108%20300%20550)%20scale(1.405)%20translate(-86.47686832740213%20-158.5409252669039)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(120%20300%20550)%20scale(1.45)%20translate(-93.10344827586208%20-170.6896551724138)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(132%20300%20550)%20scale(1.495)%20translate(-99.33110367892976%20-182.10702341137122)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(144%20300%20550)%20scale(1.54)%20translate(-105.1948051948052%20-192.85714285714286)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(156%20300%20550)%20scale(1.585)%20translate(-110.72555205047318%20-202.99684542586752)%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22450%22%20width%3D%22200%22%20height%3D%22200%22%20rx%3D%2240%22%20transform%3D%22rotate(168%20300%20550)%20scale(1.63)%20translate(-115.95092024539878%20-212.57668711656444)%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2246%22%20y%3D%22851%22%20font-size%3D%2232%22%3EJames%20Clear%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20900%22%20width%3D%22600%22%20height%3D%22900%22%3E%3Crect%20width%3D%22600%22%20height%3D%22900%22%20fill%3D%22%2327358e%22%2F%3E%3Cg%20fill%3D%22%23f8d9ce%22%20font-family%3D%22sans-serif%22%3E%3Ctext%20x%3D%2246%22%20y%3D%2266%22%20font-size%3D%2220%22%20letter-spacing%3D%224%22%3EREADING%20NOTES%20%20%20%2F%20%20%2002%3C%2Ftext%3E%3Cpath%20d%3D%22M46%2093H554%22%20stroke%3D%22%23f8d9ce%22%20stroke-width%3D%222%22%2F%3E%3Cg%20font-size%3D%22106%22%20font-weight%3D%22700%22%20letter-spacing%3D%22-2%22%3E%3Ctext%20x%3D%2240%22%20y%3D%22201%22%3EElon%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22300%22%3EMusk%3C%2Ftext%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23f8d9ce%22%20stroke-width%3D%223%22%20fill%3D%22none%22%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-90%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-84%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-78%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-72%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-66%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-60%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-54%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-48%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-42%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-36%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-30%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-24%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-18%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-12%20300%20555)%22%2F%3E%3Cellipse%20cx%3D%22300%22%20cy%3D%22555%22%20rx%3D%22238%22%20ry%3D%2265%22%20transform%3D%22rotate(-6%20300%20555)%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%2246%22%20y%3D%22851%22%20font-size%3D%2232%22%3EWalter%20Isaacson%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E",
    ]
    const groups = [
        items.map((p) => ({
            src: p.src,
            label: (ar ? p.ar : p.en) || p.en || p.ar,
        })),
        (objects || defaultBooks)
            .map((b) => ({
                label: b.title || b.image?.alt || "",
                src:
                    b.image?.src ||
                    urls[
                        [
                            "The Psychology of Money",
                            "Atomic Habits",
                            "Elon Musk",
                        ].indexOf(b.title)
                    ],
            }))
            .filter((b) => b.src),
    ]
    const names = ar
            ? [labels.travelAr, labels.readingAr]
            : [labels.travelEn, labels.readingEn],
        data = groups[which]
    const change = (d) => setSlide((v) => (v + d + data.length) % data.length)
    return (
        <section className="shelf28" id="life" dir={ar ? "rtl" : "ltr"}>
            <style>
                {
                    '.shelf28{padding:90px 5% 110px;background:linear-gradient(#fafbff,#edf3ff);color:#142136;text-align:center}.shelf28 h2{font-size:clamp(40px,6vw,76px);margin:0 0 46px;letter-spacing:-.05em}.shelf28[dir=rtl] h2{letter-spacing:0}.shelf28>div{max-width:800px;margin:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:5%}.shelf28 button{font:inherit;cursor:pointer;color:inherit;background:none;padding:0;border:0}.shelf28 .folder28{display:block;position:relative;aspect-ratio:1.03;width:100%;isolation:isolate;perspective:900px}.folder28:before{content:"";position:absolute;inset:35% 0 8%;background:linear-gradient(130deg,var(--c),color-mix(in srgb,var(--c),#112554 24%));border-radius:22px;box-shadow:0 16px 22px -15px #11214660}.folder28 img{position:absolute;top:16%;left:28%;width:44%;height:59%;object-fit:contain;background:white;border:4px solid white;border-radius:8px;box-shadow:0 3px 16px #12214333;transform:translateX(calc(var(--i)*39%)) rotate(calc(var(--i)*12deg));transition:transform .35s cubic-bezier(.21,.79,.25,1.18)}.folder28:first-child img{object-fit:cover}.folder28:is(:hover,:focus-visible) img{transform:translate(calc(var(--i)*59%),-22%) rotate(calc(var(--i)*17deg))}.folder28 strong{position:absolute;inset:49% 0 7%;display:flex;justify-content:space-between;align-items:end;padding:7%;background:linear-gradient(170deg,#ffffff80,transparent 80%),color-mix(in srgb,var(--c) 83%,transparent);border:1px solid #ffffff80;backdrop-filter:blur(13px);border-radius:13px 13px 23px 23px;color:#101f38;font-size:clamp(18px,2vw,25px);transform-origin:bottom;transition:transform .32s}.folder28:is(:hover,:focus-visible) strong{transform:rotateX(-20deg)}.folder28 small{font-size:14px}.shelf28 dialog{margin:auto;border:0;border-radius:22px;width:min(90vw,700px);padding:18px;background:#f6f8ff;color:#142136}.shelf28 dialog::backdrop{background:#081528aa;backdrop-filter:blur(8px)}.shelf28 dialog img{object-fit:contain;width:100%;height:60svh;border-radius:12px}.shelf28 dialog header,.shelf28 dialog footer{display:flex;align-items:center;justify-content:space-between;gap:10px}.shelf28 dialog button{width:46px;height:46px;font-size:22px;background:white;border-radius:50%;flex:none}.shelf28 dialog footer{margin-top:12px}@media(max-width:720px){.shelf28>div{grid-template-columns:1fr;gap:16px;max-width:318px}}@media(prefers-reduced-motion:reduce){.folder28 *{transition:none!important}}'
                }
            </style>
            <style>
                {
                    '.shelf28{position:relative;isolation:isolate;box-sizing:border-box;overflow:clip;min-height:93svh;padding:clamp(84px,9vw,155px) 7% clamp(76px,8vw,130px);background:#fffdf9;color:#352b25;display:flex;flex-direction:column;justify-content:center}\n.shelf28:before{content:"";position:absolute;inset:20px;z-index:-1;box-shadow:inset 0 0 0 1px #77471813;border-radius:38px;background:radial-gradient(ellipse at 85% 10%,#ffefd4,transparent 58%),radial-gradient(ellipse at 8% 100%,#f6ddc7,transparent 60%),#faf5ed}\n.shelf28 h2{font-size:clamp(54px,7vw,102px);line-height:1.15;font-weight:560;letter-spacing:-.068em;margin:0 0 clamp(52px,6vw,86px);text-wrap:balance}.shelf28[dir=rtl] h2{letter-spacing:0;line-height:1.42}\n.shelf28>div{width:100%;max-width:930px;grid-template-columns:repeat(2,minmax(0,1fr));gap:12%;margin:0 auto}.shelf28 .folder28{aspect-ratio:1.12;transform:rotate(-3deg);transition:transform .32s ease}.shelf28 .folder28:nth-child(2){transform:rotate(3deg)}.shelf28 .folder28:only-child{grid-column:1/-1;max-width:405px;justify-self:center}.shelf28 .folder28:is(:focus-visible,:hover){transform:translateY(-7px)}.shelf28 button:focus-visible{outline:3px solid #154da8;outline-offset:6px;border-radius:20px}\n.folder28:before{inset:24% 0 5%;border-radius:24px;box-shadow:0 23px 35px -24px #542f1fa6}.shelf28 .folder28 img{height:69%;width:47%;top:4%;left:26.5%;border:6px solid white;box-sizing:border-box;box-shadow:0 10px 22px #37231429,0 1px 3px #3723141f;border-radius:7px;transform:translate(calc(var(--i)*45%),calc(var(--i)*4%)) rotate(calc(var(--i)*14deg))}.shelf28 .folder28:is(:hover,:focus-visible) img{transform:translate(calc(var(--i)*59%),-16%) rotate(calc(var(--i)*20deg))}.shelf28 .folder28 strong{inset:40% 0 5%;color:#27231f;letter-spacing:-.035em;font-size:clamp(23px,2.6vw,36px);font-weight:570;border-radius:17px 17px 25px 25px;box-shadow:inset 0 2px 3px #fffa,inset 0 -5px 15px #71381911;background:linear-gradient(135deg,#ffffff60,transparent 55%),color-mix(in srgb,var(--c) 82%,transparent)}.shelf28[dir=rtl] strong{letter-spacing:0}.folder28 small{direction:ltr;border-radius:28px;background:#fffc;padding:7px 12px;font:550 14px system-ui;letter-spacing:0}.shelf28 dialog{box-sizing:border-box;background:#fffcf6;max-height:94svh}.shelf28 dialog img{touch-action:pan-y;max-height:calc(92svh - 160px)}.shelf28 dialog footer strong{overflow-wrap:anywhere}\n@keyframes album87{from{opacity:.35;translate:0 58px;scale:.94}to{opacity:1;translate:0 0;scale:1}}@keyframes photo87{from{opacity:.45;transform:translateY(9px) scale(.99)}to{opacity:1;transform:none}}\n@media(prefers-reduced-motion:no-preference){.shelf28 dialog[open] img{animation:photo87 .21s ease-out}@supports(animation-timeline:view()){.shelf28 h2,.shelf28 .folder28{animation:album87 linear both;animation-timeline:view();animation-range:entry 0% entry 70%}.shelf28 .folder28:nth-child(2){animation-range:entry 8% entry 78%}}}\n@media(max-width:720px){.shelf28{padding:82px 12% 70px}.shelf28:before{inset:12px;border-radius:28px}.shelf28>div{grid-template-columns:1fr;gap:72px;max-width:335px}.shelf28 h2{font-size:clamp(38px,11vw,60px);margin-bottom:64px}.folder28 small{padding:5px 9px;font-size:12px}}@media(prefers-reduced-motion:reduce){.shelf28 .folder28{transition:none}}'
                }
            </style>
            <h2>{ar ? labels.headingAr : labels.headingEn}</h2>
            <div>
                {groups.map(
                    (g, i) =>
                        g.length > 0 && (
                            <button
                                key={i}
                                className="folder28"
                                aria-haspopup="dialog"
                                style={{
                                    "--c": ["#82c5da", "#ffac66", "#72d7b8"][i],
                                }}
                                onClick={() => {
                                    pick(i)
                                    setSlide(0)
                                    dialog.current.showModal()
                                }}
                            >
                                {g.slice(0, 3).map((p, j) => (
                                    <img
                                        key={j}
                                        src={p.src}
                                        alt=""
                                        style={{ "--i": [-1, 1, 0][j] }}
                                    />
                                ))}
                                <strong>
                                    {names[i]}
                                    <small>
                                        {String(g.length).padStart(2, "0")} ↗
                                    </small>
                                </strong>
                            </button>
                        )
                )}
            </div>
            <dialog
                data-lenis-prevent=""
                ref={dialog}
                aria-label={names[which]}
                onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") change(-1)
                    if (e.key === "ArrowRight") change(1)
                }}
            >
                <header>
                    <b>{names[which]}</b>
                    <small>
                        {slide + 1} / {data.length}
                    </small>
                    <button
                        aria-label={ar ? "إغلاق" : "Close"}
                        onClick={() => dialog.current.close()}
                    >
                        ×
                    </button>
                </header>
                <img
                    key={which + "-" + slide}
                    onTouchStart={(e) => {
                        touch87.current = e.touches[0]
                    }}
                    onTouchEnd={(e) => {
                        const t = touch87.current
                        if (!t) return
                        const dx = e.changedTouches[0].clientX - t.clientX
                        const dy = e.changedTouches[0].clientY - t.clientY
                        if (
                            Math.abs(dx) > 42 &&
                            Math.abs(dx) > Math.abs(dy) * 1.25
                        )
                            change(dx < 0 ? 1 : -1)
                        touch87.current = null
                    }}
                    src={data[slide]?.src}
                    alt={data[slide]?.label}
                />
                <footer dir="ltr">
                    <button
                        aria-label={ar ? "السابق" : "Previous"}
                        onClick={() => change(-1)}
                    >
                        ←
                    </button>
                    <strong aria-live="polite">{data[slide]?.label}</strong>
                    <button
                        aria-label={ar ? "التالي" : "Next"}
                        onClick={() => change(1)}
                    >
                        →
                    </button>
                </footer>
            </dialog>
        </section>
    )
}
function LifeImpl(props) {
    useSiteGlobals(props.smoothScroll !== false)
    const ready = useSiteReady()
    const onCanvas = false
    return /* @__PURE__ */ jsx4("div", {
        style: { width: "100%", position: "relative" },
        children: /* @__PURE__ */ jsx4(LifeInner, {
            pictures: props.pictures,
            labels: props,
            objects: props.objects,
        }),
    })
}
const photosForPanel = PHOTOS.map((p) => ({
    ...p,
    ar: { milan: "ميلانو", como: "بحيرة كومو", swiss: "سويسرا" }[p.place],
    en: { milan: "Milan", como: "Lake Como", swiss: "Switzerland" }[p.place],
}))
const defaultBooks = [
    "Atomic Habits",
    "Elon Musk",
    "The Psychology of Money",
].map((title) => ({ title }))
