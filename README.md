# Buscador del n-ésimo número primo

Aplicación web ligera para encontrar el número primo que ocupa la posición `n`
en la sucesión de números primos.

## Tecnologías

- HTML5: estructura.
- CSS3: presentación adaptable (responsive).
- JavaScript moderno (ES modules): interacción y cálculo.
- Sin frameworks, bibliotecas, dependencias ni servicios externos.

## Estructura

```text
BuscadorPrimos/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   ├── app.js
│   └── primalidad.js
└── README.md
```

## Requisitos

- Windows 11.
- Navegador moderno: Chrome, Edge o Firefox.
- Python 3 opcional, únicamente para levantar un servidor local sencillo.

## Ejecución recomendada en Windows 11

Como la aplicación utiliza módulos JavaScript (`type="module"`), ejecútala
desde un servidor HTTP local, no abriendo `index.html` directamente con `file://`.

1. Copia las carpetas y archivos en `C:\Proyectos\buscadorPrimos`
2. Haz clic en la barra de direcciones, escribe `powershell` y pulsa Enter.
3. Ejecuta:

   ```powershell
   py -m http.server 8000
   ```

4. Abre en el navegador:

   ```text
   http://localhost:8000
   ```

5. Para detener el servidor, vuelve a PowerShell y pulsa `Ctrl+C`.

Si el comando `py` no está disponible, prueba `python -m http.server 8000`.
Recuerda que debes tener instalado `Python 3.14.11`

## Uso

- Introduce `n`, la posición del primo que deseas encontrar.
- Pulsa **Buscar el primo** o presiona Enter.
- Usa `+` y `−` para cambiar la posición de uno en uno.
- La posición mínima es 1 y la máxima configurada es 1 000 000.

Ejemplos de referencia:

| n | p(n) |
|---:|---:|
| 1 | 2 |
| 2 | 3 |
| 5 | 11 |
| 10 | 29 |
| 100 | 541 |
| 1 000 | 7 919 |
| 10 000 | 104 729 |

## Algoritmo

`js/primalidad.js` implementa una criba de Eratóstenes optimizada que representa
solo los números impares en un `Uint8Array`. El número 2 se contabiliza por
separado. La función pública `nthPrime(n)` devuelve el primo en la posición
solicitada, usando indexación desde 1.

## Modificar el límite

El límite de posiciones se define mediante `MAX_POSITION` en
`js/primalidad.js`. Si se modifica, hay que mantener sincronizado el límite
del atributo `max` y el texto de ayuda en `index.html`.
