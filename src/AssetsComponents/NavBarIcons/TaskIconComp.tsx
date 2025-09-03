import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function TaskIconComp({width = 23,height = 21 }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 23 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M18.459 13.837H4.08a3.08 3.08 0 000 6.162h14.378a3.08 3.08 0 000-6.162zM17.432 9.73a4.108 4.108 0 100-8.215 4.108 4.108 0 000 8.215zM1 5.621L5.621 1l4.622 4.621-4.622 4.622L1 5.62z"
        stroke="#000"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default TaskIconComp;
