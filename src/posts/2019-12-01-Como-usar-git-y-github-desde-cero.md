---
title: 'Como usar Git y Github desde cero'
date: '2019-12-01'
snippet: 'Aprende a usar Git y GitHub, dos herramientas esenciales para cualquier desarrollador. Control de versiones y colaboración nunca fue tan fácil.'
---
Git es un sistema de control de versiones distribuido, gratuito y de código abierto, diseñado para manejar todo, desde proyectos pequeños hasta muy grandes, con rapidez y eficiencia. GitHub es una plataforma de alojamiento de código para el control de versiones y la colaboración. Te permite a ti y a otros trabajar juntos en proyectos desde cualquier lugar.

Este tutorial te enseñará los conceptos básicos de Git y GitHub.

### Instalar Git

Primero, necesitarás instalar Git en tu computadora. Puedes descargarlo desde [git-scm.com](https://git-scm.com/).

### Configurar Git

Una vez instalado, abre tu terminal (o Git Bash en Windows) y configura tu nombre de usuario y correo electrónico. Esto es importante porque cada confirmación de Git utiliza esta información.

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu_correo@ejemplo.com"
```

### Crear un Repositorio

Un repositorio (o "repo") es como una carpeta para tu proyecto. Tu proyecto puede tener uno o más repositorios.

Para crear un nuevo repositorio en tu máquina local:

1.  Crea una nueva carpeta, ábrela y luego ejecuta `git init` en la terminal.
2.  `git init`

Esto inicializa un repositorio de Git vacío en la carpeta.

### El Flujo de Trabajo Básico de Git

Tu repositorio local consta de tres "árboles" mantenidos por git. El primero es tu `Directorio de trabajo` que contiene los archivos. El segundo es el `Área de ensayo (Index)` que actúa como un área de preparación y finalmente el `HEAD` que apunta a la última confirmación que has hecho.

### Añadir y Confirmar

Puedes proponer cambios (añadirlos al Área de Ensayo) usando

```bash
git add <nombre_de_archivo>
git add *
```

Este es el primer paso en el flujo de trabajo básico de git. Para confirmar estos cambios (es decir, tomar la "instantánea"), usa

```bash
git commit -m "Mensaje de la confirmación"
```

Ahora el archivo está confirmado en el HEAD, pero aún no en tu repositorio remoto.

### Ramas

Las ramas son utilizadas para desarrollar características aisladas unas de otras. La rama `master` es la rama "por defecto" cuando creas un repositorio. Crea nuevas ramas durante el desarrollo y fusiónalas de nuevo a la rama principal cuando se complete el trabajo.

Crea una nueva rama llamada "feature_x" y cámbiate a ella usando

```bash
git checkout -b feature_x
```

Vuelve a master

```bash
git checkout master
```

y borra la rama de nuevo

```bash
git branch -d feature_x
```

Una nueva rama no estará disponible para otros a menos que la subas a tu repositorio remoto

```bash
git push origin <rama>
```

### GitHub

Para conectar tu repositorio local a un repositorio remoto en GitHub, primero crea un nuevo repositorio en GitHub. Luego, en tu terminal, usa el comando `git remote add` para agregar la URL del repositorio remoto.

```bash
git remote add origin <url_del_repositorio_remoto>
```

Ahora puedes subir tus cambios a tu repositorio remoto:

```bash
git push -u origin master
```

Esto sube tus confirmaciones a la rama `master` de tu repositorio remoto.

Para obtener los cambios de otros, usa:

```bash
git pull
```

Esto es solo una introducción. Git y GitHub son herramientas muy poderosas con muchas más características. ¡Explora la documentación para aprender más!
