# Respuestas de Sustentación - Taller TypeScript

## Pregunta 1
**¿Qué ventaja tiene usar TypeScript y definir la clase `Serie` en lugar de usar objetos literales genéricos (`any`) como lo haríamos en JavaScript puro al iterar la tabla?**

Al definir la clase `Serie` con tipos explícitos, TypeScript garantiza en tiempo de compilación que cada objeto tendrá exactamente los atributos esperados (`id`, `name`, `channel`, `seasons`, etc.) con sus tipos correctos. Esto evita errores silenciosos como intentar acceder a `serie.nombre` en lugar de `serie.name`, que en JavaScript puro con `any` pasaría desapercibido hasta el tiempo de ejecución (o incluso nunca generaría error, retornando simplemente `undefined`). Con la clase tipada, el editor también ofrece autocompletado y detección de errores en tiempo real.

---

## Pregunta 2
**En tu función que calcula el promedio, ¿por qué es recomendable usar variables `let` para el acumulador de la suma y `const` para el arreglo de datos?**

- Se usa `let` para el acumulador (`total`) porque su valor cambia en cada iteración del ciclo; necesita ser reasignado.
- Se usa `const` para el arreglo de datos porque la referencia al arreglo no debe cambiar durante la función: no queremos reasignar `series` a otra variable. Usar `const` comunica claramente la intención y previene reasignaciones accidentales. Esto sigue el principio de usar la declaración más restrictiva posible, reservando `let` solo cuando realmente se necesita mutabilidad.

---

## Pregunta 3
**¿Qué pasaría en tiempo de compilación si intentas asignar el valor `"cinco"` al atributo `seasons` de una `Serie` en el archivo `data.ts`?**

TypeScript lanzaría un **error de compilación** antes de ejecutar cualquier código. El mensaje sería:

```
Argument of type 'string' is not assignable to parameter of type 'number'.
```

El compilador detecta que `seasons` está declarado como `number` en la clase `Serie`, y `"cinco"` es de tipo `string`. Por eso rechaza la asignación. Esto es exactamente la ventaja del tipado estático: los errores se capturan en compilación y no llegan al usuario en producción.
