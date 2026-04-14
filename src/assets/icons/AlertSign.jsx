import * as React from "react"
import Svg, { Path } from "react-native-svg"

function AlertSign(props) {
    return (
        <Svg
            width={18}
            height={18}
            viewBox="0 0 18 18"
            fill="none"
            {...props}
        >
            <Path
                d="M9 1.078c4.675 0 8.438 3.678 8.438 8.18S13.675 17.436 9 17.436c-4.675 0-8.437-3.676-8.438-8.178 0-4.502 3.763-8.18 8.438-8.18z"
                fill="#FFCD34"
                stroke="#FFCD34"
                strokeWidth={1.125}
            />
            <Path
                d="M8.27 11.753l-.116-7.649h1.681l-.102 7.65H8.271zM8.155 15v-1.901h1.681V15H8.154z"
                fill="#FBF6E7"
            />
        </Svg>
    )
}

export default AlertSign
