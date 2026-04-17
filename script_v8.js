/* =====================================================
   OLIVIA 32 BITS · v8
   Base: v7. Cambios:
   - Upheaval global (via CSS)
   - Assets finales: botones reales, portada dia, pantalla personaje,
     BOTON INTRO ETAPA 01/02/03, BOTON START, PRUEBA SUPERADA,
     castillo win final, escorzo celebración final
   - Bola mágica real (magic ball.png) reemplaza círculo morado
   - Explosión enemigo real (explosión enemigo.png) al derrotar
   - HUD con plates finales + iconos (corazón, estrella, moneda)
   - Audio manager: game music + button press + kick/punch/slide/
     block/magic sphere/collect/damage/level passed
   - Cierre de etapa: 2s happy + 2s celebration
   - Pantalla final con castillo + Olivia celebrando + gemas flotando
   ===================================================== */

const GameConfig = Object.freeze({
  width: 1280,
  height: 720,
  baseHearts: 5,
  maxSlots: 3,
  gravity: 1900,
  moveSpeed: 335,
  slideSpeed: 430,
  jumpVelocity: 760,
  magicCooldown: 1.8,
  saveKey: "olivia-v8-save-slots",
  saveVersion: 8,
  defaultWorldWidth: 5000,
  cameraLerp: 0.18,
  stageClearHappyMs: 2000,
  stageClearCelebrationMs: 2000,
  controls: {
    left: ["ArrowLeft"],
    right: ["ArrowRight"],
    jump: ["Space"],
    attack: ["KeyA"],
    magic: ["KeyD"],
    block: ["KeyF"],
    kick: ["KeyS"],
    duck: ["ArrowDown"],
    slide: [],
    confirm: ["Enter"],
    pause: ["Escape"],
  },
});

const SceneId = Object.freeze({
  LOADING: "loading",
  TITLE: "title",
  SLOT_SELECT: "slotSelect",
  LEVEL_INTRO: "levelIntro",
  LEVEL1: "level1",
  LEVEL2: "level2",
  LEVEL3: "level3",
  STAGE_CLEAR: "stageClear",
  FINALE: "finale",
  PAUSE_MENU: "pauseMenu",
});

const Palette = Object.freeze({
  pink: "#ff42a1",
  fuchsia: "#f400bf",
  yellow: "#fff000",
  orange: "#ff7a12",
  red: "#ff3f4c",
  lime: "#8cff00",
  green: "#16ef73",
  cyan: "#17d7df",
  sky: "#3ec8ff",
  blue: "#2b67ef",
  deepBlue: "#0f4bc2",
  violet: "#7d2cff",
});

const StageLayout = Object.freeze({
  baseGroundY: 620,
  alignedGroundY: 668,
});

const ImageManifest = Object.freeze({
  // Portada y slots
  titleBg: "./portada dia.png",
  titleLogoButton: "./BOTON OLIVIA.png",
  titleStartButton: "./BOTON START.png",
  btnInstructions: "./BOTON INSTRUCCIONES.png",
  slotBg: "./pantalla personaje.png",
  escorzoLeft: "./escorzo left.png",
  escorzoRight: "./escorzo right.png",
  escorzoFinal: "./escorzo celebracion final.png",
  // Intros de etapa
  introStage01: "./etapas/BOTON INTRO ETAPA 01.png",
  introStage02: "./etapas/BOTON INTRO ETAPA 02.png",
  introStage03: "./etapas/BOTON INTRO ETAPA 03.png",
  btnSeguir: "./BOTON SEGUIR.png",
  btnStart: "./BOTON START.png",
  pruebaSuperada: "./etapas/PRUEBA SUPERADA.png",
  castilloWin: "./etapas/castillo win final.png",
  // Iconos
  iconoCorazon: "./ICONO CORAZON.png",
  iconoEstrella: "./etapas/ICONO ESTRELLA.png",
  iconoMoneda: "./etapas/ICONO MONEDA.png",
  // Personaje Olivia
  front: "./olivia personaje/front.png",
  left: "./olivia personaje/left.png",
  right: "./olivia personaje/right.png",
  runLeft: "./olivia personaje/run left.png",
  runRight: "./olivia personaje/run right.png",
  jumpLeft: "./olivia personaje/jump left.png",
  jumpRight: "./olivia personaje/jump right.png",
  punchLeft: "./olivia personaje/punch left.png",
  punchRight: "./olivia personaje/punch right.png",
  magicLeft: "./olivia personaje/magic left.png",
  magicRight: "./olivia personaje/magic right.png",
  celebrationFront: "./olivia personaje/celebration front.png",
  happyFront: "./olivia personaje/happy front.png",
  back: "./olivia personaje/back.png",
  blockLeft: "./olivia personaje/block left.png",
  blockRight: "./olivia personaje/block right.png",
  duckLeft: "./olivia personaje/duck left.png",
  duckRight: "./olivia personaje/duck right.png",
  kickLeft: "./olivia personaje/kick left.png",
  kickRight: "./olivia personaje/kick right.png",
  slideLeft: "./olivia personaje/slide left.png",
  slideRight: "./olivia personaje/slide right.png",
  jumpFront: "./olivia personaje/junp front.png",
  magicBall: "./olivia personaje/magic ball.png",
  // Etapas y decor
  stage01: "./etapas/etapa 01.png",
  stage02: "./etapas/etapa 02.png",
  stage03: "./etapas/etapa 03.png",
  etapa01Log: "./etapas/etapa 01 log.png",
  etapa01Flower: "./etapas/etapa 01 flower.png",
  etapa02Ice: "./etapas/etapa 02 ice.png",
  etapa02IceLarge: "./etapas/etapa 02 ice large.png",
  etapa02Gem: "./etapas/etapa 02 gem.png",
  etapa02Vase: "./etapas/etapa 02 vase.png",
  etapa03Cloud: "./etapas/etapa 03 cloud.png",
  etapa03Door: "./etapas/etapa 03 door.png",
  etapa03Runa01: "./etapas/etapa 03 runa 01.png",
  etapa03Runa02: "./etapas/etapa 03 runa 02.png",
  etapa03Runa03: "./etapas/etapa 03 runa 03.png",
  gema01: "./etapas/gema 01.png",
  gema02: "./etapas/gema 02.png",
  gema03: "./etapas/gema 03.png",
  gema04: "./etapas/gema 04.png",
  gema05: "./etapas/gema 05.png",
  gema06: "./etapas/gema 06.png",
  checkpointActivo: "./etapas/checkpoint activo.png",
  checkpointInactivo: "./etapas/checkpoint inactivo.png",
  icepick01: "./etapas/icepick 01.png",
  icepick02: "./etapas/icepick 02.png",
  icepick03: "./etapas/icepick 03.png",
  // Enemigos
  enemy01: "./enemys/enemy 01.png",
  enemy02: "./enemys/enemy 02.png",
  enemy03: "./enemys/enemy 03.png",
  enemy04: "./enemys/enemy 04.png",
  enemyExplosion: "./enemys/explosion enemigo.png",
});

const AudioManifest = Object.freeze({
  music: "./sonidos/game music.mp3",
  buttonPress: "./sonidos/button press.mp3",
  kick: "./sonidos/kick.mp3",
  punch: "./sonidos/punch.mp3",
  slide: "./sonidos/slide.mp3",
  block: "./sonidos/block.mp3",
  magicSphere: "./sonidos/magic sphere.mp3",
  collect: "./sonidos/collect.mp3",
  damage: "./sonidos/damage.mp3",
  levelPassed: "./sonidos/level passed.mp3",
});

const AnimationManifest = Object.freeze({
  front: { image: "front", targetHeight: 186, offsetX: 0, offsetY: 0 },
  idleLeft: { image: "left", targetHeight: 176, offsetX: -6, offsetY: 0 },
  idleRight: { image: "right", targetHeight: 176, offsetX: 6, offsetY: 0 },
  runLeft: { image: "runLeft", targetHeight: 138, offsetX: -8, offsetY: 0 },
  runRight: { image: "runRight", targetHeight: 138, offsetX: 8, offsetY: 0 },
  jumpLeft: { image: "jumpLeft", targetHeight: 150, offsetX: -10, offsetY: 0 },
  jumpRight: { image: "jumpRight", targetHeight: 150, offsetX: 10, offsetY: 0 },
  punchLeft: { image: "punchLeft", targetHeight: 146, offsetX: -26, offsetY: 0 },
  punchRight: { image: "punchRight", targetHeight: 146, offsetX: 26, offsetY: 0 },
  magicLeft: { image: "magicLeft", targetHeight: 150, offsetX: -34, offsetY: 0 },
  magicRight: { image: "magicRight", targetHeight: 150, offsetX: 34, offsetY: 0 },
  blockLeft: { image: "blockLeft", targetHeight: 150, offsetX: -18, offsetY: 0 },
  blockRight: { image: "blockRight", targetHeight: 150, offsetX: 18, offsetY: 0 },
  duckLeft: { image: "duckLeft", targetHeight: 102, offsetX: -18, offsetY: 8 },
  duckRight: { image: "duckRight", targetHeight: 102, offsetX: 18, offsetY: 8 },
  kickLeft: { image: "kickLeft", targetHeight: 148, offsetX: -34, offsetY: 0 },
  kickRight: { image: "kickRight", targetHeight: 148, offsetX: 34, offsetY: 0 },
  slideLeft: { image: "slideLeft", targetHeight: 104, offsetX: -42, offsetY: 10 },
  slideRight: { image: "slideRight", targetHeight: 104, offsetX: 42, offsetY: 10 },
  celebrationFront: { image: "celebrationFront", targetHeight: 214, offsetX: 0, offsetY: 0 },
  happyFront: { image: "happyFront", targetHeight: 186, offsetX: 0, offsetY: 0 },
  back: { image: "back", targetHeight: 176, offsetX: 0, offsetY: 0 },
  jumpFront: { image: "jumpFront", targetHeight: 150, offsetX: 0, offsetY: 0 },
});

const dom = {};
const assets = { images: {}, audio: {} };
const input = { down: new Set(), pressed: new Set() };

const runState = {
  sceneId: SceneId.LOADING,
  previousGameplayScene: null,
  activeSlotId: null,
  slots: [],
  currentStage: 1,
  level: null,
  player: null,
  particles: [],
  projectiles: [],
  explosions: [],
  floatingTexts: [],
  overlayDialog: null,
  slotMenuMode: null,
  stageClearData: null,
  finaleData: null,
  loadingError: "",
  bannerText: "",
  lastTimestamp: 0,
  elapsed: 0,
  frameHandle: 0,
  camera: { x: 0, y: 0 },
  clearSequence: null,
  musicStarted: false,
  audioUnlocked: false,
};

let entityCounter = 0;

/* =====================
   BOOT
   ===================== */

function boot() {
  cacheDom();
  bindEvents();
  applyShellScale();
  runState.slots = loadSlots();
  renderOverlay();
  loadAssets()
    .then(() => {
      goToScene(SceneId.TITLE);
      runState.lastTimestamp = performance.now();
      runState.frameHandle = window.requestAnimationFrame(gameLoop);
    })
    .catch((error) => {
      runState.loadingError = error instanceof Error ? error.message : String(error);
      renderOverlay();
    });
}

function cacheDom() {
  dom.shell = document.getElementById("game-shell");
  dom.viewport = document.getElementById("game-viewport");
  dom.world = document.getElementById("game-world");
  dom.backgroundLayer = document.getElementById("background-layer");
  dom.midgroundLayer = document.getElementById("midground-layer");
  dom.objectLayer = document.getElementById("object-layer");
  dom.playerLayer = document.getElementById("player-layer");
  dom.canvas = document.getElementById("game-canvas");
  dom.ctx = dom.canvas.getContext("2d");
  dom.overlayRoot = document.getElementById("overlay-root");
  dom.hud = document.getElementById("hud");
  dom.hudStage = document.getElementById("hud-stage");
  dom.hudMission = document.getElementById("hud-mission");
  dom.hudHearts = document.getElementById("hud-hearts");
  dom.hudMagic = document.getElementById("hud-magic");
  dom.banner = document.getElementById("banner");
}

function bindEvents() {
  dom.overlayRoot.addEventListener("click", handleOverlayClick);
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  // Cualquier interacción desbloquea audio y arranca música de fondo
  const unlockHandlers = ["pointerdown", "keydown"];
  for (const ev of unlockHandlers) {
    window.addEventListener(ev, unlockAudio, { once: false, passive: true });
  }
}

function applyShellScale() {
  document.documentElement.style.setProperty("--game-width", `${GameConfig.width}px`);
  document.documentElement.style.setProperty("--game-height", `${GameConfig.height}px`);
  syncWorldLayout(null);
}

function syncWorldLayout(level) {
  const worldWidth = level ? level.worldWidth : GameConfig.width;
  const cameraX = level ? Math.round(runState.camera.x) : 0;
  document.documentElement.style.setProperty("--world-width", `${worldWidth}px`);
  document.documentElement.style.setProperty("--camera-x", `${cameraX}px`);
  if (dom.viewport) {
    dom.viewport.dataset.viewportSize = `${GameConfig.width}x${GameConfig.height}`;
  }
  if (dom.world) {
    dom.world.dataset.worldWidth = String(worldWidth);
    dom.world.dataset.cameraX = String(cameraX);
    dom.world.dataset.stage = level ? String(level.stage) : "menu";
  }
}

/* =====================
   INPUT
   ===================== */

function handleKeyDown(event) {
  const code = event.code;
  if (shouldPreventDefault(code)) {
    event.preventDefault();
  }

  if (!input.down.has(code)) {
    input.pressed.add(code);
  }
  input.down.add(code);

  if (matchesControl(code, GameConfig.controls.pause)) {
    if (isGameplayScene(runState.sceneId)) {
      goToScene(SceneId.PAUSE_MENU);
      return;
    }
    if (runState.sceneId === SceneId.PAUSE_MENU) {
      resumeGameplay();
      return;
    }
  }

  if (matchesControl(code, GameConfig.controls.confirm) && !isGameplayScene(runState.sceneId)) {
    triggerPrimaryOverlayAction();
  }
}

function handleKeyUp(event) {
  input.down.delete(event.code);
}

function shouldPreventDefault(code) {
  return ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "Enter", "Escape"].includes(code);
}

function matchesControl(code, controlCodes) {
  return controlCodes.includes(code);
}

/* =====================
   ASSETS
   ===================== */

function loadAssets() {
  const imageLoaders = Object.entries(ImageManifest).map(([key, src]) => loadImage(key, src));
  const audioLoaders = Object.entries(AudioManifest).map(([key, src]) => loadAudio(key, src));
  return Promise.all([...imageLoaders, ...audioLoaders]);
}

function loadImage(key, src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      assets.images[key] = image;
      resolve(image);
    };
    image.onerror = () => reject(new Error(`No se pudo cargar el asset ${src}`));
    image.src = src;
  });
}

function loadAudio(key, src) {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;
    const done = () => {
      assets.audio[key] = audio;
      resolve(audio);
    };
    audio.addEventListener("canplaythrough", done, { once: true });
    audio.addEventListener("error", () => {
      // No bloquear el juego si falla un sonido
      console.warn(`Audio no disponible: ${src}`);
      assets.audio[key] = null;
      resolve(null);
    }, { once: true });
    // Fallback por si canplaythrough nunca dispara en algunos navegadores
    setTimeout(() => {
      if (!assets.audio[key]) {
        assets.audio[key] = audio;
        resolve(audio);
      }
    }, 1500);
  });
}

/* =====================
   AUDIO MANAGER
   ===================== */

function unlockAudio() {
  if (runState.audioUnlocked) {
    return;
  }
  runState.audioUnlocked = true;
  startBackgroundMusic();
}

function startBackgroundMusic() {
  const music = assets.audio.music;
  if (!music || runState.musicStarted) {
    return;
  }
  music.loop = true;
  music.volume = 0.32;
  const playPromise = music.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => { runState.musicStarted = true; })
      .catch(() => { runState.musicStarted = false; });
  } else {
    runState.musicStarted = true;
  }
}

function playSfx(key, volume = 0.6) {
  const base = assets.audio[key];
  if (!base) return;
  try {
    const clone = base.cloneNode(true);
    clone.volume = volume;
    clone.play().catch(() => {});
  } catch (_) {
    // ignore
  }
}

/* =====================
   SLOTS
   ===================== */

function createEmptySlot(slotId) {
  return {
    slotId,
    label: `Slot ${slotId}`,
    isEmpty: true,
    currentStage: 1,
    unlockedStages: [1],
    completedStages: [],
    hearts: GameConfig.baseHearts,
    gameCompleted: false,
    lastPlayedAt: null,
  };
}

function normalizeSlot(rawSlot, slotId) {
  const base = createEmptySlot(slotId);
  if (!rawSlot || typeof rawSlot !== "object") {
    return base;
  }

  const completedStages = Array.isArray(rawSlot.completedStages)
    ? [...new Set(rawSlot.completedStages.filter((stage) => [1, 2, 3].includes(stage)))]
    : [];
  const unlockedStages = Array.isArray(rawSlot.unlockedStages)
    ? [...new Set(rawSlot.unlockedStages.filter((stage) => [1, 2, 3].includes(stage)))]
    : [1];

  return {
    slotId,
    label: typeof rawSlot.label === "string" ? rawSlot.label : base.label,
    isEmpty: Boolean(rawSlot.isEmpty),
    currentStage: [1, 2, 3].includes(rawSlot.currentStage) ? rawSlot.currentStage : 1,
    unlockedStages: unlockedStages.length ? unlockedStages : [1],
    completedStages,
    hearts: clampNumber(rawSlot.hearts, 1, GameConfig.baseHearts, GameConfig.baseHearts),
    gameCompleted: Boolean(rawSlot.gameCompleted) || completedStages.length === 3,
    lastPlayedAt: rawSlot.lastPlayedAt || null,
  };
}

function loadSlots() {
  const fallback = Array.from({ length: GameConfig.maxSlots }, (_, index) => createEmptySlot(index + 1));
  try {
    const raw = localStorage.getItem(GameConfig.saveKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== GameConfig.saveVersion || !Array.isArray(parsed.slots)) return fallback;
    return Array.from({ length: GameConfig.maxSlots }, (_, index) => normalizeSlot(parsed.slots[index], index + 1));
  } catch (error) {
    console.warn("No se pudo leer localStorage, se usan slots nuevos.", error);
    return fallback;
  }
}

function persistSlots() {
  localStorage.setItem(
    GameConfig.saveKey,
    JSON.stringify({ version: GameConfig.saveVersion, slots: runState.slots }),
  );
}

function getSlot(slotId) {
  return runState.slots.find((slot) => slot.slotId === slotId);
}

function updateSlot(slotId, patch) {
  runState.slots = runState.slots.map((slot) => (slot.slotId === slotId ? { ...slot, ...patch } : slot));
  persistSlots();
}

function beginNewSlot(slotId) {
  const freshSlot = {
    ...createEmptySlot(slotId),
    isEmpty: false,
    hearts: GameConfig.baseHearts,
    lastPlayedAt: new Date().toISOString(),
  };
  runState.slots = runState.slots.map((slot) => (slot.slotId === slotId ? freshSlot : slot));
  persistSlots();
  runState.activeSlotId = slotId;
  runState.currentStage = 1;
  goToScene(SceneId.LEVEL_INTRO, { stage: 1, newGame: true });
}

function continueSlot(slotId) {
  const slot = getSlot(slotId);
  if (!slot || slot.isEmpty) return;
  runState.activeSlotId = slotId;
  runState.currentStage = slot.currentStage;
  if (slot.gameCompleted) {
    goToScene(SceneId.FINALE, { stage: 3, continued: true });
    return;
  }
  goToScene(SceneId.LEVEL_INTRO, { stage: slot.currentStage, continuing: true });
}

function saveCurrentProgress() {
  if (!runState.activeSlotId) return;
  const existing = getSlot(runState.activeSlotId);
  if (!existing) return;
  updateSlot(runState.activeSlotId, {
    isEmpty: false,
    currentStage: runState.currentStage,
    hearts: runState.player ? runState.player.hearts : existing.hearts,
    lastPlayedAt: new Date().toISOString(),
  });
  setBanner(`Partida guardada en ${existing.label}.`);
  if (runState.sceneId === SceneId.PAUSE_MENU) {
    renderOverlay();
  }
}

/* =====================
   SCENE ROUTER
   ===================== */

function goToScene(sceneId, payload = {}) {
  if (sceneId === SceneId.PAUSE_MENU && isGameplayScene(runState.sceneId)) {
    runState.previousGameplayScene = runState.sceneId;
  }

  if (sceneId === SceneId.LEVEL_INTRO) {
    runState.currentStage = payload.stage || runState.currentStage || 1;
  }

  if ([SceneId.LEVEL1, SceneId.LEVEL2, SceneId.LEVEL3].includes(sceneId)) {
    runState.currentStage = stageFromScene(sceneId);
    startLevel(runState.currentStage, payload.hearts);
  }

  if (sceneId === SceneId.STAGE_CLEAR) {
    runState.stageClearData = payload;
  }

  if (sceneId === SceneId.FINALE) {
    runState.finaleData = payload;
    playSfx("levelPassed", 0.7);
  }

  if (sceneId === SceneId.SLOT_SELECT) {
    runState.slotMenuMode = payload.slotMenuMode || null;
  }

  if (sceneId !== SceneId.SLOT_SELECT) {
    runState.overlayDialog = null;
  }

  runState.sceneId = sceneId;
  renderOverlay();
  syncHud();
  syncWorldLayout(sceneId === SceneId.PAUSE_MENU || isGameplayScene(sceneId) ? runState.level : null);
}

function resumeGameplay() {
  if (!runState.previousGameplayScene) return;
  runState.sceneId = runState.previousGameplayScene;
  runState.previousGameplayScene = null;
  renderOverlay();
  syncHud();
}

function stageFromScene(sceneId) {
  if (sceneId === SceneId.LEVEL1) return 1;
  if (sceneId === SceneId.LEVEL2) return 2;
  if (sceneId === SceneId.LEVEL3) return 3;
  return 1;
}

function sceneFromStage(stage) {
  if (stage === 1) return SceneId.LEVEL1;
  if (stage === 2) return SceneId.LEVEL2;
  return SceneId.LEVEL3;
}

function isGameplayScene(sceneId) {
  return [SceneId.LEVEL1, SceneId.LEVEL2, SceneId.LEVEL3].includes(sceneId);
}

function renderArtButton({ action, assetKey, alt, className = "art-button art-button--medium", primary = false, stage, slot, ariaLabel }) {
  const attrs = [
    `class="${className}"`,
    `data-action="${action}"`,
    'type="button"',
  ];

  if (primary) attrs.push('data-primary="true"');
  if (typeof stage === "number") attrs.push(`data-stage="${stage}"`);
  if (typeof slot === "number") attrs.push(`data-slot="${slot}"`);
  if (ariaLabel) attrs.push(`aria-label="${escapeHtml(ariaLabel)}"`);

  return `
    <button ${attrs.join(" ")}>
      <img class="art-button-asset" src="${ImageManifest[assetKey]}" alt="${escapeHtml(alt)}">
    </button>
  `;
}

function renderPauseHelp() {
  const hints = [
    ["FLECHAS", "Mover"],
    ["ABAJO", "Agacharse"],
    ["ESP", "Saltar"],
    ["A", "Golpe"],
    ["S", "Patada"],
    ["D", "Magia"],
    ["F", "Bloquear"],
    ["ABAJO+ESP", "Deslizar"],
  ];

  return hints.map(([key, label]) => `
    <span class="pause-help-pill">
      <span class="pause-help-key">${key}</span>
      <span>${label}</span>
    </span>
  `).join("");
}

/* =====================
   OVERLAY RENDERING
   ===================== */

function renderOverlay() {
  dom.overlayRoot.innerHTML = "";

  if (runState.loadingError) {
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen story-screen">
        <div class="loading-panel">
          <span class="eyebrow">Carga detenida</span>
          <h2>No se pudieron cargar los assets</h2>
          <p>${escapeHtml(runState.loadingError)}</p>
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.LOADING) {
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen story-screen">
        <div class="loading-panel">
          <h2>CARGANDO...</h2>
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.TITLE) {
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen title-screen">
        <div class="title-sparkles" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="title-stack">
          <img class="title-logo-art" src="${ImageManifest.titleLogoButton}" alt="Olivia">
          <button class="title-start-button" data-action="toSlots" data-primary="true" aria-label="Iniciar juego">
            <img class="title-start-art" src="${ImageManifest.titleStartButton}" alt="Comenzar">
          </button>
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.SLOT_SELECT) {
    const dialog = runState.overlayDialog ? renderDialog() : "";
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen slot-screen">
        <img class="slot-olivia" src="${ImageManifest.escorzoLeft}" alt="Olivia">
        <img class="slot-olivia-secondary" src="${ImageManifest.escorzoRight}" alt="" aria-hidden="true">
        <div class="slot-stack">
          <h2 class="slot-title">ELIGE TU PARTIDA</h2>
          <div class="slot-list-simple">
            ${runState.slots.map(renderSimpleSlotCard).join("")}
          </div>
          <div class="slot-footer">
            <button class="art-button art-button--medium slot-controls-button" data-action="showInstructions" type="button" aria-label="Ver controles">
              <img class="art-button-asset" src="${ImageManifest.btnInstructions}" alt="">
              <span class="slot-controls-label">CONTROLES</span>
            </button>
            <button class="button button-secondary slot-back" data-action="backToTitle" type="button">Volver</button>
          </div>
        </div>
        ${dialog}
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.LEVEL_INTRO) {
    const stage = runState.currentStage;
    const bgKey = `stage0${stage}`;
    const introKey = `introStage0${stage}`;
    const buttonAssetKey = stage === 1 ? "btnStart" : "btnSeguir";
    const buttonAlt = stage === 1 ? "Comenzar" : "Seguir";
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen intro-screen intro-stage-${stage}" style="background-image: url('${ImageManifest[bgKey]}');">
        <div class="intro-stack">
          <img class="intro-heading-art" src="${ImageManifest[introKey]}" alt="Intro etapa ${stage}">
          <button class="intro-go-button" data-action="startStage" data-stage="${stage}" data-primary="true" aria-label="Comenzar etapa ${stage}">
            <img class="intro-go-art" src="${ImageManifest[buttonAssetKey]}" alt="${buttonAlt}">
          </button>
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.STAGE_CLEAR) {
    const data = runState.stageClearData || { stage: runState.currentStage };
    const bgKey = `stage0${data.stage}`;
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen clear-screen" style="background-image: url('${ImageManifest[bgKey]}');">
        <div class="clear-stack">
          <img class="clear-art" src="${ImageManifest.pruebaSuperada}" alt="Prueba superada">
          <p class="clear-copy">${getStageMeta(data.stage).shortTitle}</p>
          <button class="intro-go-button" data-action="nextStage" data-stage="${data.nextStage || 3}" data-primary="true" aria-label="${data.nextStage ? 'Seguir' : 'Ver final'}">
            <img class="intro-go-art" src="${ImageManifest.btnSeguir}" alt="${data.nextStage ? 'Seguir' : 'Final'}">
          </button>
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.FINALE) {
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen finale-screen">
        <div class="finale-floats" aria-hidden="true">
          <img src="${ImageManifest.gema01}" alt="">
          <img src="${ImageManifest.gema02}" alt="">
          <img src="${ImageManifest.gema03}" alt="">
          <img src="${ImageManifest.gema04}" alt="">
          <img src="${ImageManifest.iconoEstrella}" alt="">
          <img src="${ImageManifest.iconoMoneda}" alt="">
        </div>
        <img class="finale-olivia" src="${ImageManifest.escorzoFinal}" alt="Olivia celebrando">
        <div class="finale-actions">
          ${renderArtButton({
            action: "toSlots",
            assetKey: "btnStart",
            alt: "Volver a jugar",
            className: "art-button art-button--large",
            primary: true,
            ariaLabel: "Elegir partida",
          })}
          ${renderArtButton({
            action: "toTitle",
            assetKey: "btnSeguir",
            alt: "Volver a la portada",
            className: "art-button art-button--large",
            ariaLabel: "Volver a la portada",
          })}
        </div>
      </section>
    `;
    return;
  }

  if (runState.sceneId === SceneId.PAUSE_MENU) {
    dom.overlayRoot.innerHTML = `
      <section class="overlay-screen pause-screen">
        <div class="pause-panel">
          <img class="pause-art" src="${ImageManifest.btnInstructions}" alt="Instrucciones">
          <h2 class="pause-title">PAUSA</h2>
          <div class="pause-help">
            ${renderPauseHelp()}
          </div>
          <div class="pause-stack">
            ${renderArtButton({
              action: "resumeGame",
              assetKey: "btnSeguir",
              alt: "Continuar",
              className: "art-button art-button--medium",
              primary: true,
              ariaLabel: "Continuar partida",
            })}
            ${renderArtButton({
              action: "saveGame",
              assetKey: "btnStart",
              alt: "Guardar",
              className: "art-button art-button--medium",
              ariaLabel: "Guardar partida",
            })}
            <button class="button button-warning" data-action="restartStage" type="button">Reiniciar etapa</button>
            <button class="button button-secondary" data-action="toTitle" type="button">Volver</button>
          </div>
        </div>
      </section>
    `;
  }
}

function renderSimpleSlotCard(slot) {
  const progress = getSlotProgressPercent(slot);
  const slotLabel = `SLOT 0${slot.slotId}`;
  const isEmpty = slot.isEmpty;
  const primaryAction = isEmpty ? "newSlot" : "continueSlot";
  const primaryAssetKey = isEmpty ? "btnStart" : "btnSeguir";
  const primaryAlt = isEmpty ? "Comenzar" : "Jugar";
  const resetButton = isEmpty
    ? ""
    : `<button class="slot-reset" data-action="requestOverwrite" data-slot="${slot.slotId}" type="button" aria-label="Reiniciar slot ${slot.slotId}">×</button>`;
  return `
    <article class="slot-simple ${isEmpty ? "is-empty" : ""}">
      <div class="slot-simple-head">
        <span class="slot-simple-label">${slotLabel}</span>
        ${resetButton}
      </div>
      <div class="slot-simple-progress">
        <div class="slot-simple-progress-fill" style="width: ${progress}%"></div>
      </div>
      <div class="slot-simple-action">
        ${renderArtButton({
          action: primaryAction,
          assetKey: primaryAssetKey,
          alt: primaryAlt,
          className: "art-button art-button--compact",
          primary: slot.slotId === 1,
          slot: slot.slotId,
          ariaLabel: `${primaryAlt} en slot ${slot.slotId}`,
        })}
      </div>
    </article>
  `;
}

function getSlotProgressPercent(slot) {
  if (slot.isEmpty) return 0;
  if (slot.gameCompleted) return 100;
  const completedWeight = slot.completedStages.length / 3;
  const currentWeight = slot.completedStages.includes(slot.currentStage) ? 0 : 1 / 6;
  return Math.min(100, Math.max(0, Math.round((completedWeight + currentWeight) * 100)));
}

function renderDialog() {
  if (!runState.overlayDialog) {
    return "";
  }

  if (runState.overlayDialog.type === "instructions") {
    return `
      <div class="dialog-backdrop">
        <div class="dialog-panel">
          <span class="eyebrow">Controles</span>
          <h3>Cómo jugar con Olivia</h3>
          <p>Usa las flechas para moverte, Abajo para agacharte, Espacio para saltar, A para golpear, S para dar una patada, D para lanzar magia, F para bloquear y Abajo + Espacio para deslizarte.</p>
          <div class="button-row">
            <button class="button button-secondary" data-action="closeDialog" type="button" data-primary="true">Listo</button>
          </div>
        </div>
      </div>
    `;
  }

  if (runState.overlayDialog.type !== "overwriteSlot") {
    return "";
  }
  const { slotId } = runState.overlayDialog;
  return `
    <div class="dialog-backdrop">
      <div class="dialog-panel">
        <span class="eyebrow">Confirmación</span>
        <h3>Sobrescribir slot ${slotId}</h3>
        <p>Se borrará el avance guardado en ese slot y se iniciará una partida nueva desde la etapa 1.</p>
        <div class="button-row">
          ${renderArtButton({
            action: "confirmOverwrite",
            assetKey: "btnStart",
            alt: "Comenzar de nuevo",
            className: "art-button art-button--medium",
            primary: true,
            slot: slotId,
            ariaLabel: `Comenzar de nuevo en slot ${slotId}`,
          })}
          <button class="button button-secondary" data-action="closeDialog" type="button">Cancelar</button>
        </div>
      </div>
    </div>
  `;
}

function handleOverlayClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const slotId = Number(button.dataset.slot || 0);
  const stage = Number(button.dataset.stage || 0);

  // Sonido de UI en cualquier botón del overlay
  playSfx("buttonPress", 0.55);

  switch (action) {
    case "showInstructions":
      if (isGameplayScene(runState.sceneId)) {
        goToScene(SceneId.PAUSE_MENU);
      } else {
        runState.overlayDialog = { type: "instructions" };
        renderOverlay();
      }
      break;
    case "toSlots":
      goToScene(SceneId.SLOT_SELECT);
      break;
    case "toTitle":
      runState.previousGameplayScene = null;
      goToScene(SceneId.TITLE);
      break;
    case "backToTitle":
      goToScene(SceneId.TITLE);
      break;
    case "newSlot":
      beginNewSlot(slotId);
      break;
    case "continueSlot":
      continueSlot(slotId);
      break;
    case "requestOverwrite":
      runState.overlayDialog = { type: "overwriteSlot", slotId };
      renderOverlay();
      break;
    case "confirmOverwrite":
      beginNewSlot(slotId);
      break;
    case "closeDialog":
      runState.overlayDialog = null;
      renderOverlay();
      break;
    case "startStage":
      goToScene(sceneFromStage(stage), getStageStartPayload(stage));
      break;
    case "nextStage":
      if (stage >= 1 && stage <= 3) {
        if (stage === 3 && runState.stageClearData && !runState.stageClearData.nextStage) {
          goToScene(SceneId.FINALE, { stage: 3 });
        } else {
          goToScene(SceneId.LEVEL_INTRO, { stage });
        }
      } else {
        goToScene(SceneId.FINALE, { stage: 3 });
      }
      break;
    case "resumeGame":
      resumeGameplay();
      break;
    case "saveGame":
      saveCurrentProgress();
      break;
    case "restartStage":
      restartCurrentStage();
      break;
    case "replayStage":
      goToScene(SceneId.LEVEL_INTRO, { stage });
      break;
    default:
      break;
  }
}

function handleHudClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  playSfx("buttonPress", 0.55);

  if (action === "showInstructions" && isGameplayScene(runState.sceneId)) {
    goToScene(SceneId.PAUSE_MENU);
  }
}

function triggerPrimaryOverlayAction() {
  const button = dom.overlayRoot.querySelector("[data-primary='true']");
  if (button) button.click();
}

function getStageStartPayload(stage) {
  const slot = runState.activeSlotId ? getSlot(runState.activeSlotId) : null;
  const hearts = slot && slot.currentStage === stage ? slot.hearts : GameConfig.baseHearts;
  return { hearts };
}

function getStageMeta(stage) {
  const stages = {
    1: { title: "ETAPA 1", shortTitle: "BOSQUE MÁGICO", subtitle: "Toca la flor para ganar" },
    2: { title: "ETAPA 2", shortTitle: "CUMBRES DE CRISTAL", subtitle: "Junta cristales y toca la gema" },
    3: { title: "ETAPA 3", shortTitle: "REINO DE LAS NUBES", subtitle: "Activa 3 runas y entra por la puerta" },
  };
  return stages[stage] || stages[1];
}

/* =====================
   LEVEL START + PLAYER
   ===================== */

function startLevel(stage, heartsOverride) {
  runState.level = createLevelDefinition(stage);
  runState.player = createPlayer(runState.level.spawn.x, runState.level.spawn.y, heartsOverride);
  runState.projectiles = [];
  runState.particles = [];
  runState.explosions = [];
  runState.floatingTexts = [];
  runState.stageClearData = null;
  runState.clearSequence = null;
  resetCamera(runState.level, runState.player);
  syncWorldLayout(runState.level);
  setBanner(runState.level.banner, true);
  syncHud();
}

function createPlayer(x, y, heartsOverride) {
  return {
    x, y,
    width: 64, height: 136,
    vx: 0, vy: 0,
    facing: "right",
    onGround: false,
    attackTimer: 0,
    kickTimer: 0,
    slideTimer: 0,
    attackHitIds: new Set(),
    magicCooldown: 0,
    magicCastFlash: 0,
    invulnTimer: 0,
    collectBounce: 0,
    landingBounce: 0,
    ducking: false,
    blocking: false,
    justJumped: false,
    justAttacked: false,
    justKicked: false,
    justSlid: false,
    justCastMagic: false,
    tutorialFlags: { moveLeft: false, moveRight: false, jump: false, attack: false, magic: false, kick: false, duck: false, slide: false },
    hearts: clampNumber(heartsOverride, 1, GameConfig.baseHearts, GameConfig.baseHearts),
    maxHearts: GameConfig.baseHearts,
    respawnPoint: { x, y },
    lastSafePosition: { x, y },
    // Estado especial para la secuencia de fin de etapa
    celebrationOverride: null, // "happy" | "celebration" | null
  };
}

function getWorldWidthForStage() {
  return GameConfig.defaultWorldWidth;
}

function createGround(worldWidth) {
  return { x: 0, y: StageLayout.baseGroundY, w: worldWidth, h: 100, kind: "ground", render: false };
}

function offsetEntityY(entity, offset) {
  return entity ? { ...entity, y: entity.y + offset } : entity;
}

function offsetCheckpointY(checkpoint, offset) {
  return { ...checkpoint, y: checkpoint.y + offset, respawnY: checkpoint.respawnY + offset };
}

function applyStageVerticalOffset(stageData, offset) {
  if (!offset) return stageData;
  return {
    ...stageData,
    spawn: offsetEntityY(stageData.spawn, offset),
    goal: offsetEntityY(stageData.goal, offset),
    platforms: stageData.platforms.map((platform) => offsetEntityY(platform, offset)),
    traps: stageData.traps.map((trap) => offsetEntityY(trap, offset)),
    breakables: stageData.breakables.map((breakable) => offsetEntityY(breakable, offset)),
    pickups: stageData.pickups.map((pickup) => offsetEntityY(pickup, offset)),
    enemies: stageData.enemies.map((enemy) => offsetEntityY(enemy, offset)),
    activators: stageData.activators.map((activator) => offsetEntityY(activator, offset)),
    checkpoints: stageData.checkpoints.map((checkpoint) => offsetCheckpointY(checkpoint, offset)),
  };
}

function createCheckpoint(id, x, y, respawnX, respawnY, options = {}) {
  return {
    id,
    x,
    y,
    w: 54,
    h: 96,
    respawnX,
    respawnY,
    active: false,
    flagOffsetY: options.flagOffsetY || 0,
  };
}

function createLevelDefinition(stage) {
  const worldWidth = getWorldWidthForStage(stage);
  const stageVerticalOffset = StageLayout.alignedGroundY - StageLayout.baseGroundY;

  if (stage === 1) {
    return applyStageVerticalOffset({
      stage,
      name: "Bosque Mágico",
      biome: "meadow",
      backgroundKey: "stage01",
      worldWidth,
      banner: "Aprende todas las acciones. Después toca la flor para ganar.",
      spawn: { x: 116, y: 570 },
      goal: { x: 4780, y: 250, w: 128, h: 140, active: false, spriteKey: "etapa01Flower" },
      platforms: [
        createGround(worldWidth),
        { x: 360, y: 534, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 640, y: 452, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 1240, y: 510, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 1520, y: 420, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 2160, y: 540, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 2440, y: 460, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 2760, y: 380, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 3180, y: 480, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 3540, y: 540, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 3940, y: 500, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 4220, y: 420, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 4500, y: 340, w: 180, h: 28, kind: "platform", spriteKey: "etapa01Log" },
        { x: 4740, y: 390, w: 200, h: 28, kind: "platform", spriteKey: "etapa01Log" },
      ],
      traps: [],
      breakables: [],
      pickups: [],
      enemies: [],
      activators: [],
      checkpoints: [
        createCheckpoint("cp-1-a", 1980, 520, 2020, 570, { flagOffsetY: 18 }),
        createCheckpoint("cp-1-b", 3780, 480, 3820, 570, { flagOffsetY: 18 }),
      ],
      stats: { collected: 0, targetCollectibles: 0, enemiesDefeated: 0, targetEnemies: 0, activatorsActive: 0, targetActivators: 0 },
    }, stageVerticalOffset);
  }

  if (stage === 2) {
    return applyStageVerticalOffset({
      stage,
      name: "Cumbres de Cristal",
      biome: "waterfall",
      backgroundKey: "stage02",
      worldWidth,
      banner: "Rompe vasijas, junta cristales y toca la gema final.",
      spawn: { x: 122, y: 570 },
      goal: { x: 4700, y: 368, w: 128, h: 140, active: false, spriteKey: "etapa02Gem" },
      platforms: [
        createGround(worldWidth),
        { x: 260, y: 508, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 520, y: 440, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 820, y: 540, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 1220, y: 480, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 1580, y: 420, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 2000, y: 500, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 2400, y: 440, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 2820, y: 530, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 3200, y: 460, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 3600, y: 520, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 4020, y: 440, w: 160, h: 28, kind: "platform", spriteKey: "etapa02Ice" },
        { x: 4300, y: 508, w: 520, h: 32, kind: "platform", spriteKey: "etapa02IceLarge" },
      ],
      traps: [
        { id: "trap-a", x: 420, y: 596, w: 82, h: 20, spriteKey: "icepick01" },
        { id: "trap-b", x: 980, y: 596, w: 84, h: 20, spriteKey: "icepick02" },
        { id: "trap-c", x: 1460, y: 596, w: 84, h: 20, spriteKey: "icepick03" },
        { id: "trap-d", x: 2180, y: 596, w: 84, h: 20, spriteKey: "icepick01" },
        { id: "trap-e", x: 2960, y: 596, w: 84, h: 20, spriteKey: "icepick02" },
        { id: "trap-f", x: 3800, y: 596, w: 84, h: 20, spriteKey: "icepick03" },
      ],
      breakables: [
        createBreakable("box-a", 286, 461, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-b", 350, 461, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-c", 554, 393, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-d", 860, 493, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-e", 1620, 373, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-f", 2040, 453, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-g", 2440, 393, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-h", 3240, 413, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-i", 4320, 460, { spriteKey: "etapa02Vase", scale: 1.5 }),
        createBreakable("box-j", 4440, 460, { spriteKey: "etapa02Vase", scale: 1.5 }),
      ],
      pickups: [
        createPickup("star-a", 554, 382, false),
        createPickup("star-b", 624, 382, false),
        createPickup("star-c", 880, 486, false),
        createPickup("star-d", 1280, 426, false),
        createPickup("star-e", 1660, 362, false),
        createPickup("star-f", 2460, 382, false),
        createPickup("star-g", 3260, 402, false),
        createPickup("star-h", 3660, 462, false),
        createPickup("star-i", 4540, 432, false),
        createPickup("star-j", 4660, 432, false),
      ],
      enemies: [],
      activators: [],
      checkpoints: [
        createCheckpoint("cp-2-a", 1720, 462, 1760, 570),
        createCheckpoint("cp-2-b", 3440, 442, 3480, 570),
      ],
      stats: { collected: 0, targetCollectibles: 14, enemiesDefeated: 0, targetEnemies: 0, activatorsActive: 0, targetActivators: 0 },
    }, stageVerticalOffset);
  }

  return applyStageVerticalOffset({
    stage,
    name: "Reino de las Nubes",
    biome: "magic",
    backgroundKey: "stage03",
    worldWidth,
    banner: "Vence 4 enemigos, activa 3 runas y entra por la puerta.",
    spawn: { x: 122, y: 570 },
    goal: { x: 4720, y: 432, w: 140, h: 188, active: false, spriteKey: "etapa03Door" },
    platforms: [
      createGround(worldWidth),
      { x: 320, y: 500, w: 180, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 720, y: 406, w: 220, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 1200, y: 500, w: 180, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 1720, y: 420, w: 200, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 2200, y: 520, w: 180, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 2700, y: 420, w: 200, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 3200, y: 500, w: 180, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 3700, y: 420, w: 200, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
      { x: 4200, y: 500, w: 180, h: 30, kind: "platform", spriteKey: "etapa03Cloud" },
    ],
    traps: [],
    breakables: [],
    pickups: [],
    enemies: [
      createEnemy("enemy-a", 540, 550, 440, 860, "enemy01", { scale: 2, speed: 44 }),
      createEnemy("enemy-b", 1500, 550, 1380, 1720, "enemy02", { scale: 2, speed: 42 }),
      createEnemy("enemy-c", 2500, 550, 2360, 2780, "enemy03", { scale: 2, speed: 42 }),
      createEnemy("enemy-d", 3480, 550, 3320, 3760, "enemy04", { scale: 2, speed: 40 }),
    ],
    activators: [
      createActivator("rune-a", 1060, 560, "etapa03Runa01"),
      createActivator("rune-b", 4080, 560, "etapa03Runa02"),
      createActivator("rune-c", 2460, 470, "etapa03Runa03"),
    ],
    checkpoints: [
      createCheckpoint("cp-3-a", 980, 520, 1020, 570),
      createCheckpoint("cp-3-b", 3500, 520, 3540, 570),
    ],
    stats: { collected: 0, targetCollectibles: 0, enemiesDefeated: 0, targetEnemies: 4, activatorsActive: 0, targetActivators: 3 },
  }, stageVerticalOffset);
}

function createBreakable(id, x, y, options = {}) {
  const baseSize = 48;
  const scale = options.scale || 1;
  const width = Math.round(baseSize * scale);
  const height = Math.round(baseSize * scale);
  return {
    id,
    x: x - Math.round((width - baseSize) / 2),
    y: y - (height - baseSize),
    w: width, h: height,
    health: 1, destroyed: false,
    spriteKey: options.spriteKey || null,
  };
}

function createPickup(id, x, y, hidden) {
  return { id, x, y, radius: 16, hidden, collected: false, bobOffset: Math.random() * Math.PI * 2 };
}

function createEnemy(id, x, y, leftBound, rightBound, spriteKey, options = {}) {
  const baseSize = 72;
  const scale = options.scale || 1;
  const size = Math.round(baseSize * scale);
  return {
    id, x, y: y - (size - baseSize),
    w: size, h: size,
    leftBound, rightBound,
    speed: options.speed || 64,
    direction: Math.random() > 0.5 ? 1 : -1,
    health: options.health || 2,
    alive: true, hurtTimer: 0,
    blinkTimer: Math.random() * 1.5,
    spriteKey,
  };
}

function createActivator(id, x, y, spriteKey) {
  return { id, x, y, radius: 34, active: false, pulse: Math.random() * Math.PI * 2, spriteKey: spriteKey || null };
}

/* =====================
   GAME LOOP
   ===================== */

function gameLoop(timestamp) {
  const deltaSeconds = Math.min((timestamp - runState.lastTimestamp) / 1000, 0.033);
  runState.lastTimestamp = timestamp;
  runState.elapsed += deltaSeconds;

  if (isGameplayScene(runState.sceneId)) {
    if (runState.clearSequence) {
      updateClearSequence(deltaSeconds);
    } else {
      updateGameplay(deltaSeconds);
    }
  }

  render();
  input.pressed.clear();
  runState.frameHandle = window.requestAnimationFrame(gameLoop);
}

function updateClearSequence(deltaSeconds) {
  const seq = runState.clearSequence;
  if (!seq) return;
  seq.timer += deltaSeconds * 1000;
  updateParticles(deltaSeconds);
  updateExplosions(deltaSeconds);
  updateFloatingTexts(deltaSeconds);
  // Congela al player
  runState.player.vx = 0;
  runState.player.vy = 0;

  if (seq.phase === "happy" && seq.timer >= GameConfig.stageClearHappyMs) {
    seq.phase = "celebration";
    seq.timer = 0;
    runState.player.celebrationOverride = "celebration";
    spawnSparkBurst(runState.player.x, runState.player.y - 120, 18, [Palette.yellow, Palette.pink, "white", Palette.cyan]);
  } else if (seq.phase === "celebration" && seq.timer >= GameConfig.stageClearCelebrationMs) {
    runState.clearSequence = null;
    runState.player.celebrationOverride = null;
    const stage = runState.currentStage;
    if (stage < 3) {
      goToScene(SceneId.STAGE_CLEAR, { stage, nextStage: stage + 1 });
    } else {
      goToScene(SceneId.FINALE, { stage: 3 });
    }
  }
}

function updateGameplay(deltaSeconds) {
  if (!runState.level || !runState.player) return;

  const player = runState.player;
  const level = runState.level;

  player.justAttacked = false;
  player.justKicked = false;
  player.justSlid = false;
  player.justCastMagic = false;
  player.attackTimer = Math.max(0, player.attackTimer - deltaSeconds);
  player.kickTimer = Math.max(0, player.kickTimer - deltaSeconds);
  player.slideTimer = Math.max(0, player.slideTimer - deltaSeconds);
  player.magicCooldown = Math.max(0, player.magicCooldown - deltaSeconds);
  player.magicCastFlash = Math.max(0, player.magicCastFlash - deltaSeconds);
  player.invulnTimer = Math.max(0, player.invulnTimer - deltaSeconds);
  player.collectBounce = Math.max(0, player.collectBounce - deltaSeconds);
  player.landingBounce = Math.max(0, player.landingBounce - deltaSeconds);

  const moveLeft = isDown(GameConfig.controls.left);
  const moveRight = isDown(GameConfig.controls.right);
  const duckHeld = isDown(GameConfig.controls.duck);
  const blockHeldNow = isDown(GameConfig.controls.block);
  const blockPressed = wasPressed(GameConfig.controls.block);
  const jumpPressed = wasPressed(GameConfig.controls.jump);
  const slidePressed = jumpPressed && duckHeld;

  player.ducking = duckHeld && player.onGround && player.slideTimer <= 0;
  player.blocking = blockHeldNow && player.onGround && player.slideTimer <= 0 && player.kickTimer <= 0;

  if (blockPressed && player.blocking) {
    playSfx("block", 0.55);
  }

  if (player.slideTimer > 0) {
    player.vx = (player.facing === "left" ? -1 : 1) * GameConfig.slideSpeed;
  } else if (player.ducking || player.blocking) {
    player.vx *= 0.34;
    if (Math.abs(player.vx) < 8) player.vx = 0;
  } else if (moveLeft && !moveRight) {
    player.vx = -GameConfig.moveSpeed;
    player.facing = "left";
    player.tutorialFlags.moveLeft = true;
  } else if (moveRight && !moveLeft) {
    player.vx = GameConfig.moveSpeed;
    player.facing = "right";
    player.tutorialFlags.moveRight = true;
  } else {
    player.vx *= 0.72;
    if (Math.abs(player.vx) < 8) player.vx = 0;
  }

  if (slidePressed && player.onGround && player.slideTimer <= 0 && !player.blocking) {
    player.slideTimer = 0.34;
    player.attackHitIds.clear();
    player.justSlid = true;
    player.tutorialFlags.slide = true;
    if (moveLeft && !moveRight) player.facing = "left";
    if (moveRight && !moveLeft) player.facing = "right";
    spawnSparkBurst(player.x, player.y - 40, 10, [Palette.cyan, Palette.sky, "white"]);
    spawnFloatingText(player.x, player.y - 144, "¡Deslízate!", Palette.cyan);
    playSfx("slide", 0.55);
  } else if (jumpPressed && player.onGround && !player.ducking && !player.blocking) {
    player.vy = -GameConfig.jumpVelocity;
    player.onGround = false;
    player.justJumped = true;
    player.tutorialFlags.jump = true;
    spawnDust(player.x, player.y, 6, Palette.sky);
    spawnSparkBurst(player.x, player.y - 48, 8, [Palette.sky, Palette.yellow, "white"]);
  } else {
    player.justJumped = false;
  }

  if (duckHeld && player.onGround) player.tutorialFlags.duck = true;

  if (wasPressed(GameConfig.controls.kick) && player.kickTimer <= 0 && player.slideTimer <= 0) {
    player.kickTimer = 0.28;
    player.attackHitIds.clear();
    player.justKicked = true;
    player.tutorialFlags.kick = true;
    spawnSparkBurst(player.x, player.y - 84, 7, [Palette.orange, Palette.yellow, "white"]);
    spawnFloatingText(player.x, player.y - 148, "¡Patada!", Palette.orange);
    playSfx("kick", 0.6);
  }

  if (wasPressed(GameConfig.controls.attack) && player.attackTimer <= 0 && player.kickTimer <= 0) {
    player.attackTimer = 0.28;
    player.attackHitIds.clear();
    player.justAttacked = true;
    player.tutorialFlags.attack = true;
    spawnFloatingText(player.x, player.y - 140, "Golpe!", Palette.orange);
    spawnSparkBurst(player.x, player.y - 92, 6, [Palette.orange, Palette.yellow, "white"]);
    playSfx("punch", 0.6);
  }

  if (wasPressed(GameConfig.controls.magic) && player.magicCooldown <= 0) {
    player.magicCooldown = GameConfig.magicCooldown;
    player.magicCastFlash = 0.32;
    player.justCastMagic = true;
    player.tutorialFlags.magic = true;
    spawnProjectile(player);
    spawnFloatingText(player.x, player.y - 160, "Magia!", Palette.violet);
    spawnSparkBurst(player.x, player.y - 112, 9, [Palette.violet, Palette.pink, "white"]);
    playSfx("magicSphere", 0.55);
  }

  const previousRect = getPlayerRect(player);
  player.vy += GameConfig.gravity * deltaSeconds;
  player.x += player.vx * deltaSeconds;
  resolveHorizontalCollisions(player, level.platforms);

  player.y += player.vy * deltaSeconds;
  resolveVerticalCollisions(player, previousRect, level.platforms);

  if (player.y > GameConfig.height + 80) applyDamage(1, "caida");

  if (player.onGround) {
    player.lastSafePosition = { x: player.x, y: player.y };
  }

  updateProjectiles(deltaSeconds);
  updatePickups(deltaSeconds);
  updateEnemies(deltaSeconds);
  updateActivators(deltaSeconds);
  updateCheckpoints(deltaSeconds);
  updateParticles(deltaSeconds);
  updateExplosions(deltaSeconds);
  updateFloatingTexts(deltaSeconds);
  handleAttackHits();
  handleHazards();
  handleGoal();
  updateStageRules();
  updateCamera(player, level, deltaSeconds);
  syncHud();
}

function updateCheckpoints() {
  const checkpoints = runState.level.checkpoints || [];
  if (!checkpoints.length) return;
  const playerRect = getPlayerRect(runState.player);
  for (const checkpoint of checkpoints) {
    if (checkpoint.active) continue;
    if (!rectsOverlap(playerRect, checkpoint)) continue;
    checkpoint.active = true;
    runState.player.respawnPoint = { x: checkpoint.respawnX, y: checkpoint.respawnY };
    runState.player.lastSafePosition = { x: checkpoint.respawnX, y: checkpoint.respawnY };
    spawnSparkBurst(checkpoint.x + checkpoint.w / 2, checkpoint.y + checkpoint.h / 2, 14, [Palette.yellow, Palette.cyan, "white"]);
    spawnFloatingText(checkpoint.x + checkpoint.w / 2, checkpoint.y - 14, "¡Punto de control!", Palette.yellow);
    playSfx("collect", 0.55);
  }
}

function updateCamera(player, level, deltaSeconds) {
  const cam = runState.camera;
  const worldW = (level && level.worldWidth) || GameConfig.width;
  const targetX = player.x - GameConfig.width / 2;
  const maxX = Math.max(0, worldW - GameConfig.width);
  const clampedTarget = clampNumber(targetX, 0, maxX, 0);
  const lerpFactor = 1 - Math.pow(1 - GameConfig.cameraLerp, Math.max(1, deltaSeconds * 60));
  cam.x += (clampedTarget - cam.x) * lerpFactor;
  if (cam.x < 0) cam.x = 0;
  if (cam.x > maxX) cam.x = maxX;
  syncWorldLayout(level);
}

function resetCamera(level, player) {
  const cam = runState.camera;
  const worldW = (level && level.worldWidth) || GameConfig.width;
  const maxX = Math.max(0, worldW - GameConfig.width);
  const target = player ? player.x - GameConfig.width / 2 : 0;
  cam.x = clampNumber(target, 0, maxX, 0);
  cam.y = 0;
}

function resolveHorizontalCollisions(player, platforms) {
  let rect = getPlayerRect(player);
  for (const platform of platforms) {
    if (!rectsOverlap(rect, platform)) continue;
    if (player.vx > 0) {
      player.x = platform.x - player.width / 2;
    } else if (player.vx < 0) {
      player.x = platform.x + platform.w + player.width / 2;
    }
    player.vx = 0;
    rect = getPlayerRect(player);
  }
  const worldW = (runState.level && runState.level.worldWidth) || GameConfig.width;
  player.x = clampNumber(player.x, player.width / 2, worldW - player.width / 2, player.x);
}

function resolveVerticalCollisions(player, previousRect, platforms) {
  player.onGround = false;
  let rect = getPlayerRect(player);
  for (const platform of platforms) {
    if (!rectsOverlap(rect, platform)) continue;
    const previousBottom = previousRect.y + previousRect.h;
    const currentBottom = rect.y + rect.h;
    const previousTop = previousRect.y;
    const currentTop = rect.y;

    if (previousBottom <= platform.y && currentBottom >= platform.y) {
      player.y = platform.y;
      player.vy = 0;
      player.onGround = true;
      player.landingBounce = 0.16;
      rect = getPlayerRect(player);
    } else if (previousTop >= platform.y + platform.h && currentTop <= platform.y + platform.h) {
      player.y = platform.y + platform.h + player.height;
      player.vy = 40;
      rect = getPlayerRect(player);
    }
  }
}

function handleAttackHits() {
  if (!runState.player) return;
  const player = runState.player;
  const hitbox = getAttackHitbox(player);
  if (!hitbox) return;
  const level = runState.level;

  for (const breakable of level.breakables) {
    if (breakable.destroyed || player.attackHitIds.has(breakable.id)) continue;
    if (rectsOverlap(hitbox, breakable)) {
      player.attackHitIds.add(breakable.id);
      damageBreakable(breakable);
    }
  }

  for (const enemy of level.enemies) {
    if (!enemy.alive || player.attackHitIds.has(enemy.id)) continue;
    if (rectsOverlap(hitbox, enemy)) {
      player.attackHitIds.add(enemy.id);
      damageEnemy(enemy, 1);
    }
  }
}

function damageBreakable(breakable) {
  breakable.health -= 1;
  spawnDust(breakable.x + breakable.w / 2, breakable.y + breakable.h / 2, 9, Palette.orange);
  spawnSparkBurst(breakable.x + breakable.w / 2, breakable.y + breakable.h / 2, 8, [Palette.orange, Palette.yellow, "white"]);
  if (breakable.health <= 0) {
    breakable.destroyed = true;
    spawnPickupFromBreakable(breakable);
    spawnFloatingText(breakable.x + breakable.w / 2, breakable.y - 12, "+1 cristal", Palette.yellow);
    playSfx("damage", 0.4);
  }
}

function spawnPickupFromBreakable(breakable) {
  const pickup = createPickup(`drop-${breakable.id}`, breakable.x + breakable.w / 2, breakable.y + 6, false);
  runState.level.pickups.push(pickup);
}

function spawnProjectile(player) {
  const direction = player.facing === "left" ? -1 : 1;
  runState.projectiles.push({
    id: nextId("orb"),
    x: player.x + direction * 46,
    y: player.y - 92,
    vx: direction * 620,
    radius: 22,
    life: 1.2,
    direction,
    spin: 0,
  });
}

function updateProjectiles(deltaSeconds) {
  const level = runState.level;
  runState.projectiles = runState.projectiles.filter((projectile) => {
    projectile.life -= deltaSeconds;
    projectile.x += projectile.vx * deltaSeconds;
    projectile.spin += deltaSeconds * 12;
    const projWorldW = (level && level.worldWidth) || GameConfig.width;
    if (projectile.life <= 0 || projectile.x < -40 || projectile.x > projWorldW + 40) return false;

    const projectileRect = {
      x: projectile.x - projectile.radius,
      y: projectile.y - projectile.radius,
      w: projectile.radius * 2,
      h: projectile.radius * 2,
    };

    for (const breakable of level.breakables) {
      if (!breakable.destroyed && rectsOverlap(projectileRect, breakable)) {
        damageBreakable(breakable);
        spawnDust(projectile.x, projectile.y, 8, Palette.violet);
        return false;
      }
    }

    for (const enemy of level.enemies) {
      if (enemy.alive && rectsOverlap(projectileRect, enemy)) {
        damageEnemy(enemy, 1);
        spawnDust(projectile.x, projectile.y, 8, Palette.cyan);
        return false;
      }
    }

    return true;
  });
}

function updatePickups(deltaSeconds) {
  const playerRect = getPlayerRect(runState.player);
  for (const pickup of runState.level.pickups) {
    pickup.bobOffset += deltaSeconds * 2.6;
    if (pickup.hidden || pickup.collected) continue;
    const pickupRect = {
      x: pickup.x - pickup.radius,
      y: pickup.y - pickup.radius,
      w: pickup.radius * 2,
      h: pickup.radius * 2,
    };
    if (rectsOverlap(playerRect, pickupRect)) {
      pickup.collected = true;
      runState.level.stats.collected += 1;
      runState.player.collectBounce = 0.18;
      spawnDust(pickup.x, pickup.y, 10, Palette.yellow);
      spawnSparkBurst(pickup.x, pickup.y, 14, [Palette.yellow, Palette.pink, "white"]);
      spawnFloatingText(pickup.x, pickup.y - 20, "+1", Palette.yellow);
      playSfx("collect", 0.5);
    }
  }
}

function updateEnemies(deltaSeconds) {
  const playerRect = getPlayerRect(runState.player);
  for (const enemy of runState.level.enemies) {
    if (!enemy.alive) continue;
    enemy.blinkTimer += deltaSeconds;
    enemy.hurtTimer = Math.max(0, enemy.hurtTimer - deltaSeconds);
    enemy.x += enemy.direction * enemy.speed * deltaSeconds;
    if (enemy.x <= enemy.leftBound || enemy.x + enemy.w >= enemy.rightBound) {
      enemy.direction *= -1;
    }
    if (rectsOverlap(playerRect, enemy)) {
      applyDamage(1, "enemigo");
    }
  }
}

function damageEnemy(enemy, amount) {
  enemy.health -= amount;
  enemy.hurtTimer = 0.18;
  spawnDust(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, 9, Palette.pink);
  spawnSparkBurst(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, 10, [Palette.pink, Palette.yellow, "white"]);
  if (enemy.health <= 0) {
    enemy.alive = false;
    runState.level.stats.enemiesDefeated += 1;
    // Nueva explosión oficial usando asset real
    spawnExplosion(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, Math.max(enemy.w, enemy.h) * 1.4);
    spawnSparkBurst(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, 18, [Palette.yellow, Palette.pink, Palette.cyan, "white"]);
    spawnFloatingText(enemy.x + enemy.w / 2, enemy.y - 10, "Enemigo fuera!", Palette.pink);
    playSfx("damage", 0.55);
  } else {
    playSfx("damage", 0.35);
  }
}

function updateActivators(deltaSeconds) {
  const playerRect = getPlayerRect(runState.player);
  for (const activator of runState.level.activators) {
    activator.pulse += deltaSeconds * 3.4;
    if (activator.active) continue;
    const activatorRect = {
      x: activator.x - activator.radius,
      y: activator.y - activator.radius,
      w: activator.radius * 2,
      h: activator.radius * 2,
    };
    if (rectsOverlap(playerRect, activatorRect)) {
      activator.active = true;
      runState.level.stats.activatorsActive += 1;
      spawnDust(activator.x, activator.y, 10, Palette.green);
      spawnFloatingText(activator.x, activator.y - 24, "Runa activa", Palette.green);
      playSfx("collect", 0.55);
    }
  }
}

function handleHazards() {
  if (runState.player.invulnTimer > 0) return;
  const playerRect = getPlayerRect(runState.player);
  for (const trap of runState.level.traps) {
    if (rectsOverlap(playerRect, trap)) {
      applyDamage(1, "trampa");
      break;
    }
  }
}

function applyDamage(amount, source) {
  const player = runState.player;
  if (!player || player.invulnTimer > 0) return;

  if (player.blocking && source === "enemigo") {
    player.invulnTimer = 0.35;
    spawnSparkBurst(player.x, player.y - 92, 10, [Palette.sky, "white", Palette.yellow]);
    spawnFloatingText(player.x, player.y - 146, "Bloqueo!", Palette.sky);
    playSfx("block", 0.55);
    return;
  }

  player.hearts = Math.max(0, player.hearts - amount);
  player.invulnTimer = 1.1;
  player.vx = source === "enemigo" ? (player.facing === "left" ? 180 : -180) : 0;
  player.vy = -220;
  spawnFloatingText(player.x, player.y - 150, "-1 corazon", Palette.red);
  spawnSparkBurst(player.x, player.y - 100, 12, [Palette.red, Palette.orange, "white"]);
  playSfx("damage", 0.5);

  if (player.hearts <= 0) {
    restartCurrentStage();
    return;
  }

  const respawnPoint = player.respawnPoint || runState.level.spawn;
  player.x = respawnPoint.x;
  player.y = respawnPoint.y;
}

function restartCurrentStage() {
  startLevel(runState.currentStage, GameConfig.baseHearts);
  runState.sceneId = sceneFromStage(runState.currentStage);
  setBanner("Olivia vuelve al inicio de la etapa con 5 corazones.");
}

function handleGoal() {
  const level = runState.level;
  const playerRect = getPlayerRect(runState.player);
  if (!level.goal.active) return;
  if (rectsOverlap(playerRect, level.goal)) {
    beginClearSequence();
  }
}

function beginClearSequence() {
  if (runState.clearSequence) return;
  // Guarda progreso en slot
  const slot = runState.activeSlotId ? getSlot(runState.activeSlotId) : null;
  const stage = runState.currentStage;
  const nextStage = stage < 3 ? stage + 1 : null;

  if (slot) {
    const completedStages = [...new Set([...slot.completedStages, stage])].sort((a, b) => a - b);
    const unlockedStages = nextStage ? [...new Set([...slot.unlockedStages, nextStage])].sort((a, b) => a - b) : [1, 2, 3];
    updateSlot(slot.slotId, {
      isEmpty: false,
      currentStage: nextStage || 3,
      completedStages,
      unlockedStages,
      hearts: GameConfig.baseHearts,
      gameCompleted: stage === 3,
      lastPlayedAt: new Date().toISOString(),
    });
  }

  runState.player.celebrationOverride = "happy";
  runState.player.vx = 0;
  runState.player.vy = 0;
  runState.clearSequence = { phase: "happy", timer: 0 };
  playSfx("collect", 0.7);
  spawnSparkBurst(runState.player.x, runState.player.y - 120, 22, [Palette.yellow, Palette.pink, Palette.cyan, "white"]);
  setBanner("¡Etapa superada!", true);
  // Sonido de victoria con pequeño delay
  window.setTimeout(() => playSfx("levelPassed", 0.7), 180);
}

function updateStageRules() {
  const level = runState.level;
  const player = runState.player;

  if (level.stage === 1) {
    const allDone = Object.values(player.tutorialFlags).every(Boolean);
    level.goal.active = allDone;
    if (!allDone) {
      setBanner(getTutorialPrompt(player), false);
    } else {
      setBanner("¡Toca la flor para ganar!", false);
    }
  }

  if (level.stage === 2) {
    level.goal.active = level.stats.collected >= level.stats.targetCollectibles;
    setBanner("", false);
  }

  if (level.stage === 3) {
    level.goal.active =
      level.stats.enemiesDefeated >= level.stats.targetEnemies &&
      level.stats.activatorsActive >= level.stats.targetActivators;
    setBanner("", false);
  }
}

/* =====================
   HUD (final plates + iconos)
   ===================== */

function syncHud() {
  if (!isGameplayScene(runState.sceneId) || !runState.level || !runState.player) {
    dom.hud.classList.add("is-hidden");
    return;
  }

  dom.hud.classList.remove("is-hidden");
  dom.hudStage.textContent = `ETAPA ${runState.currentStage}`;
  renderMissionState();
  renderHearts();
  renderMagicState();
}

function renderHearts() {
  const max = runState.player.maxHearts;
  const current = runState.player.hearts;
  const hearts = Array.from({ length: max }, (_, index) => {
    const full = index < current;
    return `<span class="heart ${full ? "" : "is-empty"}"></span>`;
  }).join("");
  dom.hudHearts.innerHTML = `<span class="heart-list">${hearts}</span>`;
}

function renderMagicState() {
  if (runState.player.magicCooldown <= 0) {
    dom.hudMagic.textContent = "MAGIA LISTA";
  } else {
    dom.hudMagic.textContent = `MAGIA ${runState.player.magicCooldown.toFixed(1)}s`;
  }
}

function renderMissionState() {
  dom.hudMission.textContent = getHudMissionText(runState.level);
}

function getHudMissionText(level) {
  const stats = level.stats || {};

  if (level.stage === 1) {
    const tutorialDone = Object.values(runState.player.tutorialFlags).filter(Boolean).length;
    return `ACCIONES ${tutorialDone}/8`;
  }

  if (level.stage === 2) {
    return `CRISTALES ${stats.collected}/${stats.targetCollectibles}`;
  }

  return `ENEMIGOS ${stats.enemiesDefeated}/${stats.targetEnemies} · RUNAS ${stats.activatorsActive}/${stats.targetActivators}`;
}

function setBanner(text, forceVisible = false) {
  runState.bannerText = text;
  dom.banner.textContent = text;
  if (text || forceVisible) {
    dom.banner.classList.remove("is-hidden");
  } else {
    dom.banner.classList.add("is-hidden");
  }
}

function getTutorialPrompt(player) {
  if (!player.tutorialFlags.moveRight) return "Muévete a la derecha con la flecha derecha.";
  if (!player.tutorialFlags.moveLeft) return "Ahora muévete a la izquierda con la flecha izquierda.";
  if (!player.tutorialFlags.jump) return "Salta con Espacio para subir a las plataformas.";
  if (!player.tutorialFlags.attack) return "Usa A para dar un golpe básico.";
  if (!player.tutorialFlags.kick) return "Usa S para dar una patada.";
  if (!player.tutorialFlags.magic) return "Usa D para lanzar la magia de Olivia.";
  if (!player.tutorialFlags.duck) return "Usa la flecha abajo para agacharte.";
  if (!player.tutorialFlags.slide) return "Usa Abajo + Espacio para deslizarte.";
  return "Ya casi está. Busca la salida brillante.";
}

/* =====================
   RENDER
   ===================== */

function render() {
  const ctx = dom.ctx;
  ctx.clearRect(0, 0, GameConfig.width, GameConfig.height);

  if (isGameplayScene(runState.sceneId) || runState.sceneId === SceneId.PAUSE_MENU) {
    renderGameplayScene();
    return;
  }
  renderBackdropOnly();
}

function renderBackdropOnly() {
  const ctx = dom.ctx;
  const gradient = ctx.createLinearGradient(0, 0, 0, GameConfig.height);
  gradient.addColorStop(0, "#7ee2ff");
  gradient.addColorStop(0.55, "#d5fbff");
  gradient.addColorStop(1, "#fff9cc");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, GameConfig.width, GameConfig.height);
  drawSparkles(36, runState.elapsed);
}

function renderGameplayScene() {
  const level = runState.level;
  if (!level) { renderBackdropOnly(); return; }

  const ctx = dom.ctx;
  const cam = runState.camera;

  ctx.save();
  ctx.translate(-Math.round(cam.x), -Math.round(cam.y));

  drawStageBackground(level);
  drawPlatforms(level.platforms);
  drawGoal(level.goal);
  drawTraps(level.traps);
  drawBreakables(level.breakables);
  drawPickups(level.pickups);
  drawCheckpoints(level.checkpoints || []);
  drawActivators(level.activators);
  drawEnemies(level.enemies);
  drawExplosions(runState.explosions);
  drawProjectiles(runState.projectiles);
  drawPlayer(runState.player);
  drawParticles(runState.particles);
  drawFloatingTexts(runState.floatingTexts);

  ctx.restore();

  drawSparkles(level.biome === "magic" ? 34 : 22, runState.elapsed);
}

function drawStageBackground(level) {
  const ctx = dom.ctx;
  const image = assets.images[level.backgroundKey];
  const worldW = level.worldWidth || GameConfig.width;
  if (image) {
    const scale = GameConfig.height / image.height;
    const drawHeight = GameConfig.height;
    const drawWidth = image.width * scale;
    const targetW = Math.max(drawWidth, worldW);
    ctx.drawImage(image, 0, 0, image.width, image.height, 0, 0, targetW, drawHeight);
    const overlay = ctx.createLinearGradient(0, 0, 0, GameConfig.height);
    overlay.addColorStop(0, "rgba(255, 255, 255, 0.08)");
    overlay.addColorStop(0.58, "rgba(255, 255, 255, 0.03)");
    overlay.addColorStop(1, "rgba(255, 255, 255, 0.14)");
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, targetW, GameConfig.height);
    return;
  }
  const gradient = ctx.createLinearGradient(0, 0, 0, GameConfig.height);
  gradient.addColorStop(0, "#5bd1ff");
  gradient.addColorStop(0.54, "#c6f8ff");
  gradient.addColorStop(1, "#fff5b5");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, worldW, GameConfig.height);
}

function drawSparkles(count, elapsed) {
  const ctx = dom.ctx;
  for (let index = 0; index < count; index += 1) {
    const x = (index * 211) % GameConfig.width;
    const y = (index * 97) % 310 + (index % 3) * 22;
    const pulse = 0.55 + Math.sin(elapsed * 2.6 + index) * 0.35;
    const size = 3 + (index % 4);
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = 0.3 + pulse * 0.6;
    ctx.fillStyle = index % 5 === 0 ? Palette.yellow : index % 3 === 0 ? Palette.pink : "white";
    ctx.fillRect(-size / 2, -size * 1.5, size, size * 3);
    ctx.fillRect(-size * 1.5, -size / 2, size * 3, size);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function drawPlatforms(platforms) {
  const ctx = dom.ctx;
  for (const platform of platforms) {
    if (platform.render === false) continue;
    const isGround = platform.kind === "ground";
    if (platform.spriteKey && assets.images[platform.spriteKey]) {
      const sprite = assets.images[platform.spriteKey];
      const aspect = sprite.width / sprite.height;
      const isIcePlatform = platform.spriteKey === "etapa02Ice" || platform.spriteKey === "etapa02IceLarge";
      const drawHeight = isIcePlatform
        ? Math.max(platform.h + 18, platform.w / aspect)
        : Math.max(platform.h + 18, platform.w / aspect);
      const drawWidth = isIcePlatform ? platform.w + 12 : platform.w + 18;
      const drawX = platform.x - (drawWidth - platform.w) / 2;
      const drawY = isIcePlatform
        ? platform.y - 2
        : platform.y - (drawHeight - platform.h) / 2;
      ctx.drawImage(sprite, drawX, drawY, drawWidth, drawHeight);
      continue;
    }
    const gradient = ctx.createLinearGradient(platform.x, platform.y, platform.x, platform.y + platform.h);
    gradient.addColorStop(0, isGround ? "#53ef49" : "#7cff3a");
    gradient.addColorStop(1, isGround ? "#22be66" : "#32ca7a");
    ctx.fillStyle = gradient;
    roundRect(ctx, platform.x, platform.y, platform.w, platform.h, 14, true, false);
  }
}

function drawGoal(goal) {
  const ctx = dom.ctx;
  const centerX = goal.x + goal.w / 2;
  const centerY = goal.y + goal.h / 2;
  const sprite = goal.spriteKey ? assets.images[goal.spriteKey] : null;

  ctx.save();
  ctx.translate(centerX, centerY);
  if (goal.active) {
    const haloRadius = Math.max(goal.w, goal.h) * 0.75;
    const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, haloRadius);
    halo.addColorStop(0, "rgba(255,255,255,0.78)");
    halo.addColorStop(0.5, "rgba(255,240,96,0.55)");
    halo.addColorStop(1, "rgba(255,240,96,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
    ctx.fill();
  }
  if (sprite) {
    const pulse = goal.active ? 1 + Math.sin(runState.elapsed * 4) * 0.06 : 1;
    ctx.scale(pulse, pulse);
    ctx.globalAlpha = goal.active ? 1 : 0.6;
    ctx.drawImage(sprite, -goal.w / 2, -goal.h / 2, goal.w, goal.h);
    ctx.globalAlpha = 1;
  } else {
    const pulse = 1 + Math.sin(runState.elapsed * 4) * 0.06;
    ctx.scale(pulse, pulse);
    ctx.strokeStyle = goal.active ? Palette.yellow : Palette.sky;
    ctx.lineWidth = 8;
    roundRect(ctx, -goal.w / 2 + 10, -goal.h / 2 + 10, goal.w - 20, goal.h - 20, 20, false, true);
  }
  ctx.restore();
}

function drawTraps(traps) {
  const ctx = dom.ctx;
  for (const trap of traps) {
    const sprite = trap.spriteKey ? assets.images[trap.spriteKey] : null;
    if (sprite) {
      const aspect = sprite.width / sprite.height;
      const drawH = trap.h * 3.2;
      const drawW = drawH * aspect;
      const drawX = trap.x + (trap.w - drawW) / 2;
      const drawY = trap.y - (drawH - trap.h);
      ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
      continue;
    }
    ctx.fillStyle = "#ff6c48";
    for (let x = trap.x; x < trap.x + trap.w; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, trap.y + trap.h);
      ctx.lineTo(x + 9, trap.y);
      ctx.lineTo(x + 18, trap.y + trap.h);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawBreakables(breakables) {
  const ctx = dom.ctx;
  for (const breakable of breakables) {
    if (breakable.destroyed) continue;
    const sprite = breakable.spriteKey ? assets.images[breakable.spriteKey] : null;
    if (sprite) {
      const aspect = sprite.width / sprite.height;
      const drawHeight = breakable.h;
      const drawWidth = drawHeight * aspect;
      const drawX = breakable.x + (breakable.w - drawWidth) / 2;
      const drawY = breakable.y;
      ctx.drawImage(sprite, drawX, drawY, drawWidth, drawHeight);
      continue;
    }
    const gradient = ctx.createLinearGradient(breakable.x, breakable.y, breakable.x, breakable.y + breakable.h);
    gradient.addColorStop(0, "#ffae4d");
    gradient.addColorStop(1, "#ff6d2d");
    ctx.fillStyle = gradient;
    roundRect(ctx, breakable.x, breakable.y, breakable.w, breakable.h, 10, true, false);
  }
}

function drawPickups(pickups) {
  const ctx = dom.ctx;
  const star = assets.images.iconoEstrella;
  for (const pickup of pickups) {
    if (pickup.hidden || pickup.collected) continue;
    const bob = Math.sin(runState.elapsed * 3.8 + pickup.bobOffset) * 5;
    const size = pickup.radius * 2.6;
    const px = pickup.x;
    const py = pickup.y + bob;
    if (star) {
      // glow
      const glow = ctx.createRadialGradient(px, py, 4, px, py, size);
      glow.addColorStop(0, "rgba(255, 248, 160, 0.6)");
      glow.addColorStop(1, "rgba(255, 248, 160, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(star, px - size / 2, py - size / 2, size, size);
    } else {
      drawArtifact(px, py, pickup.radius);
    }
  }
}

function drawArtifact(x, y, radius) {
  const ctx = dom.ctx;
  ctx.save();
  ctx.translate(x, y);
  const gradient = ctx.createLinearGradient(0, -radius, 0, radius);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.38, "#9cefff");
  gradient.addColorStop(1, "#8b6fff");
  ctx.fillStyle = gradient;
  ctx.strokeStyle = "rgba(255,255,255,0.88)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.lineTo(radius * 0.8, -radius * 0.1);
  ctx.lineTo(radius * 0.38, radius);
  ctx.lineTo(-radius * 0.38, radius);
  ctx.lineTo(-radius * 0.8, -radius * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawActivators(activators) {
  const ctx = dom.ctx;
  for (const activator of activators) {
    const pulse = 1 + Math.sin(activator.pulse) * 0.08;
    const sprite = activator.spriteKey ? assets.images[activator.spriteKey] : null;
    ctx.save();
    ctx.translate(activator.x, activator.y);
    ctx.scale(pulse, pulse);
    const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, activator.radius * 2.2);
    glow.addColorStop(0, activator.active ? "rgba(96, 255, 144, 0.55)" : "rgba(160, 110, 255, 0.35)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, activator.radius * 2.2, 0, Math.PI * 2);
    ctx.fill();
    if (sprite) {
      const size = activator.radius * 2.4;
      ctx.globalAlpha = activator.active ? 1 : 0.85;
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = activator.active ? "rgba(16, 216, 93, 0.34)" : "rgba(125, 44, 255, 0.22)";
      ctx.beginPath();
      ctx.arc(0, 0, activator.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = activator.active ? Palette.green : Palette.violet;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, activator.radius - 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawCheckpoints(checkpoints) {
  const ctx = dom.ctx;
  for (const checkpoint of checkpoints) {
    const spriteKey = checkpoint.active ? "checkpointActivo" : "checkpointInactivo";
    const sprite = assets.images[spriteKey];
    const poleBaseY = checkpoint.respawnY + 26 + (checkpoint.flagOffsetY || 0);
    if (sprite) {
      const aspect = sprite.width / sprite.height;
      const drawH = checkpoint.h + 18;
      const drawW = drawH * aspect;
      const drawX = checkpoint.x + (checkpoint.w - drawW) / 2;
      const drawY = poleBaseY - drawH;
      ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
      continue;
    }
    ctx.save();
    ctx.translate(checkpoint.x, poleBaseY - checkpoint.h);
    ctx.fillStyle = "#8c6b30";
    ctx.fillRect(20, 8, 8, checkpoint.h - 8);
    ctx.fillStyle = checkpoint.active ? Palette.yellow : Palette.cyan;
    ctx.beginPath();
    ctx.moveTo(28, 16);
    ctx.lineTo(56, 28);
    ctx.lineTo(28, 40);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawEnemies(enemies) {
  const ctx = dom.ctx;
  for (const enemy of enemies) {
    if (!enemy.alive) continue;
    ctx.save();
    ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
    const squash = 1 + Math.sin(runState.elapsed * 6 + enemy.x * 0.01) * 0.04;
    ctx.scale(1 / squash, squash);
    const sprite = assets.images[enemy.spriteKey];
    if (sprite) {
      const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, enemy.w * 0.9);
      glow.addColorStop(0, enemy.hurtTimer > 0 ? "rgba(255,255,255,0.42)" : "rgba(255, 240, 160, 0.2)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.w * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(sprite, -enemy.w / 2, -enemy.h / 2, enemy.w, enemy.h);
      if (enemy.hurtTimer > 0) {
        ctx.globalAlpha = enemy.hurtTimer / 0.18;
        ctx.fillStyle = "rgba(255,255,255,0.48)";
        roundRect(ctx, -enemy.w / 2, -enemy.h / 2, enemy.w, enemy.h, 18, true, false);
      }
    }
    ctx.restore();
  }
}

function drawProjectiles(projectiles) {
  const ctx = dom.ctx;
  const ball = assets.images.magicBall;
  for (const projectile of projectiles) {
    // trail / glow
    const glow = ctx.createRadialGradient(projectile.x, projectile.y, 3, projectile.x, projectile.y, projectile.radius * 2.8);
    glow.addColorStop(0, "rgba(255,255,255,0.85)");
    glow.addColorStop(0.4, "rgba(210, 140, 255, 0.55)");
    glow.addColorStop(1, "rgba(125, 44, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, projectile.radius * 2.8, 0, Math.PI * 2);
    ctx.fill();

    if (ball) {
      const size = projectile.radius * 3.2;
      ctx.save();
      ctx.translate(projectile.x, projectile.y);
      const wobble = Math.sin(projectile.spin) * 0.08;
      ctx.scale(projectile.direction, 1);
      ctx.rotate(wobble);
      ctx.drawImage(ball, -size / 2, -size / 2, size, size);
      ctx.restore();
    } else {
      ctx.fillStyle = Palette.violet;
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPlayer(player) {
  const ctx = dom.ctx;
  const clip = getPlayerClip(player);
  const image = assets.images[clip.image];
  if (!image) return;

  const drawHeight = clip.targetHeight + player.collectBounce * 80;
  const drawWidth = (image.width / image.height) * drawHeight;
  const baseX = player.x + clip.offsetX;
  const baseY = player.y + clip.offsetY;
  const bob = player.onGround && Math.abs(player.vx) < 12 ? Math.sin(runState.elapsed * 4.6) * 4 : 0;
  const landingStretch = player.landingBounce > 0 ? 1 + player.landingBounce * 0.3 : 1;
  const landingSquash = player.landingBounce > 0 ? 1 - player.landingBounce * 0.16 : 1;

  ctx.save();
  ctx.translate(baseX, baseY + bob);
  ctx.scale(landingSquash, landingStretch);

  if (player.invulnTimer > 0 && Math.sin(runState.elapsed * 24) > 0) {
    ctx.globalAlpha = 0.55;
  }

  if (player.magicCastFlash > 0) {
    const aura = ctx.createRadialGradient(0, -84, 10, 0, -84, 74);
    aura.addColorStop(0, "rgba(255,255,255,0.9)");
    aura.addColorStop(0.4, "rgba(206, 149, 255, 0.55)");
    aura.addColorStop(1, "rgba(206, 149, 255, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -84, 74, 0, Math.PI * 2);
    ctx.fill();
  }

  // Si está en la secuencia de celebración, un pequeño brinco feliz
  if (player.celebrationOverride) {
    const celebrationBob = Math.sin(runState.elapsed * 7) * 10;
    ctx.translate(0, celebrationBob);
  }

  ctx.drawImage(image, -drawWidth / 2, -drawHeight, drawWidth, drawHeight);
  ctx.restore();
}

function getPlayerClip(player) {
  if (player.celebrationOverride === "celebration") return AnimationManifest.celebrationFront;
  if (player.celebrationOverride === "happy") return AnimationManifest.happyFront;
  if (player.slideTimer > 0) return player.facing === "left" ? AnimationManifest.slideLeft : AnimationManifest.slideRight;
  if (player.kickTimer > 0) return player.facing === "left" ? AnimationManifest.kickLeft : AnimationManifest.kickRight;
  if (player.attackTimer > 0) return player.facing === "left" ? AnimationManifest.punchLeft : AnimationManifest.punchRight;
  if (player.magicCastFlash > 0.04) return player.facing === "left" ? AnimationManifest.magicLeft : AnimationManifest.magicRight;
  if (player.blocking) return player.facing === "left" ? AnimationManifest.blockLeft : AnimationManifest.blockRight;
  if (player.ducking) return player.facing === "left" ? AnimationManifest.duckLeft : AnimationManifest.duckRight;
  if (!player.onGround) return player.facing === "left" ? AnimationManifest.jumpLeft : AnimationManifest.jumpRight;
  if (Math.abs(player.vx) > 36) return player.facing === "left" ? AnimationManifest.runLeft : AnimationManifest.runRight;
  return player.facing === "left" ? AnimationManifest.idleLeft : AnimationManifest.idleRight;
}

/* =====================
   EXPLOSIONS (asset real)
   ===================== */

function spawnExplosion(x, y, targetSize) {
  runState.explosions.push({
    id: nextId("boom"),
    x, y,
    size: targetSize,
    life: 0.65,
    maxLife: 0.65,
  });
}

function updateExplosions(deltaSeconds) {
  runState.explosions = runState.explosions.filter((exp) => {
    exp.life -= deltaSeconds;
    return exp.life > 0;
  });
}

function drawExplosions(explosions) {
  const ctx = dom.ctx;
  const sprite = assets.images.enemyExplosion;
  for (const exp of explosions) {
    const progress = 1 - exp.life / exp.maxLife;
    const scale = 0.6 + progress * 0.9;
    const alpha = progress < 0.75 ? 1 : Math.max(0, 1 - (progress - 0.75) * 4);
    ctx.save();
    ctx.translate(exp.x, exp.y);
    ctx.globalAlpha = alpha;
    if (sprite) {
      const size = exp.size * scale;
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
    } else {
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, exp.size * scale);
      g.addColorStop(0, "rgba(255, 255, 220, 0.95)");
      g.addColorStop(0.4, "rgba(255, 160, 90, 0.7)");
      g.addColorStop(1, "rgba(255, 90, 40, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, exp.size * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/* =====================
   PARTICLES & TEXT
   ===================== */

function updateParticles(deltaSeconds) {
  runState.particles = runState.particles.filter((particle) => {
    particle.life -= deltaSeconds;
    particle.x += particle.vx * deltaSeconds;
    particle.y += particle.vy * deltaSeconds;
    particle.vy += (particle.gravity ?? 180) * deltaSeconds;
    return particle.life > 0;
  });
}

function drawParticles(particles) {
  const ctx = dom.ctx;
  for (const particle of particles) {
    ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
    ctx.fillStyle = particle.color;
    if (particle.kind === "spark") {
      ctx.fillRect(particle.x - particle.size / 2, particle.y - particle.size * 1.8, particle.size, particle.size * 3.6);
      ctx.fillRect(particle.x - particle.size * 1.8, particle.y - particle.size / 2, particle.size * 3.6, particle.size);
    } else {
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    }
  }
  ctx.globalAlpha = 1;
}

function spawnDust(x, y, count, color) {
  for (let index = 0; index < count; index += 1) {
    runState.particles.push({
      id: nextId("dust"),
      x, y,
      vx: -110 + Math.random() * 220,
      vy: -140 + Math.random() * 180,
      size: 4 + Math.random() * 6,
      color,
      life: 0.48 + Math.random() * 0.25,
      maxLife: 0.65,
      gravity: 180,
      kind: "dust",
    });
  }
}

function spawnSparkBurst(x, y, count, colors) {
  for (let index = 0; index < count; index += 1) {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.38;
    const speed = 90 + Math.random() * 170;
    runState.particles.push({
      id: nextId("spark"),
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 70,
      size: 2 + Math.random() * 3,
      color: colors[index % colors.length],
      life: 0.22 + Math.random() * 0.22,
      maxLife: 0.44,
      gravity: 60,
      kind: "spark",
    });
  }
}

function spawnFloatingText(x, y, text, color) {
  runState.floatingTexts.push({
    id: nextId("text"),
    x, y, text, color,
    life: 0.8, maxLife: 0.8,
  });
}

function updateFloatingTexts(deltaSeconds) {
  runState.floatingTexts = runState.floatingTexts.filter((label) => {
    label.life -= deltaSeconds;
    label.y -= 26 * deltaSeconds;
    return label.life > 0;
  });
}

function drawFloatingTexts(texts) {
  const ctx = dom.ctx;
  for (const label of texts) {
    ctx.globalAlpha = Math.max(0, label.life / label.maxLife);
    ctx.fillStyle = label.color;
    ctx.font = "bold 22px 'Upheaval', Impact, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label.text, label.x, label.y);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "start";
}

/* =====================
   GEOM & UTILS
   ===================== */

function getPlayerRect(player) {
  return {
    x: player.x - player.width / 2,
    y: player.y - player.height,
    w: player.width,
    h: player.height,
  };
}

function getAttackHitbox(player) {
  if (player.slideTimer > 0) {
    const width = 110; const height = 50;
    const offsetX = player.facing === "left" ? -88 : 88;
    return { x: player.x + offsetX - width / 2, y: player.y - 64, w: width, h: height };
  }
  if (player.kickTimer > 0) {
    const width = 104; const height = 60;
    const offsetX = player.facing === "left" ? -90 : 90;
    return { x: player.x + offsetX - width / 2, y: player.y - 108, w: width, h: height };
  }
  if (player.attackTimer <= 0.08) return null;
  const width = 86; const height = 70;
  const offsetX = player.facing === "left" ? -78 : 78;
  return { x: player.x + offsetX - width / 2, y: player.y - 116, w: width, h: height };
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function clampNumber(value, min, max, fallback = min) {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

function isDown(controlCodes) {
  return controlCodes.some((code) => input.down.has(code));
}

function wasPressed(controlCodes) {
  return controlCodes.some((code) => input.pressed.has(code));
}

function nextId(prefix) {
  entityCounter += 1;
  return `${prefix}-${entityCounter}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.lineTo(x + width - safeRadius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  ctx.lineTo(x + width, y + height - safeRadius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  ctx.lineTo(x + safeRadius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  ctx.lineTo(x, y + safeRadius);
  ctx.quadraticCurveTo(x, y, x + safeRadius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

window.addEventListener("DOMContentLoaded", boot);
