# Memoria del proyecto Olivia antes de mejorar la fase 2

## 1. Proposito de este archivo

Este documento existe para conservar el contexto completo del proyecto sin depender de una conversacion larga anterior.
La idea es que podamos abrir un bloque nuevo de trabajo, leer este archivo y retomar con criterio, sin volver a discutir desde cero lo que ya fue definido, construido o insinuado por el material actual.

Tambien sirve como punto de control antes de meternos a mejorar la fase 2 de estructura.
La premisa correcta no es "empezar a refactorizar por ansiedad", sino entender con precision:

- que proyecto estamos haciendo realmente
- que reglas no se pueden romper
- que ya esta construido y funcionando
- que decisiones creativas ya quedaron fijadas
- que partes son v1, que partes son v2 y que partes quedaron mezcladas
- que deuda tecnica conviene resolver antes de seguir creciendo

## 2. Snapshot ejecutivo

- Proyecto: videojuego 2D local para PC protagonizado por Olivia.
- Stack: HTML, CSS y JavaScript puro.
- Resolucion fija obligatoria: 1280 x 720.
- No responsive.
- No mobile.
- Estetica: colorida, luminosa, amable, retro 32 bits.
- Regla visual innegociable: no usar negro como fondo principal.
- Estado real actual: existe una base jugable completa con portada, seleccion de partida, guardado por slots, 3 etapas, HUD, pausa, final y personaje integrado.
- Estado del workspace: conviven una version anterior (`index.html`, `styles.css`, `script.js`) y una version evolucionada (`index_v2.html`, `styles_v2.css`, `script_v2.js`).
- Estado de assets: hay arte suficiente para personaje, retratos, fondos de portada, fondos de slot, 3 fondos de etapa y 4 enemigos.
- Estado estructural: funcional, pero todavia mezclado y no consolidado como arquitectura limpia de produccion.
- Riesgo principal antes de fase 2 mejorada: crecer sobre una base que ya funciona, pero que todavia arrastra duplicacion, naming irregular, carpetas a medio normalizar y documentos con encoding roto.

## 3. Reglas maestras del proyecto

Estas reglas aparecen repetidas y consistentes en los archivos de direccion del proyecto:

- Solo PC.
- Solo uso local y personal.
- Solo HTML, CSS y JS puro.
- Resolucion fija 1280 x 720.
- No responsive.
- No adaptar a celular ni tablet.
- El usuario es el director creativo.
- La estetica debe sentirse viva, diurna, alegre y clara.
- Fondo negro prohibido como identidad principal.
- Olivia debe leerse bien sobre el fondo.
- El desarrollo debe avanzar por versiones para no perder una base estable.
- Hay que priorizar claridad, jugabilidad y orden antes que complejidad tecnica innecesaria.

## 4. Documentos que ya definen el proyecto

Hoy existen al menos cinco documentos de direccion conceptual:

- `SKILL DIRECTOR TECNICO Y ARTISTICO.md`
- `FASE 1 DEFINICION DEL JUEGO.md`
- `FASE 2 ESTRUCTURA.MD`
- `FASE 3 PERSONAJE.MD`
- `FASE 4 GAMEPLAY.MD`

Lo importante no es solo que existan, sino que muestran una metodologia clara:

- fase 1 para definir el juego antes de programar
- fase 2 para construir la base estructural
- fase 3 para integrar a Olivia como personaje real
- fase 4 para volver la experiencia jugable

Observacion importante:

- estos documentos hoy se leen con problemas de encoding en consola, lo que sugiere un tema de codificacion de texto que conviene arreglar despues
- aun asi, el contenido semantico es claro y coherente entre si

## 5. Lo que ya se decidio a nivel de vision

Aunque parte de la vision esta distribuida entre docs y codigo, la foto consolidada del proyecto hoy es esta:

- Olivia es la protagonista jugable.
- El juego apunta a una experiencia amable, luminosa y con energia infantil.
- La estructura general ya no es una sola escena de prueba: es una mini aventura de 3 etapas.
- El flujo actual tiene inicio, seleccion de slot, introduccion por etapa, gameplay por nivel, pantallas de cierre de etapa, final y pausa.
- La progresion ya no es abstracta: la partida avanza de etapa 1 a etapa 3 con guardado local.
- El proyecto esta pensado como base ampliable por versiones, no como demo descartable.

## 6. Estado actual del workspace

### 6.1. Archivos principales visibles en raiz

- `index.html`
- `styles.css`
- `script.js`
- `index_v2.html`
- `styles_v2.css`
- `script_v2.js`
- `etapas.txt`
- documentos de fase
- imagenes fuente y carpetas de assets

### 6.2. Carpetas visibles

- `assets/`
- `enemys/`
- `etapas/`
- `olivia personaje/`

### 6.3. Situacion importante de versionado

No hay repositorio git en esta carpeta al momento de esta memoria.
Eso significa:

- no hay historial formal de commits
- la nocion de version hoy vive en nombres de archivo y contenido
- `v1` y `v2` coexisten como archivos paralelos, no como ramas ni releases

## 7. Assets realmente disponibles

### 7.1. Assets del personaje

En `assets/player/` ya existen estos estados o poses:

- front
- left
- right
- run-left
- run-right
- jump-left
- jump-right
- jump-front
- punch-left
- punch-right
- magic-left
- magic-right
- block-left
- block-right
- duck-left
- duck-right
- kick-left
- kick-right
- slide-left
- slide-right
- celebration-front
- happy-front
- back

Conclusion:

- Olivia ya no depende de una sola pose
- la v2 ya aprovecha mucho mas material que la v1
- el personaje tiene suficiente base visual para una fase estructural seria

### 7.2. Retratos y pantallas

En `assets/portraits/` existen:

- `escorzo-left.png`
- `escorzo-right.png`

En `assets/bg/` existen:

- `title-screen.png`
- `slot-screen.png`

### 7.3. Etapas y enemigos

Todavia conviven assets fuera de `assets/`:

- `etapas/etapa 01.png`
- `etapas/etapa 02.png`
- `etapas/etapa 03.png`
- `enemys/enemy 01.png`
- `enemys/enemy 02.png`
- `enemys/enemy 03.png`
- `enemys/enemy 04.png`

### 7.4. Carpetas preparadas pero vacias o casi vacias

Dentro de `assets/` tambien existen:

- `assets/audio/`
- `assets/objects/`
- `assets/ui/`

Hoy:

- `assets/ui/` solo contiene `palette-reference.png`
- `assets/audio/` no tiene contenido util activo
- `assets/objects/` no esta siendo usada por el runtime actual

## 8. Papel de `etapas.txt`

El archivo `etapas.txt` conserva una parte importante del tono artistico de las tres etapas:

- etapa 1 como Bosque Magico de Olivia
- etapa 2 como Cumbres de Cristal
- etapa 3 como Reino de las Nubes

Tambien fija para cada una:

- paleta
- sensacion
- elementos decorativos deseados
- resolucion 1280 x 720

Esto es importante porque `script_v2.js` ya esta alineado con esa direccion:

- etapa 1 usa Bosque Magico
- etapa 2 usa Cumbres de Cristal
- etapa 3 usa Reino de las Nubes

O sea, no es solo una idea suelta: ya hay correspondencia entre texto de vision y nombres del juego actual.

## 9. Lo que fue la v1

La v1 no es humo ni un boceto vacio. Tiene una base fuerte y claramente jugable.

### 9.1. Flujo de la v1

La v1 ya implementa:

- pantalla de carga
- portada
- seleccion de slot
- intros por etapa
- 3 niveles
- pantalla de etapa superada
- final
- pausa
- guardado manual desde pausa

### 9.2. Controles de la v1

Segun `script.js`, la v1 tenia:

- mover: flechas o A/D
- saltar: espacio
- golpe: J
- magia: K
- confirmar: Enter
- pausa: Escape

### 9.3. Gameplay de la v1

- etapa 1: tutorial de movimiento, salto, golpe y magia
- etapa 2: recoleccion de 10 estrellas con cajas rompibles y trampas suaves
- etapa 3: combate basico contra 3 enemigos y activacion de 2 runas

### 9.4. Persistencia de la v1

- `saveKey`: `olivia-v1-save-slots`
- `saveVersion`: `1`

### 9.5. Rasgo estructural de la v1

La v1 ya mezclaba bastante logica en un solo archivo JS grande, pero aun asi resolvia:

- estado del juego
- escenas
- input
- niveles
- render en canvas
- HUD
- save slots

## 10. Lo que cambia en la v2

La v2 no es un simple rename. Introduce cambios concretos de estructura de producto y de gameplay.

### 10.1. Cambios de identidad de la v2

- `index_v2.html`, `styles_v2.css` y `script_v2.js` se presentan explicitamente como v2.
- la portada ya dice que la base queda separada como v2
- el texto de la v2 habla de resolucion estatica, fondos por etapa, cuatro enemigos pixel art y menu de partida desplegable

### 10.2. Cambios de guardado

La v2 usa:

- `saveKey`: `olivia-v2-save-slots`
- `saveVersion`: `2`

Esto es importante porque evita mezclar automaticamente los datos de v1 y v2.

### 10.3. Cambios de controles

La v2 deja de usar el set simple de v1 y pasa a este esquema:

- mover: flechas
- saltar: espacio
- golpe: Q o F
- magia: W
- bloquear: E
- kick: A
- duck: S
- slide: D
- confirmar: Enter
- pausa: Escape

Esto implica una decision clara:

- el personaje ya no es solo movimiento + golpe + magia
- la lectura jugable migra a un set mas amplio de acciones

### 10.4. Cambios de menu de slots

En v1:

- se mostraban directamente los 5 slots

En v2:

- primero se elige "Nuevo juego" o "Continuar juego"
- solo despues se despliegan los slots
- el submenu evita mostrar los cinco slots de inmediato
- hay una vista para sobrescribir y otra para continuar
- el progreso en continuar se muestra con barra porcentual

Esto ya es una mejora de UX, no solo cosmetica.

### 10.5. Cambios de resolucion visual del shell

En `styles.css` de v1 existia `--shell-scale` y el contenedor se escalaba con `transform: scale(...)`.
En `styles_v2.css` eso cambia a una postura mas dura:

- `--game-width` y `--game-height` fijos
- ancho y alto minimos y maximos bloqueados a 1280 x 720
- la propia UI de v2 declara que no escala con el navegador

Esta diferencia es clave para la futura mejora de fase 2.

### 10.6. Cambios de gameplay en v2

- etapa 1 pasa de tutorial basico a tutorial mas completo
- etapa 1 ahora exige 8 tutoriales basicos segun el texto actual, aunque el detalle real incluye move left, move right, jump, attack, magic, kick, duck y slide
- etapa 2 cambia estrellas por cristales
- etapa 3 pasa de 3 enemigos a 4 enemigos
- etapa 3 ahora usa las 4 variantes de enemigos pixel art
- aparecen bloque, kick, duck y slide como parte real del sistema del jugador

## 11. Implementacion real actual en `script_v2.js`

La v2 contiene un sistema bastante completo. No conviene subestimarlo.

### 11.1. Escenas y flujo general

Existen estas escenas:

- `loading`
- `title`
- `slotSelect`
- `levelIntro`
- `level1`
- `level2`
- `level3`
- `stageClear`
- `finale`
- `pauseMenu`

El flujo actual funciona como columna vertebral del juego.

### 11.2. Estado global

`runState` mantiene al menos:

- escena actual
- escena jugable anterior
- slot activo
- lista de slots
- etapa actual
- definicion de nivel actual
- jugador actual
- particulas
- proyectiles
- floating texts
- dialogos overlay
- modo de menu de slots
- datos de fin de etapa
- datos de final
- banner actual
- tiempo acumulado

O sea:

- ya existe un "mini motor" propio
- todavia no modularizado, pero claramente presente

### 11.3. Sistema de assets

La v2 ya usa un `ImageManifest` con referencias para:

- pantallas de fondo
- retratos
- estados del personaje
- fondos de las 3 etapas
- 4 enemigos

Tambien existe `AnimationManifest` con clips por estado.
No son animaciones frame-by-frame reales de multiples cuadros, pero si una definicion ordenada de:

- imagen
- tamaño del frame
- altura objetivo
- offsets

Eso ya es una abstraccion util.

### 11.4. Sistema del jugador

`createPlayer()` ya define:

- posicion
- tamaño fisico
- velocidad horizontal y vertical
- direccion
- estado en suelo
- timers de ataque, kick y slide
- cooldown de magia
- invulnerabilidad
- bounce de recoleccion
- bounce de aterrizaje
- ducking
- blocking
- flags tutoriales
- corazones
- ultima posicion segura

Esto significa que Olivia ya esta integrada como personaje funcional, no como ilustracion.

### 11.5. Reglas de los niveles

Nivel 1:

- biome: meadow
- fondo: `stage01`
- objetivo: tutorial completo y luego meta final
- sin trampas
- sin enemigos
- sin pickups

Nivel 2:

- biome: waterfall
- fondo: `stage02`
- objetivo: recolectar 10 cristales
- plataformas
- trampas
- breakables
- pickups iniciales y pickups ocultos en rompibles

Nivel 3:

- biome: magic
- fondo: `stage03`
- objetivo: derrotar 4 enemigos y activar 2 runas
- plataformas
- 4 enemigos con sprite real
- activadores de runas

### 11.6. Sistemas de gameplay ya presentes

La v2 ya implementa:

- input por teclado
- gravedad
- movimiento lateral
- salto
- deteccion de suelo y plataformas
- colisiones horizontales y verticales
- golpe cuerpo a cuerpo
- kick
- slide
- bloqueo
- magia con proyectiles
- daño a rompibles
- pickups
- enemigos con patrulla
- daño al jugador
- corazones
- reinicio de etapa al perder
- meta de nivel
- reglas de avance por etapa
- HUD con etapa, objetivo, corazones y cooldown de magia
- banner contextual
- particulas
- floating texts
- pausa
- guardado manual

### 11.7. Render

El render actual mezcla:

- canvas para mundo y gameplay
- DOM para HUD y overlays

Esto no esta mal. De hecho, es una decision sensata para esta escala del proyecto.

## 12. Diferencias conceptuales entre la fase pensada y la fase real

La teoria original del proyecto decia:

- primero fase 1
- luego fase 2
- luego personaje
- luego gameplay

La practica actual muestra que ya se atravesaron parcialmente todas esas fases:

- la estructura base existe
- Olivia ya esta integrada
- el gameplay ya esta montado

Por lo tanto, la "mejora de fase 2" que viene ahora no deberia entenderse como "arrancar la fase 2".
En realidad es:

- revisar
- consolidar
- ordenar
- modularizar
- dejar limpia una base que ya soporta personaje y gameplay

En otras palabras:

- no vamos hacia una fase 2 inicial
- vamos hacia una fase 2 revisada y reforzada despues de haber construido mas de la cuenta sobre la base original

## 13. Decisiones que conviene considerar ya fijadas

Si no hay una razon creativa fuerte, esto no deberia reabrirse:

- Olivia es la protagonista jugable.
- El juego es para PC local.
- La resolucion es 1280 x 720 fija.
- El look debe ser luminoso y colorido.
- No se quiere una identidad oscura.
- La estructura de aventura en 3 etapas ya esta instalada.
- El juego ya usa slots de guardado.
- La v2 ya introdujo un submenu de acceso a slots.
- Las tres etapas actuales tienen identidad propia.
- La integracion del personaje ya se apoya en muchos sprites separados.
- Canvas para mundo + DOM para HUD/overlays es una combinacion valida para este proyecto.

## 14. Problemas, incoherencias y deuda tecnica detectada

### 14.1. No hay repo git

Esto debilita:

- trazabilidad
- rollback
- comparacion de cambios
- preservacion formal de hitos

### 14.2. Conviven dos lineas de version en la raiz

Hoy hay dos entradas paralelas:

- v1: `index.html`, `styles.css`, `script.js`
- v2: `index_v2.html`, `styles_v2.css`, `script_v2.js`

Esto sirve para preservar avance, pero tambien genera:

- ambiguedad sobre cual es la entrada oficial
- riesgo de editar la version equivocada
- duplicacion de mantenimiento

### 14.3. Assets solo parcialmente normalizados

Parte del proyecto ya migro a `assets/`, pero no todo.
Todavia quedan rutas activas fuera de esa estructura:

- `./etapas/...`
- `./enemys/...`

Mientras tanto, el personaje y las pantallas ya viven dentro de `assets/`.

### 14.4. Naming irregular

Hay varios nombres mejorables o inconsistentes:

- carpeta `enemys` en vez de `enemies`
- carpeta `olivia personaje` con espacio
- mezcla de espanol e ingles
- mezcla de `stage`, `etapa`, `enemy`, `rune`, `slot`, `Bosque Magico`, etc.

Esto no rompe el juego, pero dificulta la limpieza futura.

### 14.5. Documentacion con encoding roto

Los markdowns de fase y el skill principal se visualizan con caracteres corruptos en consola.
No es un problema de logica, pero si de mantenimiento y lectura.

### 14.6. JS monolitico

`script_v2.js` es funcional, pero concentra demasiado:

- config
- assets
- escenas
- overlays
- estado
- reglas de slot
- reglas de nivel
- input
- fisica
- combate
- recoleccion
- HUD
- render
- helpers

No es un desastre, pero ya sobrepaso el tamaño ideal para seguir agregando cosas sin una mejora estructural.

### 14.7. Carpetas preparadas pero no integradas

`assets/audio` y `assets/objects` sugieren una estructura pensada, pero todavia no real.
Eso indica una arquitectura que empezo a definirse, pero no termino de consolidarse.

## 15. Lo que ya esta suficientemente bien

No todo necesita refactor urgente. Hay varias decisiones que ya son buenas bases:

- la resolucion fija esta clara
- el contenedor visual se siente consistente con la identidad del proyecto
- la separacion canvas + overlays funciona
- el HUD actual ya comunica bien etapa, objetivo, vida y magia
- el sistema de slots tiene una logica entendible
- las 3 etapas ya expresan progresion real
- Olivia tiene buena cobertura de acciones
- la persistencia por version es una buena practica

## 16. Lo que deberiamos analizar antes de entrar a la mejora de fase 2

Esta es la parte mas importante del documento.
Antes de tocar estructura, conviene revisar estos frentes uno por uno:

### 16.1. Cual sera la entrada oficial

Debemos decidir si:

- `index_v2.html` pasa a ser la base oficial del proyecto
- o si se migra su contenido a `index.html`

La fase 2 mejorada no deberia dejar dos entradas "principales" compitiendo.

### 16.2. Como versionar sin perder la seguridad que hoy dan v1 y v2

Hay que conservar el beneficio actual:

- poder volver a una version anterior estable

Pero sin dejar el proyecto ambiguo.
Opciones futuras posibles:

- carpetas por version
- una sola linea principal y snapshots separados
- git real

### 16.3. Como modularizar `script_v2.js`

La modularizacion probable deberia separar como minimo:

- config global
- definiciones de assets
- escenas y overlays
- persistencia de slots
- player
- niveles
- gameplay systems
- render
- utilidades

No necesariamente con sobreingenieria, pero si con limites claros.

### 16.4. Como normalizar assets

Hay que decidir si:

- todo migra a `assets/`
- y bajo que convencion exacta

La estructura natural seria algo como:

- `assets/bg`
- `assets/player`
- `assets/enemies`
- `assets/portraits`
- `assets/ui`
- `assets/objects`
- `assets/audio`

### 16.5. Como unificar naming

Antes de seguir creciendo conviene fijar:

- idioma de nombres internos
- convencion kebab-case o similar
- nombres sin espacios
- pluralizacion coherente

### 16.6. Como manejar el encoding

Conviene convertir los docs relevantes a UTF-8 consistente para que:

- se lean bien
- no se pierda informacion en futuras memorias
- no se rompan copias o resumentes

### 16.7. Que parte del gameplay pertenece a estructura y que parte ya pertenece a contenido

No todo debe refactorizarse al mismo tiempo.
Conviene separar:

- estructura base que debe quedar limpia
- contenido de niveles que puede quedar como datos
- efectos o pulidos que pueden esperar

## 17. Interpretacion correcta del estado del proyecto

La lectura mas honesta hoy es esta:

- el proyecto ya supero la etapa de maqueta vacia
- ya existe una aventura corta funcional
- ya hay una identidad visual consistente
- ya existe progreso entre versiones
- pero la arquitectura quedo mas comprimida de lo ideal

Por eso la siguiente fase no es "hacer mas features".
La siguiente fase deberia ser:

- ordenar sin matar lo que ya funciona
- consolidar v2 como base seria
- preparar el proyecto para crecer con menos friccion

## 18. Recomendacion de enfoque para el siguiente bloque

Si abrimos una nueva conversacion usando esta memoria, el arranque recomendado deberia ser:

1. Confirmar cual archivo sera la base oficial a partir de ahora.
2. Confirmar si la mejora estructural se hara sobre v2 y v1 quedara solo como referencia historica.
3. Listar la estructura objetivo de carpetas y modulos antes de mover archivos.
4. Separar primero arquitectura y naming.
5. Reci en una etapa posterior, agregar nuevas features o mas contenido.

## 19. Resumen final de estado

Olivia ya tiene:

- identidad de juego
- direccion artistica clara
- restricciones tecnicas claras
- una base jugable real
- slots de guardado
- tres etapas
- personaje funcional con varias acciones
- enemigos, pickups, trampas, runas y metas
- una v2 que ya se asume como evolucion seria de la v1

Lo que falta no es "hacer que exista el juego".
Lo que falta es:

- ordenar
- consolidar
- normalizar
- documentar mejor
- dejar la base lista para crecer sin desarmarse

## 20. Nota operativa para retomar despues

Si este archivo se usa como contexto inicial en una conversacion nueva, la frase correcta para continuar seria algo asi:

"Vamos a trabajar sobre la base actual de Olivia, tomando `v2` como referencia principal. Antes de sumar nuevas mecanicas o contenido, queremos revisar y mejorar la fase 2 de estructura, conservando todo lo que ya funciona: resolucion fija 1280x720, flujo de escenas, slots, personaje integrado, tres etapas y estilo visual luminoso."
