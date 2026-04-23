import React from "react";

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
}) => {
	const formattedSeconds = String(Math.max(0, seconds)).padStart(6, "0");

	return (
		/* Bootstrap layout: container + row + col para centrar en responsive. */
		<div className="container py-4">
			<div className="row justify-content-center">
				<div className="col-12 col-md-7 col-lg-5">
					{/* Bootstrap card: bloque principal visual. */}
					<div className="card shadow-sm border-0">
						<div className="card-body">
							<h4 className="text-center mb-3">Contador Simple</h4>

							{/* Vista del tiempo (classes Bootstrap de texto/fondo/espaciado). */}
							<div className="bg-light rounded text-center py-3 mb-3 d-flex flex-column align-items-center">
								<div className="d-flex align-items-center justify-content-center mb-0">
									{/* Ícono Font Awesome a la izquierda del contador */}
									<i className={isCountdown ? "fas fa-hourglass-end text-primary me-2" : "fas fa-stopwatch text-secondary me-2"} style={{fontSize: "2rem"}} aria-label="icono contador"></i>
									<div className="display-5 fw-bold mb-0">{formattedSeconds}</div>
								</div>
								<small className="text-muted">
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

							{/* Feedback visual al terminar la regresiva. */}
							{isCountdownFinished && (
								<div className="alert alert-info mt-3 mb-0 py-2" role="alert">
									La cuenta regresiva llegó a cero.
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
