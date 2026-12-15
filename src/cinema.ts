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

/**
 * Reserva el asiento indicado por fila y columna.
 * Valida que la posición exista y que el asiento esté libre.
 * Si todo está bien, cambia su valor de 0 a 1.
 * Devuelve un mensaje que dice si la reserva funcionó o falló.
 */
export function reserveSeat(seats: number[][], row: number, col: number): string {
  // 1) ¿Existe ese asiento en la sala?
  if (row < 0 || row >= ROWS || col < 0 || col >= COLUMNS) {
    return `❌ Error: el asiento (fila ${row}, columna ${col}) no existe en la sala.`;
  }

  // 2) ¿Ya está ocupado?
  if (seats[row][col] === OCCUPIED) {
    return `❌ El asiento (fila ${row}, columna ${col}) ya está ocupado.`;
  }

  // 3) Está libre: lo reservamos
  seats[row][col] = OCCUPIED;
  return `✅ Reserva confirmada: fila ${row}, columna ${col}.`;
}

/**
 * Cuenta cuántos asientos están ocupados y cuántos libres en toda la sala.
 * Devuelve un arreglo de 2 números: [ocupados, libres].
 * (Usamos un arreglo y no un objeto, como pide el proyecto.)
 */
export function countSeats(seats: number[][]): number[] {
  let occupied = 0;
  let free = 0;

  for (let row = 0; row < seats.length; row++) {
    for (let col = 0; col < seats[row].length; col++) {
      if (seats[row][col] === OCCUPIED) {
        occupied++;
      } else {
        free++;
      }
    }
  }

  return [occupied, free];
}

/**
 * Busca el PRIMER par de asientos libres contiguos (uno al lado del otro
 * en la misma fila). Recorre la sala de arriba a abajo y de izquierda a derecha.
 * Devuelve las dos posiciones: [[fila, columna], [fila, columna + 1]].
 * Si no hay ningún par libre, devuelve un arreglo vacío [].
 */
export function findAdjacentSeats(seats: number[][]): number[][] {
  for (let row = 0; row < seats.length; row++) {
    // Llegamos solo hasta la penúltima columna,
    // porque comparamos cada asiento con el de su derecha (col + 1)
    for (let col = 0; col < seats[row].length - 1; col++) {
      if (seats[row][col] === FREE && seats[row][col + 1] === FREE) {
        // Encontramos el primero: lo devolvemos y la búsqueda termina
        return [
          [row, col],
          [row, col + 1],
        ];
      }
    }
  }

  // Recorrimos toda la sala sin encontrar ningún par
  return [];
}
