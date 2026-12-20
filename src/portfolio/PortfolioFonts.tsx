// Render at first paint on portfolio routes only. Match the Framer font order.
export default function PortfolioFonts() {
  return <style>{`
@font-face{font-family:"Portfolio Thmanyah";src:local("thmanyahsans-Light"),local("thmanyah sans Light");font-weight:300;font-display:swap}
@font-face{font-family:"Portfolio Thmanyah";src:local("thmanyahsans-Regular"),local("thmanyah sans Regular");font-weight:400;font-display:swap}
@font-face{font-family:"Portfolio Thmanyah";src:local("thmanyahsans-Medium"),local("thmanyah sans Medium");font-weight:500;font-display:swap}
@font-face{font-family:"Portfolio Thmanyah";src:local("thmanyahsans-Bold"),local("thmanyah sans Bold");font-weight:700;font-display:swap}
@font-face{font-family:"Portfolio Thmanyah";src:local("thmanyahsans-Black"),local("thmanyah sans Black");font-weight:900;font-display:swap}
@font-face{font-family:"Noto Sans Arabic";src:url("/fonts/noto-sans-arabic-v1.woff2") format("woff2");font-weight:100 900;font-display:swap}
html:root,html:root body{--font-thmanyah:"Portfolio Thmanyah","thmanyah sans","Noto Sans Arabic",system-ui,sans-serif!important;--folio27:var(--font-thmanyah)!important;font-family:var(--font-thmanyah)}
`}</style>;
}
