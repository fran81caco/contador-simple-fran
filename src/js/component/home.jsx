import React, { useEffect, useState } from "react";
import SecondsConter from "../../SecondsConter";

//create your first component
const Home = () => {
	const [seconds, setSeconds] = useState(0);
	const [isRunning, setIsRunning] = useState(true);
	const [isCountdown, setIsCountdown] = useState(false);
	const [countdownValue, setCountdownValue] = useState(15);
	const [initialValue, setInitialValue] = useState(0);
	const [alertTime, setAlertTime] = useState("");
	const [alertTriggered, setAlertTriggered] = useState(false);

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

	useEffect(() => {
		if (alertTime !== "" && seconds === Number(alertTime) && !alertTriggered) {
			setAlertTriggered(true);
		}
	}, [seconds, alertTime, alertTriggered]);

	const handleAlertTimeChange = (value) => {
		setAlertTime(value);
		setAlertTriggered(false);
	};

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
		setAlertTriggered(false);
	};

	const stopCounter = () => setIsRunning(false);

	const resumeCounter = () => {
		if (isCountdown && seconds <= 0) return;
		setIsRunning(true);
	};

	const resetCounter = () => {
		setSeconds(initialValue);
		setIsRunning(false);
		setAlertTriggered(false);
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
			alertTime={alertTime}
			onAlertTimeChange={handleAlertTimeChange}
			alertTriggered={alertTriggered}
		/>
	);
};

export default Home;
