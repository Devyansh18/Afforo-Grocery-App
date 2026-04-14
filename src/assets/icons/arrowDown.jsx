import * as React from "react"
import Svg, { Path, SvgProps } from "react-native-svg"

function ArrowDown(props) {
    return (
        <Svg
            width={10}
            height={10}
            viewBox="0 0 9 5"
            fill="none"
            {...props}
        >
            <Path
                d="M4.283 4.82a.538.538 0 01-.38-.157L.258 1.017a.538.538 0 01.76-.76l3.265 3.266L7.549.257a.539.539 0 01.877.586.538.538 0 01-.118.174L4.663 4.663c-.1.1-.238.157-.38.157z"
                fill="#fff"
                stroke="#fff"
                strokeWidth={0.2}
            />
        </Svg>
    )
}

export default ArrowDown;
