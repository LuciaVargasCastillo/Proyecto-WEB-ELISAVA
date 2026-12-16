# LOG · Una flor de regalo

## Índice

- [Preparación y V1 de noviembre](#28102026--primera-versión-de-la-web)
- [Revisión del jardín en diciembre](#02122026--revisión-del-jardín-tras-la-corrección)
- [Cartas y flores de datos](#14122026--las-cuatro-postales-completas-y-microinteracciones)
- [Organización del repositorio](#16122026--organización-del-repositorio)

## 28/10/2026 · Primera versión de la web

- **Trabajo.** Subí la plantilla de clase con `index.html`, `style.css`, `script.js` y `README.md`. La página tenía una introducción provisional y un botón para mostrar u ocultar la pregunta.
- **Punto de partida.** La plantilla ya permitía probar una interacción sencilla. [Primera versión](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/f79cdc6ae9716a32c8893011d5f626606e3462b1).

## 03/11/2026 · Dedicatoria y pregunta de investigación

- **Trabajo.** Incorporé la dedicatoria a las cinco personas cercanas y la pregunta sobre cómo hacer visible su acompañamiento cuando disminuye mi comunicación.
- **Decisión.** Cambié la composición de la plantilla mediante tamaños de texto más grandes y una primera paleta de crema, rosa y verde. [Cambios en HTML y CSS](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/bdf621372c9790fdbc813594342d0b6e5c0acfc0).

## 04/11/2026 · Organización de las sesiones

- **Trabajo.** Revisé la estructura del proyecto y abrí un registro para anotar lo hecho, las decisiones, los archivos modificados y los pasos pendientes.
- **Decisión.** Usar documentos Markdown para recoger la forma de trabajar, el contexto y los criterios del proyecto. [Primer registro](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/527f2ae32f808a699a66d81e7cab6c1b58c21078).

## 17–18/11/2026 · Preparación y primeras pruebas con IA

Los archivos y cambios de este bloque están fechados en GitHub el martes 17. El miércoles 18 corresponde a la sesión indicada al reconstruir el registro. El historial disponible no permite fechar por separado qué parte se hizo ese día.

### Documentos de trabajo

- **Trabajo.** Adapté las cuatro plantillas del profesor a la investigación y subí `SOUL.md`, `CONTEXT.md`, `INSTRUCTIONS.md` y `LOG.md`.
- **Aprendizaje.** Dejar claro qué venía de la investigación, qué era una hipótesis y qué quedaba por probar. [Registro de las pruebas con IA](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/d45b8adfc3ef0de25b81fc35a42681d0f627b663).

### Conversaciones convertidas en flores

- **Prueba.** Exploré tres formas de representar los mensajes de WhatsApp mediante flores: pétalos, crecimiento y presencia. Comparé las opciones con una simulación de datos ficticios.
- **Decisión.** Seguir explorando flores generadas por código y distinguir a las dos personas de la conversación con símbolos. La propuesta fue usar puntos para mis mensajes y estrellas para los de mi pareja.
- **Aprendizaje.** Cada símbolo y rasgo de la flor necesita una correspondencia clara con los datos. Quedó pendiente comparar antes, durante y después con dos variables ficticias y preparar la visualización con datos reales.

### Estructura de la web y revisión técnica

- **Decisión.** Planteé dos recorridos: **Historias** para contar los vínculos y **Regalos** para explorar las postales y flores de datos. La interacción con el cursor quedó como idea para una prueba posterior.
- **Corrección.** Reemplacé la etiqueta `<y>` por `<p>` en la pregunta y ajusté el selector CSS a `#texto`. Se conservó el botón y quedó pendiente verificarlo en navegador. [Corrección en HTML](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/f4f615439af1098f4118d570ee085a194697b270) · [Corrección en CSS](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/0cdefbf3193e13de41a78a3eb2fa374519e6949e).

## 24/11/2026 · Scroll 1 · Jardín interactivo

### Intención y criterio

Quería abrir la web con un jardín sobre blanco, textura de semitono y cuatro flores de color. Al recorrerlo con el cursor, los pétalos debían desplegarse en secuencia y ganar puntos. La apertura debía completarse aunque el cursor siguiera avanzando, con varias flores abiertas a la vez y un cierre lento.

### Secuencia de pruebas y observaciones

1. **Primer dibujo.** Probé cuatro flores simples y pasé a una composición de jardín con capas, tallos inclinados y textura de puntos a partir de las capturas de Everbloom. La primera vista previa mostró el texto pero no dibujó el jardín. Añadí una imagen de respaldo y preparé una vista previa independiente.
2. **Apertura de los pétalos.** Probé el efecto primero en las cuatro flores destacadas. Quise extenderlo a todo el jardín y recuperar el dibujo inicial porque los pétalos se veían demasiado uniformes. La prueba siguiente hizo variar la cantidad de puntos. Después combiné ese efecto con cambios de silueta y una apertura escalonada.
3. **Recorrido del cursor.** Al mover el cursor rápido, las flores empezaban a cerrarse antes de completar la apertura. Ajusté la secuencia para que terminen de abrirse y, al pasar por otras, se cierren poco a poco. Amplié la zona que activa flores cercanas y fijé el cierre en 2,6 segundos para que queden varias abiertas a la vez.
4. **Capullos y movimiento.** Probé capullos redondos, luego más afilados y con hojitas salientes. Observé que demasiadas puntas les daban aspecto de insecto. Reduje las puntas y la densidad de tallos. Añadí un balanceo leve y desfasado mientras las flores están abiertas, porque se veían demasiado quietas.

### Decisión y verificación

- **Decisión.** Conservar el fondo blanco, el semitono, los pétalos irregulares, la apertura en grupo y el cierre lento. Esta prueba del jardín usa formas generadas por código. La traducción de datos de WhatsApp a flores queda pendiente.
- **Verificación.** Las pruebas de código comprobaron la apertura en grupo, la pausa y el cierre, además del balanceo y la preferencia de movimiento reducido. Queda revisar en navegador el ritmo final, la densidad y la silueta del capullo. [Versión guardada de la web](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/6bd5af8f322841b7afd800412dd8ce4f4a889a39).

### Ajuste de la portada

- **Trabajo.** Aumenté la densidad de flores de fondo y usé tres tonos de azul. Dejé algunas flores abiertas desde el inicio, repartidas a distintas alturas y con un balanceo suave. El resto se abre al recorrer el jardín.
- **Decisión.** Las flores que forman la composición inicial permanecen abiertas. Las que se abren con el cursor conservan la pausa y el cierre lento. El siguiente paso es trabajar el texto de portada.
- **Verificación.** Comprobé en código los estados iniciales, la apertura en grupo y el regreso a la composición inicial.

### Primera imagen y nitidez del semitono

- **Observación.** Las flores abiertas daban más vida a la portada, pero quedaban abiertas durante toda la interacción. La textura se veía borrosa en algunas zonas.
- **Decisión.** Usar las flores abiertas solo como primera imagen. Con el primer movimiento del cursor, las iniciales se incorporan al mismo ciclo de apertura y cierre que las demás. El semitono conserva huecos entre los puntos claros y oscuros. Desactivé el suavizado del dibujo y usé una imagen de respaldo PNG.

### Ritmo de apertura y acento azul

- **Observación.** La apertura se percibía rápida y las flores azules se confundían entre sí.
- **Trabajo.** Alargué la apertura escalonada de 0,64 a 1,35 segundos. Añadí más flores azules de fondo y una flor principal en azul intenso.
- **Decisión.** Al salir del jardín, la composición recupera gradualmente las flores abiertas de portada. Las que se activan al recorrer el jardín conservan su pausa y su cierre lento.

### Título y posición de las flores en portada

- **Trabajo.** Añadí «Una Flor de Regalo» en Bodoni Moda debajo del jardín, dentro de la primera vista de la página.
- **Observación y ajuste.** La flor azul intensa se veía encima de la naranja. Moví la azul hacia la derecha y dejé espacio entre las dos corolas.
- **Decisión.** La portada y la composición que reaparece al salir del jardín quedan quietas. Las flores que están abiertas solo se balancean mientras se recorre el jardín con el cursor.

- **Revisión de composición.** La primera posición de la azul la acercaba demasiado a la verde. Moví la azul al centro-izquierda y la verde ligeramente a la derecha. Comprobé la distancia entre las corolas azul, naranja y verde en distintos tamaños de pantalla.

### Espacio para el texto y flores abiertas en reposo

- **Trabajo.** Reduje la altura del jardín del 76 % al 69 % de la altura visible para dejar más espacio debajo del primer scroll.
- **Decisión.** La flor verde y la rosa se suman a las que están abiertas al cargar y a las que permanecen abiertas al volver al reposo tras retirar el cursor.

### Tipografía y guía de la portada

- **Trabajo.** Ajusté «Una Flor de Regalo» a 36 px y elegí Instrument Serif para acercar el contraste de los trazos a la captura.
- **Decisión.** Coloqué «Clica en las flores de colores» junto al título para indicar cómo explorar el jardín. En pantallas estrechas, la guía se coloca debajo.

### Navegación de la portada

- **Decisión.** Sustituí la guía de texto por dos botones abajo a la derecha, junto al título. «Flores» usa el azul de la flor destacada y lleva al jardín. «Historias» lleva a la introducción del proyecto y conserva el fondo blanco con borde azul.

- **Ajuste visual.** Alargué los dos botones, redondeé los extremos y ajusté el texto a 16 px.

### Cita de portada y prueba de color

- **Trabajo.** Coloqué «Hay flores que cuentan historias que las palabras no alcanzan a contar.» arriba a la derecha del jardín.
- **Prueba.** Preparé una segunda paleta con las flores del fondo en verde oliva `#929661`. La portada principal conserva el fondo azul. Las flores destacadas mantienen sus colores en las dos versiones. La variante se abre con `?paleta=oliva`.

### Paleta definitiva de portada

- **Decisión.** Elegí el verde oliva `#929661` para las flores del fondo y como color de los botones. «Flores» va relleno y «Historias» lleva el borde en oliva. Cambié la flor azul a `#8fb3e2`.

### Cuatro flores protagonistas

- **Decisión.** La flor azul oscura pasó al conjunto verde oliva del fondo y queda cerrada en reposo. Las cuatro protagonistas de la portada y las postales son la rosa, la naranja, la verde y la azul clara.

### Tamaño de la cita y densidad del fondo

- **Observación.** La cita ocupaba demasiado espacio y su fondo tapaba parte de la flor verde. Además, había pocas flores oliva visibles en el jardín.
- **Ajuste.** Reduje el tamaño de la cita y la coloqué en una franja propia encima del dibujo. Aumenté la cantidad de flores oliva en las tres capas y dejé una proporción mayor abiertas en reposo.

### Relleno de los huecos del jardín

- **Observación.** Todavía quedaban huecos blancos entre las flores de la portada.
- **Ajuste.** Pasé de 153 a 257 flores oliva. Las repartí a intervalos por todo el ancho, con corolas de tamaños variados y más flores abiertas al cargar, incluidas las capas intermedia y delantera.

### Color de los textos de portada

- **Ajuste visual.** Puse el texto del botón «Flores» en blanco y la cita de arriba en negro.

### Ramas que aparecen con la apertura

- **Observación.** Aumentar la densidad fija llenaba demasiado el jardín en reposo. En la referencia, el volumen aparece cuando se abren las flores y empiezan a verse ramitas.
- **Ajuste.** Recuperé las 153 flores oliva. Los capullos muestran un tallo más sencillo. Las ramas y las hojas crecen por etapas al abrirse los pétalos y retroceden al cerrarse.

### Densidad en pantallas anchas

- **Observación.** En una pantalla mucho más ancha que alta, las flores dejaban más espacio blanco que en la vista previa pequeña.
- **Ajuste.** Añadí una capa de flores oliva cuya cantidad depende de la proporción del jardín. Se reparte por todo el ancho y conserva la aparición progresiva de ramitas y hojas. La composición anterior se mantiene como base en pantallas más estrechas.

### Composición y guía del jardín

- **Observación.** El primer scroll dejaba demasiado aire arriba y las flores de color necesitaban una señal clara para indicar que se podían pulsar.
- **Ajuste.** Compacté el jardín, hice más alta la flor rosa y añadí flores oliva más altas y frondosas a la izquierda. Añadí arriba la indicación «Pulsa una flor de color para ver su postal» y cuatro puntos de color que también enlazan con ellas.

## 24/11/2026 · Scroll 2 · Flores y postales

- **Intención.** Presentar cuatro flores de la portada con una postal superpuesta a cada una, sobre un fondo verde oliva más claro.
- **Primera prueba.** Coloqué las flores rosa, naranja, verde y azul en una cuadrícula que pasa de cuatro columnas a dos en pantallas estrechas. Dibujé las flores con el mismo semitono del jardín y superpuse las postales en color crema.
- **Criterio de revisión.** Cada postal debe verse como una pieza colocada sobre su flor y dejar visible parte de la corola. Los textos de las postales quedan por definir.
- **Estado.** Primera composición implementada. Queda revisarla visualmente para completar la vuelta de este scroll.

### Navegación y giro de las postales

- **Trabajo.** Enlacé cada flor principal de la portada y del segundo scroll con su propia sección. Al hacer clic o tocar la postal, se voltea para mostrar el reverso. Un segundo clic vuelve a la cara de la foto.
- **Estado.** Las cuatro secciones tienen espacios reservados para las fotos y dedicatorias de la autora.

### Marco de pantalla

- **Decisión.** Ajusté la presentación a un marco de escritorio de 1440 × 1024 px. El contenido se centra en pantallas grandes y se adapta a las pequeñas. La altura de referencia se aplica a las secciones visuales y el recorrido sigue siendo vertical.

### Recorrido directo a las postales

- **Decisión.** Retiré la cuadrícula de las cuatro postales superpuestas y el scroll final de agradecimiento. Cada flor de portada sigue llevando a su postal individual. «Historias» lleva al inicio de esas cuatro secciones.
- **Ajuste.** Dejé la indicación de pulsar una flor en cursiva y retiré los círculos de color.

- **Ajuste tipográfico.** Dejé la indicación subrayada a 12 px, en cursiva, y amplié la cita de portada a un tamaño adaptable de 16 a 22 px.

- **Etiquetas de portada.** Cambié los textos de los dos botones a «Historias» y «Kleine-Levin».

### Scroll de Historias

- **Trabajo.** Enlacé el botón «Historias» a la composición de cuatro personas diseñada por la autora. Reproduje la posición y el tamaño relativo de las ocho fotos, los textos y el fondo oliva. Las imágenes se amplían ligeramente al pasar el cursor.
- **Pendiente.** Incorporar las ocho fotos del diseño. Los espacios están preparados con el encuadre de referencia.

- **Tipografía y encuadre.** Apliqué Instrument Serif a Historias, limité los nombres al alto o ancho de su retrato y preparé un punto de encuadre individual para cada foto. Las ocho fotos son visibles en el chat y su incorporación a la web queda pendiente de disponer de los archivos.

- **Revisión.** Recuperé la composición original de Historias a petición de la autora, con la tipografía y los encuadres de la primera propuesta.

- **Pies de foto.** Apliqué Instrument Serif, la tipografía del primer scroll, y ajusté los nombres al alto o ancho de su imagen. La composición de las ocho fotos se conserva. La subida de los archivos de imagen queda pendiente.

- **Fotos incorporadas.** Subí ocho copias optimizadas al repositorio y las coloqué en la composición original. Ajusté el encuadre de cada foto dentro de su marco. Los nombres conservan la tipografía de portada y sus límites de alto o ancho.

### Página sobre el síndrome de Kleine-Levin

- **Trabajo.** El botón «Kleine-Levin» abre una página independiente. A la izquierda, una explicación breve contrastada con NIH y Cleveland Clinic en un fondo beige con el nombre del síndrome en transparencia. A la derecha, una foto de jardín enmarcada en arco y el relato personal sobre las flores y las postales como agradecimiento.
- **Decisión.** Redacté el texto personal a partir de la investigación documentada y usé una imagen de jardín generada para la composición.

- **Revisión.** Integré Kleine-Levin como un scroll debajo de la portada, con navegación interna de ida y vuelta. Usé la foto del prado que entregó la autora para todo el fondo derecho. La ventana en arco deja ver el mismo fondo por el hueco.

- **Estado de las postales.** Añadí un aviso visible en las cuatro secciones para indicar que el diseño está por determinar y que las postales siguen en desarrollo.

- **Reverso de las fotos de Historias.** Cambié el fondo de la composición a blanco. Las ocho fotos se voltean al pulsarlas y muestran entre comillas un texto provisional sobre la relación de la autora con cada persona y el Kleine-Levin.

- **Navegación.** Añadí «Volver al jardín» arriba de Historias, con el mismo estilo y destino que en Kleine-Levin.

- **Ajuste de posición.** Subí «Volver al jardín» en Historias para separarlo de la foto de Gonzalo.

- **Separación y tamaño.** Puse el regreso de Historias en una línea propia encima de las fotos y dejé los enlaces «Volver al jardín» a 12 px, como la indicación de la portada.

## 24/11/2026 · Cierre de la V1 para la Entrega 2

### Vuelta completa del loop · Apertura del jardín

1. **Intención.** Quería que el jardín pareciera respirar al recorrerlo y que el cursor invitara a descubrir las historias.
2. **Prueba.** Probé primero cuatro flores y después un fondo más denso, con apertura y cierre al pasar el cursor.
3. **Observación.** Al avanzar rápido, la flor se cerraba antes de terminar su apertura. Una densidad fija alta también llenaba demasiado el jardín en reposo y se percibía distinta según el ancho de la pantalla.
4. **Decisión.** Cada flor completa la apertura. Las cercanas pueden quedar abiertas juntas y se cierran despacio. Las ramas aparecen por etapas y la densidad responde a las proporciones de la pantalla.
5. **Verificación.** Se comprobaron en código los estados cerrado, intermedio y abierto, la apertura en grupo y el regreso al reposo. Las capturas de la autora sirvieron para revisar la densidad, la composición y la legibilidad de las primeras versiones.

### Entrega y revisión

- Guardé la V1 con los tres documentos de trabajo al día y una ficha por cada uno de los siete scrolls que aparecen en el recorrido final.
- La V1 incluye imágenes de Historias y giros funcionales. Los reversos de Historias mantienen frases provisionales entre comillas. Las postales indican que su diseño sigue en desarrollo.

- **Orden final de la V1.** Moví Kleine-Levin justo después de Historias y antes de las cuatro postales. El botón de la portada y el enlace de regreso conservan sus destinos.

- **Acabado de entrega.** Dejé en blanco el fondo de las cuatro secciones de postal mientras su diseño sigue en desarrollo.

## Siguientes pasos al cerrar la V1 de noviembre

- Escribir los textos personales de Historias y las dedicatorias.
- Definir la composición y la foto de cada una de las cuatro postales.
- Preparar y verificar la correspondencia de dos variables de ejemplo con rasgos florales en los tres momentos del relato.

## 02/12/2026 · Revisión del jardín tras la corrección

- **Indicación retirada.** Quité «Pulsa una flor de color para ver su postal.» de la portada, a petición de la profesora. La cita queda sola arriba a la derecha.
- **Botones iguales.** «Kleine-Levin» usa ahora el mismo fondo verde oliva que «Historias».
- **Primera pantalla completa.** El jardín y la cabecera con el título y los botones ocupan juntos el alto de la pantalla. El scroll de Historias ya no asoma por debajo en la primera vista.
- **Archivos.** `index.html` y `style.css`.

### Primer intento · Tarjeta al pasar por las flores protagonistas

- **Trabajo.** Al pasar el cursor por la flor rosa, azul, naranja o verde aparece junto a ella un rectángulo con la foto en blanco y negro de la persona. Su nombre se escribe letra a letra en una caligrafía crema (Sacramento) y un trazo en espiral se dibuja a la vez, como si se escribiera a mano.
- **Referente.** Una portada con retrato en blanco y negro y rotulación manuscrita en espiral sobre fondo verde. Se toma la idea del trazo a mano sobre la foto, sin copiar sus letras.
- **Provisional.** Rosa · Gonzalo, azul · Susana, naranja · Francisco, verde · Ana, pendiente de confirmar por la autora. En pantallas táctiles la tarjeta no aparece.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Nuevo rumbo · Todo sucede sobre el jardín

- **Decisión.** La autora decide que la web no tendrá scrolls: todo pasará sobre el jardín.
- **Bienvenida.** Al abrir la web aparece una pantalla verde oliva con «Bienvenido al jardín de flores» escrito letra a letra en la caligrafía de los nombres (Sacramento) y un trazo en espiral. Al terminar, la pantalla se levanta y deja ver el jardín. «Entrar al jardín», un clic o Intro la levantan antes.
- **Pendiente.** Decidir qué pasa con Kleine-Levin, Historias y las postales, que de momento siguen debajo del jardín.
- **Archivos.** `index.html`, `style.css` y `script.js`.

- **Revisión de la bienvenida.** El fondo es ahora verde oliva semitranslúcido y deja intuir el jardín. Solo queda el título «Bienvenido a Mi Jardín de Flores», que se escribe a mano. Al terminar, la pantalla se desvanece. Retiré la espiral y el enlace «Entrar al jardín». Un clic o Intro la cierran antes.
- **Ritmo.** La bienvenida se escribe el doble de rápido: unos 2 segundos en lugar de 4.

### Jardín a pantalla completa

- **Trabajo.** El jardín ocupa toda la pantalla, de borde a borde, y los tallos nacen del borde inferior. La cita, el título y los botones flotan encima del jardín y se desvanecen en cuanto la persona empieza a moverse por él.
- **Pendiente.** Kleine-Levin, Historias y las postales siguen debajo, ahora sin botones que lleven a ellas.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Sin scrolls · «Sobre el proyecto»

- **Decisión.** Retiré todos los scrolls. La web es solo el jardín a pantalla completa.
- **Botón.** Arriba a la derecha aparece «Sobre el proyecto», pequeño, en cursiva y subrayado. La cita pasa a la izquierda.
- **Ventana.** Al pulsarlo se abre sobre el jardín una ventana algo más pequeña y blanca semitransparente con el título «Una Flor de Regalo» y los botones «Historias» y «Kleine-Levin». Se cierra con «Cerrar», con Esc o haciendo clic fuera.
- **Guardado.** El contenido de Historias, Kleine-Levin y las postales queda oculto en `index.html` para reutilizarlo en ventanas. Los botones y las flores todavía no abren nada.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Nombres sobre el cursor

- **Cambio.** Al pasar por una flor protagonista ya no aparece la foto. Solo se escribe a mano el nombre de la persona, encima del cursor y en el color de su flor, y sigue el movimiento mientras el cursor esté sobre ella.
- **Correspondencia confirmada.** Rosa · Susana (madre), azul · Gonzalo (pareja), naranja · Francisco (padre), verde · Ana (amiga).
- **Archivos.** `index.html`, `style.css` y `script.js`.
- **Ajuste.** El nombre recupera el color crema con sombra de la primera versión. Las etiquetas son «Mamá» (rosa), «Gonzalo» (azul), «Papá» (naranja) y «Ana» (verde).

### Verde, fondo crema y ventanas de sección

- **Nombres.** El crema no se leía sobre el jardín. Los nombres pasan a verde oliva oscuro (#5f6336) con un halo crema.
- **Fondo.** El jardín tiene ahora fondo crema (#faf5e4) en lugar de blanco.
- **Ventanas.** En «Sobre el proyecto», «Historias» y «Kleine-Levin» abren su pantalla de la V1 en una ventana encima del jardín, con el jardín visible alrededor. «Volver al jardín», Esc o un clic fuera la cierran. Las fotos de Historias siguen volteándose.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Postal de la flor rosa · Primer intento

- **Trabajo.** Al pulsar la flor rosa aparece sobre el jardín, sin ventana de fondo, una composición inspirada en una referencia de collage: flor rosa grande pixelada a la izquierda, dibujada con el mismo sistema que el jardín; la foto de mi madre en blanco y negro con un ligero tono cálido; un clip rosa dibujado y dos bloques de texto en rosa.
- **Provisional.** Los textos son un borrador para sustituir por los míos. No se reproduce la letra de la canción de la referencia.
- **Cierre.** Esc o un clic fuera de la composición.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Postal rosa · Opción B

- **Guardado.** La opción A (collage con flor pixelada) queda guardada. Se ve añadiendo `?opcion=a` a la dirección de la web.
- **Opción B.** Hoja rosa palo con textura de papel, sobre el jardín, con la composición de una segunda referencia: foto pequeña arriba a la izquierda con tono antiguo, «mamá» escrito a mano arriba en el centro, una gran flor crema trazada a mano abajo a la izquierda que se dibuja sola y tres bloques tenues a la derecha: «(Antes)», «(Durante)» y «(Después)».
- **Provisional.** Los textos de los tres bloques son un borrador. No se copian los textos ni la rotulación de la referencia.
- **Archivos.** `index.html`, `style.css` y `script.js`.

## 11/12/2026 · Historias como carpeta

- **Referencia.** Una web de portafolio con una carpeta de papel y fotos y documentos sueltos superpuestos.
- **Trabajo.** La ventana de Historias pasa a ser una carpeta verde oliva con pestaña sobre fondo crema, con una foto por persona superpuesta: Gonzalo en una copia grande con borde blanco, Ana sobre papel azul claro asomando por detrás, mamá en una polaroid con clip y papá en una tarjeta a la derecha. En el centro, una ficha de papel con el título y los cuatro nombres escritos a mano. Tres estrellas pequeñas decoran los bordes.
- **Interacción.** Al pasar el cursor, cada foto se endereza y sube por encima de las demás. Al pulsarla, se voltea y muestra la frase provisional.
- **Retirado.** La composición anterior de ocho fotos, que queda en el historial de GitHub.
- **Archivos.** `index.html` y `style.css`.

### Historias sin fondo, bordes distintos y Beth Ellen

- **Sin fondo.** Al pulsar «Historias» aparece directamente la carpeta verde flotando sobre el jardín, sin la ventana crema. Un clic fuera de la carpeta la cierra.
- **Bordes.** Cada foto tiene un marco distinto, inspirado en dos referencias de collage: Gonzalo en encaje blanco festoneado, Ana como pegatina ovalada con borde ondulado, mamá en tarjeta azul con filete blanco y foto en óvalo, y papá en tarjeta crema de libro antiguo con doble filete y óvalo.
- **Tipografía.** Beth Ellen (archivo de la autora, en `fonts/`) sustituye a Sacramento en la bienvenida, los nombres de las flores, la cita de portada, la firma de la postal y los textos manuscritos de Historias.
- **Archivos.** `index.html`, `style.css`, `script.js` y `fonts/BethEllen-Regular.ttf`.
- **Ajuste.** Ana pasa delante, montada sobre la esquina de la foto de Gonzalo. La cita y los nombres de las flores del jardín quedan a 16 px en Beth Ellen.

### La historia de cada persona

- **Trabajo.** Al pulsar una foto de la carpeta, la foto crece con un zoom desde su sitio y se transforma en una hoja verde oliva con textura: el vínculo en letras verticales, el nombre enorme en relieve con Beth Ellen, la foto en un marco de encaje y líneas sueltas donde irá la historia. «Volver a la carpeta», Esc o un clic fuera devuelven la hoja a su foto con el zoom inverso.
- **Referente.** Una portada en verde oliva con foto en marco de encaje, palabra en relieve y lista de títulos. No se copian sus palabras ni sus títulos.
- **Provisional.** Las líneas de cada hoja son un borrador para sustituir por el texto de la autora. Las fotos de la carpeta ya no se voltean.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### La historia de cada persona · Opción B

- **Opción B.** Al pulsar una foto de la carpeta, la foto se abre en grande con zoom, en blanco y negro con tono cálido, y lleva pegada una tira de papel blanco con texto escrito a mano en Beth Ellen, que se escribe letra a letra. Ahí irá la historia que me une a cada persona.
- **Guardado.** La opción A (hoja verde) se ve añadiendo `?historia=a` a la dirección.
- **Provisional.** El texto de la tira es un borrador para que la autora escriba el suyo.

## 13/12/2026 · Postal rosa · Opción C: sobre de encaje

- **Trabajo.** Al pulsar la flor rosa, el jardín se desenfoca y en el centro aparece un sobre crema semitransparente con la solapa y el bolsillo festoneados como encaje. Dentro hay dos cartas: la foto de mamá y una carta rosa con un óvalo en relieve donde irán sus flores. Al pasar el ratón, cada carta asoma un poco y se balancea con un rebote suave.
- **Referente.** Una imagen de un sobre de encaje con una foto y una tarjeta rosa sobre un fondo de flores desenfocado. No se copian sus textos.
- **Guardado.** Las opciones A y B siguen disponibles con `?opcion=a` y `?opcion=b`.
- **Pendiente.** La imagen de las flores de la carta rosa, que enviará la autora.
- **Archivos.** `index.html`, `style.css` y `script.js`.

- **Cambio de sobre.** Retiré el sobre de encaje. La opción C es ahora un sobre blanco nacarado hecho de hojas de ginkgo en relieve, a partir de una nueva referencia. Dentro hay una carta con una nueva foto de mamá (`fotos/historias/madre-3.jpg`) que asoma entre las hojas y sube un poco al pasar el ratón.

### Menú del jardín

- **Cambio.** Retiré «Sobre el proyecto» y su ventana. Arriba a la derecha hay ahora dos enlaces iguales, pequeños, en cursiva y subrayados: «Historias» y «Kleine-Levin». Cada uno abre directamente su página sobre el jardín.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Postal de mamá · Sobre y carta

- **Sobre.** La opción C usa ahora el sobre de hojas blancas que montó la autora con la foto de su madre, recortado sin fondo (`fotos/sobre-mama.png`). Al pasar el ratón se balancea con un pequeño zoom.
- **Carta.** Al hacer clic, el sobre se abre en una carta de papel crema, inspirada en una referencia de diario, con el texto para mamá escrito a mano en Beth Ellen, la foto de la madre (`fotos/historias/madre-4.jpg`) en un marco de encaje con un lazo verde y, en lugar del trébol de la referencia, la flor rosa pixelada del jardín. «Volver al sobre», Esc o un clic fuera.
- **Texto.** Versión cercana redactada con la autora el 12/12/2026.
- **Archivos.** `index.html`, `style.css`, `script.js`, `fotos/sobre-mama.png` y `fotos/historias/madre-4.jpg`.

### Postal de mamá · Nueva vuelta: carta y fotomatón

- **Paso 1.** Al pulsar la flor rosa aparece sobre el jardín desenfocado un sobre blanco abierto con la carta escrita a mano, una notita en papel pautado y una tira de fotomatón. Composición inspirada en una referencia de cartas y fotomatón. No se copian sus textos.
- **Paso 2.** Al pasar el ratón por la carta (o al pulsarla) se abre la carta completa: arriba, un fondo oscuro con lirios y la carta doblada con el texto; abajo, la foto de mamá con efecto vintage dentro de un marco de líneas ornamentales. «Volver al sobre» vuelve al paso 1.
- **Texto.** Carta definitiva de la autora para su madre.
- **Tipografía.** Lletra de Palo (archivo de la autora, en `fonts/`) para los textos escritos a mano.
- **Provisional.** El fotomatón muestra lirios en blanco y negro hasta recibir las fotos de flores de la autora.
- **Archivos.** `index.html`, `style.css`, `script.js`, `fonts/LletraDePalo4.woff2` y `fotos/lirios.png`.
- **Correcciones.** El jardín se cortaba por los lados en pantallas de más de 1440 px de ancho porque la página tenía un ancho máximo. Lo retiré y ahora ocupa toda la pantalla. La carta ya no se abre al pasar el ratón: la carta y el fotomatón se levantan al pasar por encima y la carta completa se abre al hacer clic en cualquiera de los dos.

### Tipografía propia, título y márgenes

- **Tipografía.** Lletra de Palo, la letra que escribió la autora, sustituye a Beth Ellen en todos los textos manuscritos: bienvenida, cita, nombres de las flores, carpeta y hojas de Historias, tira de papel y cartas.
- **Título.** Arriba a la izquierda del jardín hay un título pequeño y fijo, «Una Flor de Regalo», que no desaparece al explorar.
- **Márgenes.** El título, «Historias» y «Kleine-Levin» usan la misma distancia al borde superior y al lateral.
- **Postal.** El jardín ya no se desenfoca al abrir la postal de mamá.
- **Familia completa.** Lletra de Palo se carga con sus cuatro estilos: regular, cursiva, negrita y negrita cursiva.
- **Bienvenida.** La frase de entrada va en negrita cursiva y cambia a «Te doy la bienvenida a mi jardín de flores», sin marca de género y con tono cercano.
- **Nombres de las flores.** Pasan a Lletra de Palo en negrita y a 24 px.

### Historias · Fotos que pasan y se dan la vuelta

- **Animación.** Al abrir Historias, las cuatro fotos aparecen en el centro y van cayendo una tras otra sobre un montón, como cuando se pasan copias de fotos. Después se reparten a su sitio en la carpeta, aparecen la carpeta y la ficha, y todo queda quieto. No se pudo ver el vídeo de referencia de Pinterest; la animación se basa en la descripción de la autora.
- **Historias.** Al hacer clic en una foto, se da la vuelta y muestra por detrás la historia de esa persona en Lletra de Palo. Otro clic la devuelve a la foto. Textos: versiones cortas redactadas con la autora; en el caso de mamá, un fragmento de su carta.
- **Guardado.** El zoom a la foto grande (opción B) y a la hoja verde (opción A) siguen con `?historia=b` y `?historia=a`.
- **Archivos.** `index.html`, `style.css` y `script.js`.

### Historias · Álbum de hojas que pasan

- **Referencia.** Un vídeo en el que un álbum rojo se abre en dos bandejas y las fotos pasan como hojas de un libro animado hasta quedarse quietas.
- **Trabajo.** Historias deja la carpeta verde. Al abrirse, un álbum rojo se despliega en cuatro bandejas, una por persona, con su nombre escrito a mano. En cada una pasan de derecha a izquierda las seis fotos de la carpeta «fotos carrusel» de la autora y queda quieta la última. Al hacer clic en ella, la hoja gira y aparece debajo su historia en Lletra de Palo. Otro clic la devuelve.
- **Fotos.** 24 fotos optimizadas en `fotos/carrusel/` (mama, gonzalo, ana y papa, de 1 a 6).
- **Retirado.** La carpeta verde y el zoom a la foto grande, que quedan en el historial de GitHub.
- **Archivos.** `index.html`, `style.css`, `script.js` y `fotos/carrusel/`.

### Cruces, marco plateado y álbum oliva

- **Cruces.** Los enlaces «Volver…» de cada ventana pasan a ser una cruz pequeña: en la carta de mamá vuelve al sobre, en el sobre cierra la postal, y en Historias y Kleine-Levin cierra la ventana.
- **Marco.** La foto de mamá en la carta completa va dentro del marco plateado con florituras que envió la autora (`fotos/marco-plata.png`, sin fondo).
- **Álbum.** Verde oliva, con canto y relieve en las tapas, pliegue marcado en el lomo y montones de hojas a cada lado con los cantos escalonados. Cada foto va en una funda de plástico con brillo, y las de abajo asoman un poco más, como en la referencia.
- **Foto final.** Después de las seis fotos del carrusel se queda quieta la foto que tenía antes cada persona.
- **Retirado.** El título «Historias» y los nombres sobre las bandejas.

### Historias · Álbum de anillas que se puede hojear

- **Montón.** Las hojas que pasan se acumulan a la izquierda, cada una un poco más afuera, y forman un montón con los cantos visibles. Las de debajo asoman a la derecha.
- **Ritmo.** Pasan más despacio (una cada 0,38 s, giro de 0,75 s) y al girar se ve la sombra de la hoja.
- **Hojear.** Al hacer clic en un álbum se agranda y ocupa la ventana. Se pasan las páginas con clic en la mitad derecha o izquierda, con las flechas ‹ › o con el teclado. Detrás de la última foto está la historia. La cruz o Esc vuelven a los cuatro álbumes.
- **Estilo.** Carpeta de anillas a partir de una nueva referencia: tapa oliva con textura de tela, mecanismo metálico con cuatro anillas en el lomo y hojas perforadas.
- **Más realista.** A partir de una referencia de carpeta de anillas fotografiada: tapa de piel oliva oscura con grano en relieve y pespunte, lomo hundido, anillas cromadas finas, agujeros con sombra, papel con textura y fundas de plástico arrugado con brillos. Al pasar una hoja, en el montón se ve la foto a través de la funda en lugar de papel blanco.

### Historias · Calendarios de anillas

- **Cambio.** La carpeta de piel se veía falsa. A partir de un vídeo de referencia de la autora, cada persona tiene ahora un calendario de sobremesa: dos tarjetas planas con borde blanco fino unidas por cuatro anillas metálicas. Las hojas giran hacia arriba sobre las anillas: abajo se ve la foto actual y arriba la que se acaba de pasar.
- **Ritmo.** Más lento: una hoja cada 1,15 s y giro de 1,25 s. Al terminar queda quieta la foto de siempre.
- **Hojear.** Clic en un calendario para verlo en grande; clic abajo o › para avanzar, clic arriba o ‹ para retroceder (también con el teclado). Después de la última foto aparece la historia. La cruz o Esc vuelven a los cuatro.

### Historias · Un solo calendario vintage

- **Cambio.** Todas las fotos van en un único calendario grande en el centro: mamá, Gonzalo, Ana y papá seguidos. Tras la foto de siempre de cada persona hay una hoja con su historia.
- **Vintage.** Como en el vídeo de referencia: fotos en blanco y negro, sepia, desvaídas o cálidas, con grano, viñeteado y destellos de luz en algunas.
- **Ritmo.** Las hojas pasan solas, una cada 1,7 s. En cuanto se hace clic o se usan las flechas, se detiene y se pasa a mano (clic abajo o › avanza, clic arriba o ‹ retrocede).
- **Mezcla.** Las fotos de las cuatro personas están mezcladas, sin dos seguidas de la misma persona. La foto de siempre de cada una, seguida de su historia, aparece repartida a lo largo del calendario.
- **Arriba, otra foto.** Al pasar la hoja de abajo, arriba aparece una foto distinta, no la misma que se acaba de pasar.
- **Base.** El calendario descansa sobre una carpeta de tono salvia claro, con el pliegue del lomo y una tira de plástico perforada en las anillas, a partir de una referencia de álbum con fundas.

### Historias · Álbum de anillas que se cierra con las cartas

- **Referencia.** Un álbum de anillas abierto, con páginas blancas y foto montada.
- **Trabajo.** Historias es ahora un álbum abierto en horizontal: base de cartón claro, montones de páginas con cantos, sombra de la curva junto al lomo y un mecanismo de seis anillas. Cada página lleva una foto montada con margen blanco y el toque vintage.
- **Sin repeticiones.** Cada hoja tiene una foto delante y otra distinta detrás, y cada una de las 27 fotos aparece una sola vez.
- **Ritmo.** Una hoja cada 0,85 s. Clic en la mitad derecha o › avanza; izquierda o ‹ retrocede.
- **Final.** Al pasar la última hoja, la portada se cierra sobre el álbum y muestra escritas las cuatro cartas en Lletra de Palo. Clic en la portada la amplía para leerlas; otro clic, la cruz o Esc la reducen. Se retiran las hojas de texto del interior.

### Historias · Plantilla de carpeta con fotos que aparecen

- **Prueba.** Al pulsar «Historias» entra desde la izquierda la plantilla de carpeta de anillas que envió la autora, pegada al borde izquierdo y a toda altura (`fotos/plantilla-album.jpg`, con los textos de la referencia borrados). No hay paso de página: sobre la página van apareciendo una a una las 27 fotos, como copias con borde blanco que se dejan encima, cada una un poco girada.
- **Pendiente.** No se pudo ver el pin de Pinterest con la animación de referencia. Falta decidir dónde aparecen ahora las cartas.
- **Menú.** «Historias» y «Kleine-Levin» pasan a Instrument Sans en mayúsculas espaciadas, para contrastar con la letra manuscrita, y quedan recortadas a la altura de las mayúsculas para que el margen superior y el derecho sean iguales.

### Historias · Plantilla de dos páginas

- **Plantilla.** Nueva plantilla de la autora: dos páginas con funda de plástico unidas por anillas en el centro (`fotos/plantilla-album-2.jpg`). Se borraron los textos de la referencia y la página de abajo se dejó vacía copiando la funda de arriba.
- **Fotos.** Sin paso de página: las 27 fotos caen una a una, en orden y posición aleatorios, en las dos páginas, y se van superponiendo. Cambian cada vez que se abre Historias. Un brillo suave imita el plástico por encima.

### Historias · Álbum abierto con fotos que cambian

- **Plantilla.** Fotografía de un álbum de anillas abierto e inclinado (`fotos/plantilla-album-3.jpg`), centrada sobre el jardín.
- **Animación.** Como en el vídeo de referencia: cada página muestra una foto a página completa, encajada en la perspectiva de la plantilla. Las 27 fotos aparecen una a una, cada 0,75 s, al azar en la página izquierda o en la derecha, sustituyendo a la anterior. El orden cambia cada vez.
- **Recorte.** La plantilla se recortó sin el fondo gris de la foto (`fotos/plantilla-album-3.png`), con una sombra suave, para que el álbum quede apoyado sobre el jardín.

### Historias · Caja-álbum a toda altura

- **Plantilla.** Fotografía de una caja-álbum de anillas con tapa (`fotos/plantilla-caja.jpg`), de arriba abajo de la pantalla y centrada. Se quitaron la pulsera, los textos y el logotipo de la referencia; la tira de fotomatón y la frase de la página quedan tapadas por las fotos.
- **Animación.** Como en el vídeo de referencia, pero solo en la página de abajo: las 27 fotos aparecen una a una, cada 0,75 s, en orden aleatorio, sustituyendo a la anterior.

### Historias · Libreta de anillas

- **Plantilla.** Fotografía de una libreta de anillas abierta, sin el fondo y con las páginas en blanco (`fotos/plantilla-libreta.png`); las anillas se recortaron aparte para que queden por encima de las hojas (`fotos/plantilla-libreta-anillas.png`).
- **Animación.** El efecto del vídeo de referencia de los calendarios, en horizontal y más lento: la hoja de la derecha gira sobre las anillas en 1,5 s, una cada 2,3 s, y aparece una foto nueva a cada lado. Cada foto sale una sola vez. Clic a la derecha o › avanza; a la izquierda o ‹ retrocede.

### Historias · Libreta limpia en el centro

- **Plantilla.** Vista más cercana y limpia de la libreta (`fotos/plantilla-libreta-2.jpg`), con las páginas en blanco, más pequeña y centrada con una sombra suave.
- **Animación.** Como en el vídeo de referencia: las fotos aparecen una a una, cada 1,1 s, al azar en la página izquierda o derecha, sustituyendo a la anterior. Se muestran enteras, sin recortar.
- **Ajuste.** Las fotos pasan más rápido (una cada 0,6 s) y todas ocupan el mismo marco vertical 3:4, centrado en su página; para ello se recorta lo mínimo de cada foto.
- **Color.** Las páginas de la libreta toman el crema de la página de Kleine-Levin (#f1ecd9).
- **Ritmo por parejas.** Cambia la foto de la izquierda y, 0,26 s después, la de la derecha; cada pareja dura 1,5 s.
- **Final.** Al acabar el carrusel quedan las cuatro fotos de siempre, dos por página (mamá y Gonzalo a la izquierda, Ana y papá a la derecha). Al pasar el ratón se amplían; al hacer clic se dan la vuelta y muestran la historia de cada persona en Lletra de Palo.
- **Postal de mamá con sobre real.** El sobre dibujado se cambia por la plantilla de sobre de papel (recortada en dos capas: el fondo con la solapa abierta y el bolsillo delantero). Dentro siguen la carta, la tira de fotomatón con flores y la nota. En el bolsillo, «Mamá» grabado en relieve en lugar del texto de la plantilla.
- **Historias, ritmo del vídeo.** Cada página cambia de foto por su cuenta, con intervalos irregulares de 0,55 a 1,15 s, como en el vídeo de referencia.
- **Cruz en la libreta.** La cruz para salir está en la esquina superior derecha de la libreta.
- **Repetir.** Al terminar, un clic en la libreta (fuera de las fotos) vuelve a empezar la animación.
- **Leer una historia.** Al hacer clic en una persona, su foto viaja al centro de la libreta, se amplía y se da la vuelta con el texto; aparece una cruz para cerrarla (también se cierra haciendo clic fuera).
- **Historias, orden de una en una.** Las fotos salen de una en una (cada 0,56–0,78 s) siguiendo el orden izquierda, izquierda, derecha, izquierda, derecha, derecha, que se repite.
- **Historia abierta sin transparencias.** Al leer una historia, las otras fotos ya no se vuelven translúcidas.
- **Historia sin cruz.** Se quita la cruz de la historia abierta; se cierra haciendo clic en la foto o fuera de ella.
- **Historia abierta por encima.** La foto abierta queda siempre delante de las fotos de la otra página.
- **Sobre más limpio.** Sin bordes negros del recorte y en el color del papel del álbum (#f1ecd9).
- **Foto de mamá.** Sin marco plateado; la foto está editada con un efecto suave de película (halo en las luces, negros levantados, tonos verdes y crema, grano), como la referencia.
- **Historias, ritmo constante y al azar.** Cada 0,65 s exactos aparece una foto en una página elegida al azar; fundido lineal, sin acelerar ni frenar.
- **Sin recortar a nadie.** Las fotos horizontales se ven enteras dentro del marco; las verticales llenan el marco.
- **Postal abierta con una sola cruz.** Se oculta la cruz de cerrar la postal cuando la carta está abierta.
- **Carta de mamá como postal antigua.** Basada en la plantilla «POST CARD»: arriba la foto de mamá (con el efecto de película) y abajo el dorso con «POST ✿ CARD.», la carta a la izquierda, línea central, sello y «Para mamá». Papel nuevo en alta calidad (fotos/postal-papel.jpg).
- **Carta de mamá como hoja doblada.** Se cambia la postal antigua por una hoja crema doblada en cuatro (fotos/carta-papel.jpg): arriba la carta escrita en Lletra de Palo, repartida en dos bloques, sobre «Mamá» grande en contorno lila; abajo la foto de mamá como fotocopia lila y negra (fotos/historias/madre-4-fotocopia.jpg) con adornos blancos en las esquinas y un candado de corazón.
- **Carta de mamá, texto junto.** Se quita el «Mamá» en contorno que tapaba el texto; la carta va en un solo bloque, sin separaciones entre párrafos.
- **Flores de mamá.** La tira de fotomatón del sobre lleva las tres flores rosas (fotos/flores-mama-1..3.jpg). Al hacer clic en ella se abre el reverso de la hoja doblada con las tres flores en fila, en tres rectángulos.
- **Carta de mamá a 24 px.** El texto pasa a 24 px; la hoja crece hasta casi toda la pantalla, el texto ocupa lo que necesita arriba y la foto llena el resto.
- **Flor del medio cambiada.** Nueva imagen de lirio rosa en flores-mama-2.jpg.
- **Flores sin recortar.** Las flores de la tira y de la hoja se ven enteras.
- **Flores animadas.** Al pulsar cada una de las tres flores se abre un lienzo (canvas) donde la flor aparece hecha de letras, como un póster ASCII: las letras llegan desde todas partes, se colocan, titilan y se mecen; el ratón las aparta. La primera usa la flor de puntos rojos y negros de Lucía (fotos/flor-mama-puntos.png).
- **Sobre oliva y cartas del papel real.** El sobre pasa a verde oliva para contrastar; la carta, la nota y la tira de flores usan el mismo papel crema que al abrirlas.
- **Lienzo rojo.** La flor animada se dibuja con letras claras y negras sobre fondo rojo, con «Mamá» arriba y un pie pequeño abajo, como el póster de referencia; los puntos del dibujo se refuerzan para que la flor se lea entera.
- **Flor de datos «Antes».** La primera flor abre un lienzo del color de las cartas con la flor de puntos de Lucía (puntos extraídos de su dibujo: fotos/flor-antes-puntos.json). Primero llegan los puntos rojos y después los negros; luego se mece y el ratón aparta los puntos. Título «ANTES», subtítulo «Flor de datos antes del Kleine-Levin.» y leyenda: rojo = mensajes que le enviaba su madre, negro = los que enviaba ella. Las otras dos flores, de momento, no abren nada.
- **Flores sin fondo blanco.** Las flores de la hoja y de la tira se funden con el papel.
- **Flor «Antes» en trama de puntos.** Se usa la nueva flor de puntos en retícula (cada punto con su tamaño y color); el tallo nace en el borde de abajo de la hoja y la leyenda pasa abajo a la derecha.
- **Flores con fondo transparente.** Las tres flores pasan a PNG sin fondo (flores-mama-1..3.png). La flor «Antes» separa los puntos del tallo que se habían juntado.
- **Flor «Antes», colores y ritmo.** Rosa (mensajes de mamá, el color de su flor en el jardín) y verde oliva oscuro (mensajes de Lucía) en lugar de rojo y negro. Los verdes empiezan a llegar cuando casi todos los rosas ya están colocados.
- **Flor «Antes» mezclada.** En la zona donde se juntan los rosas y los verdes, los puntos se mezclan un poco en lugar de cortar de golpe.
- **Palabras de mamá.** En la flor «Antes», al pasar el ratón por encima aparecen palabras de una conversación normal con mamá («te quiero», «¿dónde nos vemos?», «sopa», «comprar»…) en el color del punto más cercano; suben un poco y se desvanecen.
- **Bodoni.** Todos los textos que no están escritos a mano pasan a Bodoni Moda (Google Fonts).
- **Aparición orgánica.** La flor crece de abajo arriba con ruido; los rosas van algo por delante de los verdes pero se solapan, sin corte.
- **Ajustes flor «Antes».** Mensajes más breves (1,5–2 s), quietos y con más frases de cariño; la flor se mece más una vez formada; leyenda: porcentaje de mensajes de mamá / de Lucía una semana antes del Kleine-Levin.
- **Tres flores más grandes.** En la hoja de flores nacen en el borde de abajo y ocupan el 72 % de la altura.
- **Kleine-Levin del tamaño del álbum.** La ventana de Kleine-Levin tiene el mismo ancho y proporción que la libreta de Historias. Las tres flores de la hoja, más grandes.
- **Cruz de la carta.** La cruz de la hoja abierta vuelve al sobre (antes, como la hoja es más grande que el sobre, el clic cerraba toda la postal).
- **Prueba: tira de fotomatón.** Las tres flores, en una tira oscura vertical en el centro de la hoja, con el lema escalonado «Tres flores / para ti, / mamá» debajo.
- **Tira sin texto ni negro.** Se quita el lema y las separaciones negras; las tres flores van seguidas, centradas en la hoja.
- **Palabras más pausadas.** Como mucho una palabra cada medio segundo y tres a la vez; aparecen con un fundido más lento.
- **Flor «Antes» con letra de Lucía.** «ANTES», «Flor de datos antes del Kleine-Levin.» y la fecha «4/05/2026 – 10/05/2026» en Lletra de Palo.
- **Historias · prueba del óvalo.** Marco de cartón con ventana ovalada (fotos/plantilla-ovalo.png, a partir de la plantilla) con perlas alrededor; dentro, las fotos cambian cada 0,26 s en orden aleatorio, como en el vídeo. La libreta queda oculta (se puede recuperar).
- **Historias · óvalo, segunda versión.** Cartón del color de Kleine-Levin (fotos/plantilla-ovalo-crema.png); fotos más lentas (0,45 s), con filtros vintage y algunas en blanco y negro; sin la foto del gato. Flecha abajo a la derecha: la página se pasa y aparecen las cuatro personas; al pulsar una foto va al centro, se amplía y se da la vuelta con su historia. Flecha a la izquierda para volver.
- **Historias: cartón #f1ecd9 y óvalo grande.** El cartón se dibuja sin plantilla, en el color elegido; el óvalo es más grande y la foto se ve entera, con la misma foto desenfocada detrás. Tira de las tres flores más grande.
- **Tira de flores transparente.** Sin fondo blanco ni sombra: las flores van directamente sobre el papel.
- **Historias: vuelve la plantilla en beige.** Cartón con el óvalo en relieve de la plantilla, recoloreado a beige (fotos/plantilla-ovalo-beige.png); la foto vuelve a llenar el óvalo.
- **Rosa de la flor de puntos.** Los puntos de mamá pasan al rosa de las tres flores (#d65084).
- **Nueva flor de puntos.** La flor «Antes» usa el nuevo dibujo de punteado (4.409 puntos); los colores se reparten como en la versión anterior (rosa a la izquierda, verde a la derecha y en el tallo), mezclados en la frontera.
- **Flor «Antes»: palabras a los lados, leyenda a 24 px y foto del lirio.** Las palabras salen a los lados de la flor a la altura del ratón; la leyenda pasa a 24 px con los puntos de color enteros; abajo a la izquierda, la foto original del lirio sobre verde claro (fotos/lirio-antes.jpg).
- **Flor «Antes» sin la foto del lirio.** Se quita la foto original; la leyenda vuelve a ser pequeña, abajo a la derecha, y la flor vuelve a ocupar el centro.
- **Historias · sellos.** Fondo negro con dos sellos dentados (arriba en color desvaído, abajo en blanco y negro con grano); cada 0,45 s cambia la foto de uno de los dos, al azar. Sigue la flecha a las cuatro historias.
- **Flor «Antes»: reintento.** Si la carga de los puntos falla (error del servidor), se reintenta.
- **Movimiento de la flor como el vídeo.** Ya formada, la flor gira despacio sobre su eje y se inclina un poco; los puntos saltan de casilla en una rejilla fija, como la animación ASCII de referencia. El dibujo no cambia.
- **Historias: sellos sobre beige.** Fondo beige de Kleine-Levin en las dos páginas; las cuatro fotos de la segunda página con el mismo borde dentado de sello; cada foto de los sellos se encuadra a la altura de las caras.
- **Pasar página limpio.** La página de los sellos gira hasta ponerse de canto y desaparece; ya no se ve volteada fuera del libro.
- **Historias: flechas pequeñas y cruz sin fondo.**
- **Cruces sin fondo.** Todas las cruces de la web son solo la cruz, sin círculo.
- **Flor de datos «Durante».** La flor del medio abre el mismo lienzo con el nuevo dibujo de puntos (fotos/flor-durante-puntos.json, 5.761 puntos): título «DURANTE», «Flor de datos durante el Kleine-Levin.» y leyenda «durante el Kleine-Levin». El 90 % de la flor es rosa (mamá) y el 10 % verde, abajo, mezclado en la frontera. Falta la fecha.
- **Sobre verde salvia.** El sobre de mamá pasa al verde salvia elegido (#b8c19c). Las flores de datos se dibujan algo más pequeñas y a la izquierda para no chocar con la leyenda.
- **Palabras de «Durante».** Sobre la parte rosa salen mensajes de mamá («ya llego», «¿cómo estás?», «no te preocupes», «poco a poco», «te quiero», «se está haciendo más largo»…); sobre la verde, los de Lucía («ok», «vale», «lo siento»).
- **Flores de datos más grandes.** Llegan casi arriba de la hoja.
- **Sobre más grande.** El sobre con la carta, la nota y la tira se ve un 18 % más grande.
- **Flores de datos con más movimiento.** Giro más amplio y más rápido, más inclinación y una ola de viento en los pétalos; las palabras salen junto al ratón, hacia el lado por el que pasa.
- **Flor de datos «Después».** La tercera flor abre el lienzo con el nuevo dibujo de puntos (fotos/flor-despues-puntos.json): 60 % verde (Lucía) y 40 % rosa (mamá). Con cualquier flor de datos abierta, el jardín de fondo se ve borroso.
- **Fechas.** «Durante»: 10/05/2026 – 17/05/2026; «Después»: 17/05/2026 – 24/05/2026.
## 14/12/2026 · Las cuatro postales completas y microinteracciones

### Gonzalo, papá y Ana: sobres, cartas y flores de datos

- **Transformación de la flor «Antes».** Primero aparece la foto de la flor rosa; encima van saliendo los puntos en negro mientras la foto se desvanece; después los puntos se pintan de rosa y verde de abajo arriba, y luego empieza el movimiento.
- **Transformación sin negro.** Los puntos de «Antes» salen poco a poco encima de la foto, directamente en rosa y verde, mientras la foto se desvanece.
- **Sobre de Gonzalo.** La flor azul abre un sobre como el de mamá, en espejo (girado a la derecha), con «GONZALO» en relieve, su texto, su foto en fotocopia verde azulada (fotos/historias/gonzalo-fotocopia.jpg) y sus tres rosas (fotos/flores-gonzalo-1..3.png) en la tira y en la hoja de detrás.
- **Nuevas rosas de Gonzalo.** Se sustituyen por las nuevas versiones verde y mostaza, sin fondo.
- **Flores de Gonzalo, azules.** Se sustituyen las rosas por orquídea, magnolia y rama de flores azules con verde lima, sin fondo.
- **Carta de Gonzalo.** Se pone la carta completa que escribió Lucía.
- **Fotos nuevas en las cartas.** Mamá: fotos/historias/madre-postal.jpg; Gonzalo: fotos/historias/gonzalo-postal.jpg (las editó Lucía).
- **Transformación en las tres flores.** «Durante» y «Después» también empiezan con su foto y los puntos van apareciendo encima con su color.
- **Palabras de «Después».** Mamá (rosa): «Lucía, menos mal que has vuelto», «ahora vamos a hacer planes», «te quiero»…; Lucía (verde): «por fin ya estoy mejor», «mamá, cuánto echaba de menos estar bien»…
- **Zoom al pasar por las flores.** Las tres flores que se pueden pulsar crecen un poco al pasar el ratón.
- **Sobres de papá y Ana.** La flor naranja abre el sobre de papá (recto) y la verde el de Ana (un poco girado), con «PAPÁ» y «ANA» en relieve, la carta en blanco por ahora y sus fotos (fotos/historias/papa-postal.jpg, ana-postal.jpg). Todavía sin tira de flores. Las cartas de mamá y Gonzalo llevan sus fotos nuevas; las fotos ya traen adornos, así que se quitan los dibujados y se ven enteras.
- **Flores de papá y Ana.** Papá: tres rosas amarillas (fotos/flores-papa-1..3.png); Ana: tres girasoles verdes y morados (fotos/flores-ana-1..3.png), en la tira del sobre y en la hoja de detrás.
- **Flores de datos de papá.** Sus tres rosas abren el lienzo con las flores de puntos de papá (antes: dos rosas; durante: rosa sola; después: tres rosas), con sus propios colores (naranja, verde azulado y azul marino) y la misma animación (foto → puntos → movimiento). De momento sin leyenda ni palabras.
- **Antes de papá con más verde.** La mitad de los puntos pasan a verde azulado, creciendo desde las zonas verdes que ya había.
- **«Durante» de papá.** Nuevo dibujo de puntos de la rosa amarilla con hojas, y la animación parte de esa misma foto.
- **Después de papá con más naranja.** Casi dos tercios de los puntos pasan a naranja, creciendo desde las zonas naranjas.
- **Carta de papá.** Se pone la carta de Lucía para su padre.
- **Flores de papá.** Los puntos aparecen más rápido (en unos 2 s) y hay leyenda como en las de mamá: naranja = mensajes de papá, verde = los de Lucía.
- **Sobres con la flor de cada persona.** La carta que asoma del sobre muestra la flor de esa persona (lirio, magnolia, rosa roja y girasol) en lugar del texto.
- **Historias.** La flecha voltea el libro en vez de pasar página; los sellos se turnan arriba y abajo a un ritmo constante.
- **Flores de Ana ordenadas.** Primero el girasol solo, después los dos girasoles y por último el nuevo de tres girasoles.
- **Carta de Ana.** Añadido el texto de la carta («Hola, Anix…»).
- **Sobres.** Vuelve el texto a la carta del sobre (sin la flor). La nota dice ahora «Solo para ti, X, con mucho amor.» en las cuatro postales.
- **Flores de papá restauradas.** Rehecho el recorte de las tres rosas amarillas: ya no se pierden los pétalos claros al quitar el fondo.
- **Flores de datos de Ana.** Las tres flores de Ana (antes, durante, después) se abren con la foto que se transforma en puntos amarillos (mensajes de Ana) y verdes (mensajes míos), con su leyenda y fechas.
- **Flores de datos de Gonzalo.** Sus tres flores (antes, durante, después) se transforman en puntos azules (mensajes de Gonzalo) y verdes (míos), con leyenda y fechas.
- **Rosas de papá, segundo arreglo.** Ahora solo se quita el fondo blanco puro, así los pétalos más claros quedan enteros.
- **Palabras en las flores de Gonzalo.** Al pasar el ratón salen frases de cada momento: del día a día antes, «se me hace eterno», «te echo de menos»… durante, y «te amo», «por fin estoy bien»… después. Azul = Gonzalo, verde = yo.
- **Gonzalo: palabras más rápidas.** Salen nada más empezar la flor y casi al instante al mover el ratón; verde = mis mensajes, azul = los de Gonzalo.
- **Palabras alrededor de la flor.** Cada palabra busca el hueco libre más cercano fuera de la flor (sin puntos ni otras palabras), así se leen bien.
- **Sobre de Ana.** La carta que asoma del sobre ya lleva el texto de Ana.
- **Palabras de mamá como las de Gonzalo.** En las flores de mamá las palabras también salen pronto, seguidas y alrededor de la flor; rosa = mamá, verde = yo.
- **Cartas en cualquier pantalla.** La letra de la carta abierta se ajusta sola al tamaño de la pantalla (hasta 24 px) para que la foto siempre se vea debajo.
- **Menú a 16 px.** Historias y Kleine-Levin pasan de 11 px a 16 px.
- **Menú a 8 px.** Historias y Kleine-Levin pasan de 16 px a 8 px.
- **Menú a 8 px.** Historias y Kleine-Levin pasan de 16 px a 8 px.
- **Títulos de las flores a 32 px.** ANTES/DURANTE/DESPUÉS pasan de hasta 92 px a 32 px fijos.
- **Tamaños de letra a múltiplos de ocho.** Todos los font-size y font de la hoja de estilos (fijos y los límites de los que escalan con la pantalla) se han redondeado al múltiplo de 8 más cercano: 8, 16, 24, 32, 40, 48, 64, 80, 96, 120, 288 px.
- **Puntos sobre la flor, no desplazados.** Se precargan las fotos de las tres flores en cuanto se abre el sobre y se detiene cualquier animación anterior antes de abrir una nueva, para que los puntos aparezcan siempre sobre la foto y no vuelen desde fuera.
- **Subtítulo de la flor abajo, en dos líneas.** El título (ANTES/DURANTE/DESPUÉS) y la fecha se quedan donde estaban; el subtítulo baja al pie de la hoja con un ancho estrecho para que ocupe dos líneas.
- **Leyenda sin mayúsculas forzadas.** "Rosa", "Verde", "Azul"... se muestran con solo la inicial en mayúscula, tal y como están escritas, en vez de en mayúsculas todo.
- **"M" de fondo de Kleine-Levin más pequeña.** Pasa de hasta 288 px a un máximo de 160 px dentro de la ventana, para no tapar el texto.
- **Subtítulo bien colocado.** Se ha sacado del bloque del título para que su posición (abajo a la izquierda) se calcule sobre toda la hoja y no sobre la esquina pequeña del título.
- **Flor de mamá: los puntos encima de la flor, de verdad.** Los puntos de las tres flores de datos de mamá venían de una versión antigua de la imagen; por eso parte de ellos "flotaban" fuera de la flor actual. He vuelto a generarlos directamente desde las fotos que se usan ahora, así quedan exactamente sobre la flor. De paso, esas tres fotos se ven más nítidas en los bordes (antes algunos pétalos casi no se veían, muy transparentes).
- **Puntos de mamá demasiado grandes/en rejilla.** La primera regeneración sacaba los puntos en una cuadrícula con solo un poco de desorden dentro de cada celda, así que se veían más gordos y "ordenados" que en el resto de flores. Los he vuelto a generar con un reparto aleatorio tipo trama de grano (sin rejilla, respetando una distancia mínima entre puntos) y el mismo tamaño de punto (2.9) que usan Ana, Gonzalo y papá, para que las tres flores de mamá tengan el mismo aspecto orgánico que las demás.
- **Las flores tapaban el título o el subtítulo/leyenda.** La flor de puntos se dibujaba casi pegada a los cuatro bordes del lienzo, así que en algunas (sobre todo con el título en dos líneas) llegaba a montarse sobre el texto. Ahora la flor se dibuja siempre con un margen a los cuatro lados — arriba para el título, abajo para el subtítulo y la leyenda — así nunca se pisan.
- **Flores más grandes, sin perder la frase de abajo.** Las flores de datos vuelven a crecer (casi al tamaño de antes) y, para que el subtítulo de abajo a la izquierda no se pierda si la flor pasa por detrás, ahora lleva el mismo fondito tenue que ya tenían el título y la leyenda.
- **Flores ancladas siempre abajo, dejando hueco arriba.** Cuando una flor es más ancha que alta (como las de Gonzalo), no llenaba todo el alto disponible y quedaba pegada al suelo con un hueco vacío por encima. Ahora se centra en el espacio vertical que tiene disponible, así sube y se reparte mejor.
- **Quitado el subtítulo "Flor de datos... del Kleine-Levin." de las flores.** Esa frase ya no aparece en ninguna de las flores de datos (de las 4 personas); se queda solo el título (ANTES/DURANTE/DESPUÉS), la fecha y la leyenda.
- **Cursor de flor y navegación entre flores.** Sobre el lienzo de cada flor de datos el ratón ahora es una florecita de píxeles (fotos/cursor-flor.png). Al acercarte al borde derecho se convierte en una flecha y al hacer clic pasa a la siguiente flor (antes→durante→después); en el borde izquierdo es al revés, vuelve a la anterior.
- **Cursor más pequeño y en toda la web.** El cursor de flor era demasiado grande; ahora es una mariposita de píxeles del tamaño normal de una flecha, y aparece en toda la página (no solo sobre las flores). Las flechas de los bordes del lienzo (para ir a la flor anterior/siguiente) también se han hecho más pequeñas, a juego.
- **Dos mariposas, estilo detallado, en rosa palo.** El cursor ya no es pixel-art: ahora es una mariposita en rosa palo con alas abiertas (vista de frente) cuando no hay nada que clicar, y otra más pequeña volando en diagonal cuando pasas por encima de un botón o de cualquier cosa clicable. Mismo estilo en las dos, solo cambia la pose.
- **Faltaba la mariposa en botones.** Los botones (las flores ANTES/DURANTE/DESPUÉS para abrir cada una, Historias, Kleine-Levin...) no tenían un "cursor: pointer" propio en el CSS, así que el navegador ponía su flecha normal en vez de la mariposa. Añadido para todos los botones, enlaces y similares.
- **Mismo tamaño las dos mariposas.** La de alas abiertas medía más que la diagonal; ahora las dos son del mismo tamaño.
### Cursor propio y últimos ajustes del día

- **La flor de DURANTE de mamá, casi toda rosa.** El reparto de color era casi al 50%; ahora es ~80% rosa / 20% verde, porque durante el Kleine-Levin es mamá quien escribe casi todo y Lucía casi no contesta.
- **Zoom de las fotos del fotomatón.** Las tres fotos pequeñas (ANTES/DURANTE/DESPUÉS) se veían con mucho margen alrededor; ahora están más ampliadas (se recortan un poco por los bordes en vez de dejar hueco).
- **Zoom del fotomatón revertido.** Vuelve a como estaba antes (sin el scale(1.4)).
- **Cursor normal más sencillo.** El cursor por defecto ya no es la mariposa de alas abiertas; ahora es una flechita sencilla de píxeles, en rosa palo y sutil. Al pasar por encima de un botón sigue cambiando a la mariposa pequeña en diagonal.
- **Flecha simple, del tamaño de la mariposa y toda en rosa.** Mismo tamaño (24px) que la mariposa, monocromo en tonos rosa (ya no lleva el contorno granate oscuro).
- **Flecha nueva, estilo "cursor de navegación".** Siguiendo la plantilla que mandaste: solo el contorno en rosa (sin relleno), del mismo tamaño que la mariposa.
- **Flecha básica, con los mismos colores que la mariposa.** Forma de flecha de cursor normal y corriente, rellena en el mismo rosa palo y con el mismo contorno granate que la mariposa; mismo tamaño que ella.
- **Flecha un poco más pequeña** (18px en vez de 24px).
- **Quitada la X de cerrar de cada sobre.** Ya no aparece la cruz arriba a la derecha en ninguno de los 4 sobres; para cerrarlos sigue valiendo hacer clic fuera del sobre.
- **Flor naranja (papá) más alta y flor verde (Ana) un poco más grande en el jardín.** La naranja estaba bastante más abajo que las otras tres, mezclándose con el verde del jardín; ahora sube. La verde era la más pequeña de las cuatro; ahora un poco más grande.
- **El nombre de cada persona ya no se aleja de su flor.** Antes el nombre (Mamá/Gonzalo/Papá/Ana) seguía al cursor por todo el jardín mientras seguía "activo" unos instantes; ahora solo se mueve mientras el cursor está encima de esa flor, y se queda dentro de los límites de la propia flor.
- **Fotos nuevas de las tres flores de mamá.** Sustituidas por las que mandaste (ANTES: la flor rosa sola; DURANTE: el lirio con capullos ilustrado; DESPUÉS: el lirio fotográfico vertical), recortadas sin fondo. Los puntos de las tres flores de datos se han vuelto a generar desde cero a partir de estas fotos nuevas, para que encajen exactamente (DURANTE sigue ~80% rosa).
- **Flor ANTES de mamá más alta y llegando abajo.** Los márgenes del lienzo eran más generosos de lo necesario ahora que el título/subtítulo/leyenda tienen su propio fondo; se han reducido, así que las flores (sobre todo las altas y estrechas, como esta) crecen más y llegan hasta abajo.
- **ANTES de mamá, 60% rosa / 40% verde.**
- **Quitado el zoom extra del fotomatón.** Las fotos de DURANTE y DESPUÉS llevaban un "transform: scale" heredado de las fotos antiguas que ahora recortaba de más las fotos nuevas; quitado.
- **Más separadas las flores protagonistas del jardín.** La naranja (papá) y la verde (Ana) se han movido un poco más a la derecha para que sus nombres no se mezclen con las flores vecinas.
## 15/12/2026 · Palabras reales, microinteracciones e Historias

### Flores de mamá y textos de papá y Ana

- **Fotos de DURANTE y DESPUÉS de mamá, sustituidas por las tuyas ya recortadas.** Más limpias que mi recorte anterior. Puntos regenerados para encajar exactamente (DURANTE sigue ~80% rosa).
- **Tamaño de la leyenda (Rosa/Verde) fijado a 16px** fijos (antes variaba entre 8 y 16px según el ancho del lienzo).
- **Añadidas las palabras reales de papá y Ana** (mensajes antes/durante/después, suyos y míos) y activada la animación de palabras al pasar el ratón sobre sus flores (antes estaba desactivada).
### Pequeños gestos para indicar qué se puede clicar

- **Balanceo suave y continuo en el fotomatón** (las 3 fotos en columna de cada carta) para indicar que se puede clicar, que se detiene al pasar el ratón; respeta "reduce motion".
- **Quitado el balanceo del fotomatón** (no era ahí) y puesto en su lugar **en cada una de las 3 flores clicables** dentro de la carta (ANTES/DURANTE/DESPUÉS), con un pequeño desfase entre ellas para que no se muevan a la vez.
- **Probada una animación de apertura** (solo en el sobre de mamá, de prueba): la foto y la carta salen deslizándose hacia arriba desde dentro del sobre y se asientan en su sitio, inspirada en el vídeo que mandó Lucía.
### Historias: título y ritmo de los carruseles

- **Añadido el título "Álbum fotográfico de nuestras historias"** en la sección Historias, con tu tipografía (Lletra de Palo, manuscrita).
- **Título de Historias fijado encima del álbum** (pegado, siempre visible justo encima de las fotos, con fondo traslúcido para que se lea bien).
- **Ritmo de las fotos del álbum más orgánico**: antes se repartían al azar desde un único reloj y una página podía quedarse quieta mientras la otra encadenaba varias seguidas; ahora cada página cambia de foto a su propio ritmo irregular (entre 0,5 y 1,1 s), sin descompensarse.
- **Título movido dentro del álbum**, justo encima de la foto de arriba del óvalo (antes estaba fuera, encima de toda la ventana).
- **Encontrado el carrusel real que se ve por defecto** (los dos sellos del óvalo, no la libreta): tenía un compás fijo de 450ms repartido entre los dos; ahora cada sello cambia de foto a su propio ritmo irregular (igual que hice antes en la libreta), para que no se sienta mecánico.

### Tamaños de letra adaptados a la pantalla, y arreglo del nombre en negrita

- **Todos los tamaños de letra se adaptan a la pantalla.** Varios textos se habían fijado en un tamaño único (el título del jardín, el menú, la cita de portada, el nombre sobre el cursor, Historias y Kleine-Levin en pantallas estrechas, el título y la leyenda de las flores de datos...). Ahora todos usan un rango (mínimo en móvil, el mismo tamaño que tenían en pantallas normales como máximo), en vez de un único número fijo.
- **Nombre en negrita al pasar el ratón por la primera flor.** Al entrar en la web, el nombre de mamá (la primera flor que se encuentra) podía aparecer un instante con una tipografía de repuesto en negrita, antes de que cargara la letra manuscrita real. Ahora esa letra se precarga nada más abrir la página, así que sale bien desde el principio. El nombre sigue en negrita a propósito en las cuatro flores (es el estilo elegido), pero ya no cambia de aspecto a medio cargar.

### Cierre y guardado en el repositorio

- **Resumen.** Cierre de las sesiones del 13 al 15/12: las cuatro postales (mamá, Gonzalo, papá y Ana) tienen ya su sobre, su carta y sus tres flores de datos (antes/durante/después), cada una generada directamente a partir de la foto real de esa etapa, con su color y su leyenda, y con las palabras reales de los mensajes apareciendo al pasar el ratón. Se añadió un cursor propio (flecha sencilla + mariposa en lo clicable), pequeños gestos para indicar qué se puede clicar, un título en Historias y un ritmo más orgánico en los carruseles de fotos.
- **Pendiente.** La animación de apertura "estilo sobre" (foto y carta saliendo hacia arriba) solo está puesta de prueba en la postal de mamá, a la espera de que la autora confirme si le gusta para extenderla a las otras tres.
- **Guardado.** Primer commit de todo este bloque de trabajo en el repositorio ([commit](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/commit/bc97407)), con LOG.md, CONTEXT.md, SOUL.md e INSTRUCTIONS.md actualizados.

## 16/12/2026 · Quitada la página de los sellos en Historias

- **Eliminada la primera página de Historias** (el título y los dos sellos con fotos cambiando): Lucía decidió que no encajaba y pidió dejar solo la segunda página, la de las cuatro fotos finales (mamá, Gonzalo, Ana y papá) que se voltean para leer la dedicatoria.
- **Quitada también la flecha de abajo** que pasaba de una página a la otra, ya innecesaria al quedar una sola página; Historias se abre ahora directamente en las cuatro fotos.
- Se ha retirado del código el carrusel de los sellos (las fotos que cambiaban solas) y su lógica en script.js; las cuatro fotos finales y su volteo siguen funcionando igual que antes.

## 16/12/2026 · Organización del repositorio

- **Referencia.** Tomé del repositorio de Ana el README como índice, los cuatro documentos principales en la raíz y la separación de fichas, recursos y código.
- **Documentos.** Actualicé CONTEXT, SOUL, INSTRUCTIONS y las siete fichas con el recorrido de diciembre. Historias abre directamente las cuatro fotos, y los sobres reúnen las cartas y las doce flores. Las fichas y las instrucciones de etapas previas se conservan en el archivo.
- **Estructura.** Organicé CSS y JavaScript en sus carpetas, las imágenes y tipografías en `assets/` y los JSON en `datos/flores/`. Los recursos de pruebas se conservan en `archivo/recursos/`. Ajusté las referencias a los archivos y el enlace anterior de Kleine-Levin abre su ventana actual.
- **Comprobación de código.** Revisé las rutas de HTML, CSS y JavaScript, las doce parejas de foto y JSON de las flores, y que JavaScript se pueda interpretar.
- **Comprobación en la web publicada.** Abrí Historias, comprobé la carga de las cuatro fotos y volteé una. Abrí el sobre de mamá, entré en la flor «Antes» y comprobé que su JSON se sirve desde la carpeta nueva.
- **Pendientes del proyecto.** Revisar los repartos de Gonzalo, papá y Ana frente a sus recuentos y decidir si la animación del sobre de mamá se extiende a los demás.

## 16/12/2026 · Limpieza de la versión actual

- Retiré de `main` las primeras fichas del loop, las instrucciones de etapas previas y los recursos de pruebas que ya no usa la web. Las fichas de diciembre siguen en `fichas-loop/` y los materiales retirados se pueden recuperar desde el historial de Git.
