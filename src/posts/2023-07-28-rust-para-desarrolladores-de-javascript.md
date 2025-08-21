---
title: 'Rust para Desarrolladores de JavaScript'
date: '2023-07-28'
snippet: 'Una guía para desarrolladores de JavaScript que sienten curiosidad por Rust, cubriendo las diferencias clave en tipado, gestión de memoria y concurrencia.'
---
JavaScript es el lenguaje del navegador, un gigante dinámico y flexible. Rust, por otro lado, es un lenguaje de sistemas conocido por su rendimiento, seguridad y concurrencia. Vienen de mundos diferentes, pero cada vez más desarrolladores de JS sienten curiosidad por lo que Rust tiene para ofrecer, especialmente con el auge de WebAssembly (Wasm).

Si vienes de JavaScript, aquí tienes algunas de las diferencias y conceptos clave que encontrarás al aprender Rust.

### 1. Tipado Estático Fuerte vs. Tipado Dinámico Débil

**JavaScript:** Es de tipado dinámico. No declaras los tipos de las variables, y pueden cambiar en tiempo de ejecución.

```javascript
let a = 10;       // a es un número
a = "Hola";     // Ahora a es una cadena, ¡no hay problema!
let b = a + 10; // "Hola10" - JS realiza coerción de tipos.
```

**Rust:** Es de tipado estático y fuerte. Los tipos se conocen en tiempo de compilación y no pueden cambiar. El compilador es muy estricto al respecto.

```rust
let a = 10;           // Rust infiere que `a` es un i32 (entero de 32 bits)
// a = "Hola";        // Error de compilación! No se puede cambiar el tipo.
let b = a + 10;     // 20
// let c = a + "10"; // Error de compilación! No se puede sumar un entero y una cadena.
```

**Para el desarrollador de JS:** Acostúmbrate a pensar en los tipos desde el principio. El compilador de Rust será tu mejor amigo y tu crítico más duro. Sus mensajes de error son famosos por ser extremadamente útiles.

### 2. Gestión de Memoria: Garbage Collector vs. Propiedad (Ownership)

**JavaScript:** El motor de JS (como V8) tiene un recolector de basura (garbage collector, GC). El GC se ejecuta periódicamente para encontrar y liberar la memoria que ya no está en uso. Como desarrollador, rara vez piensas en la gestión de la memoria.

**Rust:** No tiene recolector de basura. En su lugar, gestiona la memoria a través de un sistema único de **Propiedad (Ownership)** con un conjunto de reglas que el compilador verifica.

Las reglas son:
1.  Cada valor en Rust tiene un "dueño" (owner).
2.  Solo puede haber un dueño a la vez.
3.  Cuando el dueño sale del ámbito (scope), el valor se elimina (dropped).

```rust
{
    let s1 = String::from("hola"); // s1 es el dueño de "hola"
    let s2 = s1;                   // La propiedad se MUEVE de s1 a s2.
                                   // s1 ya no es válido.
    // println!("{}", s1);         // Error de compilación! s1 fue movido.
} // El ámbito termina. s2 se elimina, y la memoria de "hola" se libera.
```

Este sistema es el concepto más novedoso de Rust. Elimina clases enteras de errores (como "use after free") y garantiza la seguridad de la memoria sin el costo de un GC. Para compartir datos sin transferir la propiedad, Rust utiliza **referencias (borrowing)**.

**Para el desarrollador de JS:** Este será el mayor cambio de paradigma. Prepárate para luchar contra el "verificador de préstamos" (borrow checker) al principio. Pero una vez que lo entiendas, apreciarás la seguridad que proporciona.

### 3. Manejo de Nulos: `null`/`undefined` vs. `Option` y `Result`

**JavaScript:** Tiene `null` y `undefined` para representar la ausencia de un valor, una fuente común de errores en tiempo de ejecución (`"Cannot read property 'x' of null"`).

**Rust:** La nulidad se maneja de forma explícita y segura a través de enums.
*   **`Option<T>`:** Se usa cuando un valor puede o no existir. Tiene dos variantes: `Some(valor)` o `None`. El compilador te obliga a manejar el caso `None`, evitando errores de nulos.

    ```rust
    let name: Option<String> = Some(String::from("Alice"));
    let empty_name: Option<String> = None;

    match name {
        Some(n) => println!("Hola, {}!", n),
        None => println!("Hola, invitado!"),
    }
    ```
*   **`Result<T, E>`:** Se usa para operaciones que pueden fallar. Tiene dos variantes: `Ok(valor)` o `Err(error)`. De nuevo, el compilador te obliga a manejar el posible error.

**Para el desarrollador de JS:** Esto es como un `try...catch` a nivel de tipo. Te obliga a manejar los "casos tristes" (errores y valores ausentes) desde el principio, lo que hace que tu código sea mucho más robusto.

### Concurrencia

**JavaScript:** Es de un solo hilo con un bucle de eventos. La concurrencia se logra a través de operaciones asíncronas (`async/await`, `Promises`), pero no hay verdadera ejecución en paralelo en el mismo proceso (a menos que uses Web Workers).

**Rust:** Permite una verdadera concurrencia en paralelo. Su sistema de propiedad también juega un papel crucial aquí, ya que previene "carreras de datos" (data races) en tiempo de compilación, uno de los errores más difíciles de depurar en la programación concurrente.

### ¿Por qué aprender Rust?

*   **Rendimiento:** Para cuellos de botella de rendimiento en tus aplicaciones JS, puedes escribir módulos en Rust y compilarlos a WebAssembly.
*   **Herramientas:** Muchas herramientas en el ecosistema de JavaScript se están reescribiendo en Rust por su velocidad (por ejemplo, SWC, un compilador de TypeScript/JavaScript).
*   **Seguridad:** Te hará un mejor programador al obligarte a pensar en casos límite y en la gestión de recursos.

Aprender Rust desde un trasfondo de JavaScript es un desafío, pero es increíblemente gratificante. Te expondrá a conceptos de bajo nivel y te dará una nueva apreciación por la seguridad y el rendimiento del código.
