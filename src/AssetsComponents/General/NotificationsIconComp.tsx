import * as React from "react"
import Svg, { Path } from "react-native-svg"

function NotificationsIconComp({height=24, width=23}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 23 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.985 8.863a8.615 8.615 0 0117.23 0v4.633l2.242 4.484a1.354 1.354 0 01-1.211 1.96h-4.879a4.926 4.926 0 01-9.535 0H1.954a1.354 1.354 0 01-1.211-1.96l2.242-4.484V8.863zM9.468 19.94a2.462 2.462 0 004.263 0H9.468zM11.6 2.71a6.153 6.153 0 00-6.154 6.154v4.633c0 .381-.089.758-.26 1.1l-1.44 2.882h15.708l-1.44-2.882a2.46 2.46 0 01-.261-1.1V8.863A6.153 6.153 0 0011.6 2.71z"
        fill="#000"
      />
    </Svg>
  )
}

export default NotificationsIconComp;
