import React from "react";

const Digit = ({ value }) => {
	return (
		<div
			className="bg-dark text-white fw-bold rounded mx-1 d-flex align-items-center justify-content-center"
			style={{ width: "2.8rem", height: "4rem", fontSize: "2rem" }}
		>
			{value}
		</div>
	);
};

export default Digit;
