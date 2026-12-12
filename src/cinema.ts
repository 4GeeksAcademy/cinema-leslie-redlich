// =====================================================
// Cinema Seat Manager - lógica de la sala
// La sala es una matriz (arreglo de arreglos) de números:
//   0 = asiento libre
//   1 = asiento ocupado
// =====================================================

// Tamaño de la sala (constantes: no cambian nunca)
export const ROWS = 8;
export const COLUMNS = 10;

// Valores posibles de cada asiento
export const FREE = 0;
export const OCCUPIED = 1;

/**
 * Crea la sala: una matriz de ROWS filas x COLUMNS columnas,
 * con todos los asientos libres (0).
 * Devuelve la matriz nueva.
 */
export function createSeatMatrix(): number[][] {
  const seats: number[][] = [];

  // Recorremos cada fila...
  for (let row = 0; row < ROWS; row++) {
    const currentRow: number[] = [];

    // ...y dentro de cada fila, cada columna
    for (let col = 0; col < COLUMNS; col++) {
      currentRow.push(FREE);
    }

    seats.push(currentRow);
  }

  return seats;
}

/**
 * Muestra la sala en la consola.
 * X = ocupado, L = libre. Incluye números de fila y columna.
 */
export function displaySeats(seats: number[][]): void {
  // Encabezado con los números de columna
  let header = "     ";
  for (let col = 0; col < COLUMNS; col++) {
    header += col + " ";
  }

  console.log("\n        PANTALLA");
  console.log(header);

  // Una línea por cada fila
  for (let row = 0; row < seats.length; row++) {
    let line = "  " + row + "  ";

    for (let col = 0; col < seats[row].length; col++) {
      if (seats[row][col] === OCCUPIED) {
        line += "X ";
      } else {
        line += "L ";
      }
    }

    console.log(line);
  }
  console.log("");
}
