// =====================================================
// Menú interactivo para el personal de taquilla.
// El programa pregunta, la persona escribe y el sistema responde.
// Ejecutar con:  npm run menu
// =====================================================
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {
  createSeatMatrix,
  displaySeats,
  reserveSeat,
  countSeats,
  findAdjacentSeats,
} from "./cinema";

// Conexión con la terminal: leer del teclado (input) y escribir en pantalla (output)
const terminal = readline.createInterface({ input, output });

/**
 * Pregunta un número a la persona y lo devuelve.
 * Si escribe algo que no es un número entero (por ejemplo "hola" o nada),
 * devuelve -1 para indicar que el dato no es válido.
 */
async function askNumber(question: string): Promise<number> {
  const text = (await terminal.question(question)).trim();
  const value = Number(text);

  if (text === "" || !Number.isInteger(value)) {
    return -1;
  }
  return value;
}

/**
 * Muestra las opciones del menú.
 */
function printMenu(): void {
  console.log("\n========= CINEMA SEAT MANAGER =========");
  console.log("  1. Ver sala");
  console.log("  2. Reservar asiento");
  console.log("  3. Ver asientos ocupados y libres");
  console.log("  4. Buscar 2 asientos juntos");
  console.log("  5. Salir");
  console.log("=======================================");
}

/**
 * Ciclo principal: muestra el menú, lee la opción y la ejecuta.
 * Se repite (while) hasta que la persona elige "Salir".
 */
async function runMenu(): Promise<void> {
  const seats = createSeatMatrix();
  let running = true;

  while (running) {
    printMenu();
    const option = (await terminal.question("Elige una opción: ")).trim();

    if (option === "1") {
      displaySeats(seats);
    } else if (option === "2") {
      const row = await askNumber("Fila (0-7): ");
      const col = await askNumber("Columna (0-9): ");

      if (row === -1 || col === -1) {
        console.log("Debes escribir números enteros para la fila y la columna.");
      } else {
        console.log(reserveSeat(seats, row, col));
      }
    } else if (option === "3") {
      const [occupied, free] = countSeats(seats);
      console.log(`Ocupados: ${occupied} | Libres: ${free}`);
    } else if (option === "4") {
      const pair = findAdjacentSeats(seats);
      if (pair.length > 0) {
        console.log(
          `Asientos contiguos encontrados: fila ${pair[0][0]}, columnas ${pair[0][1]} y ${pair[1][1]}.`
        );
      } else {
        console.log("No hay dos asientos libres contiguos en la sala.");
      }
    } else if (option === "5") {
      running = false; // esto hace que el while termine
      console.log("Hasta luego.");
    } else {
      console.log("Opción no válida. Escribe un número del 1 al 5.");
    }
  }

  // Cerramos la conexión con la terminal para que el programa termine
  terminal.close();
}

runMenu();
