import * as React from "react"
import Svg, { Rect, Circle, Path } from "react-native-svg"

function AddImageBigComp({height=327, width=332}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 332 327"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Rect
        x={0.5}
        y={0.5}
        width={331}
        height={326}
        rx={11.5}
        fill="#D9D9D9"
        fillOpacity={0.5}
        stroke="#1D252C"
        strokeDasharray="8 8"
      />
      <Circle cx={166} cy={164} r={47} fill="#fff" />
      <Path
        d="M166.5 147a2.155 2.155 0 012.152 2.152v12.196h12.196A2.155 2.155 0 01183 163.5a2.155 2.155 0 01-2.152 2.152h-12.196v12.196A2.155 2.155 0 01166.5 180a2.155 2.155 0 01-2.152-2.152v-12.196h-12.196A2.155 2.155 0 01150 163.5a2.155 2.155 0 012.152-2.152h12.196v-12.196A2.155 2.155 0 01166.5 147z"
        fill="#1D252C"
      />
    </Svg>
  )
}

export default AddImageBigComp
