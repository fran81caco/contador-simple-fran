import React from "react";
import Digit from "./js/component/Digit";

const SecondsConter = ({
	seconds,
	isCountdown,
	countdownValue,
	onCountdownValueChange,
	onStartCountDown,
	onStartCountUp,
	onStop,
	onResume,
	onReset,
	isCountdownFinished,
	alertTime,
	onAlertTimeChange,
	alertTriggered,
}) => {
	const digits = String(Math.max(0, seconds)).padStart(6, "0").split("");

	return (
		/* Bootstrap layout: container + row + col para centrar en responsive. */
		<div className="container py-4">
			<div className="row justify-content-center">
				<div className="col-12 col-md-7 col-lg-5">
					{/* Bootstrap card: bloque principal visual. */}
					<div className="card shadow-sm border-0">
						<div className="card-body">
							<h4 className="text-center mb-3">Contador Simple</h4>

							{/* Vista del tiempo: cada dígito se renderiza como componente Digit independiente. */}
							<div className="bg-light rounded text-center py-3 mb-3 d-flex flex-column align-items-center">
								<div className="d-flex align-items-center justify-content-center mb-0">
									{/* Ícono Font Awesome a la izquierda del contador */}
									<i className={isCountdown ? "fas fa-hourglass-end text-primary me-2" : "fas fa-stopwatch text-secondary me-2"} style={{fontSize: "2rem"}} aria-label="icono contador"></i>
									{/* Iteración sobre los 6 dígitos, cada uno recibe su valor por props */}
									{digits.map((digit, index) => (
										<Digit key={index} value={digit} />
									))}
								</div>
								<small className="text-muted mt-2">
									{isCountdown ? "Modo regresiva" : "Modo normal"}
								</small>
							</div>

							<label htmlFor="countdownValue" className="form-label mb-1">
								Cuenta regresiva
							</label>
							{/* Bootstrap form: input-group para input + unidad "seg". */}
							<div className="input-group mb-3">
								<input
									id="countdownValue"
									type="number"
									min="0"
									className="form-control"
									value={countdownValue}
									onChange={(event) => onCountdownValueChange(Number(event.target.value))}
								/>
								<span className="input-group-text">seg</span>
							</div>

							{/* Botones para elegir modo. */}
							<div className="d-grid gap-2 d-sm-flex mb-3">
								<button className="btn btn-primary w-100" onClick={onStartCountDown}>
									Iniciar regresiva
								</button>
								<button className="btn btn-secondary w-100" onClick={onStartCountUp}>
									Iniciar normal
								</button>
							</div>

							{/* Bootstrap btn-group: parar, resumir y reiniciar. */}
							<div className="btn-group w-100" role="group" aria-label="Controles">
								<button className="btn btn-warning" onClick={onStop}>
									Parar
								</button>
								<button className="btn btn-success" onClick={onResume}>
									Resumir
								</button>
								<button className="btn btn-danger" onClick={onReset}>
									Reiniciar
								</button>
							</div>

						{/* Input para configurar alerta en un tiempo específico. */}
						<label htmlFor="alertTime" className="form-label mb-1 mt-3">
							Alertar al llegar a
						</label>
						<div className="input-group mb-3">
							<input
								id="alertTime"
								type="number"
								min="0"
								className="form-control"
								value={alertTime}
								placeholder="Ej: 10"
								onChange={(e) => onAlertTimeChange(e.target.value)}
							/>
							<span className="input-group-text">seg</span>
						</div>

						{/* Feedback visual al terminar la regresiva. */}
						{isCountdownFinished && (
							<div className="alert alert-info mt-3 mb-0 py-2" role="alert">
								La cuenta regresiva llegó a cero.
							</div>
						)}

						{/* Alerta cuando se alcanza el tiempo configurado. */}
						{alertTriggered && (
							<div className="alert alert-warning mt-3 mb-0 py-2" role="alert">
								¡Tiempo alcanzado: {alertTime} segundos!
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SecondsConter;
