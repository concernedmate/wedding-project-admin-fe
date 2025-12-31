import React from "react"

interface BackdropProps {
	close: () => void
}

const Backdrop: React.FC<BackdropProps> = ({ close }) => {
	return <div className="backdrop-all" onClick={close} />
}

export default Backdrop