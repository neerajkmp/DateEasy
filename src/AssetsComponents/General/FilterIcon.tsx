import * as React from "react"
import Svg, { Path } from "react-native-svg"

function FilterIcon({height = 24, width = 28}) {
  return (
    <Svg
      width={height}
      height={width}
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
              d="M10.975 5.688H26.6m-25 12.5h15.625M1.6 5.688a4.688 4.688 0 109.375 0 4.688 4.688 0 00-9.375 0zM17.225 18.189a4.688 4.688 0 109.375 0 4.688 4.688 0 00-9.375 0z"
              stroke="#000"
              strokeWidth={2}
              strokeLinecap="round"
            />
    </Svg>
  )
}

export default FilterIcon;
