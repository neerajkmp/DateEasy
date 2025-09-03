import * as React from "react"
import Svg, { Path } from "react-native-svg"

function TermsConditionsIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
            height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.818 2c-1.557 0-2.485.93-2.485 2.486v15.03c0 1.556.928 2.485 2.485 2.485h10.606c1.556 0 2.485-.929 2.485-2.485V9.02c0-.747.12-1.159-.41-1.687L14.334 2.5c-.528-.528-.697-.5-1.445-.5h-6.07zM5.252 4.487c0-.985 1.087-1.606 1.606-1.606h5.556v5.363c0 1.038.215.92 1.252.92h5.324v10.353c-.056.985-1.088 1.606-1.606 1.606H6.858c-.519 0-1.692-.621-1.606-1.606V4.486zm13.682 3.757l-5.601-5.308v5.308h5.6z"
        fill="#000"
      />
    </Svg>
  )
}

export default TermsConditionsIcon
