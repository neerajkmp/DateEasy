import * as React from "react"
import Svg, { Path } from "react-native-svg"

function PrivacyIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
            height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M7 11V9.166c0-3.037 2.239-5.5 5-5.5 2.762 0 5 2.463 5 5.5V11M3.667 16.333c0-2.357 0-3.535.732-4.268.732-.732 1.911-.732 4.268-.732h6.667c2.357 0 3.535 0 4.267.732.733.733.733 1.911.733 4.268 0 2.357 0 3.536-.733 4.268-.732.732-1.91.732-4.267.732H8.667c-2.357 0-3.536 0-4.268-.732-.732-.732-.732-1.91-.732-4.268z"
        stroke="#000"
        strokeWidth={0.833333}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default PrivacyIcon
