/**
 * Operaciones para encontrar el n-ésimo número primo.
 * Algoritmo: criba de Eratóstenes sobre los números impares.
 */

export const MAX_POSITION = 1_000_000;

/**
 * Devuelve el primo que ocupa la posición n (indexación desde 1).
 * Ejemplos: nthPrime(1) = 2; nthPrime(5) = 11.
 *
 * @param {number} n Posición positiva del primo.
 * @returns {number} El n-ésimo número primo.
 * @throws {RangeError} Si n no es entero o está fuera del rango admitido.
 */
export function nthPrime(n) {
  if (!Number.isSafeInteger(n) || n < 1 || n > MAX_POSITION) {
    throw new RangeError(`La posición debe ser un entero entre 1 y ${MAX_POSITION}.`);
  }

  if (n === 1) return 2;
  if (n === 2) return 3;

  // Cota superior para el n-ésimo primo (con margen de seguridad).
  let limit = n < 6
    ? 15
    : Math.ceil(n * (Math.log(n) + Math.log(Math.log(n)))) + 10;

  while (true) {
    // Índice i representa el impar 2*i + 3.
    const size = Math.floor((limit - 1) / 2);
    const composite = new Uint8Array(size);

    for (let p = 3; p * p <= limit; p += 2) {
      const pIndex = (p - 3) >> 1;
      if (composite[pIndex] === 0) {
        const firstIndex = (p * p - 3) >> 1;
        for (let j = firstIndex; j < size; j += p) {
          composite[j] = 1;
        }
      }
    }

    let primeCount = 1; // El número 2 ocupa la primera posición.
    for (let i = 0; i < size; i++) {
      if (composite[i] === 0) {
        primeCount++;
        if (primeCount === n) return 2 * i + 3;
      }
    }

    // Si la cota no alcanzara, ampliar el intervalo y repetir.
    limit *= 2;
  }
}
