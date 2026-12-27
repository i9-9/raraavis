# El programa

La home no se diseña cuatro veces: se describe una vez, con seis parámetros y una grilla, y cada opción es una combinación. Se ve en `programa.html`.

**Método.** Sale de *Designing Programmes*, de Karl Gerstner: la caja morfológica (parámetros y componentes) y la grilla móvil de 58 unidades, que divide en 1 a 6 columnas sin resto.

## Cómo se comunican las ramas

- `programa` es el tronco. Guarda lo común: parámetros, grilla, colores, Rubik y datos de los libros.
- Cada opción tiene su rama hija y guarda solo lo propio.
- **Baja por merge.** Un cambio en el tronco llega a las hijas con `programa/ramas.sh bajar`.
- **Sube por lectura.** Cada hija declara su combinación en `programa/opcion.json` (ver `opcion.ejemplo.json`). `programa.html` la lee de GitHub y muestra lo que esa rama dice hoy.
- **Regla única.** Lo común no se edita en una hija. `programa/ramas.sh estado` avisa si pasó.

Para sumar una rama: crearla desde `programa`, agregar su `programa/opcion.json` y poner su nombre en `opciones` dentro de `programa.json`.
