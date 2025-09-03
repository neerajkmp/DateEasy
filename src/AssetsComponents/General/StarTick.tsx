import * as React from "react"
import Svg, { Path } from "react-native-svg"

function StarTick({height=18, width=18}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M6.218 18l-1.554-2.743-2.946-.686.287-3.171L0 9l2.005-2.4-.287-3.171 2.946-.686L6.218 0 9 1.243 11.782 0l1.554 2.743 2.946.686-.287 3.171L18 9l-2.005 2.4.287 3.171-2.946.686L11.782 18 9 16.757 6.218 18zm1.923-5.957L12.764 7.2l-1.146-1.243L8.141 9.6 6.38 7.8 5.237 9l2.905 3.043z"
        fill="#752CC8"
      />
    </Svg>
  )
}

export default StarTick
