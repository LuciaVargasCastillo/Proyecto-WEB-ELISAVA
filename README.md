# Una Flor de Regalo

Proyecto de **Lucía Vargas Castillo** para Taller 2 Web, Elisava. Un jardín interactivo sobre el acompañamiento durante los episodios de Kleine-Levin. Cuatro flores llevan a los sobres de mamá, Gonzalo, papá y Ana. Cada sobre reúne una carta y tres flores de datos.

- [Abrir la web publicada](https://luciavargascastillo.github.io/Proyecto-WEB-ELISAVA/)
- [Consultar la V1 de la Entrega 2](https://github.com/LuciaVargasCastillo/Proyecto-WEB-ELISAVA/tree/v1-entrega-2)

## Documentos del proyecto

| Documento | Contenido |
| --- | --- |
| [CONTEXT.md](CONTEXT.md) | Pregunta, recorrido vigente, datos y decisiones pendientes. |
| [SOUL.md](SOUL.md) | Propósito, tono, identidad y forma de colaborar. |
| [INSTRUCTIONS.md](INSTRUCTIONS.md) | Criterios para revisar la web y trabajar con sus datos. |
| [LOG.md](LOG.md) | Registro cronológico de pruebas, decisiones y comprobaciones. |
| [Fichas de recorrido](fichas-loop/RECORRIDO.md) | Jardín, Historias y Kleine-Levin. |
| [Fichas de sobres y flores](fichas-loop/SOBRES-Y-FLORES.md) | Una ficha por sobre y comprobaciones compartidas para las doce flores. |

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Jardín y ventanas de Historias, Kleine-Levin, sobres y flores. |
| `kleine-levin.html` | Entrada de compatibilidad para el enlace anterior a Kleine-Levin. |
| `css/` y `js/` | Estilo e interacción de la web. |
| `assets/` | Imágenes activas, tipografías y cursores. |
| `datos/flores/` | Doce archivos JSON, organizados por persona y momento. |
| [archivo/](archivo/README.md) | Fichas e instrucciones anteriores y recursos de pruebas. |

## Abrir en local

La web es estática. Desde la raíz, ejecuta `python -m http.server 8000` y abre [localhost](http://localhost:8000/). Así también se cargan los JSON de las flores.

## Estado actual · 16/12/2026

Historias abre directamente las cuatro fotos que se voltean para leer las dedicatorias. Los cuatro sobres, las cartas y las doce flores están incorporados. Quedan por contrastar con los recuentos los repartos de color de Gonzalo, papá y Ana, y por decidir si se extiende la animación de mamá a los otros tres sobres.
