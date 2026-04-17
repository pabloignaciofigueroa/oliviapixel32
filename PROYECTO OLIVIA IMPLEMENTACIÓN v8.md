# PROYECTO: OLIVIA — IMPLEMENTACIÓN VERSION `v8`

## ROL
Actúa como desarrollador senior de videojuegos 2D para PC en HTML, CSS y JavaScript puro, con fuerte criterio de dirección de arte, UX infantil, integración de assets pixel art, animación UI, sonido y polish final.

Tu tarea es construir la **versión `v8`** del juego **OLIVIA**, tomando como base la versión funcional anterior (`v7`) y reemplazando/mejorando todos los elementos genéricos por los nuevos assets finales ya existentes en la carpeta matriz del proyecto.

No debes rehacer el juego desde cero si la base ya funciona.
Debes **evolucionar la v7 hacia v8**, conservando todo lo que esté correcto y reemplazando lo que hoy es genérico, pobre o provisional.

---

# OBJETIVO DE `v8`
Esta versión debe transformar el juego desde “muy bueno y funcional” a “casi final / premium / pulido”, integrando:

- nuevos botones reales
- nuevas intros de etapas con botones y fondos correctos
- nueva explosión de enemigos
- nueva bola mágica real
- fuente `Upheaval` para todo el juego
- sonidos de UI, gameplay, combate, magia y cierre
- música de fondo
- animaciones visuales en pantallas no jugables
- reemplazo de elementos genéricos desarrollados previamente
- mejor lectura visual
- mayor coherencia entre assets, UI y feedback

El resultado debe sentirse como una versión avanzada, coherente y lista para seguir escalando.

---

# REGLAS MAESTRAS DEL PROYECTO
Estas reglas siguen siendo obligatorias y no deben romperse:

- juego exclusivo para PC
- HTML + CSS + JS puro
- no responsive
- resolución fija constante:
  - `game width: 1280px`
  - `game height: 720px`
- viewport fijo
- world panorámico lateral ya implementado:
  - altura jugable 720
  - ancho panorámico hasta 5000px cuando la etapa lo requiera
- estética 2D retro tipo 32 bits
- colores vivos, luminosos y amigables
- fondo negro prohibido como base de pantallas
- experiencia pensada para Olivia
- poco texto
- lectura visual inmediata
- protagonismo fuerte del arte
- nada debe sentirse corporativo, gris, sobrio o apagado

---

# REGLA DE VERSIONADO
Debes trabajar sobre una nueva versión limpia:

- `index_v8.html`
- `styles_v8.css`
- `script_v8.js`

O, si la estructura del proyecto ya usa `index.html`, `styles.css`, `script.js`, debes igualmente:
1. duplicar la v7
2. guardar una versión estable
3. producir la nueva como `v8`

No debes destruir la `v7`.
Debe quedar capacidad de retroceso.

---

# REGLA DE SALIDA
Debes devolver:

1. estructura de cambios realizados
2. mapeo de assets usados
3. archivos finales actualizados
4. breve changelog de `v8`
5. observaciones si algún asset no se pudo integrar exactamente

No debes dejar placeholders silenciosos.
Si algo no existe, dilo.
Pero si existe un asset equivalente dentro de las carpetas mostradas, úsalo.

---

# DIRECTRIZ PRINCIPAL DE v8
## ELIMINAR TODO LO GENÉRICO
Debes localizar y reemplazar todos los elementos genéricos desarrollados antes, especialmente:

- botones genéricos
- labels genéricas
- explosión genérica
- proyectil mágico genérico
- pantallas de etapa con componentes provisionales
- fondos o marcos que no usen los assets correctos
- tipografía que no sea la tipografía final del proyecto

La regla es:
**si ya existe un asset final en la carpeta matriz, úsalo y elimina el componente provisional equivalente.**

---

# FUENTE GLOBAL OBLIGATORIA
Usa la fuente **Upheaval** en todo el juego.

## Reglas:
- debe aplicarse de forma global a UI, botones, títulos, HUD y pantallas
- debe cargarse correctamente vía `@font-face`
- si existe `upheavtt` o similar como fuente utilizable, debes mapearla correctamente
- usar fallback razonable solo si falla carga, pero el objetivo es que el juego use Upheaval en todas partes

## Implementación esperada:
- registrar la fuente al inicio del CSS
- asignarla como fuente principal del body y de todos los elementos de UI
- ajustar letter spacing, tamaños, line-height y sombras para que sea legible y bonita

No mezclar varias fuentes innecesarias.
La identidad tipográfica de `v8` debe ser consistente.

---

# ESTRUCTURA DE ASSETS DISPONIBLES
Debes trabajar usando los recursos ya existentes en la carpeta matriz y subcarpetas visibles.

## Carpetas identificadas:
- `assets`
- `enemys`
- `etapas`
- `font`
- `olivia personaje`
- `sonidos`
- botones y recursos en raíz de carpeta matriz
- posibles `versiones antiguas`

---

# ASSETS VISUALES PRINCIPALES DETECTADOS

## RAÍZ / CARPETA MATRIZ
Debes revisar e integrar estos assets visibles:

- `BOTON CORAZONES`
- `BOTON ETAPA`
- `BOTON INSTRUCCIONES`
- `BOTON MAGIA`
- `BOTON MISION`
- `BOTON OLIVIA`
- `BOTON SEGUIR`
- `BOTON START`
- `escorzo celebración final`
- `escorzo left`
- `escorzo right`
- `ICONO CORAZÓN`
- `pantalla personaje`
- `portada dia`

Estos deben reemplazar los equivalentes provisionales si estaban hechos por CSS simple o botones inventados.

---

## CARPETA `enemys`
Assets detectados:

- `enemy 01`
- `enemy 02`
- `enemy 03`
- `enemy 04`
- `explosión enemigo`

Debes usar:
- enemigos visibles según lógica actual del juego
- `explosión enemigo` como nueva explosión oficial al derrotar enemigos

Si antes había una explosión CSS, círculo o burst improvisado, debes sustituirlo.

---

## CARPETA `etapas`
Assets detectados:

- `BOTON INTRO ETAPA 01`
- `BOTON INTRO ETAPA 02`
- `BOTON INTRO ETAPA 03`
- `castillo win final`
- `checkpoint activo`
- `checkpoint inactivo`
- `etapa 01 flower`
- `etapa 01 log`
- `etapa 01`
- `etapa 02 gem`
- `etapa 02 ice large`
- `etapa 02 ice`
- `etapa 02 vase`
- `etapa 02`
- `etapa 03 cloud`
- `etapa 03 door`
- `etapa 03 runa 01`
- `etapa 03 runa 02`
- `etapa 03 runa 03`
- `etapa 03`
- `gema 01`
- `gema 02`
- `gema 03`
- `gema 04`
- `gema 05`
- `gema 06`
- `icepick 01`
- `icepick 02`
- `icepick 03`
- `ICONO ESTRELLA`
- `ICONO MONEDA`
- `PRUEBA SUPERADA`

Todos estos deben quedar correctamente integrados donde corresponda.

---

## CARPETA `olivia personaje`
Assets detectados:

- `back`
- `block left`
- `block right`
- `celebration front`
- `duck left`
- `duck right`
- `front`
- `happy front`
- `jump left`
- `jump right`
- `jump front`
- `kick left`
- `kick right`
- `left`
- `magic ball`
- `magic left`
- `magic right`
- `punch left`
- `punch right`
- `right`
- `run left`
- `run right`
- `slide left`
- `slide right`

Debes usar estos states correctamente para que el personaje ya no dependa de representaciones pobres o incompletas.

---

## CARPETA `sonidos`
Assets detectados:

- `block`
- `button press`
- `collect`
- `damage`
- `game music`
- `kick`
- `level passed`
- `magic sphere`
- `punch`
- `slide`

Debes mapear estos sonidos a acciones reales del juego.

---

# CAMBIOS OBLIGATORIOS DE v8

---

## 1. PORTADA — UPGRADE VISUAL Y SONORO

### Debes:
- usar `portada dia` como fondo oficial de portada
- usar `BOTON START` como botón principal real
- usar `BOTON OLIVIA` donde corresponda si ya existe en el flujo
- eliminar botones o formas CSS genéricas que lo reemplacen
- aplicar fuente Upheaval al logo y elementos UI
- agregar microanimación a portada:
  - leve flotación
  - partículas o sparkle suaves
  - botón START con pulso sutil
- sonido al presionar START usando `button press`
- música de portada o música base usando `game music`

### No debes:
- dejar popup de versión
- dejar etiquetas redundantes
- dejar cajas de texto extensas
- recargar con párrafos

### Resultado esperado:
La portada debe sentirse viva, brillante y totalmente basada en assets reales del proyecto.

---

## 2. PANTALLA DE PERSONAJE / SELECCIÓN / SLOT — REDISEÑO FINAL

### Debes:
- usar `pantalla personaje` como base visual si corresponde
- usar `escorzo left` / `escorzo right` / o la variante que mejor calce con el layout
- Olivia debe estar limpia y libre, sin paneles encima
- toda la UI interactiva debe ordenarse sin taparla
- mantener la versión simplificada de slots (3 slots)
- hacer la lectura visual del slot rápida
- usar la fuente Upheaval
- usar botones reales de la matriz, no botones CSS simples
- integrar hover y sonido `button press` o equivalente al seleccionar slot

### Reglas:
- menos texto
- más foco visual
- estado del slot con barra de avance o indicador limpio
- el personaje nunca debe quedar tapado

---

## 3. INTROS DE ETAPA 1, 2 Y 3 — REEMPLAZO TOTAL DE BOTONES Y LOOK

### Debes:
- usar `BOTON INTRO ETAPA 01`, `BOTON INTRO ETAPA 02`, `BOTON INTRO ETAPA 03`
- cada intro debe usar el fondo real de su etapa:
  - `etapa 01`
  - `etapa 02`
  - `etapa 03`
- el fondo debe entrar con lógica visual de `cover` por altura
- usar muy poco texto
- usar botones reales tipo `BOTON SEGUIR` / `BOTON START` / el que corresponda mejor
- animar la entrada del panel o nombre de etapa
- sonido `button press` al comenzar la etapa

### No usar:
- botones genéricos hechos con CSS
- fondos neutros o genéricos
- títulos con tipografía incorrecta

---

## 4. HUD — REEMPLAZAR CON BOTONES Y RECURSOS FINALES

Debes revisar todo el HUD y reemplazar componentes provisionales por assets finales.

### Integrar donde corresponda:
- `BOTON CORAZONES`
- `BOTON ETAPA`
- `BOTON INSTRUCCIONES`
- `BOTON MAGIA`
- `BOTON MISION`
- `ICONO CORAZÓN`
- `ICONO ESTRELLA`
- `ICONO MONEDA`

### Reglas:
- HUD claro, brillante y ordenado
- no sobrecargar
- usar assets reales, no cajas CSS planas
- mantener legibilidad dentro del viewport 1280x720
- si el HUD ya funciona, solo estilizar y reemplazar visualmente

---

## 5. ENEMIGOS — NUEVA EXPLOSIÓN OFICIAL

### Debes:
- integrar `explosión enemigo` como animación oficial de eliminación
- reemplazar cualquier explosión genérica anterior
- al derrotar enemigo:
  1. reproducir sonido `damage` o el que mejor calce según la lógica
  2. mostrar `explosión enemigo`
  3. remover enemigo tras el tiempo correcto
- mantener timing agradable y legible

### No debes:
- dejar desaparecer enemigos sin feedback
- dejar círculo genérico o destello pobre si ya existe el asset real

---

## 6. MAGIA — NUEVA BOLA MÁGICA REAL

### Problema anterior:
La magia era un círculo morado simple.

### Cambio obligatorio:
Debes sustituir ese recurso por el asset real:
- `magic ball`

### Además:
- usar `magic left` y `magic right` para la animación de casteo
- mantener la dirección correcta según orientación de Olivia
- el proyectil debe viajar con más presencia visual
- si es posible, sumar glow suave, trail sutil o pequeña vibración visual sin romper el pixel art
- reproducir `magic sphere` al lanzar

### Resultado esperado:
La magia ya no debe parecer placeholder.
Debe sentirse como poder real del personaje.

---

## 7. PERSONAJE — MAPEO COMPLETO DE STATES

Debes revisar que Olivia use correctamente los sprites finales según estado y dirección.

### Mapeo esperado:
- idle frente: `front`
- idle izquierda: `left`
- idle derecha: `right`
- back si aplica: `back`
- run left: `run left`
- run right: `run right`
- jump left: `jump left`
- jump right: `jump right`
- jump front: `jump front`
- duck left: `duck left`
- duck right: `duck right`
- slide left: `slide left`
- slide right: `slide right`
- punch left: `punch left`
- punch right: `punch right`
- kick left: `kick left`
- kick right: `kick right`
- block left: `block left`
- block right: `block right`
- magic left: `magic left`
- magic right: `magic right`
- happy final: `happy front`
- celebration final: `celebration front`

### Reglas:
- no improvisar sprites si el asset real existe
- usar la orientación correcta
- conservar coherencia visual entre acciones

---

## 8. SECUENCIA DE FIN DE ETAPA — HAPPY + CELEBRATION

Esta lógica debe quedar implementada con assets finales.

### Flujo obligatorio:
Cuando Olivia cumple el objetivo final de la etapa:

1. toca la meta final
2. se congela brevemente el gameplay
3. suena sonido de logro (`collect` o `level passed`, según el caso)
4. Olivia entra en estado `happy front` durante 2 segundos
5. luego cambia a `celebration front` durante 2 segundos
6. luego transición a pantalla de etapa superada o siguiente vista

### Activos por etapa:
- etapa 1: `etapa 01 flower`
- etapa 2: `etapa 02 gem`
- etapa 3: `etapa 03 door`

### Extra:
- usar `PRUEBA SUPERADA` cuando corresponda en la pantalla de cierre de etapa
- sonido `level passed` al cerrar etapa

---

## 9. ELEMENTOS JUGABLES DE ETAPA — INTEGRACIÓN FORMAL

### Etapa 1
Debes usar:
- `etapa 01 log` como plataformas/subidas
- `etapa 01 flower` como meta final
- `checkpoint activo` / `checkpoint inactivo` si el sistema de checkpoint ya existe o puede integrarse fácilmente

### Etapa 2
Debes usar:
- `etapa 02 ice`
- `etapa 02 ice large`
- `etapa 02 gem`
- `etapa 02 vase` si aporta jugablemente o decorativamente
- `icepick 01`, `icepick 02`, `icepick 03` como peligros u obstáculos decorativos/jugables según sistema existente

### Etapa 3
Debes usar:
- `etapa 03 cloud`
- `etapa 03 door`
- `etapa 03 runa 01`
- `etapa 03 runa 02`
- `etapa 03 runa 03`

### Regla:
Si el gameplay actual ya contempla plataformas, objetivos y decoraciones, debes migrarlo a estos assets reales, no mantener bloques provisionales.

---

## 10. SONIDO — SISTEMA SONORO COMPLETO DE v8

Debes integrar sonido en todo el juego de forma ordenada.

### Música de fondo:
- usar `game music` como música principal del juego
- debe hacer loop correctamente
- controlar volumen para que no tape SFX

### UI:
- `button press` para botones y confirmaciones

### Acciones:
- `kick` para patada
- `punch` para golpe
- `slide` para dash/slide
- `block` para defensa/bloqueo
- `magic sphere` para lanzamiento mágico

### Estados y resultados:
- `collect` al recoger o activar metas/consumibles
- `damage` para impacto, daño o eliminación de enemigo según corresponda
- `level passed` para cierre de etapa

### Reglas de implementación:
- centralizar audio en un pequeño audio manager o helper claro
- evitar superposición caótica
- permitir reinicio limpio de sonidos
- controlar volumen por categorías si es razonable

### Muy importante:
Todo botón importante del menú y HUD debe tener sonido.
Toda acción fuerte del personaje debe tener sonido.
Todo evento de victoria debe tener sonido.

---

## 11. PANTALLA FINAL DE VICTORIA — `v8` DEBE DEJARLA AVANZADA O IMPLEMENTADA

Si la pantalla final total no estaba resuelta, esta versión debe dejarla al menos muy avanzada o lista.

### Debes usar:
- `castillo win final`
- `escorzo celebración final`
- `PRUEBA SUPERADA` si sirve como parte del lenguaje visual
- gemas, estrellas, monedas o elementos de etapas flotando si suman a la composición

### Objetivo visual:
Pantalla final alegre, festiva, luminosa y muy viva.

### Debe incluir:
- gran mensaje final
- Olivia celebrando
- castillo o fondo de victoria
- animaciones o elementos flotantes
- botón de volver a portada o rejugar
- sonido de cierre / música final usando `level passed` o fanfarria si existe derivable

Si no alcanzas a cerrar todo, al menos dejar la estructura completa lista con assets reales y animaciones base.

---

# REEMPLAZOS ESPECÍFICOS OBLIGATORIOS
Debes revisar el proyecto y buscar explícitamente:

- botones dibujados por CSS
- círculos morados como magia
- explosiones CSS o placeholders
- tipografías distintas a Upheaval
- paneles o labels genéricas en intros de etapas
- assets temporales que ya tengan reemplazo real

Y sustituirlos por los nuevos archivos.

---

# ESTILO DE ANIMACIÓN DE v8
Debes agregar polish visual sin romper claridad.

### Permitido:
- hover suave
- pulso ligero
- bounce corto
- glow sutil
- aparición con fade/slide
- partículas pequeñas
- vibración muy leve al activar logros

### Prohibido:
- exceso de blur
- efectos modernos incompatibles con pixel art
- animaciones lentas que ralenticen la UX
- sobrecargar la pantalla con movimiento inútil

---

# ESTRUCTURA TÉCNICA ESPERADA
Debes mantener el proyecto claro.

## HTML
- preservar estructura del juego
- actualizar referencias a nuevos assets
- limpiar elementos genéricos obsoletos

## CSS
- integrar `@font-face` Upheaval
- mejorar botones, HUD, intros y finales
- respetar pixel-art rendering
- mantener resolución fija 1280x720

## JS
- actualizar rutas de assets
- integrar audio manager o helpers
- mapear SFX a eventos
- cambiar proyectil mágico
- cambiar explosión de enemigos
- mejorar transiciones y estados finales

---

# RUTAS Y NOMBRES
Usa los nombres reales de archivo que ya existen.
Si hay espacios en nombres, resuélvelos correctamente con rutas válidas o normaliza nombres si el entorno local lo exige, pero sin perder referencia.

Si decides renombrar archivos para evitar problemas de rutas:
- hazlo de manera consistente
- actualiza todas las referencias
- documenta el cambio en el changelog

---

# CHECKLIST OBLIGATORIO DE v8
Antes de dar la versión por terminada, verifica:

## Visual
- [ ] Portada usando assets finales
- [ ] Botón START real integrado
- [ ] Pantalla personaje/slot limpia y con Olivia libre
- [ ] Intros de etapa con botones intro reales
- [ ] HUD con botones reales
- [ ] Fuente Upheaval aplicada globalmente
- [ ] Explosión enemigo real integrada
- [ ] Bola mágica real integrada
- [ ] Estados finales happy/celebration funcionando
- [ ] Elementos de etapas migrados a assets reales
- [ ] Pantalla final mejorada o implementada

## Sonido
- [ ] Música de fondo funcionando
- [ ] Sonido en START
- [ ] Sonido en selección de slot
- [ ] Sonido en botones de menú/HUD
- [ ] Sonido de punch
- [ ] Sonido de kick
- [ ] Sonido de slide/dash
- [ ] Sonido de block
- [ ] Sonido de magic
- [ ] Sonido al recoger/ganar
- [ ] Sonido al derrotar enemigo
- [ ] Sonido de etapa superada

## Gameplay
- [ ] Etapa 1 usa log + flower
- [ ] Etapa 2 usa ice + ice large + gem
- [ ] Etapa 3 usa cloud + door
- [ ] Fin de etapa respeta 2 s happy + 2 s celebration

---

# CRITERIO DE ÉXITO DE v8
La `v8` se considera exitosa solo si:

- elimina la mayoría o totalidad de elementos genéricos previos
- usa la fuente correcta en todo el juego
- incorpora botones y assets finales reales
- integra audio funcional y agradable
- mejora fuertemente la presentación de magia, combates e intros
- refuerza la identidad visual del juego
- deja el proyecto mucho más cerca de una versión final pulida

---

# CAMBIOLOG ESPERADO
Al terminar, entrega algo equivalente a:

## `v8` incluye
- integración global de fuente Upheaval
- reemplazo de botones genéricos por botones finales
- mejora de portada, slots e intros
- nueva explosión de enemigos
- nueva bola mágica
- sistema sonoro completo
- cierre de etapa con happy + celebration
- migración de assets específicos por etapa
- mejora del final del juego

## `v8` mantiene
- resolución fija 1280x720
- PC only
- world panorámico lateral
- estructura base y gameplay anterior ya funcional

## `v8` pendiente
- cualquier detalle fino menor que no haya quedado listo

---

# FRASE OPERATIVA FINAL
Construye `v8` como una versión de pulido real, no como una demo. Reemplaza lo genérico, usa todos los assets finales disponibles, aplica Upheaval a todo, integra sonido en todo, y deja el juego visual y emocionalmente mucho más cerca de una versión definitiva.