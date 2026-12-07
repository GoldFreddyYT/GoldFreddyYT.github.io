/*:
 * @target MZ
 * @plugindesc Inevitable attached shadow (screen-locked, barely off-screen, 2x, linear) -> Shelter.
 * @author OW
 * @help OW_InevitableShadow.js
 * Script calls:
 *   OW_Shadow.start()
 *   OW_Shadow.start({image:"$$MIMIC SHEET", mapId:24, x:14, y:11, dir:2, duration:600, delay:120, offsetX:560, se:"Shock1"})
 *   OW_Shadow.start("$$MIMIC SHEET") // shorthand image
 *   OW_Shadow.stop()
 *   OW_Shadow.isActive()
 *
 * Plugin Commands: StartInevitable / StopInevitable
 *
 * @param mazeMapId
 * @text Maze / Nightmare Map
 * @type number
 * @min 1
 * @default 26
 *
 * @param shadowImage
 * @text Shadow Image
 * @type string
 * @default $$MIMIC SHEET
 *
 * @param shadowIndex
 * @text Shadow Index
 * @type number
 * @min 0
 * @max 7
 * @default 0
 *
 * @param catchMapId
 * @text Catch Destination Map
 * @type number
 * @min 1
 * @default 24
 *
 * @param catchX
 * @text Catch X
 * @type number
 * @min 0
 * @default 14
 *
 * @param catchY
 * @text Catch Y
 * @type number
 * @min 0
 * @default 11
 *
 * @param catchDir
 * @text Catch Direction
 * @type number
 * @min 1
 * @default 2
 *
 * @param fadeType
 * @text Fade Type
 * @type select
 * @option Black
 * @value 0
 * @option White
 * @value 1
 * @option None
 * @value 2
 * @default 0
 *
 * @param delay
 * @text Catch Delay (frames)
 * @type number
 * @min 0
 * @default 120
 *
 * @param duration
 * @text Duration to Catch (frames)
 * @type number
 * @min 60
 * @default 600
 * @desc Linear time from spawn (after delay) to touch. 600=10s at 60fps
 *
 * @param offsetX
 * @text Offset X (px)
 * @type number
 * @min -2000
 * @max 2000
 * @default 0
 * @desc 0 = auto barely off-screen right (boxWidth/2+64). Override for custom edge.
 *
 * @param offsetY
 * @text Offset Y (px)
 * @type number
 * @min -2000
 * @max 2000
 * @default 0
 *
 * @param clearTint
 * @text Clear Tint on Catch
 * @type boolean
 * @on Yes
 * @off No
 * @default true
 * @desc Remove screen tint (red nightmare) before transfer.
 *
 * @param clearWeather
 * @text Clear Weather on Catch
 * @type boolean
 * @on Yes
 * @off No
 * @default true
 * @desc Remove rain/storm before transfer.
 *
 * @param clearVignette
 * @text Clear Vignette on Catch
 * @type boolean
 * @on Yes
 * @off No
 * @default false
 *
 * @param onCatchCommonEvent
 * @text Common Event on Catch
 * @type common_event
 * @default 0
 * @desc Run this Common Event exactly when caught (before transfer).
 *
 * @param onCatchScript
 * @text Script on Catch (JS)
 * @type string
 * @default
 * @desc JS executed on catch: function(s,mapId,x,y){ ... } with s = state.
 *
 * @param seCatch
 * @text SE on Catch
 * @type file
 * @dir audio/se/
 * @default Shock1
 *
 * @command StartInevitable
 * @text Start Inevitable Shadow
 * @desc Spawn attached shadow (only on maze map)
 *
 * @arg image
 * @text Image Override
 * @type string
 * @default
 *
 * @arg mapId
 * @text Destination Map
 * @type number
 * @min 1
 * @default 0
 *
 * @arg x
 * @text Dest X
 * @type number
 * @min 0
 * @default 0
 *
 * @arg y
 * @text Dest Y
 * @type number
 * @min 0
 * @default 0
 *
 * @arg dir
 * @text Dest Dir
 * @type number
 * @min 0
 * @default 0
 *
 * @arg duration
 * @text Duration Override
 * @type number
 * @min 0
 * @default 0
 *
 * @arg delay
 * @text Delay Override
 * @type number
 * @min 0
 * @default 0
 *
 * @arg offsetX
 * @text OffsetX Override
 * @type number
 * @min -2000
 * @max 2000
 * @default 0
 *
 * @arg offsetY
 * @text OffsetY Override
 * @type number
 * @min -2000
 * @max 2000
 * @default 0
 *
 * @arg se
 * @text SE Override
 * @type file
 * @dir audio/se/
 * @default
 *
 * @arg clearTint
 * @text Clear Tint Override
 * @type boolean
 * @on Yes
 * @off No
 * @default true
 *
 * @arg clearWeather
 * @text Clear Weather Override
 * @type boolean
 * @on Yes
 * @off No
 * @default true
 *
 * @arg clearVignette
 * @text Clear Vignette Override
 * @type boolean
 * @on Yes
 * @off No
 * @default false
 *
 * @arg commonEvent
 * @text Common Event Override
 * @type common_event
 * @default 0
 *
 * @arg script
 * @text Script Override (JS)
 * @type string
 * @default
 *
 * @command StopInevitable
 * @text Stop Shadow
 * @desc Despawn and cancel chase
 */

(() => {
  const PLUGIN_NAME = "OW_InevitableShadow";
  const p = PluginManager.parameters(PLUGIN_NAME);
  const CFG = {
    mazeMapId: Number(p.mazeMapId || 26),
    shadowImage: String(p.shadowImage || "$$MIMIC SHEET"),
    shadowIndex: Number(p.shadowIndex || 0),
    catchMapId: Number(p.catchMapId || 24),
    catchX: Number(p.catchX || 14),
    catchY: Number(p.catchY || 11),
    catchDir: Number(p.catchDir || 2),
    fadeType: Number(p.fadeType || 0),
    delay: Number(p.delay || 120),
    duration: Number(p.duration || 600),
    offsetX: Number(p.offsetX || 0),
    offsetY: Number(p.offsetY || 0),
    seCatch: String(p.seCatch || "Shock1"),
    clearTint: String(p.clearTint || "true") === "true",
    clearWeather: String(p.clearWeather || "true") === "true",
    clearVignette: String(p.clearVignette || "false") === "true",
    onCatchCommonEvent: Number(p.onCatchCommonEvent || 0),
    onCatchScript: String(p.onCatchScript || "")
  };
  // compat: old speed param -> duration approximation
  if (p.speed && !p.duration) {
    const sp = Number(p.speed || 4.9);
    // speed 4.9 ~ 13 tiles in ~600f, map to duration 600
    CFG.duration = Math.round(600 * (4.9 / sp));
  }
  console.log("[OW_Shadow] loaded CFG", CFG);

  function sysState() {
    if (!$gameSystem) return null;
    if (!$gameSystem._owShadow) {
      $gameSystem._owShadow = {
        active: false, delay: 0, progress: 0, duration: CFG.duration,
        offsetX: CFG.offsetX, offsetY: CFG.offsetY,
        image: CFG.shadowImage, index: CFG.shadowIndex,
        catchMapId: CFG.catchMapId, catchX: CFG.catchX, catchY: CFG.catchY, catchDir: CFG.catchDir, fadeType: CFG.fadeType, se: CFG.seCatch,
        clearTint: CFG.clearTint, clearWeather: CFG.clearWeather, clearVignette: CFG.clearVignette,
        onCatchCommonEvent: CFG.onCatchCommonEvent, onCatchScript: CFG.onCatchScript,
        dir: 2, pattern: 1, animCount: 0
      };
    }
    const s = $gameSystem._owShadow;
    if (s.progress === undefined) s.progress = 0;
    if (s.duration === undefined) s.duration = CFG.duration;
    if (s.offsetX === undefined) s.offsetX = CFG.offsetX;
    if (s.offsetY === undefined) s.offsetY = CFG.offsetY;
    if (s.clearTint === undefined) s.clearTint = CFG.clearTint;
    if (s.clearWeather === undefined) s.clearWeather = CFG.clearWeather;
    if (s.clearVignette === undefined) s.clearVignette = CFG.clearVignette;
    if (s.onCatchCommonEvent === undefined) s.onCatchCommonEvent = CFG.onCatchCommonEvent;
    if (s.onCatchScript === undefined) s.onCatchScript = CFG.onCatchScript;
    return s;
  }

  let _shadowChar = null;
  let _shadowSprite = null;
  let _lastSpriteset = null;

  function isMazeMap() {
    return $gameMap && $gameMap.mapId() === CFG.mazeMapId;
  }

  function computeBarelyOffScreen() {
    // barely off right edge, linear to center; dash-independent
    // boxWidth is UI-safe (972), Graphics.width 980; use boxWidth for consistency
    const bw = (typeof Graphics !== "undefined" && Graphics.boxWidth) ? Graphics.boxWidth : 816;
    const bh = (typeof Graphics !== "undefined" && Graphics.boxHeight) ? Graphics.boxHeight : 624;
    // half-screen + half sprite (48*2/2=48) + 16 margin = just outside
    const offX = Math.ceil(bw / 2) + 64;
    const offY = 0;
    return { x: offX, y: offY };
  }

  function ensureChar() {
    if (_shadowChar) return _shadowChar;
    if (!$gameMap || !$gamePlayer) { console.log("[OW_Shadow] ensureChar no map/player"); return null; }
    const s = sysState();
    if (!s) { console.log("[OW_Shadow] ensureChar no state"); return null; }
    const c = new Game_Character();
    c.initMembers();
    c._through = true;
    c._walkAnime = true;
    c._stepAnime = true;
    c._directionFix = false;
    c._transparent = false;
    c._opacity = 255;
    c.setPriorityType(1);
    c.setMoveSpeed(4);
    c._characterName = s.image || CFG.shadowImage;
    c._characterIndex = s.index || 0;
    c._isObjectCharacter = ImageManager.isObjectCharacter(c._characterName);
    c._x = $gamePlayer.x;
    c._y = $gamePlayer.y;
    c._realX = $gamePlayer._realX;
    c._realY = $gamePlayer._realY;
    c._direction = s.dir || 2;
    c._pattern = s.pattern || 1;
    c._animationCount = s.animCount || 0;
    c._stopCount = 0;
    // 2x via spritezoom (Sprite_Character.updateOther reads these)
    c._zoom_x = 2;
    c._zoom_y = 2;
    c._target_zoom = 2;
    c._target_zoom_y = 2;
    c._zoom_duration = 0;
    c._is_zooming = false;

    // attached screen-lock: override screenX/Y to be player screen + offset*(1-progress)
    c.screenX = function() {
      const st = sysState();
      const prog = st ? (st.progress || 0) : 0;
      const ox = st ? (st.offsetX || 0) : 0;
      // $gamePlayer.screenX includes scroll; this keeps relative offset constant
      return $gamePlayer.screenX() + ox * (1 - prog);
    };
    c.screenY = function() {
      const st = sysState();
      const prog = st ? (st.progress || 0) : 0;
      const oy = st ? (st.offsetY || 0) : 0;
      return $gamePlayer.screenY() + oy * (1 - prog);
    };
    c.isNearTheScreen = function() { return true; };

    _shadowChar = c;
    console.log("[OW_Shadow] ensureChar created", c._characterName, "zoom 2x, offset", s.offsetX, s.offsetY);
    return c;
  }

  function syncStateToChar() {
    const s = sysState();
    const c = _shadowChar;
    if (!s || !c) return;
    s.dir = c._direction; s.pattern = c._pattern; s.animCount = c._animationCount;
  }

  function spawnOffScreen(opts) {
    const s = sysState();
    if (!s || !$gameMap || !$gamePlayer) { console.log("[OW_Shadow] spawn no state/map/player", !!s, !!$gameMap, !!$gamePlayer); return; }
    console.log("[OW_Shadow] spawnOffScreen called", opts);
    const image = opts.image || s.image || CFG.shadowImage;
    const index = opts.index != null ? opts.index : (s.index ?? CFG.shadowIndex);
    s.image = image; s.index = index;
    s.catchMapId = opts.mapId || CFG.catchMapId;
    s.catchX = opts.x != null ? opts.x : CFG.catchX;
    s.catchY = opts.y != null ? opts.y : CFG.catchY;
    s.catchDir = opts.dir || CFG.catchDir;
    s.fadeType = opts.fadeType != null ? opts.fadeType : CFG.fadeType;
    s.se = opts.se !== undefined ? opts.se : CFG.seCatch;
    s.duration = opts.duration || CFG.duration;
    s.delay = (opts.delay != null ? opts.delay : CFG.delay);
    s.clearTint = opts.clearTint != null ? opts.clearTint : (CFG.clearTint);
    s.clearWeather = opts.clearWeather != null ? opts.clearWeather : (CFG.clearWeather);
    s.clearVignette = opts.clearVignette != null ? opts.clearVignette : (CFG.clearVignette);
    s.onCatchCommonEvent = opts.commonEvent != null ? opts.commonEvent : (opts.onCatchCommonEvent != null ? opts.onCatchCommonEvent : CFG.onCatchCommonEvent);
    s.onCatchScript = opts.script != null ? opts.script : (opts.onCatchScript != null ? opts.onCatchScript : CFG.onCatchScript);

    // offset: barely off-screen right if not overridden
    let offX = opts.offsetX;
    let offY = opts.offsetY;
    if ((offX === undefined || offX === 0) && (CFG.offsetX === 0)) {
      const auto = computeBarelyOffScreen();
      offX = auto.x; offY = auto.y;
      // if user explicitly passed 0 as override, still use auto for default case
      if (opts.offsetX === 0 && opts.offsetY === 0 && !p.offsetX && !p.offsetY) { /* keep auto */ }
    } else {
      if (offX === undefined) offX = CFG.offsetX || computeBarelyOffScreen().x;
      if (offY === undefined) offY = CFG.offsetY || 0;
    }
    // allow explicit 0 offset to mean center (for testing) -> only auto when both 0 and no param
    if (opts.offsetX === 0 && opts.offsetY === 0 && p.offsetX) { offX = 0; offY = 0; }
    if (s.offsetX === 0 && s.offsetY === 0 && !opts.offsetX && !opts.offsetY && !CFG.offsetX && !CFG.offsetY) {
      const auto = computeBarelyOffScreen();
      s.offsetX = auto.x; s.offsetY = auto.y;
    } else {
      s.offsetX = offX; s.offsetY = offY;
    }
    // ensure non-zero for visibility if still 0
    if (s.offsetX === 0 && s.offsetY === 0) { const auto = computeBarelyOffScreen(); s.offsetX = auto.x; s.offsetY = auto.y; }

    s.progress = 0;
    s.dir = 2; s.pattern = 1; s.animCount = 0;
    s.active = true;
    console.log(`[OW_Shadow] spawned attached offset=${s.offsetX},${s.offsetY} delay=${s.delay} duration=${s.duration} maze=${CFG.mazeMapId} player=${$gamePlayer.x},${$gamePlayer.y}`);

    _shadowChar = null;
    ensureChar();
    if (_shadowSprite) _shadowSprite.visible = true;
    ImageManager.loadCharacter(image);
  }

  function stopShadow() {
    const s = sysState();
    if (s) s.active = false;
    if (_shadowSprite) {
      try {
        if (_shadowSprite.parent) _shadowSprite.parent.removeChild(_shadowSprite);
        if (_lastSpriteset && _lastSpriteset._characterSprites) {
          const idx = _lastSpriteset._characterSprites.indexOf(_shadowSprite);
          if (idx >= 0) _lastSpriteset._characterSprites.splice(idx, 1);
        }
      } catch (e) {}
      _shadowSprite.visible = false;
      _shadowSprite = null;
    }
    _shadowChar = null;
    _lastSpriteset = null;
  }

  function onCatch() {
    const s = sysState();
    if (!s) return;
    console.log(`[OW_Shadow] caught -> clearing tint=${s.clearTint} weather=${s.clearWeather} vignette=${s.clearVignette} ce=${s.onCatchCommonEvent}`);
    // clear effects exactly on catch, before your black map handles dialogue
    try {
      if (s.clearTint && $gameScreen) $gameScreen.startTint([0, 0, 0, 0], 15);
    } catch (e) {}
    try {
      if (s.clearWeather && $gameScreen) $gameScreen.changeWeather("none", 0, 15);
    } catch (e) {}
    try {
      if (s.clearVignette && typeof PluginManager !== "undefined" && PluginManager.callCommand) {
        PluginManager.callCommand("Keke_VignetteEffect", "ビネット削除", { "フェードアウト時間": 15, "すべて削除": "true" });
      }
    } catch (e) {}
    try {
      if (s.onCatchCommonEvent && $gameTemp) $gameTemp.reserveCommonEvent(s.onCatchCommonEvent);
    } catch (e) {}
    try {
      if (s.onCatchScript) Function("s","mapId","x","y", s.onCatchScript)(s, s.catchMapId, s.catchX, s.catchY);
    } catch (e) { console.error("[OW_Shadow] onCatchScript error", e); }
    try {
      const seName = s.se || CFG.seCatch;
      if (seName) AudioManager.playSe({ name: seName, pan: 0, pitch: 100, volume: 90 });
    } catch (e) {}
    const mapId = s.catchMapId || CFG.catchMapId;
    const x = s.catchX ?? CFG.catchX;
    const y = s.catchY ?? CFG.catchY;
    const dir = s.catchDir || CFG.catchDir;
    const fade = s.fadeType ?? CFG.fadeType;
    console.log(`[OW_Shadow] caught -> transfer ${mapId} ${x},${y}`);
    stopShadow();
    if ($gamePlayer && $gamePlayer.reserveTransfer) $gamePlayer.reserveTransfer(mapId, x, y, dir, fade);
  }

  let _dbgTick = 0;
  function updateShadow() {
    const s = sysState();
    if (!s || !s.active) return;
    if (!isMazeMap()) { stopShadow(); return; }
    if (!$gamePlayer || $gamePlayer.isTransferring()) return;

    const c = ensureChar();
    if (!c) { console.log("[OW_Shadow] update no char"); return; }

    if (_shadowSprite) {
      _dbgTick++;
      if (_dbgTick % 60 === 0) {
        const scx = c.screenX(), scy = c.screenY();
        const psx = $gamePlayer.screenX(), psy = $gamePlayer.screenY();
        console.log(`[OW_Shadow] tick progress=${(s.progress||0).toFixed(3)} offset=${s.offsetX},${s.offsetY} shadowScreen=${scx},${scy} playerScreen=${psx},${psy} gap=${Math.hypot(scx-psx,scy-psy).toFixed(0)}px vis=${_shadowSprite.visible} zoom=${c._zoom_x}`);
      }
    }

    if (s.delay > 0) { s.delay--; syncStateToChar(); if (s.delay % 60 === 0) console.log("[OW_Shadow] delay", s.delay); return; }

    // linear, dash-independent
    s.progress = Math.min(1, (s.progress || 0) + 1 / (s.duration || CFG.duration));
    // animate stepping
    c._animationCount = (c._animationCount + 1) % 64;
    c._stopCount = 0;
    if (c._animationCount % 8 === 0) {
      c._pattern = (c._pattern + 1) % 4;
      if (c._pattern === 0) c._pattern = 1;
      if (c._pattern > 2) c._pattern = 0;
    }
    // face player (optional, keep down)
    const prog = s.progress;
    // slight direction hint toward player while closing
    if (prog > 0) {
      const dx = (s.offsetX || 0) * (1 - prog);
      const dy = (s.offsetY || 0) * (1 - prog);
      let dir = 2;
      if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? 4 : 6;
      else dir = dy > 0 ? 8 : 2;
      c.setDirection(dir);
    }
    c._characterName = s.image;
    c._characterIndex = s.index;
    c._isObjectCharacter = ImageManager.isObjectCharacter(c._characterName);
    // keep 2x
    c._zoom_x = 2; c._zoom_y = 2;
    syncStateToChar();

    if (s.progress >= 1) { onCatch(); return; }
  }

  function ensureSprite(spriteset) {
    if (!spriteset || !spriteset._tilemap) { console.log("[OW_Shadow] ensureSprite no tilemap"); return null; }
    const c = ensureChar();
    if (!c) { console.log("[OW_Shadow] ensureSprite no char"); return null; }
    if (_shadowSprite && _shadowSprite.parent === spriteset._tilemap && _shadowSprite._character === c) return _shadowSprite;
    if (_shadowSprite) {
      try {
        if (_shadowSprite.parent) _shadowSprite.parent.removeChild(_shadowSprite);
        if (_lastSpriteset && _lastSpriteset._characterSprites) {
          const idx = _lastSpriteset._characterSprites.indexOf(_shadowSprite);
          if (idx >= 0) _lastSpriteset._characterSprites.splice(idx, 1);
        }
      } catch (e) {}
      if (_shadowSprite.parent !== spriteset._tilemap) {
        console.log("[OW_Shadow] stale sprite, recreating");
        _shadowSprite = null;
      }
    }
    const sp = new Sprite_Character(c);
    sp.visible = !!(sysState() && sysState().active && isMazeMap());
    spriteset._tilemap.addChild(sp);
    _shadowSprite = sp;
    _lastSpriteset = spriteset;
    if (spriteset._characterSprites && !spriteset._characterSprites.includes(sp)) spriteset._characterSprites.push(sp);
    console.log("[OW_Shadow] sprite created for", c._characterName, "2x, offset", sysState().offsetX, sysState().offsetY);
    return sp;
  }

  const _SceneMap_update = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function() {
    _SceneMap_update.call(this);
    updateShadow();
    if (_shadowSprite) _shadowSprite.visible = !!(sysState() && sysState().active && isMazeMap());
  };

  const _SceneMap_createSpriteset = Scene_Map.prototype.createSpriteset;
  Scene_Map.prototype.createSpriteset = function() {
    _SceneMap_createSpriteset.call(this);
    const s = sysState();
    if (s && s.active && isMazeMap()) ensureSprite(this._spriteset);
  };

  const _SpritesetMap_update = Spriteset_Map.prototype.update;
  Spriteset_Map.prototype.update = function() {
    _SpritesetMap_update.call(this);
    const s = sysState();
    if (s && s.active && isMazeMap()) ensureSprite(this);
  };

  const _GameMap_setup = Game_Map.prototype.setup;
  Game_Map.prototype.setup = function(mapId) {
    _GameMap_setup.call(this, mapId);
    const s = sysState();
    if (mapId !== CFG.mazeMapId) {
      if (_shadowSprite) {
        try {
          if (_shadowSprite.parent) _shadowSprite.parent.removeChild(_shadowSprite);
          if (_lastSpriteset && _lastSpriteset._characterSprites) {
            const idx = _lastSpriteset._characterSprites.indexOf(_shadowSprite);
            if (idx >= 0) _lastSpriteset._characterSprites.splice(idx, 1);
          }
        } catch (e) {}
      }
      if (s) s.active = false;
      _shadowChar = null; _shadowSprite = null; _lastSpriteset = null;
    } else {
      if (s && s.active) { _shadowChar = null; ensureChar(); }
    }
  };

  window.OW_Shadow = {
    start(opts) {
      console.log("[OW_Shadow] start() called", opts, "map", $gameMap ? $gameMap.mapId() : "no map", "maze", CFG.mazeMapId);
      if (typeof opts === "string") opts = { image: opts };
      if (!opts || typeof opts !== "object") opts = {};
      const o = {
        image: opts.image || opts.shadowImage || null,
        index: opts.index != null ? opts.index : (opts.shadowIndex != null ? opts.shadowIndex : undefined),
        mapId: opts.mapId || opts.catchMapId || opts.targetMapId || 0,
        x: opts.x != null ? opts.x : (opts.catchX != null ? opts.catchX : undefined),
        y: opts.y != null ? opts.y : (opts.catchY != null ? opts.catchY : undefined),
        dir: opts.dir || opts.catchDir || 0,
        duration: opts.duration || opts.speed && Math.round(600*4.9/opts.speed) || 0,
        delay: opts.delay != null ? opts.delay : undefined,
        offsetX: opts.offsetX, offsetY: opts.offsetY,
        se: opts.se !== undefined ? opts.se : (opts.seCatch !== undefined ? opts.seCatch : undefined),
        fadeType: opts.fadeType != null ? opts.fadeType : undefined,
        clearTint: opts.clearTint, clearWeather: opts.clearWeather, clearVignette: opts.clearVignette,
        commonEvent: opts.commonEvent != null ? opts.commonEvent : opts.onCatchCommonEvent,
        script: opts.script != null ? opts.script : opts.onCatchScript
      };
      console.log("[OW_Shadow] normalized", o);
      if (!isMazeMap()) {
        console.warn("[OW_Shadow] start() called outside NIGHTMARE (map " + ($gameMap ? $gameMap.mapId() : "?") + ") — will spawn when you are on map " + CFG.mazeMapId);
        if (!$gameMap || $gameMap.mapId() !== CFG.mazeMapId) return false;
      }
      spawnOffScreen(o);
      if (SceneManager._scene && SceneManager._scene._spriteset) ensureSprite(SceneManager._scene._spriteset);
      console.log("[OW_Shadow] start done active=", sysState() && sysState().active);
      return true;
    },
    stop() { stopShadow(); },
    isActive() { const s = sysState(); return !!(s && s.active); },
    _cfg: CFG
  };

  PluginManager.registerCommand(PLUGIN_NAME, "StartInevitable", args => {
    const image = args.image && args.image.trim() ? args.image.trim() : null;
    const mapId = Number(args.mapId) || 0;
    const x = args.x !== "" ? Number(args.x) : undefined;
    const y = args.y !== "" ? Number(args.y) : undefined;
    const dir = Number(args.dir) || 0;
    const duration = Number(args.duration) || 0;
    const delay = args.delay !== "" ? Number(args.delay) : undefined;
    const offsetX = args.offsetX !== "" ? Number(args.offsetX) : undefined;
    const offsetY = args.offsetY !== "" ? Number(args.offsetY) : undefined;
    const se = args.se && args.se.trim() ? args.se.trim() : undefined;
    const clearTint = args.clearTint === "true" ? true : args.clearTint === "false" ? false : undefined;
    const clearWeather = args.clearWeather === "true" ? true : args.clearWeather === "false" ? false : undefined;
    const clearVignette = args.clearVignette === "true" ? true : args.clearVignette === "false" ? false : undefined;
    const commonEvent = args.commonEvent ? Number(args.commonEvent) : undefined;
    const script = args.script && args.script.trim() ? args.script.trim() : undefined;
    OW_Shadow.start({ image, mapId, x, y, dir, duration, delay, offsetX, offsetY, se, clearTint, clearWeather, clearVignette, commonEvent, script });
  });
  PluginManager.registerCommand(PLUGIN_NAME, "StopInevitable", () => OW_Shadow.stop());

})();
