// =====================================================
// Punto de entrada: probamos las funciones de cinema.ts
// en 4 escenarios distintos.
// Ejecutar con:  npm run console
// =====================================================
import {
  ROWS,
  COLUMNS,
  createSeatMatrix,
  displaySeats,
  reserveSeat,
  countSeats,
  findAdjacentSeats,
} from "./cinema";

/**
 * Muestra el resumen completo de una sala:
 * el mapa, el conteo y la búsqueda de dos asientos juntos.
 */
function printReport(seats: number[][]): void {
  displaySeats(seats);

  const [occupied, free] = countSeats(seats);
  console.log(`📊 Ocupados: ${occupied} | Libres: ${free}`);

  const pair = findAdjacentSeats(seats);
  if (pair.length > 0) {
    console.log(
      `👥 Asientos contiguos encontrados: fila ${pair[0][0]}, columnas ${pair[0][1]} y ${pair[1][1]}.`
    );
  } else {
    console.log("🚫 No hay dos asientos libres contiguos en la sala.");
  }
}

/**
 * Imprime un título para separar cada escenario en la consola.
 */
function printTitle(title: string): void {
  console.log("\n==================================================");
  console.log(`  ${title}`);
  console.log("==================================================");
}

// -------------------------------------------------
// ESCENARIO 1: sala vacía
// -------------------------------------------------
printTitle("ESCENARIO 1: Sala vacía");
const emptyRoom = createSeatMatrix();
printReport(emptyRoom);

// -------------------------------------------------
// ESCENARIO 2: sala parcialmente ocupada
// Reservamos algunos asientos, uno repetido y uno que no existe.
// -------------------------------------------------
printTitle("ESCENARIO 2: Sala parcialmente ocupada");
const partialRoom = createSeatMatrix();
console.log(reserveSeat(partialRoom, 0, 0));
console.log(reserveSeat(partialRoom, 0, 2));
console.log(reserveSeat(partialRoom, 0, 4));
console.log(reserveSeat(partialRoom, 3, 5));
console.log(reserveSeat(partialRoom, 7, 9));
console.log(reserveSeat(partialRoom, 3, 5)); // repetido -> ya ocupado
console.log(reserveSeat(partialRoom, 8, 3)); // la fila 8 no existe
printReport(partialRoom);

// -------------------------------------------------
// ESCENARIO 3: sala casi llena, solo asientos sueltos
// Dejamos libres solo algunos asientos separados entre sí:
// filas pares (0, 2, 4, 6) y columnas múltiplos de 3 (0, 3, 6, 9).
// Todo lo demás se ocupa, así nunca quedan 2 libres juntos.
// -------------------------------------------------
printTitle("ESCENARIO 3: Sala casi llena (solo asientos sueltos)");
const almostFullRoom = createSeatMatrix();
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLUMNS; col++) {
    const leaveFree = row % 2 === 0 && col % 3 === 0;
    if (!leaveFree) {
      reserveSeat(almostFullRoom, row, col);
    }
  }
}
// Una pareja pide asiento: el sistema avisa que no hay dos juntos
printReport(almostFullRoom);
// Una persona sola sí puede reservar un asiento suelto
console.log(reserveSeat(almostFullRoom, 0, 3));

// -------------------------------------------------
// ESCENARIO 4: sala completamente llena
// -------------------------------------------------
printTitle("ESCENARIO 4: Sala completamente llena");
const fullRoom = createSeatMatrix();
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLUMNS; col++) {
    reserveSeat(fullRoom, row, col);
  }
}
printReport(fullRoom);
// Intentar reservar en una sala llena debe fallar
console.log(reserveSeat(fullRoom, 4, 4));
