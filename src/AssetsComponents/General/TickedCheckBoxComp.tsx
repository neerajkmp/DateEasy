import * as React from "react"
import Svg, { Path } from "react-native-svg"

function TickedCheckBoxComp({height=15, width=15}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M6.333 11l5.875-5.875-1.166-1.167-4.709 4.709-2.375-2.375-1.166 1.166L6.333 11zm-4.666 4c-.459 0-.851-.163-1.177-.49A1.605 1.605 0 010 13.333V1.667C0 1.208.163.816.49.49.816.163 1.208 0 1.667 0h11.666c.459 0 .851.163 1.177.49.327.326.49.718.49 1.177v11.666c0 .459-.163.851-.49 1.177-.326.327-.718.49-1.177.49H1.667zm0-1.667h11.666V1.667H1.667v11.666z"
        fill="#1C1B1F"
      />
    </Svg>
  )
}

export default TickedCheckBoxComp
