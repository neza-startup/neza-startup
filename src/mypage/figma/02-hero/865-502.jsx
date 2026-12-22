const imgDots = '/mypage/02-hero/dots--5fe02047.png';

export default function DotGridHero() {
  return (
    <div className="relative size-full" data-node-id="865:502" data-name="Dot grid (hero)">
      <div className="absolute h-[1100px] left-0 top-0 w-[1440px]" data-node-id="865:503" data-name="Dots">
        <div aria-hidden className="absolute bg-size-[100px_100px] bg-top-left inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: `url("${imgDots}")` }} />
      </div>
      <div className="absolute h-[1100px] left-0 top-0 w-[1440px]" data-node-id="865:504" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 1100' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(80 0 0 61.111 720 550)'><stop stop-color='rgba(255,255,255,0)' offset='0'/><stop stop-color='rgba(255,255,255,0.1)' offset='0.55'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Fade edges" />
      <div className="absolute bg-gradient-to-b from-[#ffffff00] h-[360px] left-0 to-white top-[740px] w-[1440px]" data-node-id="865:505" data-name="Fade bottom" />
    </div>
  );
}
