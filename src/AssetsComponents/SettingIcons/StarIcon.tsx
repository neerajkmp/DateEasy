import * as React from "react"
import Svg, { Path } from "react-native-svg"

function StarIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
            height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M11.552 2.908a.5.5 0 01.896 0l2.526 5.117a.5.5 0 00.376.273l5.648.826a.5.5 0 01.277.852l-4.087 3.98a.5.5 0 00-.143.443l.964 5.622a.5.5 0 01-.726.527l-5.05-2.656a.5.5 0 00-.466 0l-5.05 2.656a.5.5 0 01-.726-.527l.965-5.622a.5.5 0 00-.144-.442l-4.087-3.98a.5.5 0 01.277-.853l5.648-.826a.5.5 0 00.376-.273l2.526-5.117z"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default StarIcon
