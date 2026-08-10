const WORD = "Natroceutics® • "
// One full sequence: the wordmark repeated with bullet separators.
const SEQUENCE = WORD.repeat(6)

export function FooterMarquee() {
  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      {/*
        Plain <style> tag (not styled-jsx) so this keyframe animation works
        the same whether the component renders on the server or client —
        no "use client" directive required for a purely CSS-driven loop.
      */}
      <style>{`
        @keyframes footer-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div className="flex w-max animate-[footer-marquee_25s_linear_infinite] motion-reduce:animate-none">
        <span className="flex shrink-0 font-light text-5xl whitespace-nowrap text-foreground md:text-8xl">
          {SEQUENCE}
        </span>
        <span className="flex shrink-0 font-light text-5xl whitespace-nowrap text-foreground md:text-8xl">
          {SEQUENCE}
        </span>
      </div>
    </div>
  )
}
