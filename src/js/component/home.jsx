import React, { useEffect, useState } from "react";
import SecondsConter from "../../SecondsConter";

//create your first component
const Home = () => {
	const [seconds, setSeconds] = useState(0);
	const [isRunning, setIsRunning] = useState(true);
	const [isCountdown, setIsCountdown] = useState(false);
	const [countdownValue, setCountdownValue] = useState(15);
	const [initialValue, setInitialValue] = useState(0);

	useEffect(() => {
		if (!isRunning) return undefined;

		const intervalId = setInterval(() => {
			setSeconds((prevSeconds) => {
				if (isCountdown) {
					if (prevSeconds <= 1) {
						setIsRunning(false);
						return 0;
					}
					return prevSeconds - 1;
				}

				return prevSeconds + 1;
			});
		}, 1000);

		return () => clearInterval(intervalId);
	}, [isRunning, isCountdown]);

	const startCountDown = () => {
		const safeValue = Number.isNaN(countdownValue)
			? 0
			: Math.max(0, Math.floor(countdownValue));

		setIsCountdown(true);
		setInitialValue(safeValue);
		setSeconds(safeValue);
		setIsRunning(true);
	};

	const startCountUp = () => {
		setIsCountdown(false);
		setInitialValue(0);
		setSeconds(0);
		setIsRunning(true);
	};

	const stopCounter = () => setIsRunning(false);

	const resumeCounter = () => {
		if (isCountdown && seconds <= 0) return;
		setIsRunning(true);
	};

	const resetCounter = () => {
		setSeconds(initialValue);
		setIsRunning(false);
	};

	const isCountdownFinished = isCountdown && seconds === 0;

	return (
		<SecondsConter
			seconds={seconds}
			isCountdown={isCountdown}
			countdownValue={countdownValue}
			onCountdownValueChange={setCountdownValue}
			onStartCountDown={startCountDown}
			onStartCountUp={startCountUp}
			onStop={stopCounter}
			onResume={resumeCounter}
			onReset={resetCounter}
			isCountdownFinished={isCountdownFinished}
		/>
	);
};

export default Home;
