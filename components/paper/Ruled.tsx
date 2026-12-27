/** Wobbles straight lines so they look ruled by hand. Rendered once, in the layout. */
export function RoughFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018"
          numOctaves="3"
          seed="4"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="4"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}

export function Ruled() {
  return <span aria-hidden="true" className="ruled" />;
}
