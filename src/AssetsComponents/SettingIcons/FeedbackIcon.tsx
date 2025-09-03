import * as React from "react"
import Svg, { Path } from "react-native-svg"

function FeedbackIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
            height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default FeedbackIcon
