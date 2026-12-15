// =====================================================
// Punto de entrada: aquí probamos las funciones de cinema.ts
// Ejecutar con:  npm run console
// =====================================================
import {
  createSeatMatrix,
  displaySeats,
  reserveSeat,
  countSeats,
  findAdjacentSeats,
} from "./cinema";

const seats = createSeatMatrix();

console.log(reserveSeat(seats, 3, 2));  // asiento libre -> se reserva
console.log(reserveSeat(seats, 3, 2));  // mismo asiento -> ya ocupado
console.log(reserveSeat(seats, 9, 15)); // fuera de la sala -> error
console.log(reserveSeat(seats, 0, 0));

displaySeats(seats);

// countSeats devuelve [ocupados, libres]; los separamos en dos variables
const [occupied, free] = countSeats(seats);
console.log(`📊 Ocupados: ${occupied} | Libres: ${free}`);

// Buscar dos asientos juntos
const pair = findAdjacentSeats(seats);
if (pair.length > 0) {
  console.log(
    `👥 Asientos contiguos encontrados: fila ${pair[0][0]}, columnas ${pair[0][1]} y ${pair[1][1]}.`
  );
} else {
  console.log("🚫 No hay dos asientos libres contiguos en la sala.");
}
