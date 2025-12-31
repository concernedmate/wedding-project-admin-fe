import React, { useEffect, useState } from "react"
import ReactDOM from "react-dom"
import css from "./TooltipPortal.module.css"

interface TooltipPortalProps {
    text: string
    parentRef: React.RefObject<Element | null>
    show: boolean
}

const TooltipPortal: React.FC<TooltipPortalProps> = ({ text, parentRef, show }) => {
    const [pos, setPos] = useState({ top: 0, left: 0 })

    useEffect(() => {
        if (parentRef.current && show) {
            const rect = parentRef.current.getBoundingClientRect()
            setPos({
                top: rect.top + rect.height / 2,
                left: rect.right + 15,
            })
        }
    }, [parentRef, show])

    if (!show || !parentRef.current) return null

    return ReactDOM.createPortal(
        <div
            className={`${css.tooltip} ${show ? css.tooltipShow : ""}`}
            style={{
                top: pos.top,
                left: pos.left,
            }}
        >
            <span className={css.tooltipArrow}></span>
            {text}
        </div>,
        document.body
    )
}

export default TooltipPortal
