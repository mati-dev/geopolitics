# Libro de estilo

Cómo se escriben los artículos (`notes/articles/`). Las notas de concepto y de fuente siguen solo el estilo de `CLAUDE.md`.

Este libro amplía `CLAUDE.md`, que le deja decidir cómo se aplican sus reglas a los artículos. Lo que allí se prohíbe (relleno, metáfora decorativa, explicar lo que el lector ya sabe) sigue prohibido. Lo que se añade es por qué un artículo bien escrito importa: se entiende antes, se recuerda más y obliga a pensar. El objetivo del proyecto es que el lector piense con más profundidad, no que asienta.

Es la guía de los artículos en español. Los artículos en inglés tienen la suya, en inglés (`../en/guide.md`). Las dos se escriben por separado, cada una fiel a su idioma, y no son traducción una de otra.

## 0. Cómo usar esta guía

Casi cada regla lleva ejemplos en tres grados:

- **Mal**: no se publica.
- **Aceptable**: correcto según `CLAUDE.md`. Informa, pero no engancha ni se recuerda.
- **Bien**: lo que buscamos.

Lo aceptable no es un error. Es el punto de partida: el borrador suele estar ahí, y la reescritura lo lleva a bien.

Los ejemplos con datos salen de las fuentes del repo (More in Common, *The Perception Gap*, 2019; *Atlas de la polarización en España*, 2025; *Europe Talks Migration: España*, 2025). Los que no, llevan la marca *(ficticio)*: sus datos y sus opiniones son inventados para ilustrar la forma. **Ningún ejemplo de esta guía es una opinión de los mantenedores.**

Las citas de autores publicados están en `quotes.md`, con su fuente.

### Qué se lee y cuándo

Este archivo es el núcleo: se lee entero antes de escribir un artículo. Los demás archivos de esta carpeta son referencia y se consultan cuando hace falta, sobre todo al revisar:

| Archivo | Qué contiene | Cuándo |
|---|---|---|
| `devices.md` | Figuras retóricas y metáfora, con ejemplos | Al escribir y al revisar |
| `lexicon.md` | Palabras de bando, eufemismos, calcos, construcciones, clichés | Al revisar |
| `tics.md` | Tics de redacción automática y de tono | Al revisar |
| `conventions.md` | Números, fechas, comillas, mayúsculas, formato | Al revisar |
| `quotes.md` | Citas de autores publicados que ilustran las técnicas | Al buscar un modelo |
| `references.md` | Libros de estilo y diccionarios de referencia | Ante una duda que la guía no resuelve |

### La tradición

El modelo es el reportaje y el ensayo largos de revista para el lector general, no el artículo académico: el texto se lee hasta el final porque engancha, no porque obligue. El autor piensa delante del lector como en una conversación larga: con personas, lugares y escenas que llevan el argumento (5.8), con ritmo que alterna (6.1) y con ironía cuando señala una contradicción (5.4). Los modelos de técnica están en `quotes.md` (Bustos, Bolaño, Unamuno).

## 1. Fondo y forma

El fondo es del autor: el mantenedor o los mantenedores que firman el borrador. La forma es del redactor, sea persona o agente.

Qué contiene el borrador y la regla de fidelidad (el artículo no añade nada al borrador: ni afirmaciones, ni datos, ni escenas, ni cambios de certeza) están en la skill `/article`, comunes a los dos idiomas. Esta guía trata solo de la forma.

## 2. Ángulos de entrada

Por dónde se entra a un tema decide cómo se escribe el resto. Se elige en el borrador, no al redactar.

| Ángulo | Se parte de | Condiciona | Riesgo |
|---|---|---|---|
| **El dato que desmiente** | Una cifra o un hecho que contradice lo que se da por sabido | Se avanza por pruebas, con precisión obsesiva: fecha, fuente, magnitud | El tono de "zasca": corregir para quedar por encima |
| **La reacción** | Una indignación colectiva, un linchamiento, una polémica | Se analiza la reacción, no el hecho que la provocó | Victimismo; elegir solo reacciones del otro bando |
| **El incentivo** | Un comportamiento que parece absurdo y se explica por lo que gana o evita quien lo hace | Síntoma, actor, incentivo, resultado. Es el ángulo natural del determinismo estructural | Reducirlo todo a un incentivo; sonar a conspiración |
| **El mito contra el registro** | Un relato que un país o un grupo cuenta de sí mismo | Se pone el relato al lado de los datos y se mide la distancia | Superioridad: sugerir que solo los otros tienen mitos |
| **El malentendido común** | Algo que casi todo el mundo cree y no es así, o no del todo | Se expone la creencia en su mejor versión y luego se corrige | Condescendencia |
| **La contradicción propia** | Una duda del autor, dos cosas que cree y que no encajan | Se deja ver la contradicción sin resolverla a la fuerza | Duda impostada como recurso retórico |
| **La escena** | Algo que le pasó al autor o que presenció | La escena abre y la idea sale de ella | Una anécdota que no representa nada |
| **El detalle** | Una palabra, un gesto, una cifra pequeña que condensa el tema | Se vuelve al detalle para cerrar | Oscuridad: que el lector no vea por qué importa |

Los artículos actuales usan la escena (*Por qué no podemos hablar de política*) y el malentendido común (*No tienes toda la información*).

Una apertura por ángulo:

**El dato que desmiente**

- **Mal:** Contra lo que nos cuentan, la polarización no es tan grave.
  *(Sin dato. "Nos cuentan" sugiere una conspiración.)*
- **Aceptable:** Según More in Common, los votantes estadounidenses sobrestiman el extremismo del partido contrario.
- **Bien:** Un demócrata cree que el 55% de los republicanos tiene opiniones extremas. La cifra real ronda el 30%. Un republicano se equivoca igual con los demócratas.

**La reacción** *(ficticio)*

- **Mal:** Una vez más, la turba de las redes ha linchado a un humorista por un chiste.
  *(Juzga antes de contar: "turba", "linchado", "una vez más".)*
- **Aceptable:** Un chiste de un humorista ha provocado miles de críticas en redes y la cancelación de su gira.
- **Bien:** El chiste duró nueve segundos. La disculpa llegó cuatro días después, en un comunicado de dos páginas. Entre una cosa y otra hubo 40.000 respuestas, dos patrocinadores que se retiraron y ningún cambio en lo que el humorista piensa.

**El incentivo** *(ficticio)*

- **Mal:** Los tertulianos son unos sectarios incapaces de reconocer un error.
- **Aceptable:** En las tertulias nadie reconoce errores porque perjudicaría su imagen.
- **Bien:** Un tertuliano que concede un punto pierde algo concreto: al día siguiente su bando lo cita como traidor y el otro, como prueba. Que nunca conceda no es un defecto de carácter. Es lo que el formato premia.

**El mito contra el registro**

- **Mal:** Los españoles nos creemos muy divididos, pero en realidad somos un país de centro.
  *(Afirma más de lo que dicen los datos.)*
- **Aceptable:** Muchos votantes creen que el partido contrario es más extremo de lo que es.
- **Bien:** Casi el 30% de los votantes del PSOE sitúa al PP en el 9 o el 10 de una escala ideológica del 1 al 10. El 25% de los del PP sitúa al PSOE en el 1 o el 2. En esos extremos se coloca en torno al 10% de los votantes de cada partido.

**El malentendido común**

- **Mal:** Mucha gente piensa que los que no opinan como ellos son tontos, y eso es un error.
- **Aceptable:** Solemos pensar que quien no está de acuerdo con nosotros está mal informado.
- **Bien:** Si no entiendes por qué alguien tiene una opinión, el problema no es el otro. Te falta información.
  *(Apertura de* No tienes toda la información.*)*

**La contradicción propia** *(ficticio)*

- **Mal:** Como todo el mundo, yo también tengo mis contradicciones.
  *(Duda impostada: no dice cuál.)*
- **Aceptable:** Defiendo que nadie elige cómo piensa, pero a veces me enfado con quien piensa distinto.
- **Bien:** Defiendo que nadie elige cómo piensa. Ayer, cuando un amigo defendió lo contrario, me enfadé con él como si lo hubiera elegido. Las dos cosas no encajan, y todavía no sé cuál tiene que ceder.

**La escena**

- **Mal:** La política lo envenena todo, incluso las cenas con amigos.
  *(Abstracción, metáfora gastada e invención de "cenas".)*
- **Aceptable:** Ayer intenté hablar de inmigración en España con unos amigos. A los pocos minutos estábamos hablando de demasiadas cosas a la vez, nadie entendía la posición del otro y la conversación se estancó.
  *(Apertura actual de* Por qué no podemos hablar de política*: fiel y clara.)*
- **Bien:** Ayer intenté hablar de inmigración con unos amigos. Aguantamos unos minutos. Luego hablábamos de demasiadas cosas a la vez, nadie entendía al otro y la conversación se paró. No creo que fuera culpa de nadie.

**El detalle** *(ficticio)*

- **Mal:** Hay una palabra que lo explica todo: "relato".
  *("Lo explica todo" promete lo que el artículo no dará.)*
- **Aceptable:** Los políticos usan cada vez más la palabra "relato".
- **Bien:** En una rueda de prensa de veinte minutos, la portavoz dijo "relato" once veces y "dato" ninguna.

## 3. Títulos

Una afirmación o una pregunta concreta. Sin subtítulo académico con dos puntos, sin cebo ("lo que nadie te cuenta"), sin pregunta cuya respuesta honesta es "no".

- **Mal:** Reflexiones sobre la polarización en la sociedad actual
- **Mal:** Lo que nadie te cuenta sobre la inmigración
- **Aceptable:** La falsa polarización
- **Bien:** No estamos tan divididos como creemos
- **Bien:** Por qué no podemos hablar de política

Los intertítulos siguen la misma regla, con una diferencia: dan ganas de leer la sección, no adelantan su conclusión. Una pregunta que la sección responde, un detalle concreto de ella o una frase de dentro. Ni etiquetas ni la tesis de la sección dicha por adelantado.

- **Mal:** Introducción / Análisis / Conclusión
- **Aceptable:** Los datos
- **Aceptable:** El objetivo es entender, no el consenso
  *(Dice la conclusión de la sección: el lector puede saltársela.)*
- **Bien:** Lo que un votante del PSOE cree que es el PP

La entradilla (la línea bajo el título, en el frontmatter como `description:`) es lo que la mayoría de lectores ve antes de decidir si lee: en un buscador, en un enlace compartido. Una o dos frases que dicen qué defiende el texto y por qué le importa al lector. No repite el título ni esconde la tesis como cebo.

- **Mal:** Una reflexión sobre la polarización y los retos del diálogo político actual.
  *(Una etiqueta: ni afirmación ni motivo para leer.)*
- **Aceptable:** La conversación pública sobre política no funciona. Este artículo explica por qué.
  *(Dice la tesis y luego anuncia.)*
- **Bien:** Afirmar cuesta segundos y rebatir, minutos, y conceder un punto se lee como cambiar de bando. Por eso no podemos hablar de política, y por eso no es culpa de nadie.
  *(Entradilla de* Por qué no podemos hablar de política.*)*

## 4. La primera frase

El ángulo de entrada está en las dos primeras frases. Se prohíben: el preámbulo, la definición de diccionario, la cita célebre, la pregunta retórica y el "vivimos tiempos...".

- **Mal:** Según la RAE, polarizar es "orientar en dos direcciones contrapuestas".
- **Mal:** Vivimos tiempos convulsos.
- **Mal:** ¿Estamos realmente tan divididos?
- **Aceptable:** La polarización es uno de los problemas más comentados de la política española.
- **Bien:** Casi un tercio de los votantes del PSOE coloca al PP en el extremo de la escala ideológica: un 9 o un 10 sobre 10.

El primer párrafo dice al lector por qué seguir leyendo sin anunciarlo. "En este artículo veremos..." está prohibido.

Al llegar al tercer párrafo, el lector sabe qué defiende el texto y por qué le importa. Un ángulo que lo retrasa (la escena, el detalle) se gana el retraso si lleva directo a ello. Quien llega al cuarto párrafo sin saber la tesis está leyendo una anécdota, no un argumento.

*(ficticio)*

- **Mal:** *(Cuatro párrafos de la rueda de prensa y luego:)* Esto plantea muchas preguntas sobre el lenguaje político.
- **Aceptable:** *(Tras la rueda de prensa:)* Los políticos hablan cada vez más de relatos.
- **Bien:** *(Tras la rueda de prensa:)* "Relato" es como una portavoz dice "nuestra versión" sin admitir que hay otra. Cuando un gobierno habla de relatos, ha dejado de discutir los hechos.

## 5. La voz

### 5.1 Primera persona

En primera persona cuando el autor opina o cuenta. Nunca para una opinión que no esté en el borrador.

- **Mal:** Este autor considera que... / Se podría argumentar que...
- **Aceptable:** Parece razonable pensar que la conversación falla por su estructura.
- **Bien:** Mi apuesta es que la conversación falla por cómo está montada, no por quienes participan en ella.

### 5.2 Tomar posición

Si el borrador tiene una tesis, el artículo la defiende. La equidistancia retórica no aparece salvo que sea la tesis.

*(ficticio)*

- **Mal:** Hay argumentos a favor y en contra, y cada uno debe sacar sus conclusiones.
- **Aceptable:** Aunque hay buenos argumentos en contra, me inclino a pensar que separar las preguntas es la salida.
- **Bien:** Separar las preguntas es la única salida. La objeción más seria es que no hay tiempo: una conversación no admite seis turnos de definiciones. Es cierto, y por eso hay que hacerlo por escrito.

Cada objeción va donde está el argumento al que ataca, como contrapunto por el camino, no en un bloque antes del cierre: ahí es donde el lector la piensa. Si el borrador tiene una persona que la sostiene (5.8), que la plantee ella.

Las objeciones son las más fuertes que plantearía un lector en desacuerdo, no las más fáciles de contestar. Un texto que solo responde a objeciones débiles se lee como un hombre de paja, y quien discrepa deja de leer en la primera que falta. Donde el borrador concede un punto, se concede claro, no en una subordinada: una concesión le cuesta al argumento menos que la confianza del lector. Si el borrador solo responde a objeciones débiles, se le pregunta al autor (`/editorial`).

### 5.3 La duda

Se dice una vez, donde está, con su motivo. No se reparte por todo el texto como precaución.

*(ficticio)*

- **Mal:** Quizás, en cierto modo, la conversación podría estar fallando, posiblemente por su estructura.
- **Aceptable:** Probablemente la conversación falla por su estructura, aunque podría haber otras causas.
- **Bien:** La conversación falla por su estructura. De lo que no estoy seguro es de cuánto pesa el tema: quizá con la inmigración falla más que con otros asuntos, y no tengo datos para saberlo.

Lo mismo vale para el "creo". La certeza es fondo (`/article`, Fidelity): el lector tiene que poder saber, de cada afirmación, cuán seguro está el autor. Pero un artículo no se sostiene sobre "creo": se sostiene sobre el caso que hace. Por eso:

- El "creo" del borrador se traduce sobre todo en la forma del argumento: lo que se razona ("si esto pasa, aquello se sigue"), lo que se apuesta ("mi apuesta es que..."), lo que se pregunta y queda abierto. Lo que el lector debe ver es por qué, no cuánta fe tiene el autor. "Creo" aparece como mucho dos veces por artículo, donde lo que cuenta es el juicio del propio autor. Las formas se varían: "mi apuesta" o "mi hipótesis" repetidas son la misma monotonía con otras palabras (`tics.md`).
- Una marca que abre un párrafo cubre ese párrafo, nada más. Una marca dentro de una frase cubre solo esa frase.
- Una afirmación con otra certeza dentro del párrafo lleva su propia marca ("los datos apuntan", "no lo sé").
- Los datos llevan la certeza en la fuente y el verbo ("la encuesta encontró", "sugieren").
- Una afirmación que en el borrador solo tiene detrás la creencia del autor no está lista: hay que pedir al autor el caso (un dato, un ejemplo, un razonamiento) antes de escribirla. Escribirla como hecho para ganar ritmo falla la fidelidad.

- **Mal:** Creo que cada uno responde a una pregunta distinta. Creo que conceder un punto se lee como cambiar de bando. Creo que así la conversación no puede funcionar.
  *(Correcto, y monótono: pide fe en lugar de dar razones.)*
- **Mal:** Cada uno responde a una pregunta distinta. Conceder un punto se lee como cambiar de bando. Así la conversación no puede funcionar.
  *(Pierde la certeza del borrador: falla la fidelidad.)*
- **Bien:** Mi hipótesis es que cada uno responde a una pregunta distinta, y lo que se sigue de ella es incómodo: si conceder un punto se lee como cambiar de bando, nadie concede ninguno, y la conversación no puede funcionar.

### 5.4 Ironía

Solo si señala una contradicción. Se dirige contra posiciones, sistemas y relatos, nunca contra personas. Es coherente con la lente del repo: si el comportamiento sale del contexto, no hay villano del que burlarse.

*(ficticio)*

- **Mal:** El ministro, con su habitual brillantez, volvió a confundir déficit y deuda.
  *(Contra una persona.)*
- **Aceptable:** El ministro confundió déficit y deuda.
  *(Sin ironía: correcto.)*
- **Bien:** En una tertulia, quien dice "no lo sé" pierde el turno y quien lo sabe todo lo conserva. Al cabo de una temporada, la mesa está llena de expertos en todo.

### 5.5 Nombrar

Cuando un patrón se repite y no tiene nombre, se le pone uno. Se define una vez, se usa igual en todo el texto, y como mucho uno por artículo. Un buen nombre puede pasar a ser nota de concepto. Si el patrón ya tiene nombre, se usa ese.

- **Mal:** Llamaremos a esto el "síndrome de la burbuja cognitiva asimétrica".
  *(Tecnicismo inventado, largo, que no se entiende sin la definición.)*
- **Aceptable:** Es lo que se conoce como falsa polarización.
  *(Usa el término, pero no lo define.)*
- **Bien:** Esto tiene nombre: falsa polarización, la creencia de que el otro bando es más extremo de lo que es.
  *(De* Por qué no podemos hablar de política.*)*
- **Bien (acuñado):** Llamémoslo el coste de conceder: lo que pierde en público quien da la razón al otro en un punto.

Una etiqueta no es un nombre: es un sintagma corto que el texto usa para algo concreto sin haberlo acuñado (*las ganancias*, *el cambio*, *la brecha*). Las etiquetas se desplazan. Repetida de sección en sección, una etiqueta pierde lo que significaba, o pasa a significar otra cosa, y el lector no lo nota. Por eso:

- La primera vez es concreta: de quién, de qué, desde cuándo.
- Tras un intertítulo o varios párrafos, se vuelve a decir en concreto.
- Si cambia aquello a lo que se refiere, cambian las palabras.

La prueba: sustituir cada aparición por la primera definición concreta de la etiqueta. Si la frase se vuelve falsa o ambigua, la etiqueta se ha desplazado. Si el desplazamiento viene del borrador, es fondo: se le pregunta al autor a cuál se refiere (`/editorial`).

*(ficticio)*

- **Mal:** *(Sección 1)* Desde 1990, el ahorro de la automatización fue para los accionistas. *(Sección 3)* Hay que repartir el ahorro en forma de tiempo libre.
  *(El ahorro de la sección 3 es futuro y de otra tecnología: una etiqueta, dos cosas.)*
- **Aceptable:** *(Sección 3)* Hay que repartir en tiempo libre el ahorro de la próxima automatización.
  *(Correcto, pero sigue siendo "el ahorro" en los dos sitios.)*
- **Bien:** *(Sección 1)* Desde 1990, lo que la automatización ahorró en costes laborales fue para los accionistas. *(Sección 3)* Lo que ahorre la próxima podría ir a los trabajadores, en forma de tiempo.

### 5.6 El lector

Se le dan las pruebas y se le deja llegar. No se le dice qué sentir.

- **Mal:** Este dato, sin duda escandaloso, debería hacernos reflexionar a todos.
- **Aceptable:** Es un dato llamativo: el error crece con la exposición a las noticias.
- **Bien:** El error es de 8 puntos entre quienes apenas siguen las noticias. Entre quienes las siguen casi siempre, de 28.

### 5.7 El otro bando

Antes de criticar una posición se expone en términos que aceptaría quien la defiende (el test de Turing ideológico). Vale también para el tono: se describe al otro como él se describiría.

- **Mal:** Los que quieren cerrar fronteras tienen miedo a lo diferente.
- **Aceptable:** Quienes defienden más control de fronteras se preocupan por la seguridad y los servicios públicos.
- **Bien:** El 60% de los encuestados quiere a la vez más control de fronteras y más vías legales de entrada. La posición mayoritaria no es abrir ni cerrar: es decidir cómo se entra.

### 5.8 Personas, lugares y referencias

Un argumento se sigue mejor a través de un caso: una persona, en un lugar, haciendo algo. Se usan las escenas, los casos y las voces del borrador donde llevan un argumento, no solo en la apertura: el caso de una persona en lugar de una objeción en abstracto, un lugar con nombre en lugar de "en algunos países". El lector juzga además el texto con las referencias que ya tiene (un libro, un caso, un episodio de la historia de su país); si el borrador trae una, se pone donde toca el argumento.

Todo sale del borrador (`/article`, Fidelity). Una escena, una persona, una cita o una referencia que el borrador no tiene es inventada, por viva que sea. Si el borrador no tiene ninguna, se le pide al autor; no se pone una. Lo hipotético se admite solo presentado como tal ("imagina que..."). La referencia es del borrador, así que va en las dos versiones; si el lector de esta versión no la conoce, se explica en un inciso.

*(ficticio)*

- **Mal:** María, camarera en Sevilla, cobra menos cada año por culpa de la inmigración.
  *(No está en el borrador: inventada.)*
- **Aceptable:** Hay quien sostiene que la inmigración baja los salarios.
  *(Una objeción que nadie del texto sostiene.)*
- **Bien:** Un amigo tiene un bar. Paga a sus camareros menos que hace cinco años, y le echa la culpa a la inmigración.
  *(El caso del borrador plantea la objeción.)*

Un caso representa algo mayor. Se va de uno a otro: de la persona al sistema que la explica, y vuelta, para que el lector vea el mecanismo actuando sobre alguien. Es la lente del repo en forma de relato: el caso muestra el comportamiento y el sistema lo explica. Un caso sin sistema es una anécdota; un sistema sin caso es un informe.

*(ficticio)*

- **Mal:** Mi amigo culpa a la inmigración de lo que cobran sus camareros. Se equivoca, y los datos lo demuestran.
  *(Juzga a la persona; no hay sistema.)*
- **Aceptable:** Mi amigo culpa a la inmigración de lo que cobran sus camareros. Los estudios sobre el efecto de la inmigración en los salarios no se ponen de acuerdo.
  *(Caso y sistema uno al lado del otro, sin conectar.)*
- **Bien:** Mi amigo paga a sus camareros menos que hace cinco años, y le echa la culpa a la inmigración. Desde detrás de la barra es el cambio que se ve: caras nuevas pidiendo trabajo. Lo que desde ahí no se ve es qué más cambió en esos cinco años.

### 5.9 A qué se aspira

Casi toda esta guía dice qué evitar. Evitarlo todo da una prosa aceptable que nadie recuerda. Lo que hace volver a un lector es una voz, y se hace con cosas que la guía permite y el borrador tiene:

- **Lo que se juega el autor.** Por qué le importa el tema, si el borrador lo dice. El lector se fía más de un argumento cuando ve lo que le cuesta a quien lo hace.
- **Conceder contra uno mismo.** La contradicción propia (sección 2) y la objeción que tiene razón (5.2).
- **La precisión como filo.** La palabra exacta, la cifra exacta, el mecanismo dicho en seco (5.4). El filo sale de la precisión, no de los adjetivos.
- **Un giro.** Al menos un momento en que el texto va adonde el lector no esperaba: lo nuevo del borrador, puesto donde el lector lo nota.

## 6. Ritmo

### 6.1 Alternar frases cortas y largas

La larga desarrolla, matiza, acumula. La corta remata o cambia de dirección. Tres frases seguidas de la misma longitud son una señal de alarma.

- **Mal (todo largo):** La inmigración no es una sola pregunta sino varias, que incluyen cuestiones empíricas como los efectos sobre los salarios y cuestiones de valores como lo que debemos a quien llega, y cada persona tiende a responder a una distinta, por lo que la conversación se vuelve imposible.
- **Mal (telegrama):** La inmigración no es una pregunta. Son varias. Hay empíricas. Hay de valores. Cada uno responde a una. Nadie se entiende.
- **Aceptable:** La inmigración no es una pregunta sino varias: empíricas (efectos sobre salarios, cuentas públicas, delincuencia) y de valores (qué le debemos a quien llega, qué le pedimos). Cada uno responde a una distinta, así que nadie responde a lo mismo.
- **Bien:** La inmigración no es una pregunta sino varias. Unas son empíricas: qué pasa con los salarios, con las cuentas públicas, con la delincuencia. Otras son de valores: qué le debemos a quien llega y qué le pedimos. Cada uno contesta a una distinta. Nadie contesta a lo mismo.

La longitud es una parte del ritmo. Las otras: una pregunta que se deja al lector (`devices.md`), una línea irónica (5.4), una frase que se vuelve contra la anterior. Un artículo de afirmaciones cortas e iguales es el telegrama a lo largo de todo el texto: se lee como un informe.

### 6.2 El peso al final

Lo importante va al final de la frase, que es donde se queda el oído. Un inciso al final la apaga.

- **Mal:** Hay que decir que, en realidad, la conversación pública sobre política, tal y como está montada hoy, no es ni efectiva ni viable.
- **Aceptable:** La conversación pública sobre política no es efectiva ni viable tal y como está montada hoy.
  *(Termina en el inciso, no en la idea.)*
- **Bien:** Tal y como está montada hoy, la conversación pública sobre política no es efectiva. Ni siquiera es viable.

### 6.3 Párrafos

Longitud variable. Un párrafo de una sola frase es un golpe: uno o dos por artículo como mucho. Un párrafo trata una idea. Si trata dos, se parte. Si la idea necesita una página, el problema es la idea.

### 6.4 Puntuación

- **Dos puntos** para anunciar lo que explica o concreta lo anterior.
- **Punto y coma** para contraponer dos mitades que pesan lo mismo.
- **Raya** para un inciso que interrumpe. Una pareja por párrafo como mucho.
- **Paréntesis** para lo que se puede saltar.
- **Punto** en caso de duda.

- **Mal:** Una afirmación cuesta segundos, rebatirla cuesta minutos, conceder un punto se interpreta como cambiar de bando, nadie concede.
- **Aceptable:** Una afirmación cuesta segundos y rebatirla cuesta minutos. Además, conceder un punto se interpreta como cambiar de bando.
- **Bien:** Una afirmación cuesta segundos; rebatirla con cuidado, minutos. Y conceder un punto se lee como cambiar de bando.

### 6.5 En voz alta

Todo artículo se lee en voz alta antes de publicarse. Si hay que tomar aire a mitad de frase, sobra una subordinada. Si suena a telegrama, falta una. Si una palabra se repite a dos líneas de distancia sin intención, se cambia la frase, no la palabra por un sinónimo forzado.

## 7. Recursos

Las figuras retóricas (asíndeton, paradoja, quiasmo, antítesis...) y la metáfora son herramientas con una función. La prueba de cada una es quitarla: si la frase pierde información o fuerza argumental, se queda; si solo pierde adorno, se va.

Dos reglas que no se olvidan nunca:

- **"No es X, es Y"** con un X que nadie había dicho es el tic más reconocible de la redacción automática. La antítesis solo vale si el lector de verdad cree X.
- **Metáfora**: solo la funcional, la que transporta un mecanismo que lo literal no transmite igual de rápido. Ante la duda, la versión literal.

El catálogo, con ejemplos en tres grados, está en `devices.md`.

## 8. Datos y citas

### 8.1 Cada cifra con su comparación

- **Mal:** Los votantes exageran muchísimo el extremismo del otro bando.
- **Aceptable:** Los votantes creen que el 55% del otro partido tiene opiniones extremas.
- **Bien:** Creen que es el 55%. La cifra real ronda el 30%.

Una cifra por idea. Un párrafo que amontona cuatro porcentajes se lee como una tabla, y el lector no retiene ninguno. Se abre con la que golpea y las demás van cada una donde el argumento las necesita. Toda cifra del borrador sigue en el artículo (`/article`, paridad); si son demasiadas, se le pide al autor que quite alguna del borrador.

- **Mal:** El 60% quiere más control de fronteras y más vías legales, el 90% quiere más medios contra la trata y el 39% apoya deportar a los irregulares que trabajan, frente a más de la mitad que lo rechaza.
- **Bien:** El 60% quiere a la vez más control de fronteras y más vías legales de entrada. *(El 90% y el 39% vienen después, cada uno donde está su argumento.)*

Cuando lo que importa es la comparación misma (varios grupos en una medida, una medida en el tiempo), un gráfico o una tabla corta lo dice mejor que un párrafo. El texto dice entonces, en una frase, qué debe ver el lector en él, y la figura lleva el resto. Los datos del gráfico salen del borrador como cualquier otra cifra, con su fuente.

### 8.2 Sin adverbios que opinen sobre la cifra

Ni "solo", ni "nada menos que", ni "apenas" aplicado a un número. La cifra se pone al lado de la que le da sentido y el lector juzga.

- **Mal:** Solo un 39% apoya deportar a los irregulares que trabajan.
- **Mal:** Nada menos que un 39% apoya deportar a los irregulares que trabajan.
- **Aceptable:** El 39% apoya deportar a los irregulares que trabajan.
- **Bien:** El 39% apoya deportar a los irregulares que trabajan; más de la mitad lo rechaza.

### 8.3 La base del porcentaje

Un porcentaje de cambio sin la cifra de partida engaña. *(ficticio)*

- **Mal:** Los delitos de este tipo han aumentado un 50%.
- **Aceptable:** Los delitos de este tipo han aumentado un 50% en un año.
- **Bien:** Los delitos de este tipo pasaron de 2 a 3 en un año: un aumento del 50% sobre una base muy pequeña.

### 8.4 Correlación no es causa

- **Mal:** Ver las noticias te hace odiar al otro bando.
- **Aceptable:** Seguir las noticias está asociado a una imagen más errónea del otro bando.
- **Bien:** Quien más sigue las noticias más se equivoca sobre el otro bando. Los datos no dicen si las noticias causan el error o si quien ya lo tiene las sigue más.

### 8.5 Redondeos

Se redondea hacia lo que dice el dato, nunca hacia lo que conviene. "Casi el 30%" es fiel a un 29%; "un tercio" no lo es.

### 8.6 La fuente en el texto

En el cuerpo se dice quién hizo el trabajo y qué es, en un inciso, como se presentaría en una conversación: el lector pesa un hallazgo por quién lo encontró. Sin "et al." en el cuerpo; se nombra al autor principal o a la institución. La referencia completa va en la sección de fuentes. El inciso sale del borrador (el autor lo toma de la nota de fuente o de `PUBLISHERS.md`, nunca de memoria) y describe, no elogia ("un prestigioso economista").

- **Mal:** Según un estudio, ... / Según Yudkin et al. (2019), ...
- **Aceptable:** Según el *Atlas de la polarización en España* (More in Common, 2025), ...
- **Bien:** More in Common, una organización cuya misión es reducir la polarización, preguntó a los votantes del PSOE y del PP dónde sitúan al otro partido.

### 8.7 Citas

Literales, con fuente y enlace. Si se resume, se dice que es un resumen. Nunca una cita célebre sin fuente primaria: muchas son apócrifas. Ninguna cita abre un artículo.

### 8.8 Hecho y valor

El lector tiene que saber si lee una afirmación empírica o un juicio de valor.

- **Mal:** La inmigración es buena para la economía y por eso hay que abrir fronteras. *(ficticio)*
- **Aceptable:** Los datos sobre el efecto económico son discutidos. Además, hay quien piensa que hay que abrir fronteras.
- **Bien:** Hay dos preguntas. Una es empírica: qué efecto tiene la inmigración sobre los salarios y las cuentas públicas. La otra es de valores: qué le debemos a quien llega. Que la primera tenga una respuesta no resuelve la segunda.

## 9. Transiciones

La mejor transición es que el final de un párrafo plantee lo que el siguiente responde. Los conectores en cadena ("además", "por otro lado", "asimismo", "por último") delatan una lista disfrazada de argumento.

- **Mal:** Por otro lado, hay que considerar el tiempo. Asimismo, está el problema del bando. Además, ...
- **Aceptable:** Hay otro problema: el tiempo.
- **Bien:** ...Cada uno responde a una distinta, así que nadie responde a lo mismo.
  La única salida es separar las preguntas y acordarlas de una en una.
  *(De* Por qué no podemos hablar de política*: el problema pide la salida; no hace falta conector.)*

## 10. Cierres

El cierre es la consecuencia más fuerte del argumento, lo que queda abierto, o la vuelta al detalle o la escena del principio. No resume. No termina en una frase redonda pensada para ser citada. No le dice al lector qué hacer.

- **Mal:** En definitiva, la polarización es un problema complejo que requiere el esfuerzo de todos.
- **Mal:** Porque, al final, escuchar es el primer paso para entender.
  *(Aforismo de cierre: suena bien y no dice nada que no estuviera ya.)*
- **Aceptable:** Por tanto, la conversación pública empeora la imagen que tenemos del otro.
  *(Resume.)*
- **Bien:** Si nadie elige cómo piensa, no hay con quién enfadarse, y quizá ese sea el primer paso para escuchar.
  *(Cierre de* Por qué no podemos hablar de política*: saca una consecuencia de la tesis, con su grado de certeza.)*
- **Bien (vuelta al detalle):** *(ficticio)* Al día siguiente, la portavoz volvió a comparecer. Dijo "relato" cuatro veces.

## 11. Comprobación antes de publicar

- [ ] Hay un borrador y el artículo no añade nada que no esté en él: ni afirmaciones, ni datos, ni escenas, ni grado de certeza.
- [ ] El ángulo de entrada está en las dos primeras frases.
- [ ] El título es una afirmación o una pregunta concreta; los intertítulos invitan a seguir, ni etiquetas ni la tesis de la sección.
- [ ] Cada cifra tiene fuente y comparación, sin adverbios que opinen.
- [ ] Empírico y valorativo están separados.
- [ ] Ninguna abstracción actúa sin que se diga quién actúa a través de ella (`lexicon.md`, "Verbos y sujetos concretos").
- [ ] Cada etiqueta recurrente se refiere siempre a lo mismo, y se vuelve a decir en concreto tras cada intertítulo (5.5).
- [ ] El otro bando está descrito como él se describiría.
- [ ] Leído en voz alta: el ritmo alterna y ninguna frase obliga a tomar aire.
- [ ] La certeza de cada afirmación se puede recuperar, sin marcas repetidas por rutina (5.3).
- [ ] Al llegar al tercer párrafo, el lector sabe la tesis y por qué le importa (4).
- [ ] La entradilla dice qué defiende el texto y por qué leerlo (3).
- [ ] Los casos del borrador llevan argumentos y se conectan con el sistema que hay detrás; las objeciones son las más fuertes y están junto a lo que atacan (5.2, 5.8).
- [ ] "Creo" como mucho dos veces; la certeza va en formas variadas (5.3).
- [ ] Cada figura pasa la prueba de quitarla. Como mucho una metáfora, y funcional.
- [ ] Ningún tic de `tics.md` ni error de `lexicon.md`.
- [ ] Números, comillas y formato según `conventions.md`.
- [ ] El cierre no resume, no termina en aforismo y no dice al lector qué hacer.
