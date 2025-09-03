import * as React from "react"
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from "react-native-svg"

function GenderBinary({height, width}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 55 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Circle
        cx={27.5}
        cy={28}
        r={27.25}
        fill="#fff"
        fillOpacity={0.2}
        stroke="url(#paint0_linear_7568_3448)"
        strokeWidth={0.5}
      />
      <Path
        d="M7 21.827l3.853 8.114 2.339-1.11-1.415-2.981 7.397 3.673a8.614 8.614 0 00.358 4.662c1.525 4.175 5.944 6.47 10.165 5.454l.96 2.666-3.585 1.314.892 2.431 3.57-1.309 1.177 3.27 2.436-.877-1.182-3.284 3.43-1.258-.891-2.43-3.416 1.252-.99-2.75c3.516-2.085 5.168-6.45 3.716-10.426a8.627 8.627 0 00-1.49-2.584l1.567-3.683 3.334 1.523 1.076-2.356-3.396-1.55 1.805-4.241.771 3.236 2.519-.6L39.86 9l-7.847 4.895 1.37 2.197 2.99-1.865-1.824 4.285-3.316-1.515-1.076 2.356 3.378 1.542-1.265 2.974a8.657 8.657 0 00-12.207 3.204l-7.034-3.492 2.967-.424-.366-2.563L7 21.827zm18.588 3.675a6.085 6.085 0 017.794 3.624 6.085 6.085 0 01-3.623 7.794 6.085 6.085 0 01-7.795-3.624 6.085 6.085 0 013.624-7.794z"
        fill="url(#paint1_linear_7568_3448)"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_7568_3448"
          x1={-0.743243}
          y1={-6.83333}
          x2={63.7251}
          y2={-4.36418}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#994ECC" />
          <Stop offset={1} stopColor="#5108C4" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_7568_3448"
          x1={6.52703}
          y1={3.79857}
          x2={47.5641}
          y2={5.20871}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#994ECC" />
          <Stop offset={1} stopColor="#5108C4" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}

export default GenderBinary;
