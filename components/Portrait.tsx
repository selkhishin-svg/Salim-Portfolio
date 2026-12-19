// Keep the original photo intact. Frame the subject inside the disc, with hair above its rim.
export function Portrait() {
  return (
    <svg
      className="portrait"
      viewBox="0 0 600 600"
      role="img"
      aria-label="Salim El Khishin"
    >
      <defs>
        <linearGradient id="ink" x2=".84" y2="1">
          <stop stopColor="#6086ff" />
          <stop offset="1" stopColor="#2548ed" />
        </linearGradient>
        <pattern id="mesh" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.45" fill="currentColor" />
        </pattern>
        <clipPath id="crop">
          <circle cx="300" cy="316" r="238" />
          <path d="M170 0H430V180H170Z" />
        </clipPath>
        <clipPath id="outline">
          <path d="M126 863Q132 850 169 836L223 817L255 802L307 783L342 767L388 746C400 736 409 686 435 665Q449 654 467 644L469 617L452 593L438 532L428 515L411 498L395 485L387 426Q376 400 376 356Q352 301 342 304Q339 298 353 285Q340 261 346 242L371 250L377 218L375 212L380 196L390 193L382 185L405 182L393 168L407 176L407 166L422 146L439 120L468 99L485 86L516 81L550 64L569 60L576 45L596 35L612 40L631 55L663 74L674 88L705 92L732 104L755 129L760 109L766 139L795 157L812 187L805 188L827 206L819 209L835 237L850 278L849 308L839 353L831 374L839 394L830 396L838 419Q833 439 809 449L805 475L809 482L799 506L790 534L773 564L764 598Q754 615 735 624L735 640Q752 655 780 703L800 732L852 755L905 778L981 805Q1046 824 1078 859V1165H126Z" />
        </clipPath>
        <path
          id="spark"
          d="M0-28Q2.5-2.5 26 0Q2.5 2.5 0 28Q-2.5 2.5-26 0Q-2.5-2.5 0-28Z"
        />
      </defs>
      <g className="orbits">
        <circle
          cx="300"
          cy="316"
          r="258"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".27"
        />
        <circle cx="105" cy="147" r="6" fill="currentColor" />
        <circle cx="531" cy="431" r="7" fill="currentColor" />
      </g>
      <path
        d="M456 101h115v130H456zM22 360h107v110H22z"
        fill="url(#mesh)"
        opacity=".54"
      />
      <circle cx="300" cy="316" r="238" fill="url(#ink)" />
      <g clipPath="url(#crop)">
        <g transform="translate(-22 0) scale(.535)">
          <image
            width="1204"
            height="1196"
            href="/salim.webp"
            clipPath="url(#outline)"
          />
        </g>
      </g>
      <use href="#spark" x="71" y="206" fill="currentColor" />
      <use
        href="#spark"
        transform="translate(50 179) scale(.47)"
        fill="currentColor"
      />
      <use
        href="#spark"
        transform="translate(490 510) scale(.73)"
        fill="currentColor"
      />
    </svg>
  );
}
