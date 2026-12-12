// =====================================================
// Punto de entrada: aquí probamos las funciones de cinema.ts
// Ejecutar con:  npm run console
// =====================================================
import { createSeatMatrix, displaySeats, reserveSeat } from "./cinema";

const seats = createSeatMatrix();

console.log(reserveSeat(seats, 3, 2));  // asiento libre -> se reserva
console.log(reserveSeat(seats, 3, 2));  // mismo asiento -> ya ocupado
console.log(reserveSeat(seats, 9, 15)); // fuera de la sala -> error

displaySeats(seats);
