import * as React from "react"
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg"

function SendIconComp({height=25, width=24}) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.409 10.462l-1.927 6.322c-1.358 4.457-2.037 6.686-3.033 7.32a2.825 2.825 0 01-3.066 0c-.995-.634-1.674-2.863-3.033-7.32-.218-.716-.327-1.074-.51-1.373a2.566 2.566 0 00-.67-.733c-.274-.2-.6-.32-1.255-.558-4.075-1.486-6.112-2.229-6.691-3.318a3.608 3.608 0 010-3.353c.579-1.09 2.616-1.832 6.691-3.318l5.78-2.108C18.742.183 21.267-.738 22.6.72c1.333 1.458.491 4.22-1.192 9.743zm-8.201.468a.983.983 0 01.006-1.302l4.726-5.113a.792.792 0 011.19.007.983.983 0 01-.006 1.303l-4.726 5.112a.792.792 0 01-1.19-.007z"
        fill="url(#paint0_linear_7541_5744)"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_7541_5744"
          x1={0.507203}
          y1={-3.27408}
          x2={26.8254}
          y2={-2.35262}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#994ECC" />
          <Stop offset={1} stopColor="#5108C4" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}

export default SendIconComp
