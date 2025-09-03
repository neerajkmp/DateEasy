import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function ChatIconComp({width = 29,height = 29 }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
              d="M14.887.499c7.732 0 14 6.267 14 14 0 7.732-6.268 14-14 14a13.943 13.943 0 01-6.422-1.557l-5.356 1.494a1.75 1.75 0 01-2.156-2.157l1.495-5.352A13.944 13.944 0 01.887 14.5c0-7.733 6.268-14 14-14zm0 2.1a11.9 11.9 0 00-11.9 11.9c0 2.057.522 4.036 1.502 5.791l.21.378-1.557 5.578 5.582-1.557.378.21a11.901 11.901 0 105.785-22.3zm-4.55 13.3h6.297a1.05 1.05 0 01.143 2.09l-.143.01h-6.297a1.05 1.05 0 01-.143-2.09l.143-.01zm0-4.9h9.107a1.05 1.05 0 01.141 2.09l-.141.01h-9.107a1.05 1.05 0 01-.143-2.09l.143-.01z"
              fill="#1D252C"
            />
    </Svg>
  )
}

export default ChatIconComp
