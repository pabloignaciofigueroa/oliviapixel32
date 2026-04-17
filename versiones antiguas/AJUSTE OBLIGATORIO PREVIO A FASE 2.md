AJUSTE OBLIGATORIO PREVIO A FASE 2 — V1.1 LIMPIEZA VISUAL Y UX

Antes de comenzar la Fase 2, debes corregir la base actual del juego.

## OBJETIVO
Reducir ruido visual, eliminar texto innecesario, proteger el protagonismo de Olivia y simplificar todas las pantallas para que sean más comprensibles para una niña que aún no lee bien.

## CAMBIOS OBLIGATORIOS

### 1. PORTADA
- Eliminar completamente el popup o panel de versión.
- Eliminar el texto secundario excesivo de introducción.
- Dejar el botón START como elemento principal.
- Mantener el logo OLIVIA como protagonista.
- Limpiar la composición para que el foco sea logo + START.

### 2. SELECCIÓN DE SLOT
- Reducir de 5 slots a 3 slots.
- No usar explicación larga ni textos técnicos.
- Hacer la selección de slot visual.
- Cada slot debe mostrar solo:
  - SLOT 01 / SLOT 02 / SLOT 03
  - barra de progreso
  - estado visual simple
  - acción clara para entrar
- Eliminar datos como última partida, corazones, etapas abiertas/completadas en texto largo.
- Olivia escorzo debe quedar limpia, visible y sin nada encima.
- Toda la interfaz interactiva debe ir a la derecha.
- Nada debe ponerse arriba de Olivia.

### 3. INTROS DE ETAPA 1, 2 Y 3
- Reducir al mínimo el texto.
- Cada etapa debe usar su fondo propio.
- No usar fondo genérico.
- El fondo debe entrar con lógica de zoom por altura máxima.
- No importa si parte del ancho no se ve; sí importa que el fondo llene con fuerza visual la pantalla.
- Cada intro debe mostrar solo:
  - nombre de etapa
  - subtítulo muy corto opcional
  - botón comenzar
  - botón secundario mínimo si hace falta
- Replicar esta lógica en etapa 1, etapa 2 y etapa 3.

### 4. REGLA DE COMPOSICIÓN DE OLIVIA
- Olivia debe verse limpia y protagonista.
- No taparla con paneles.
- No poner cajas encima.
- No poner contenido sobre su cuerpo.
- Mantenerla separada de los bloques de UI.

### 5. NUEVOS ELEMENTOS JUGABLES POR ETAPA

#### Etapa 1
- `etapa_01_logs`: plataformas donde Olivia se sube
- `etapa_01_flower`: meta final de victoria al completar la etapa

#### Etapa 2
- `etapa_02_ice`: bloques de hielo donde Olivia se sube
- `etapa_02_ice_large`: bloque grande para el tramo final
- `etapa_02_gem`: meta final de victoria al completar la etapa

#### Etapa 3
- `etapa_03_cloud`: plataformas de nube donde Olivia se sube
- `etapa_03_door`: puerta final de victoria al completar la etapa

## REGLA DE GAMEPLAY FINAL POR ETAPA
Cada etapa debe tener una meta visual final que solo pueda activarse o tocarse después de cumplir las acciones requeridas.

- Etapa 1 termina tocando la flower
- Etapa 2 termina tocando la gem
- Etapa 3 termina entrando por la door

## PRINCIPIO MAESTRO
Menos texto, más imagen, más claridad, más protagonismo de Olivia y más lectura visual inmediata.