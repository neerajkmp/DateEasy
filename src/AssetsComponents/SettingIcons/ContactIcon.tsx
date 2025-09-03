import * as React from "react"
import Svg, { Path } from "react-native-svg"

function ContactIcon({height=24, width=24}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M20.636 4.333H3.364a1.362 1.362 0 00-.964.404c-.255.258-.399.607-.4.971v11.917c0 .365.144.715.4.972.255.258.602.403.964.403h17.272c.362 0 .709-.145.965-.403.255-.257.399-.607.399-.972V5.71a1.384 1.384 0 00-.4-.972 1.361 1.361 0 00-.964-.404zM12 11.732l-8.345-6.48h16.69L12 11.73zm-2.587-.852l-6.504 6.556V5.829l6.504 5.05zm.725.563L12 12.886l1.862-1.445 6.586 6.643H3.552l6.586-6.642zm4.45-.564l6.503-5.05v11.607l-6.504-6.557z"
        fill="#000"
      />
    </Svg>
  )
}

export default ContactIcon
