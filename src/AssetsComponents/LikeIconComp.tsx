import * as React from "react"
import Svg, { Circle, Path } from "react-native-svg"

function LikeIconComp({height=48, width=48}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Circle cx={24} cy={24} r={24} fill="#fff" />
      <Path
        d="M37.566 19.3c-2.984-8.859-12.68-4.898-13.566-.468-1.212-4.69-10.675-8.182-13.566.469C7.218 28.94 22.881 37.593 24 39c1.119-1.147 16.782-10.214 13.566-19.7z"
        fill="#FF5A79"
      />
    </Svg>
  )
}

export default LikeIconComp
