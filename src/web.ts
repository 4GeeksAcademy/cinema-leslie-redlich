// =====================================================
// Interfaz web del gestor de asientos.
// Usa las MISMAS funciones de cinema.ts que la versión de consola.
// Ejecutar con:  npm run dev   y abrir http://localhost:5173
// =====================================================
import "./style.css";
import {
  ROWS,
  COLUMNS,
  OCCUPIED,
  createSeatMatrix,
  reserveSeat,
  countSeats,
  findAdjacentSeats,
} from "./cinema";

// Estado de la página: la sala (matriz) y el par resaltado (si hay)
let seats: number[][] = createSeatMatrix();
let highlightedPair: number[][] = []; // [[fila, col], [fila, col + 1]] o []

// Elementos de la página que vamos a actualizar
const seatMap = document.querySelector<HTMLDivElement>("#seat-map")!;
const counter = document.querySelector<HTMLParagraphElement>("#counter")!;
const message = document.querySelector<HTMLParagraphElement>("#message")!;
const findPairButton = document.querySelector<HTMLButtonElement>("#find-pair")!;
const reservePairButton = document.querySelector<HTMLButtonElement>("#reserve-pair")!;
const resetButton = document.querySelector<HTMLButtonElement>("#reset")!;

// Clases de Tailwind para cada tipo de asiento
const BASE_SEAT =
  "flex h-10 w-10 items-center justify-center rounded-lg border-2 text-sm font-bold transition";
const FREE_SEAT =
  "border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-200 cursor-pointer";
const OCCUPIED_SEAT = "border-red-400 bg-red-50 text-red-800 cursor-not-allowed";
const PAIR_SEAT =
  "border-amber-600 bg-amber-300 text-amber-900 ring-2 ring-amber-500 ring-offset-2 cursor-pointer";
const LABEL = "flex h-10 w-10 items-center justify-center text-sm text-stone-500";

/**
 * Dice si la posición (fila, columna) es parte del par resaltado.
 */
function isInHighlightedPair(row: number, col: number): boolean {
  for (let i = 0; i < highlightedPair.length; i++) {
    if (highlightedPair[i][0] === row && highlightedPair[i][1] === col) {
      return true;
    }
  }
  return false;
}

/**
 * Crea un cuadrito con texto (para los números de fila y columna).
 */
function createLabel(text: string): HTMLDivElement {
  const label = document.createElement("div");
  label.className = LABEL;
  label.textContent = text;
  return label;
}

/**
 * Dibuja la sala completa a partir de la matriz.
 * Se llama cada vez que algo cambia, así la pantalla siempre refleja los datos.
 */
function renderSeats(): void {
  seatMap.innerHTML = ""; // borramos lo anterior

  // Fila de encabezado: una esquina vacía + números de columna
  seatMap.appendChild(createLabel(""));
  for (let col = 0; col < COLUMNS; col++) {
    seatMap.appendChild(createLabel(String(col)));
  }

  // Una fila por cada fila de la matriz
  for (let row = 0; row < ROWS; row++) {
    seatMap.appendChild(createLabel(String(row))); // número de fila

    for (let col = 0; col < COLUMNS; col++) {
      const seat = document.createElement("button");
      seat.title = `Fila ${row}, columna ${col}`;

      if (seats[row][col] === OCCUPIED) {
        seat.textContent = "X";
        seat.className = `${BASE_SEAT} ${OCCUPIED_SEAT}`;
      } else if (isInHighlightedPair(row, col)) {
        seat.textContent = "L";
        seat.className = `${BASE_SEAT} ${PAIR_SEAT}`;
      } else {
        seat.textContent = "L";
        seat.className = `${BASE_SEAT} ${FREE_SEAT}`;
      }

      // Al hacer clic, intentamos reservar ESTE asiento
      seat.addEventListener("click", () => handleSeatClick(row, col));
      seatMap.appendChild(seat);
    }
  }

  // Actualizamos el conteo
  const [occupied, free] = countSeats(seats);
  counter.textContent = `Ocupados: ${occupied} | Libres: ${free}`;

  // El botón "Reservar el par" solo aparece si hay un par resaltado
  if (highlightedPair.length > 0) {
    reservePairButton.classList.remove("hidden");
  } else {
    reservePairButton.classList.add("hidden");
  }
}

/**
 * Muestra un mensaje: verde si salió bien, rojo si falló.
 */
function showMessage(text: string, success: boolean): void {
  message.textContent = text;
  if (success) {
    message.className = "min-h-6 text-center font-medium text-emerald-700";
  } else {
    message.className = "min-h-6 text-center font-medium text-red-700";
  }
}

/**
 * Se ejecuta al hacer clic en un asiento: intenta reservarlo.
 */
function handleSeatClick(row: number, col: number): void {
  const result = reserveSeat(seats, row, col);
  showMessage(result, result.startsWith("Reserva confirmada"));
  highlightedPair = []; // la sala cambió: el par anterior ya no sirve
  renderSeats();
}

/**
 * Botón "Buscar 2 asientos juntos": resalta el primer par libre.
 */
function handleFindPair(): void {
  highlightedPair = findAdjacentSeats(seats);

  if (highlightedPair.length > 0) {
    const row = highlightedPair[0][0];
    const firstCol = highlightedPair[0][1];
    const secondCol = highlightedPair[1][1];
    showMessage(
      `Asientos contiguos encontrados: fila ${row}, columnas ${firstCol} y ${secondCol}.`,
      true
    );
  } else {
    showMessage("No hay dos asientos libres contiguos en la sala.", false);
  }
  renderSeats();
}

/**
 * Botón "Reservar el par": reserva los dos asientos resaltados.
 */
function handleReservePair(): void {
  if (highlightedPair.length === 0) {
    return;
  }
  const row = highlightedPair[0][0];
  const firstCol = highlightedPair[0][1];
  const secondCol = highlightedPair[1][1];

  reserveSeat(seats, row, firstCol);
  reserveSeat(seats, row, secondCol);
  showMessage(`Reserva confirmada: fila ${row}, columnas ${firstCol} y ${secondCol}.`, true);

  highlightedPair = [];
  renderSeats();
}

/**
 * Botón "Vaciar sala": vuelve a crear la matriz con todo libre.
 */
function handleReset(): void {
  seats = createSeatMatrix();
  highlightedPair = [];
  showMessage("La sala quedó vacía.", true);
  renderSeats();
}

// Conectamos los botones con sus funciones y dibujamos la sala por primera vez
findPairButton.addEventListener("click", handleFindPair);
reservePairButton.addEventListener("click", handleReservePair);
resetButton.addEventListener("click", handleReset);
renderSeats();
