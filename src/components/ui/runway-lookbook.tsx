"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Runway Lookbook — a fashion-house runway page. The collection's looks queue
 * up in depth across the stage, smaller, softer and paler the further back
 * they stand. Scroll and the front look walks off to the right while the whole
 * queue steps forward, sharpening as it comes; the look number rolls over and
 * the product rail beside the stage scrolls to the pieces of the new look.
 */

gsap.registerPlugin(ScrollTrigger)

export type RunwayProduct = {
  name: string
  price: string
  /** Image for the card. Defaults to the look's own image. */
  src?: string
  /**
   * The slice of the image to show, as fractions of its height: from `top`
   * to `bottom`, centred on `x` (a fraction of its width). Default: all of it.
   */
  crop?: { top: number; bottom: number; x?: number }
}

export type RunwayLink = string | { label: string; href?: string }

export type RunwayLook = {
  /** A cut-out figure on a transparent background. */
  src: string
  alt?: string
  products?: RunwayProduct[]
}

export type RunwayLookbookProps = {
  looks: RunwayLook[]
  /** Height of the pinned stage. **Must be a definite length.** */
  height?: string
  brand?: string
  /** Header tabs: a label, or a label with an `href`. */
  tabs?: RunwayLink[]
  /** Index of the current tab. */
  activeTab?: number
  /** The category row under the header. */
  nav?: RunwayLink[]
  /** Index of the current category, or -1 for none. */
  activeNav?: number
  /** Called when a tab, category or header action without an `href` is pressed. */
  onNavigate?: (target: { kind: "tab" | "nav" | "login" | "search" | "wishlist" | "cart"; index?: number; label?: string }) => void
  title?: string
  blurb?: string
  /** Number of the first look. */
  firstNumber?: number
  ctaLabel?: string
  onShopLook?: (index: number) => void
  onAddProduct?: (product: RunwayProduct, lookIndex: number, productIndex: number, fallbackSrc: string) => void
  onToggleWishlist?: (product: RunwayProduct, lookIndex: number, productIndex: number, fallbackSrc: string) => void
  isProductWishlisted?: (product: RunwayProduct, lookIndex: number, productIndex: number) => boolean
  cartCount?: number
  /** Show the product rail (it hides itself on narrow stages). */
  rail?: boolean
  /** Whether to show the top brand header & category nav. Defaults to false when embedded in an existing app with its own navbar. */
  showHeader?: boolean
  /** Scroll per look, as a fraction of the stage height. */
  scrollPerLook?: number
  /**
   * Scroll on forever: past the last look the first walks in again, and up
   * past the first the last comes back. Use it as the page or a full view.
   */
  loop?: boolean
  /** Whether to snap smoothly to looks on scroll release. Defaults to false for fluid multi-section pages. */
  snap?: boolean
  /** Display face for the wide capitals. Defaults to an embedded Lexend Zetta; `null` keeps the host font. */
  fontSrc?: string | null
  onIndexChange?: (index: number) => void
  ariaLabel?: string
  className?: string
}

// #region queue
export function offsetOf(i: number, pos: number, n: number): number {
  if (n <= 0) return 0
  const d = (((i - pos + 1) % n) + n) % n
  return d - 1
}

export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0
  return ((Math.round(i) % n) + n) % n
}

const SLOTS = [
  { x: 1.28, feet: 0.94, h: 0.86, blur: 0, alpha: 1 },
  { x: 0.74, feet: 0.915, h: 0.82, blur: 0, alpha: 1 },
  { x: 0.47, feet: 0.83, h: 0.56, blur: 0.0032, alpha: 1 },
  { x: 0.33, feet: 0.755, h: 0.41, blur: 0.0044, alpha: 0.95 },
  { x: 0.245, feet: 0.71, h: 0.32, blur: 0.0052, alpha: 0.8 },
  { x: 0.17, feet: 0.675, h: 0.26, blur: 0.0056, alpha: 0.56 },
  { x: 0.11, feet: 0.655, h: 0.22, blur: 0.0058, alpha: 0.3 },
  { x: 0.07, feet: 0.64, h: 0.19, blur: 0.006, alpha: 0 },
]

const NARROW_X = [1.3, 0.64, 0.36, 0.24, 0.16, 0.1, 0.06, 0.03]

export type Pose = { x: number; y: number; scale: number; blur: number; alpha: number }

export function pose(d: number, w: number, h: number, n = Infinity): Pose & { base: number } {
  const narrow = w < 0.9 * h
  const k = narrow ? Math.min(1, w / (0.62 * h)) : 1
  const s = Math.max(-1, Math.min(SLOTS.length - 2, d)) + 1
  const i = Math.min(SLOTS.length - 2, Math.floor(s))
  const t = s - i
  const a = SLOTS[i]
  const b = SLOTS[i + 1]
  const mix = (p: number, q: number) => p + (q - p) * t
  const xs = narrow ? mix(NARROW_X[i], NARROW_X[i + 1]) : mix(a.x, b.x)
  const base = SLOTS[1].h * h * k
  return {
    base,
    x: xs * w,
    y: mix(a.feet, b.feet) * h,
    scale: (mix(a.h, b.h) * h * k) / base,
    blur: mix(a.blur, b.blur) * h,
    alpha: mix(a.alpha, b.alpha) * Math.max(0, Math.min(1, n - 1 - d)),
  }
}

export function railStops(counts: number[], cardH: number, gap: number): { tops: number[]; groups: number[]; total: number } {
  const tops: number[] = []
  const groups: number[] = []
  let y = 0
  for (const c of counts) {
    groups.push(y)
    for (let j = 0; j < c; j++) {
      tops.push(y)
      y += cardH + gap
    }
  }
  return { tops, groups, total: y }
}

export function railScroll(pos: number, groups: number[], total: number): number {
  const n = groups.length
  if (!n) return 0
  const lap = Math.floor(pos / n)
  const p = pos - lap * n
  const i = Math.floor(p)
  const t = p - i
  const from = groups[i]
  const to = i + 1 < n ? groups[i + 1] : total
  return lap * total + from + (to - from) * t
}

export function wrapOffset(y: number, total: number, span: number): number {
  if (total <= 0) return y
  return ((((y + span) % total) + total) % total) - span
}

export function spans(count: number, loop: boolean): number {
  return Math.max(1, loop ? count : count - 1 + 0.6)
}

export function positionAt(progress: number, laps: number, steps: number, loop = false): number {
  const target = (progress + laps) * steps
  return loop ? target : Math.min(steps - 0.6, target)
}
// #endregion

const FONT = "rwl-display"

const CSS =
  ".rwl-track{position:relative;--color-background:var(--surface-warm,#f5efe6);--color-foreground:var(--text,#1c1917);--color-primary:var(--brand-primary,#2c1c12);--color-accent:var(--brand-accent,#825f1d);--color-muted-foreground:var(--text-muted,#575049);--color-border:var(--border,#dfd6c7);background:var(--color-background);color:var(--color-foreground)}" +
  ".rwl-pin{position:sticky;top:var(--rwl-nav-offset,0px);box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;background:var(--color-background)}" +
  ".rwl-cap{font-family:var(--font-sans,ui-sans-serif,system-ui,sans-serif);text-transform:uppercase}" +
  ".rwl-serif-cap{font-family:var(--font-display,Georgia,serif);text-transform:uppercase}" +
  ".rwl-head{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 clamp(16px,3.4vw,44px);height:clamp(48px,6.4vh,64px)}" +
  ".rwl-brand{font-size:12px;font-weight:600;letter-spacing:.06em;white-space:nowrap}" +
  ".rwl-lnk{appearance:none;background:none;border:0;margin:0;padding:0;font:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit;text-decoration:none;cursor:pointer;white-space:nowrap;transition:color .25s ease,opacity .25s ease}" +
  ".rwl-lnk:focus-visible{outline:2px solid var(--color-primary);outline-offset:4px;border-radius:2px}" +
  ".rwl-tabs{display:flex;align-items:center;gap:clamp(16px,2.2vw,34px);font-size:clamp(12px,1vw,14px);font-weight:600;letter-spacing:.05em}" +
  ".rwl-tabs .rwl-lnk{color:color-mix(in oklab,var(--color-muted-foreground) 65%,transparent)}" +
  ".rwl-tabs .rwl-lnk:hover,.rwl-tabs .rwl-lnk[aria-current]{color:var(--color-foreground)}" +
  ".rwl-util{justify-self:end;display:flex;align-items:center;gap:14px;font-size:12px;font-weight:600;letter-spacing:.06em;white-space:nowrap}" +
  ".rwl-util .rwl-lnk{display:inline-flex;align-items:center;gap:6px;color:var(--color-foreground)}" +
  ".rwl-util .rwl-lnk:hover{opacity:.7}" +
  ".rwl-util svg{width:14px;height:14px;display:block}" +
  ".rwl-badge{display:inline-grid;place-items:center;min-width:16px;height:16px;padding:0 4px;border-radius:999px;font-size:12px;letter-spacing:0;" +
  "background:var(--color-primary);color:#fff}" +
  ".rwl-nav{flex:none;display:flex;justify-content:center;gap:clamp(22px,3.6vw,56px);padding:2px 16px 0;font-size:12px;font-weight:600;letter-spacing:.08em;white-space:nowrap;" +
  "overflow-x:auto;scrollbar-width:none;border-bottom:1px solid color-mix(in oklab,var(--color-border) 70%,transparent)}" +
  ".rwl-nav::-webkit-scrollbar{display:none}" +
  ".rwl-nav .rwl-lnk{position:relative;flex:none;padding:6px 0 13px;color:var(--color-muted-foreground)}" +
  ".rwl-nav .rwl-lnk::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transition:transform .35s cubic-bezier(.2,.7,.2,1)}" +
  ".rwl-nav .rwl-lnk:hover,.rwl-nav .rwl-lnk[aria-current]{color:var(--color-foreground)}" +
  ".rwl-nav .rwl-lnk:hover::after,.rwl-nav .rwl-lnk[aria-current]::after{transform:scaleX(1)}" +
  "@media (prefers-reduced-motion:reduce){.rwl-lnk,.rwl-nav .rwl-lnk::after,.rwl-fig,.rwl-card,.rwl-dg>span,.rwl-heart-btn,.rwl-plus-btn,.rwl-dot,.rwl-scroll-hint svg{transition:none!important;animation:none!important}}" +
  ".rwl-body{position:relative;flex:1;min-height:0;display:flex}" +
  ".rwl-stage{position:relative;flex:1;min-width:0;overflow:hidden;cursor:default;" +
  "background:linear-gradient(90deg,color-mix(in oklab,var(--color-foreground) 3%,var(--color-background)),color-mix(in oklab,var(--color-foreground) 6.5%,var(--color-background)) 62%,color-mix(in oklab,var(--color-foreground) 4.5%,var(--color-background)))}" +
  ".rwl-fig{position:absolute;left:0;top:0;width:0;height:0;will-change:transform,filter,opacity;transform-origin:0 0}" +
  ".rwl-fig>img{position:absolute;bottom:0;left:0;width:auto;max-width:none;transform:translateX(-50%);pointer-events:none;user-select:none}" +
  ".rwl-fig>i{position:absolute;left:0;bottom:-1px;transform:translate(-50%,50%);border-radius:50%;pointer-events:none;" +
  "background:radial-gradient(closest-side,color-mix(in oklab,var(--color-foreground) 22%,transparent),transparent)}" +
  ".rwl-hit{position:absolute;bottom:0;left:0;transform:translateX(-50%);background:none;border:0;padding:0;cursor:pointer;border-radius:4px}" +
  ".rwl-hit:focus-visible{outline:2px solid var(--color-primary);outline-offset:4px}" +
  ".rwl-copy{position:absolute;left:clamp(16px,3.4vw,44px);top:clamp(20px,4.5vh,44px);z-index:500;max-width:min(440px,52%);pointer-events:none}" +
  ".rwl-title{margin:0 0 16px;font-size:clamp(15px,1.5vw,22px);font-weight:300;letter-spacing:.08em;line-height:1.2}" +
  ".rwl-blurb{margin:0;max-width:300px;font-size:14px;line-height:1.55;color:var(--color-muted-foreground)}" +
  ".rwl-foot{position:absolute;left:clamp(16px,3.4vw,44px);bottom:clamp(20px,4.5vh,40px);z-index:500}" +
  ".rwl-look{margin:0;display:flex;align-items:flex-end;gap:.45em;font-family:var(--font-display,Georgia,serif);font-size:clamp(22px,2.2vw,32px);font-weight:600;letter-spacing:.06em;line-height:1;color:var(--color-primary)}" +
  ".rwl-look>span:first-child{line-height:1.12em}" +
  ".rwl-num{display:flex;font-variant-numeric:tabular-nums}" +
  ".rwl-dg{display:block;overflow:hidden;height:1.12em;line-height:1.12em}" +
  ".rwl-dg>span{display:block}" +
  ".rwl-shop{margin-top:12px;display:inline-block;background:none;border:0;padding:4px 0 2px;color:var(--color-primary);cursor:pointer;" +
  "font-size:12px;font-weight:600;letter-spacing:.08em;border-bottom:1.5px solid var(--color-accent)}" +
  ".rwl-shop:hover{color:var(--color-accent)}" +
  ".rwl-shop:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}" +
  ".rwl-scroll-hint{display:inline-flex;align-items:center;gap:4px;margin-left:10px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--color-muted-foreground)}" +
  ".rwl-scroll-hint svg{width:13px;height:13px;color:var(--color-primary)}" +
  ".rwl-rail{position:relative;flex:none;width:24%;min-width:220px;max-width:340px;overflow:hidden;background:var(--color-background);border-left:1px solid var(--color-border)}" +
  ".rwl-card{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;padding:14px 16px 14px;will-change:transform}" +
  ".rwl-card[data-tint]{background:color-mix(in oklab,var(--color-foreground) 4%,var(--color-background))}" +
  ".rwl-heart-btn{align-self:flex-start;width:32px;height:32px;margin:-4px 0 0 -6px;padding:0;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9999px;background:transparent;color:var(--color-primary);cursor:pointer;transition:transform .15s ease,background-color .15s ease,color .15s ease}" +
  ".rwl-heart-btn:hover{background:color-mix(in oklab,var(--color-primary) 10%,transparent);transform:scale(1.08)}" +
  ".rwl-heart-btn[data-active]{color:var(--color-primary)}" +
  ".rwl-heart-btn:focus-visible,.rwl-plus-btn:focus-visible{outline:2px solid var(--color-primary);outline-offset:2px}" +
  ".rwl-heart{width:16px;height:16px;flex:none}" +
  ".rwl-pic{position:relative;flex:1;min-height:0;overflow:hidden;margin:4px 14% 10px}" +
  ".rwl-pic>img{position:absolute;left:50%;max-width:none;width:auto;pointer-events:none;user-select:none}" +
  ".rwl-meta{display:grid;grid-template-columns:1fr auto;align-items:end;gap:2px 10px}" +
  ".rwl-pname{font-size:12px;font-weight:600;letter-spacing:.04em;line-height:1.35;color:var(--color-foreground)}" +
  ".rwl-price{grid-column:1;font-size:12px;font-weight:500;letter-spacing:.02em;color:var(--color-muted-foreground);font-variant-numeric:tabular-nums}" +
  ".rwl-plus-btn{grid-row:1/3;grid-column:2;width:32px;height:32px;margin:0 -6px -4px 0;padding:0;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9999px;background:transparent;color:var(--color-primary);cursor:pointer;transition:transform .15s ease,background-color .15s ease,color .15s ease}" +
  ".rwl-plus-btn:hover{background:color-mix(in oklab,var(--color-primary) 12%,transparent);transform:scale(1.08)}" +
  ".rwl-plus-btn[data-added]{color:var(--color-primary)}" +
  ".rwl-plus{width:15px;height:15px;display:block}" +
  ".rwl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}" +
  ".rwl-track[data-narrow] .rwl-tabs,.rwl-track[data-narrow] .rwl-rail,.rwl-track[data-narrow] .rwl-login,.rwl-track[data-narrow] .rwl-wish{display:none}" +
  ".rwl-track[data-narrow] .rwl-nav{justify-content:flex-start;gap:26px;padding:2px 20px 0;" +
  "mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 28px),transparent)}" +
  ".rwl-track[data-narrow] .rwl-head{grid-template-columns:1fr auto}" +
  ".rwl-track[data-narrow] .rwl-copy{max-width:62%}" +
  ".rwl-track[data-no-header] .rwl-copy{top:clamp(70px,11vh,110px)}"

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
const Heart = (p: { className?: string; filled?: boolean }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={p.className} {...icon} fill={p.filled ? "currentColor" : "none"}>
    <path d="M8 13.4S2.2 9.9 2.2 6.1A2.9 2.9 0 0 1 8 4.8a2.9 2.9 0 0 1 5.8 1.3C13.8 9.9 8 13.4 8 13.4Z" />
  </svg>
)

const labelOf = (l: RunwayLink) => (typeof l === "string" ? l : l.label)

function NavLink({ link, current, onPress }: { link: RunwayLink; current: boolean; onPress: () => void }) {
  const href = typeof link === "string" ? undefined : link.href
  const label = labelOf(link)
  if (href)
    return (
      <a className="rwl-lnk" href={href} aria-current={current ? "page" : undefined}>
        {label}
      </a>
    )
  return (
    <button type="button" className="rwl-lnk" aria-current={current ? "page" : undefined} onClick={onPress}>
      {label}
    </button>
  )
}

function Digit({ ch, reduced }: { ch: string; reduced: boolean }) {
  const ref = React.useRef(null as HTMLSpanElement | null)
  const first = React.useRef(true)
  React.useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (reduced || !ref.current) return
    const tw = gsap.fromTo(ref.current, { yPercent: 105 }, { yPercent: 0, duration: 0.55, ease: "power3.out" })
    return () => void tw.kill()
  }, [ch, reduced])
  return (
    <span className="rwl-dg">
      <span ref={ref}>{ch}</span>
    </span>
  )
}

export function RunwayLookbook({
  looks,
  height = "100svh",
  brand = "Divesha Seelai",
  tabs = ["Runway", "Atelier", "The Rack", "Moods"],
  activeTab = 0,
  nav = ["Couture Corsets", "Handloom Sarees", "Bridal Bustiers", "Indo-Western", "Zari Edits"],
  activeNav = 0,
  onNavigate,
  title = "",
  blurb = "",
  firstNumber = 1,
  ctaLabel = "Shop this Look",
  onShopLook,
  onAddProduct,
  onToggleWishlist,
  isProductWishlisted,
  cartCount = 0,
  rail = true,
  showHeader = false,
  scrollPerLook = 0.8,
  loop = false,
  snap = false,
  fontSrc = null,
  onIndexChange,
  ariaLabel = "Runway lookbook",
  className = "",
}: RunwayLookbookProps) {
  const count = looks.length
  const trackRef = React.useRef(null as HTMLDivElement | null)
  const pinRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const railRef = React.useRef(null as HTMLDivElement | null)
  const figRefs = React.useRef([] as (HTMLDivElement | null)[])
  const cardRefs = React.useRef([] as (HTMLDivElement | null)[])
  const pos = React.useRef({ v: 0 })
  const st = React.useRef(null as ScrollTrigger | null)
  const size = React.useRef({ w: 1, h: 1, railH: 1 })
  const [index, setIndex] = React.useState(0)
  const [narrow, setNarrow] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const [recentlyAddedKey, setRecentlyAddedKey] = React.useState<number | null>(null)
  const addedTimerRef = React.useRef<number | null>(null)
  const onIndexRef = React.useRef(onIndexChange)
  onIndexRef.current = onIndexChange

  React.useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current)
      }
    }
  }, [])

  const cards = React.useMemo(() => {
    const out: { look: number; j: number; p: RunwayProduct; src: string }[] = []
    looks.forEach((lk, look) => (lk.products ?? []).forEach((p, j) => out.push({ look, j, p, src: p.src ?? lk.src })))
    return out
  }, [looks])
  const counts = React.useMemo(() => looks.map((lk) => (lk.products ?? []).length), [looks])

  const render = React.useCallback(() => {
    const { w, h, railH } = size.current
    const p = pos.current.v
    for (let i = 0; i < count; i++) {
      const el = figRefs.current[i]
      if (!el) continue
      const d = offsetOf(i, p, count)
      const q = pose(d, w, h, count)
      el.style.transform =
        "translate3d(" + q.x.toFixed(2) + "px," + q.y.toFixed(2) + "px,0) scale(" + q.scale.toFixed(4) + ")"
      el.style.filter = q.blur > 0.15 ? "blur(" + (q.blur / q.scale).toFixed(2) + "px)" : "none"
      el.style.opacity = q.alpha.toFixed(3)
      el.style.visibility = q.alpha < 0.01 || q.x > w * 1.6 ? "hidden" : "visible"
      el.style.zIndex = String(Math.round(400 - d * 40))
    }
    const cardH = Math.max(150, railH * 0.47)
    const gap = 4
    const stops = railStops(counts, cardH, gap)
    const scroll = railScroll(p, stops.groups, stops.total)
    for (let c = 0; c < cards.length; c++) {
      const el = cardRefs.current[c]
      if (!el) continue
      const y = wrapOffset(stops.tops[c] - scroll, stops.total, cardH + gap)
      el.style.height = cardH + "px"
      el.style.transform = "translate3d(0," + y.toFixed(2) + "px,0)"
    }
    const now = wrapIndex(p, count)
    setIndex((prev) => (prev === now ? prev : now))
  }, [count, counts, cards.length])

  React.useEffect(() => {
    onIndexRef.current?.(index)
  }, [index])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  React.useEffect(() => {
    const el = stageRef.current
    const track = trackRef.current
    if (!el || !track) return
    const ro = new ResizeObserver(() => {
      const isNarrow = track.clientWidth < 720
      setNarrow(isNarrow)
      size.current = { w: el.clientWidth, h: el.clientHeight, railH: railRef.current?.clientHeight ?? el.clientHeight }
      const base = pose(0, el.clientWidth, el.clientHeight).base
      for (const f of figRefs.current) {
        if (!f) continue
        const img = f.firstElementChild as HTMLImageElement | null
        if (img) img.style.height = base + "px"
        const shadow = f.children[1] as HTMLElement | undefined
        if (shadow) {
          shadow.style.width = base * 0.36 + "px"
          shadow.style.height = base * 0.035 + "px"
        }
        const hit = f.children[2] as HTMLElement | undefined
        if (hit) {
          hit.style.height = base + "px"
          hit.style.width = base * 0.3 + "px"
        }
      }
      render()
      ScrollTrigger.refresh()
    })
    ro.observe(el)
    ro.observe(track)
    return () => ro.disconnect()
  }, [render])

  const steps = spans(count, loop)
  React.useEffect(() => {
    const track = trackRef.current
    if (!track || count < 2) return
    let laps = 0
    let target = 0
    const getPinTop = () => {
      if (!pinRef.current) return 0
      const topVal = parseFloat(window.getComputedStyle(pinRef.current).top)
      return Number.isFinite(topVal) ? topVal : 0
    }
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: () => "top " + getPinTop(),
      end: "bottom bottom",
      snap: snap && !reduced ? { snapTo: 1 / steps, duration: { min: 0.35, max: 0.8 }, delay: 0.05, ease: "power2.inOut" } : undefined,
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          laps += 1
          self.scroll(self.start + 1)
          return
        }
        target = positionAt(self.progress, laps, steps, loop)
      },
    })
    const onWheel = (e: WheelEvent) => {
      if (!loop || e.deltaY >= 0 || trigger.scroll() > trigger.start + 1) return
      const r = track.getBoundingClientRect()
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return
      laps -= 1
      trigger.scroll(trigger.end - 1)
    }
    if (loop) {
      window.addEventListener("wheel", onWheel, { passive: true })
    }
    target = positionAt(trigger.progress, 0, steps, loop)
    pos.current.v = target
    const tick = (_t: number, dt: number) => {
      const p = pos.current.v
      const next = reduced ? target : p + (target - p) * (1 - Math.exp(-dt / 80))
      if (Math.abs(next - p) < 1e-4 && next === target) return
      pos.current.v = Math.abs(target - next) < 1e-4 ? target : next
      render()
    }
    gsap.ticker.add(tick)
    st.current = trigger
    render()
    return () => {
      gsap.ticker.remove(tick)
      if (loop) {
        window.removeEventListener("wheel", onWheel)
      }
      trigger.kill()
      st.current = null
    }
  }, [count, steps, loop, reduced, render])

  const bringForward = (i: number) => {
    const s = st.current
    if (!s || !steps) return
    const targetLook = Math.max(0, Math.min(count - 1, i))
    let top: number
    if (loop) {
      let k = i
      if (i < index) k = i + count
      top = s.start + (Math.min(k, steps) / steps) * (s.end - s.start)
    } else {
      const frac = targetLook / steps
      top = s.start + frac * (s.end - s.start)
    }
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" })
  }

  const number = String(firstNumber + index)
  const look = looks[index]
  const stageHeight = "calc(" + height + " - var(--rwl-nav-offset, 0px))"
  return (
    <div
      ref={trackRef}
      className={"rwl-track " + className}
      data-narrow={narrow ? "" : undefined}
      data-no-header={showHeader ? undefined : ""}
      style={{ height: "calc(" + stageHeight + " * " + (1 + steps * scrollPerLook) + ")" }}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <style>
        {(fontSrc ? "@font-face{font-family:" + FONT + ";src:url(" + fontSrc + ") format('woff2');font-weight:200 600;font-display:swap}" : "") + CSS}
      </style>
      <div ref={pinRef} className="rwl-pin" style={{ height: stageHeight }}>
        {showHeader && (
          <>
            <header className="rwl-head rwl-cap">
              <span className="rwl-brand">{brand}</span>
              <nav className="rwl-tabs" aria-label="Sections">
                {tabs.map((t, i) => (
                  <NavLink key={i} link={t} current={i === activeTab} onPress={() => onNavigate?.({ kind: "tab", index: i, label: labelOf(t) })} />
                ))}
              </nav>
              <div className="rwl-util">
                <button type="button" className="rwl-lnk rwl-login" onClick={() => onNavigate?.({ kind: "login" })}>
                  Login
                </button>
                <button type="button" className="rwl-lnk" aria-label="Search" onClick={() => onNavigate?.({ kind: "search" })}>
                  <svg viewBox="0 0 16 16" aria-hidden="true" {...icon}>
                    <circle cx="7" cy="7" r="4.3" />
                    <path d="m10.2 10.2 3.3 3.3" />
                  </svg>
                </button>
                <button type="button" className="rwl-lnk rwl-wish" aria-label="Wishlist" onClick={() => onNavigate?.({ kind: "wishlist" })}>
                  <Heart />
                </button>
                <button
                  type="button"
                  className="rwl-lnk"
                  aria-label={"Cart, " + cartCount + (cartCount === 1 ? " item" : " items")}
                  onClick={() => onNavigate?.({ kind: "cart" })}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true" {...icon}>
                    <path d="M3.2 5.5h9.6l-.7 8H3.9Z" />
                    <path d="M5.8 5.5V4.4a2.2 2.2 0 0 1 4.4 0v1.1" />
                  </svg>
                  <span aria-hidden="true">Cart</span>
                  {cartCount > 0 ? (
                    <span className="rwl-badge" aria-hidden="true">
                      {cartCount}
                    </span>
                  ) : (
                    <span aria-hidden="true">(0)</span>
                  )}
                </button>
              </div>
            </header>
            <nav className="rwl-nav rwl-cap" aria-label="Categories">
              {nav.map((t, i) => (
                <NavLink key={i} link={t} current={i === activeNav} onPress={() => onNavigate?.({ kind: "nav", index: i, label: labelOf(t) })} />
              ))}
            </nav>
          </>
        )}
        <div className="rwl-body">
          <div ref={stageRef} className="rwl-stage">
            {(title || blurb) && (
              <div className="rwl-copy">
                {title && <h2 className="rwl-title rwl-cap">{title}</h2>}
                {blurb && <p className="rwl-blurb">{blurb}</p>}
              </div>
            )}
            {looks.map((lk, i) => (
              <div
                key={i}
                ref={(el) => {
                  figRefs.current[i] = el
                }}
                className="rwl-fig"
              >
                <img src={lk.src} alt={lk.alt ?? ""} draggable={false} decoding="async" />
                <i />
                <button
                  type="button"
                  className="rwl-hit"
                  tabIndex={i === index ? -1 : 0}
                  aria-label={"Look " + (firstNumber + i) + (lk.alt ? ": " + lk.alt : "")}
                  onClick={() => bringForward(i)}
                />
              </div>
            ))}
            <div className="rwl-foot">
              <div className="flex items-center gap-3">
                <p className="rwl-look rwl-serif-cap" aria-hidden="true">
                  <span>Look</span>
                  <span className="rwl-num">
                    {number.split("").map((ch, i) => (
                      <Digit key={number.length + "-" + i} ch={ch} reduced={reduced} />
                    ))}
                  </span>
                </p>
                <div className="flex items-center gap-2 ml-2">
                  {looks.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => bringForward(i)}
                      className={`rwl-dot h-2 rounded-full transition-all cursor-pointer ${
                        i === index
                          ? "bg-[#2c1c12] w-8 ring-2 ring-[#825f1d]/40"
                          : "bg-[#1c1917]/40 hover:bg-[#2c1c12]/75 w-2.5"
                      }`}
                      aria-label={`Jump to look ${i + 1}`}
                    />
                  ))}
                </div>
                <span className="rwl-scroll-hint" aria-hidden="true">
                  <span>Scroll</span>
                  <svg viewBox="0 0 16 16" {...icon} strokeWidth={1.6}>
                    <path d="M8 3v10M4.5 9.5 8 13l3.5-3.5" />
                  </svg>
                </span>
              </div>
              <button type="button" className="rwl-shop rwl-cap" onClick={() => onShopLook?.(index)}>
                {ctaLabel}
              </button>
            </div>
          </div>
          {rail && cards.length > 0 && (
            <div ref={railRef} className="rwl-rail" aria-label={"Pieces in look " + number}>
              {cards.map((c, k) => {
                const crop = c.p.crop ?? { top: 0, bottom: 1 }
                const span = Math.max(0.05, crop.bottom - crop.top)
                const isWished = isProductWishlisted?.(c.p, c.look, c.j) ?? false
                const isRecentlyAdded = recentlyAddedKey === k
                return (
                  <div
                    key={k}
                    ref={(el) => {
                      cardRefs.current[k] = el
                    }}
                    className="rwl-card"
                    data-tint={c.j % 2 === 0 ? "" : undefined}
                    aria-hidden={c.look !== index}
                  >
                    <button
                      type="button"
                      className="rwl-heart-btn"
                      data-active={isWished ? "" : undefined}
                      tabIndex={c.look !== index ? -1 : 0}
                      aria-label={isWished ? `Remove ${c.p.name} from wishlist` : `Add ${c.p.name} to wishlist`}
                      aria-pressed={isWished}
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleWishlist?.(c.p, c.look, c.j, c.src)
                      }}
                    >
                      <Heart className="rwl-heart" filled={isWished} />
                    </button>
                    <div className="rwl-pic">
                      <img
                        src={c.src}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={{
                          height: (100 / span).toFixed(3) + "%",
                          top: ((-crop.top / span) * 100).toFixed(3) + "%",
                          transform: "translateX(" + (-(crop.x ?? 0.5) * 100).toFixed(2) + "%)",
                        }}
                      />
                    </div>
                    <div className="rwl-meta">
                      <span className="rwl-pname rwl-cap">{c.p.name}</span>
                      <span className="rwl-price">{c.p.price}</span>
                      <button
                        type="button"
                        className="rwl-plus-btn"
                        data-added={isRecentlyAdded ? "" : undefined}
                        tabIndex={c.look !== index ? -1 : 0}
                        aria-label={`Add ${c.p.name} to cart`}
                        onClick={(e) => {
                          e.stopPropagation()
                          onAddProduct?.(c.p, c.look, c.j, c.src)
                          setRecentlyAddedKey(k)
                          if (addedTimerRef.current !== null) {
                            window.clearTimeout(addedTimerRef.current)
                          }
                          addedTimerRef.current = window.setTimeout(() => {
                            setRecentlyAddedKey((prev) => (prev === k ? null : prev))
                          }, 1400)
                        }}
                      >
                        {isRecentlyAdded ? (
                          <svg className="rwl-plus" viewBox="0 0 16 16" aria-hidden="true" {...icon} strokeWidth={1.8}>
                            <path d="m3 8.5 3.3 3.3L13 4.5" />
                          </svg>
                        ) : (
                          <svg className="rwl-plus" viewBox="0 0 16 16" aria-hidden="true" {...icon}>
                            <path d="M8 2.5v11M2.5 8h11" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
        <p className="rwl-sr" aria-live="polite">
          {count ? "Look " + number + " of " + count + (look?.alt ? ": " + look.alt : "") : ""}
        </p>
      </div>
    </div>
  )
}

export default RunwayLookbook
