---
title: 'Entendiendo el Modelo de Actores con Elixir'
date: '2023-05-20'
snippet: 'Una introducción al modelo de actores y cómo Elixir y la BEAM lo utilizan para construir aplicaciones concurrentes, tolerantes a fallos y escalables.'
---
En el mundo del desarrollo de software moderno, construir aplicaciones que puedan manejar miles o incluso millones de usuarios simultáneamente es un requisito común. Esto nos lleva al desafío de la **concurrencia**. Elixir, un lenguaje de programación funcional construido sobre la máquina virtual de Erlang (BEAM), sobresale en esta área gracias a su implementación del **Modelo de Actores**.

### ¿Qué es el Modelo de Actores?

El Modelo de Actores es un modelo matemático de computación concurrente que trata a los "actores" como las primitivas universales de la computación concurrente. Un actor es una entidad computacional que, en respuesta a un mensaje que recibe, puede concurrentemente:

1.  **Enviar un número finito de mensajes a otros actores.**
2.  **Crear un número finito de nuevos actores.**
3.  **Designar el comportamiento a ser usado para el próximo mensaje que reciba.**

La característica más importante es que los actores están **completamente aislados** entre sí. No comparten memoria. La única forma en que pueden comunicarse es enviándose mensajes. Esto elimina la necesidad de bloqueos (locks) y otros mecanismos de sincronización complejos que son una fuente común de errores en otros lenguajes.

### Actores en Elixir: Procesos

En Elixir (y Erlang), los actores se implementan como **procesos**. No hay que confundirlos con los procesos del sistema operativo. Los procesos de Elixir son extremadamente ligeros, gestionados por la máquina virtual BEAM. Puedes tener cientos de miles o incluso millones de ellos ejecutándose en una sola máquina.

Cada proceso tiene:

*   Un **buzón de mensajes (mailbox)** para recibir mensajes.
*   Un **estado interno**, que no puede ser accedido por otros procesos.

### El Flujo de la Comunicación

Veamos un ejemplo simple en Elixir:

```elixir
# Definimos un módulo que actuará como nuestro actor
defmodule Greeter do
  def start_link do
    # `spawn_link` crea un nuevo proceso que ejecuta la función `loop`
    spawn_link(&loop/0)
  end

  defp loop do
    # `receive` bloquea la ejecución hasta que llega un mensaje al buzón
    receive do
      {:greet, name, sender_pid} ->
        # El actor envía un mensaje de vuelta al remitente
        send(sender_pid, "¡Hola, #{name}!")
        # Llama a `loop` de nuevo para esperar el siguiente mensaje
        loop()
      _ ->
        # Ignora otros mensajes y sigue esperando
        loop()
    end
  end
end

# --- En una sesión de IEx (Interactive Elixir) ---

# Iniciamos nuestro actor. `pid` es el identificador del proceso.
{:ok, pid} = GenServer.start_link(Greeter, [])

# `self()` nos da el pid del proceso actual (nuestra sesión de IEx)
# Enviamos un mensaje al proceso Greeter
send(pid, {:greet, "Mundo", self()})

# Esperamos una respuesta
receive do
  message -> IO.puts(message)
end
# Salida: ¡Hola, Mundo!
```

En este ejemplo:

1.  `spawn_link` crea un nuevo proceso que ejecuta la función `Greeter.loop`.
2.  El proceso `Greeter` espera en el bloque `receive`.
3.  Nuestro proceso principal (la consola `IEx`) le envía un mensaje con `send`. El mensaje es una tupla que contiene el comando, un dato y el PID del remitente (`self()`).
4.  El proceso `Greeter` recibe el mensaje, construye un saludo y envía una respuesta al PID del remitente.
5.  Nuestro proceso principal recibe la respuesta y la imprime.

### OTP y la Tolerancia a Fallos

Elixir lleva este modelo un paso más allá con el **Open Telecom Platform (OTP)**. OTP es un conjunto de librerías y abstracciones (como `GenServer`, `Supervisor`, `Application`) que facilitan la construcción de sistemas robustos y tolerantes a fallos.

El principio clave es "dejar que se caiga" (let it crash). En lugar de escribir código defensivo para manejar cada posible error, los procesos en Elixir se mantienen simples. Si un proceso encuentra un error que no puede manejar, simplemente "se cae" (termina).

Aquí es donde entran los **Supervisores**. Un Supervisor es un tipo especial de proceso cuyo único trabajo es monitorear a otros procesos (llamados "trabajadores"). Si un trabajador se cae, el Supervisor puede reiniciarlo a un estado inicial conocido, asegurando que el sistema en su conjunto siga funcionando.

### Conclusión

El Modelo de Actores, implementado a través de los ligeros procesos de la BEAM y enriquecido por las abstracciones de OTP, es lo que le da a Elixir sus "superpoderes". Permite a los desarrolladores construir sistemas que son:

*   **Concurrentes:** Manejan muchas tareas a la vez de forma natural.
*   **Distribuidos:** Se pueden ejecutar en múltiples máquinas comunicándose de la misma manera que lo hacen localmente.
*   **Tolerantes a fallos:** Se recuperan automáticamente de los errores.

Es un paradigma poderoso que, aunque diferente de la programación orientada a objetos o imperativa tradicional, es increíblemente efectivo para los desafíos del software moderno.
