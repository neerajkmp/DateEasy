import * as React from "react"
import Svg, { Rect, Circle, Path } from "react-native-svg"

function AddImageComp({height=144, width=154}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 154 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Rect
        x={0.5}
        y={0.5}
        width={153}
        height={143}
        rx={11.5}
        fill="#D4CFD5"
        stroke="#000"
        strokeDasharray="8 8"
      />
      <Circle cx={77.5} cy={71.5} r={22.5} fill="#fff" />
      <Path
        d="M77.5 64a.978.978 0 01.978.978v5.544h5.544a.978.978 0 010 1.956h-5.544v5.544a.978.978 0 01-1.956 0v-5.544h-5.544a.978.978 0 010-1.956h5.544v-5.544A.978.978 0 0177.5 64z"
        fill="#000"
      />
    </Svg>
  )
}

export default AddImageComp;
