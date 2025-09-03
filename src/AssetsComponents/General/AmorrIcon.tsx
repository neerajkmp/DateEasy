import * as React from "react"
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from "react-native-svg"

function SvgComponent({height=3212, width=3212}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 3212 3212"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Circle
        cx={1606}
        cy={1606}
        r={1574.5}
        stroke="url(#paint0_linear_8496_6865)"
        strokeWidth={63}
      />
      <Circle
        cx={1605.61}
        cy={1605.61}
        r={1445.61}
        fill="url(#paint1_linear_8496_6865)"
      />
      <Path
        d="M1580.65 1234.86v177.58l-1.63 694.45v394c0 27.61-22.39 50-50 50H985.728c-27.268 0-49.508-21.65-49.922-48.91-4.859-319.75-6.853-900.73.803-1009.85 6.504-92.72 77.841-237.29 217.701-312.81 177.55-95.86 367.24-56.6 421.17 34.66 3.71 6.29 5.17 13.58 5.17 20.88zM1809.28 722.876c106.83-66.937 264.74-57.645 389.56-48.592 0 0 33.1 9.523 51.94 36.725 18.84 27.202 27.59 62.97 27.59 62.97v632.771s0 188.89-185.04 397.03c-185.04 208.13-446.88 325.74-446.88 325.74-.61-38.17-.25-65.9 0-99.94v-84.4c-2.92-350.45-3.12-818.55-.77-918.32 3.39-144.825 70.64-245.734 163.6-303.984z"
        fill="#fff"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_8496_6865"
          x1={-43.4054}
          y1={-428.267}
          x2={3721.55}
          y2={-284.068}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#994ECC" />
          <Stop offset={1} stopColor="#5108C4" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_8496_6865"
          x1={120.929}
          y1={-225.496}
          x2={3509.88}
          y2={-95.6984}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#994ECC" />
          <Stop offset={1} stopColor="#5108C4" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}

export default SvgComponent
