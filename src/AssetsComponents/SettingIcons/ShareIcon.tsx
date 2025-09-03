import * as React from "react"
import Svg, { Path } from "react-native-svg"

function ShareIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
            height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M15.917 5.542L7.52 10.707m0 3.23l8.396 4.52m0-12.916L7.52 10.707m0 3.23l8.396 4.52M8.167 12A2.583 2.583 0 113 12a2.583 2.583 0 015.167 0zm12.916-7.75a2.583 2.583 0 11-5.166 0 2.583 2.583 0 015.166 0zm0 15.5a2.583 2.583 0 11-5.166 0 2.583 2.583 0 015.166 0zM8.167 12A2.583 2.583 0 113 12a2.583 2.583 0 015.167 0z"
        stroke="#000"
        strokeWidth={0.833333}
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default ShareIcon
