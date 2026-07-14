export default function Die({ value, isHeld, hold }) {
	const customStyling = { backgroundColor: isHeld ? "#59E391" : "white" };

	return (
		<button
			onClick={hold}
			className="die"
			style={customStyling}
			aria-pressed={isHeld}
			aria-label={`Die with value ${value}, 
            ${isHeld ? "held" : "not held"}`}
		>
			{value}
		</button>
	);
}
