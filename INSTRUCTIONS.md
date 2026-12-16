# INSTRUCTIONS · Una Flor de Regalo

Última revisión: 16/12/2026

## Objetivo vigente

Mantener una web navegable desde la que se puedan explorar cuatro vínculos mediante el jardín, las fotos de Historias, las cartas y las doce flores de datos. La explicación de Kleine-Levin y mi relato acompañan el recorrido.

## Criterios de la web

| Parte | Qué comprobar |
| --- | --- |
| Jardín | Las cuatro flores de color abren sus sobres. El semitono, la apertura, las ramitas y la capa adicional para pantallas anchas funcionan. |
| Historias | Se entra directamente a las cuatro fotos. Cada foto muestra su dedicatoria al voltearla y vuelve a su frente. El cierre deja volver al jardín. |
| Kleine-Levin | El botón de portada abre la ventana. Comprueba el prado en arco, la lectura del relato y el cierre. La ruta anterior también abre la ventana actual. |
| Sobres | Cada carta y cada tira de flores llevan a la persona que corresponde. Conserva la distinción entre la prueba animada de mamá y los otros sobres. |
| Flores de datos | Se cargan las tres etapas de cada persona, la silueta coincide con su foto, la leyenda distingue los dos códigos y se pueden descubrir fragmentos de mensajes. |
| Pantallas y controles | Revisa la legibilidad en escritorio y móvil. Comprueba pulsación, teclado, salida de las ventanas y movimiento reducido. |

## Trabajo con los datos

- Usa las fechas indicadas en CONTEXT.md y en las tarjetas de la web. Si haces nuevos recuentos, documenta cómo asignas los días de inicio o cierre compartidos.
- Documenta de dónde sale cualquier proporción antes de cambiarla. El criterio aplicado a mamá durante el episodio forma parte de las decisiones del proyecto. Los otros tres repartos esperan una comprobación equivalente.
- Cuando pruebes una alternativa, conserva la distinción entre una simulación y un dato contrastado. Mantén en privado las conversaciones completas y usa únicamente los fragmentos aprobados.

## Archivos y publicación

- Usa `index.html` como entrada. El estilo vive en `css/`, la interacción en `js/`, las imágenes y tipografías en `assets/` y las nubes de puntos en `datos/flores/`.
- Para comprobar la carga de los JSON, sirve la carpeta con un servidor estático, por ejemplo con `python -m http.server 8000`, y abre [localhost](http://localhost:8000/). La web funciona sin compilación.
- Si mueves un recurso, actualiza sus rutas en HTML, CSS o JavaScript y comprueba su carga.
- Registra las decisiones y comprobaciones en LOG.md. La rama `v1-entrega-2` conserva la entrega de noviembre. La versión publicada sale de `main`.

[Instrucciones de las pruebas anteriores](archivo/documentacion/INSTRUCTIONS-etapas.md)
