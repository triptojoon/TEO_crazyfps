(function () {
  'use strict';

  const FIRST_TO_WINS = 5;
  const ROUND_SECONDS = 90;
  const GRAVITY = 26;
  const PLAYER_EYE_HEIGHT = 1.68;
  const PLAYER_HEIGHT = 1.95;
  const PLAYER_RADIUS = 0.48;

  const WEAPONS = {
    ar:          { name: '돌격소총', hud: 'M4-DOGGY', slot: 0, dmg: 18, headMult: 1.65, rpm: 620, mag: 30, reload: 1.45, auto: true,  spread: 0.015, adsSpread: 0.004, adsFov: 56, tracer: 0xffe066, sfx: 'shoot' },
    sniper:      { name: '스나이퍼', hud: 'AWP-BONE', slot: 0, dmg: 75, headMult: 1.6,  rpm: 52,  mag: 5,  reload: 2.0,  auto: false, spread: 0.042, adsSpread: 0.0008, adsFov: 26, isScope: true, tracer: 0x9be7ff, sfx: 'shoot' },
    shotgun:     { name: '전술 샷건', hud: 'TAC-SHOTGUN', slot: 0, dmg: 12, pellets: 8, headMult: 1.4, rpm: 78, mag: 6, reload: 1.7, auto: false, spread: 0.075, adsSpread: 0.048, adsFov: 64, tracer: 0xffb84d, sfx: 'shoot' },
    autoshotgun: { name: '자동 산탄총', hud: 'AUTO-SHOTGUN', slot: 0, dmg: 9, pellets: 6, headMult: 1.35, rpm: 220, mag: 12, reload: 1.9, auto: true, spread: 0.085, adsSpread: 0.055, adsFov: 64, tracer: 0xffb84d, sfx: 'shoot' },
    rocket:      { name: '로켓런처', hud: 'RPG-DOGGY', slot: 0, dmg: 72, rpm: 48, mag: 4, reload: 2.2, auto: false, projectile: 'rocket', adsFov: 62, sfx: 'explosion' },
    erifle:      { name: '에너지 라이플', hud: 'ENERGY-RIFLE', slot: 0, dmg: 16, headMult: 1.55, rpm: 560, mag: 999, infinite: true, reload: 0.5, auto: true, spread: 0.008, adsSpread: 0.002, adsFov: 58, tracer: 0x38f2ff, sfx: 'lightning' },
    minigun:     { name: '미니건', hud: 'MINIGUN', slot: 0, dmg: 11, headMult: 1.5, rpm: 1050, mag: 80, reload: 2.3, auto: true, spread: 0.036, adsSpread: 0.02, adsFov: 62, tracer: 0xffd43b, sfx: 'minigun' },
    bow:         { name: '활', hud: 'COMPOUND BOW', slot: 0, dmg: 58, headMult: 1.75, rpm: 75, mag: 12, reload: 1.4, auto: false, spread: 0.02, adsSpread: 0.001, adsFov: 48, speedBoost: 1.08, tracer: 0xfacc15, sfx: 'shoot' },
    crossbow:    { name: '석궁', hud: 'CROSSBOW', slot: 0, dmg: 68, headMult: 1.65, rpm: 62, mag: 6, reload: 1.65, auto: false, spread: 0.026, adsSpread: 0.0008, adsFov: 36, tracer: 0x38bdf8, sfx: 'shoot' },
    smg:         { name: '기관단총', hud: 'TACTICAL SMG', slot: 0, dmg: 13, headMult: 1.5, rpm: 860, mag: 35, reload: 1.25, auto: true, spread: 0.026, adsSpread: 0.009, adsFov: 60, speedBoost: 1.06, tracer: 0xffe066, sfx: 'shoot' },
    burst:       { name: '점사 소총', hud: 'BURST RIFLE', slot: 0, dmg: 22, headMult: 1.8, rpm: 460, mag: 27, reload: 1.5, auto: true, spread: 0.01, adsSpread: 0.002, adsFov: 52, tracer: 0xa78bfa, sfx: 'shoot' },
    flamethrower:{ name: '화염방사기', hud: 'FLAMETHROWER', slot: 0, dmg: 9, pellets: 3, headMult: 1.2, rpm: 620, mag: 60, reload: 2.1, auto: true, range: 14, spread: 0.09, adsSpread: 0.07, adsFov: 68, tracer: 0xff6a1a, sfx: 'minigun' },
    glauncher:   { name: '유탄발사기', hud: 'GRENADE LAUNCHER', slot: 0, dmg: 62, rpm: 68, mag: 6, reload: 2.1, auto: false, projectile: 'rocket', adsFov: 62, sfx: 'explosion' },
    paintball:   { name: '페인트볼 건', hud: 'PAINTBALL GUN', slot: 0, dmg: 16, headMult: 1.5, rpm: 480, mag: 40, reload: 1.35, auto: true, spread: 0.016, adsSpread: 0.005, adsFov: 60, tracer: 0xff2ec4, sfx: 'shoot' },
    bug:         { name: '버그 라이플', hud: 'BUG-0x00', slot: 0, dmg: 30, headMult: 1.5, rpm: 85, mag: 8, reload: 1.6, auto: false, spread: 0.01, adsSpread: 0.002, adsFov: 54, tracer: 0x00ff66, sfx: 'lightning' },
    blackhole:   { name: '블랙홀 건', hud: 'BLACKHOLE GUN', slot: 0, dmg: 20, rpm: 45, mag: 3, reload: 2.3, auto: false, projectile: 'blackhole', adsFov: 58, sfx: 'lightning' },
    pistol:      { name: '권총', hud: 'TAC-PISTOL', slot: 1, dmg: 24, headMult: 1.75, rpm: 320, mag: 15, reload: 1.1, auto: false, spread: 0.012, adsSpread: 0.004, adsFov: 64, tracer: 0xffe066, sfx: 'shoot' },
    dual:        { name: '쌍권총', hud: 'DUAL-PISTOLS', slot: 1, dmg: 17, headMult: 1.6, rpm: 520, mag: 24, reload: 1.35, auto: true, spread: 0.024, adsSpread: 0.012, adsFov: 64, tracer: 0xffe066, sfx: 'shoot' },
    energy:      { name: '에너지건', hud: 'ENERGY-BLASTER', slot: 1, dmg: 28, headMult: 1.6, rpm: 260, mag: 12, reload: 1.25, auto: false, spread: 0.006, adsSpread: 0.002, adsFov: 62, tracer: 0x38f2ff, sfx: 'lightning' },
    revolver:    { name: '리볼버', hud: 'REVOLVER', slot: 1, dmg: 42, headMult: 1.9, rpm: 140, mag: 6, reload: 1.5, auto: false, spread: 0.014, adsSpread: 0.002, adsFov: 56, tracer: 0xffd43b, sfx: 'shoot' },
    uzi:         { name: '마이크로 우지', hud: 'MICRO UZI', slot: 1, dmg: 11, headMult: 1.45, rpm: 900, mag: 28, reload: 1.2, auto: true, spread: 0.032, adsSpread: 0.014, adsFov: 64, speedBoost: 1.05, tracer: 0xffe066, sfx: 'shoot' },
    daggers:     { name: '투척 단검', hud: 'THROWING DAGGERS', slot: 1, dmg: 26, headMult: 1.7, rpm: 280, mag: 10, reload: 1.15, auto: true, spread: 0.01, adsSpread: 0.002, adsFov: 62, speedBoost: 1.08, tracer: 0xcbd5e1, sfx: 'melee' },
    slingshot:   { name: '새총', hud: 'SLINGSHOT', slot: 1, dmg: 22, headMult: 1.65, rpm: 300, mag: 16, reload: 1.0, auto: true, spread: 0.008, adsSpread: 0.002, adsFov: 62, tracer: 0xfacc15, sfx: 'shoot' },
    flare:       { name: '신호탄 권총', hud: 'FLARE GUN', slot: 1, dmg: 46, headMult: 1.5, rpm: 85, mag: 4, reload: 1.4, auto: false, spread: 0.018, adsSpread: 0.005, adsFov: 62, tracer: 0xff4d00, sfx: 'explosion' },
    knife:       { name: '단검', hud: 'COMBAT KNIFE', slot: 2, melee: true, dmg: 38, range: 2.9, rpm: 150, speedBoost: 1.16, sfx: 'melee' },
    spear:       { name: '전술 창', hud: 'TACTICAL SPEAR', slot: 2, melee: true, dmg: 45, range: 3.8, rpm: 110, speedBoost: 1.1, sfx: 'melee' },
    chainsaw:    { name: '전기톱', hud: 'CHAINSAW', slot: 2, melee: true, auto: true, dmg: 24, range: 2.7, rpm: 360, speedBoost: 1.05, sfx: 'minigun' },
    trex:        { name: '티라노검', hud: 'T-REX SWORD', slot: 2, melee: true, dmg: 55, range: 3.4, rpm: 95, speedBoost: 1.06, sfx: 'trex' },
    katana:      { name: '카타나', hud: 'KATANA', slot: 2, melee: true, dmg: 44, range: 3.5, rpm: 105, speedBoost: 1.15, sfx: 'melee' },
    scythe:      { name: '사신의 낫', hud: 'SCYTHE', slot: 2, melee: true, dmg: 52, range: 4.1, rpm: 95, speedBoost: 1.12, sfx: 'trex' },
    fists:       { name: '전투 너클', hud: 'BATTLE FISTS', slot: 2, melee: true, auto: true, dmg: 28, range: 2.5, rpm: 260, speedBoost: 1.24, sfx: 'melee' },
    battleaxe:   { name: '전투 도끼', hud: 'BATTLE AXE', slot: 2, melee: true, dmg: 65, range: 3.3, rpm: 72, speedBoost: 1.04, sfx: 'trex' },
    grenade:     { name: '수류탄', hud: 'FRAG GRENADE', slot: 3, utility: true, charges: 2, rpm: 70 },
    thunder:     { name: '썬더 폭탄', hud: 'THUNDER BOMB', slot: 3, utility: true, charges: 2, rpm: 70 },
    molotov:     { name: '화염병', hud: 'MOLOTOV', slot: 3, utility: true, charges: 2, rpm: 70 },
    nuke:        { name: '초토화', hud: 'NUKE STRIKE', slot: 3, utility: true, charges: 1, rpm: 50 },
    medkit:      { name: '구급키트', hud: 'MEDKIT (+40HP)', slot: 3, utility: true, charges: 2, rpm: 70 },
    stim:        { name: '부스터', hud: 'SPEED STIM', slot: 3, utility: true, charges: 2, rpm: 70 },
    grappler:    { name: '그래플러', hud: 'GRAPPLER', slot: 3, utility: true, charges: 5, rpm: 75, range: 45, pullSpeed: 27 },
    flashbang:   { name: '섬광탄', hud: 'FLASHBANG', slot: 3, utility: true, charges: 2, rpm: 70 },
    freeze:      { name: '빙결 폭탄', hud: 'FREEZE BOMB', slot: 3, utility: true, charges: 2, rpm: 70 },
    jumppad:     { name: '점프패드', hud: 'JUMP PAD', slot: 3, utility: true, charges: 3, rpm: 70 },
    satchel:     { name: '고폭 사첼', hud: 'SATCHEL CHARGE', slot: 3, utility: true, charges: 2, rpm: 65 }
  };

  const WEAPON_META = {
    ar: { rarity: 'common', price: 0 }, pistol: { rarity: 'common', price: 0 },
    knife: { rarity: 'common', price: 0 }, grenade: { rarity: 'common', price: 0 },
    smg: { rarity: 'common', price: 80 }, paintball: { rarity: 'common', price: 80 },
    uzi: { rarity: 'common', price: 80 }, slingshot: { rarity: 'common', price: 80 },
    fists: { rarity: 'common', price: 80 }, flashbang: { rarity: 'common', price: 80 },
    medkit: { rarity: 'common', price: 80 }, stim: { rarity: 'common', price: 80 },
    shotgun: { rarity: 'rare', price: 160 }, burst: { rarity: 'rare', price: 160 },
    revolver: { rarity: 'rare', price: 160 }, dual: { rarity: 'rare', price: 160 },
    daggers: { rarity: 'rare', price: 160 }, spear: { rarity: 'rare', price: 160 },
    katana: { rarity: 'rare', price: 160 }, molotov: { rarity: 'rare', price: 160 },
    thunder: { rarity: 'rare', price: 160 }, jumppad: { rarity: 'rare', price: 160 },
    sniper: { rarity: 'epic', price: 280 }, autoshotgun: { rarity: 'epic', price: 280 },
    bow: { rarity: 'epic', price: 280 }, crossbow: { rarity: 'epic', price: 280 },
    flamethrower: { rarity: 'epic', price: 280 }, energy: { rarity: 'epic', price: 280 },
    bug: { rarity: 'epic', price: 280 },
    flare: { rarity: 'epic', price: 280 }, chainsaw: { rarity: 'epic', price: 280 },
    battleaxe: { rarity: 'epic', price: 280 }, freeze: { rarity: 'epic', price: 280 },
    satchel: { rarity: 'epic', price: 280 },
    minigun: { rarity: 'legendary', price: 450 }, rocket: { rarity: 'legendary', price: 450 },
    erifle: { rarity: 'legendary', price: 450 }, glauncher: { rarity: 'legendary', price: 450 },
    blackhole: { rarity: 'legendary', price: 450 },
    trex: { rarity: 'legendary', price: 450 }, scythe: { rarity: 'legendary', price: 450 },
    grappler: { rarity: 'legendary', price: 450 }, nuke: { rarity: 'legendary', price: 450 }
  };

  const STARTER_WEAPONS = ['ar', 'pistol', 'knife', 'grenade'];
  const PROFILE_KEY = 'rivals_fps_profile_v1';
  const profile = (function loadProfile() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
      const unlocked = Array.isArray(raw.unlocked) ? Array.from(new Set([...STARTER_WEAPONS, ...raw.unlocked])) : [...STARTER_WEAPONS];
      return {
        coins: typeof raw.coins === 'number' ? raw.coins : 0,
        unlocked,
        supporter: !!raw.supporter,
        cheered: !!raw.cheered,
        codes: Array.isArray(raw.codes) ? raw.codes : [],
        sponsorLogs: Array.isArray(raw.sponsorLogs) ? raw.sponsorLogs : []
      };
    } catch (_) {
      return { coins: 0, unlocked: [...STARTER_WEAPONS], supporter: false, cheered: false, codes: [], sponsorLogs: [] };
    }
  })();

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (_) {}
  }

  const DIFFICULTIES = {
    easy:   { aimJitter: 0.11, fireRateMult: 0.55, speed: 5.8 },
    normal: { aimJitter: 0.06, fireRateMult: 0.85, speed: 7.4 },
    hard:   { aimJitter: 0.028, fireRateMult: 1.1, speed: 8.8 }
  };

  // Audio Manager
  const AudioMgr = {
    sounds: {},
    bgm: null,
    victoryBgm: null,
    ctx: null,
    init() {
      const map = {
        shoot: '../assets/audio/sfx_shoot.wav',
        minigun: '../assets/audio/sfx_minigun.wav',
        melee: '../assets/audio/sfx_melee.wav',
        trex: '../assets/audio/sfx_trex.wav',
        explosion: '../assets/audio/sfx_explosion.wav',
        jump: '../assets/audio/sfx_jump.wav',
        double_jump: '../assets/audio/sfx_double_jump.wav',
        roll: '../assets/audio/sfx_roll.wav',
        reload: '../assets/audio/sfx_reload.wav',
        hurt: '../assets/audio/sfx_hurt.wav',
        heal: '../assets/audio/sfx_heal.wav',
        lightning: '../assets/audio/sfx_lightning.wav'
      };
      for (const [k, url] of Object.entries(map)) {
        const a = new Audio(url);
        a.preload = 'auto';
        this.sounds[k] = a;
      }
      this.bgm = new Audio('../assets/audio/bgm_stage.wav');
      this.bgm.loop = true;
      this.bgm.volume = 0.22;
      this.victoryBgm = new Audio('../assets/audio/bgm_victory.wav');
      this.victoryBgm.volume = 0.35;
    },
    play(key, vol = 0.45) {
      const base = this.sounds[key];
      if (!base) return;
      try {
        const node = base.cloneNode();
        node.volume = vol;
        node.play().catch(() => {});
      } catch (_) {}
    },
    playHitTick(isHead) {
      try {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = isHead ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isHead ? 1350 : 880, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.14, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.07);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.075);
      } catch (_) {}
    },
    startBgm() {
      try {
        this.victoryBgm.pause();
        this.victoryBgm.currentTime = 0;
        this.bgm.currentTime = 0;
        this.bgm.play().catch(() => {});
      } catch (_) {}
    },
    stopBgm() {
      try { this.bgm.pause(); } catch (_) {}
    },
    playVictory() {
      this.stopBgm();
      try {
        this.victoryBgm.currentTime = 0;
        this.victoryBgm.play().catch(() => {});
      } catch (_) {}
    }
  };
  AudioMgr.init();

  // Online P2P Networking (PeerJS)
  const net = {
    peer: null,
    conn: null,
    isHost: false,
    connected: false,
    sendAccum: 0,
    remoteTargetPos: new THREE.Vector3(),
    remoteTargetYaw: 0
  };

  function setOnlineStatus(msg) {
    const el = document.getElementById('online-status');
    if (el) el.textContent = msg;
  }

  function cleanupNet() {
    net.connected = false;
    if (net.conn) { try { net.conn.close(); } catch (_) {} net.conn = null; }
    if (net.peer) { try { net.peer.destroy(); } catch (_) {} net.peer = null; }
  }

  function sendNet(data) {
    if (net.conn && net.conn.open) {
      try { net.conn.send(data); } catch (_) {}
    }
  }

  function attachConnHandlers(conn) {
    net.conn = conn;
    conn.on('open', () => {
      net.connected = true;
      setOnlineStatus('연결 성공! 잠시 후 1v1 매치가 시작됩니다...');
      if (net.isHost) {
        sendNet({ type: 'start_match', map: state.map });
        startMatch();
      }
    });
    conn.on('data', handleNetData);
    conn.on('close', () => {
      net.connected = false;
      setOnlineStatus('상대방과의 연결이 끊어졌습니다.');
      if (state.screen === 'playing') {
        addKillfeed('⚠️ 상대방 연결이 끊어졌습니다.');
      }
    });
  }

  function handleNetData(msg) {
    if (!msg || !msg.type) return;
    if (msg.type === 'start_match') {
      if (msg.map) state.map = msg.map;
      startMatch();
    } else if (msg.type === 'state') {
      net.remoteTargetPos.set(msg.x, msg.y, msg.z);
      net.remoteTargetYaw = msg.yaw;
      p2.hp = msg.hp;
      p2.walkPhase = msg.walkPhase || 0;
    } else if (msg.type === 'tracer') {
      spawnTracer(new THREE.Vector3(...msg.a), new THREE.Vector3(...msg.b), msg.color);
      if (msg.sfx) AudioMgr.play(msg.sfx, 0.25);
    } else if (msg.type === 'hit') {
      if (p1.hp <= 0 || state.screen !== 'playing') return;
      p1.hp = Math.max(0, p1.hp - msg.dmg);
      AudioMgr.play('hurt', 0.5);
      dmgVignetteEl.classList.add('hurt');
      setTimeout(() => dmgVignetteEl.classList.remove('hurt'), 150);
      if (p1.hp <= 0) {
        const reason = msg.isHead ? 'HEADSHOT!' : 'ELIMINATED';
        sendNet({ type: 'round_end', winnerTeam: p2.team, reason });
        endRound(p2.team, reason);
      }
    } else if (msg.type === 'grenade') {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0x456b40, roughness: 0.5 })
      );
      mesh.position.set(...msg.pos);
      scene.add(mesh);
      grenades.push({ mesh, vel: new THREE.Vector3(...msg.vel), fuse: 1.4, owner: p2, remoteOnly: true });
    } else if (msg.type === 'round_end') {
      endRound(msg.winnerTeam, msg.reason);
    } else if (msg.type === 'rematch') {
      startMatch();
    }
  }

  // State
  const state = {
    mode: '1p', // '1p' | '2p' | 'online' | 'practice'
    rule: 'normal', // 'normal' | 'sniper' | 'knife' | 'oneweapon'
    map: 'rivals', // 'rivals' | 'compound' | 'town' | 'neon' | 'volcano' | 'space'
    screen: 'lobby', // lobby | playing | round_end | match_end
    playerTeam: 'blue',
    aiTeam: 'red',
    difficulty: 'normal',
    editingPlayer: 1,
    loadouts: {
      1: ['ar', 'pistol', 'knife', 'grenade'],
      2: ['ar', 'pistol', 'knife', 'grenade']
    },
    scores: { blue: 0, red: 0 },
    round: 1,
    roundTimer: ROUND_SECONDS,
    roundFreeze: 0,
    stats: { kills: 0, headshots: 0, damage: 0 }
  };

  // Three.js Core
  const container = document.getElementById('game-container');
  const scene = new THREE.Scene();

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.TEO_TOUCH ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = window.TEO_TOUCH ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  let arena = window.RivalsArena.buildArena(scene, 'rivals');
  const raycaster = new THREE.Raycaster();

  function createFighter(id) {
    const cam = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.08, 180);
    scene.add(cam);
    const vmAnchor = new THREE.Group();
    cam.add(vmAnchor);
    const vmLight = new THREE.PointLight(0xffffff, 0.75, 4);
    vmLight.position.set(0.2, 0.3, 0.1);
    cam.add(vmLight);

    return {
      id,
      team: id === 1 ? 'blue' : 'red',
      camera: cam,
      vmAnchor,
      currentVm: null,
      dogModel: null,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      yaw: 0,
      pitch: 0,
      hp: 100,
      maxHp: 100,
      onGround: false,
      jumpsLeft: 2,
      dashCd: 0,
      dashTimer: 0,
      dashDir: new THREE.Vector3(),
      scytheDashCd: 0,
      deflecting: false,
      deflectTimer: 0,
      deflectCd: 0,
      bowCharge: 0,
      stimTimer: 0,
      freezeTimer: 0,
      stunTimer: 0,
      burnTimer: 0,
      burnTick: 0,
      burnOwner: null,
      lavaCd: 0,
      zipline: { active: false, target: new THREE.Vector3(), cd: 0 },
      grapple: { active: false, target: new THREE.Vector3(), timer: 0, ropeMesh: null, hookMesh: null },
      activeSlot: 0,
      ammo: [30, 15, 1, 2],
      reloading: false,
      reloadTimer: 0,
      fireCd: 0,
      ads: false,
      recoilPitch: 0,
      vmRecoil: 0,
      vmBob: 0,
      vmSwing: 0,
      walkPhase: 0,
      // AI-specific state
      strafeDir: 1,
      strafeTimer: 1.5,
      jumpTimer: 2.5,
      wpIndex: 0
    };
  }

  const p1 = createFighter(1);
  const p2 = createFighter(2);

  const tracers = [];
  const grenades = [];
  const rockets = [];
  const fireZones = [];
  const blackHoles = [];
  const particles = [];

  const keys = {};
  let mouseDownLeft = false;
  let mouseDownRight = false;
  let pointerLocked = false;

  // DOM Refs
  const hudEl = document.getElementById('hud');
  const lobbyEl = document.getElementById('lobby-screen');
  const resultEl = document.getElementById('result-screen');
  const pauseEl = document.getElementById('pause-overlay');
  const scopeEl = document.getElementById('scope-overlay');
  const hitmarkerP1 = document.getElementById('hitmarker');
  const hitmarkerP2 = document.getElementById('hitmarker-p2');
  const dmgNumbersEl = document.getElementById('damage-numbers');
  const dmgVignetteEl = document.getElementById('damage-vignette');

  // --- Lobby UI Wiring ---
  document.querySelectorAll('.map-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.map-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.map = btn.dataset.map;
    });
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.mode = btn.dataset.mode;
      const is2P = state.mode === '2p';
      const isOnline = state.mode === 'online';
      const isPractice = state.mode === 'practice';
      document.getElementById('team-setting-group').classList.toggle('hidden', is2P || isOnline || isPractice);
      document.getElementById('diff-setting-group').classList.toggle('hidden', is2P || isOnline || isPractice);
      document.getElementById('controls-1p').classList.toggle('hidden', is2P);
      document.getElementById('controls-2p').classList.toggle('hidden', !is2P);
      document.getElementById('online-panel').classList.toggle('hidden', !isOnline);
      document.getElementById('loadout-player-tabs').classList.toggle('hidden', !is2P);
      document.getElementById('btn-start-match').classList.toggle('hidden', isOnline);
      if (!is2P) state.editingPlayer = 1;
      refreshLoadoutSelectionUI();
    });
  });

  document.getElementById('btn-host-room').addEventListener('click', () => {
    if (typeof Peer === 'undefined') {
      setOnlineStatus('PeerJS 로드 실패 — 인터넷 연결을 확인하세요.');
      return;
    }
    cleanupNet();
    const code = String(Math.floor(1000 + Math.random() * 9000));
    net.isHost = true;
    setOnlineStatus('방 생성 중...');
    const peer = new Peer('sf-rivals-' + code);
    net.peer = peer;
    peer.on('open', () => {
      document.getElementById('host-code-display').classList.remove('hidden');
      document.getElementById('host-code-val').textContent = code;
      setOnlineStatus(`방 코드 [${code}] 대기 중... 상대방에게 알려주세요!`);
    });
    peer.on('connection', (conn) => attachConnHandlers(conn));
    peer.on('error', (err) => setOnlineStatus('연결 오류: ' + (err.type || err.message)));
  });

  document.getElementById('btn-join-room').addEventListener('click', () => {
    if (typeof Peer === 'undefined') {
      setOnlineStatus('PeerJS 로드 실패 — 인터넷 연결을 확인하세요.');
      return;
    }
    const code = document.getElementById('join-code-input').value.trim();
    if (!code) {
      setOnlineStatus('4자리 방 코드를 입력하세요.');
      return;
    }
    cleanupNet();
    net.isHost = false;
    setOnlineStatus(`방 [${code}]에 접속 중...`);
    const peer = new Peer();
    net.peer = peer;
    peer.on('open', () => {
      const conn = peer.connect('sf-rivals-' + code, { reliable: true });
      attachConnHandlers(conn);
    });
    peer.on('error', (err) => setOnlineStatus('접속 실패: 방 코드를 확인하세요 (' + (err.type || err.message) + ')'));
  });

  document.querySelectorAll('.lp-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lp-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.editingPlayer = Number(tab.dataset.player);
      refreshLoadoutSelectionUI();
    });
  });

  document.querySelectorAll('.team-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.team-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.playerTeam = btn.dataset.team;
      state.aiTeam = state.playerTeam === 'blue' ? 'red' : 'blue';
    });
  });

  document.querySelectorAll('.diff-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.difficulty = btn.dataset.diff;
    });
  });

  document.querySelectorAll('.rule-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rule-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.rule = btn.dataset.rule;
    });
  });

  const catToSlot = { primary: 0, secondary: 1, melee: 2, utility: 3 };
  document.querySelectorAll('.weapon-grid').forEach((grid) => {
    const slot = catToSlot[grid.dataset.category];
    grid.querySelectorAll('.weapon-card').forEach((card) => {
      card.addEventListener('click', () => {
        const wId = card.dataset.weapon;
        if (!profile.unlocked.includes(wId)) {
          const meta = WEAPON_META[wId] || { price: 100 };
          if (profile.coins >= meta.price) {
            profile.coins -= meta.price;
            profile.unlocked.push(wId);
            saveProfile();
            AudioMgr.play('heal', 0.55);
            state.loadouts[state.editingPlayer][slot] = wId;
            refreshLoadoutSelectionUI();
          } else {
            AudioMgr.play('hurt', 0.35);
            alert(`🔒 잠긴 무기입니다!\n필요 코인: ${meta.price} 💰 (현재 보유: ${profile.coins} 💰)\n매치에서 승리하거나 무기 상자를 열어 획득하세요!`);
          }
          return;
        }
        state.loadouts[state.editingPlayer][slot] = wId;
        refreshLoadoutSelectionUI();
      });
    });
  });

  function refreshLoadoutSelectionUI() {
    const cur = state.loadouts[state.editingPlayer];
    document.querySelectorAll('.weapon-grid').forEach((grid) => {
      const slot = catToSlot[grid.dataset.category];
      grid.querySelectorAll('.weapon-card').forEach((card) => {
        const wId = card.dataset.weapon;
        const unlocked = profile.unlocked.includes(wId);
        card.classList.toggle('active', wId === cur[slot]);
        card.classList.toggle('locked', !unlocked);
        let tag = card.querySelector('.lock-tag');
        if (!unlocked) {
          const price = (WEAPON_META[wId] && WEAPON_META[wId].price) || 100;
          if (!tag) {
            tag = document.createElement('span');
            tag.className = 'lock-tag';
            card.appendChild(tag);
          }
          tag.textContent = `🔒 ${price} 💰 구매`;
        } else if (tag) {
          tag.remove();
        }
      });
    });
    const coinEl = document.getElementById('coin-balance');
    const unlockEl = document.getElementById('unlock-count');
    const supBadge = document.getElementById('supporter-badge');
    if (coinEl) coinEl.textContent = profile.coins;
    if (unlockEl) unlockEl.textContent = `${profile.unlocked.length} / ${Object.keys(WEAPONS).length}`;
    if (supBadge) supBadge.classList.toggle('hidden', !profile.supporter);
  }
  refreshLoadoutSelectionUI();

  // Crate Gacha & Sponsor Modal Logic
  const crateModal = document.getElementById('crate-modal');
  const sponsorModal = document.getElementById('sponsor-modal');
  const crateResultEl = document.getElementById('crate-result');

  document.getElementById('btn-open-crate-modal').addEventListener('click', () => {
    crateResultEl.classList.add('hidden');
    crateModal.classList.remove('hidden');
  });
  document.getElementById('btn-close-crate').addEventListener('click', () => crateModal.classList.add('hidden'));
  document.getElementById('btn-buy-crate-std').addEventListener('click', () => openCrate(false));
  document.getElementById('btn-buy-crate-vip').addEventListener('click', () => openCrate(true));

  function openCrate(isPremium) {
    const cost = isPremium ? 250 : 100;
    if (profile.coins < cost) {
      AudioMgr.play('hurt', 0.35);
      alert(`코인이 부족합니다! (필요: ${cost} 💰, 보유: ${profile.coins} 💰)`);
      return;
    }
    profile.coins -= cost;

    const r = Math.random() * 100;
    let rarity;
    if (isPremium) {
      rarity = r < 55 ? 'rare' : (r < 88 ? 'epic' : 'legendary');
    } else {
      rarity = r < 50 ? 'common' : (r < 80 ? 'rare' : (r < 95 ? 'epic' : 'legendary'));
    }

    const pool = Object.keys(WEAPON_META).filter(
      (id) => WEAPON_META[id].rarity === rarity && !STARTER_WEAPONS.includes(id)
    );
    const chosenId = pool[Math.floor(Math.random() * pool.length)];
    const isNew = !profile.unlocked.includes(chosenId);
    let refund = 0;
    if (isNew) {
      profile.unlocked.push(chosenId);
      AudioMgr.playVictory();
    } else {
      refund = Math.round(cost * 0.5);
      profile.coins += refund;
      AudioMgr.play('heal', 0.5);
    }
    saveProfile();
    refreshLoadoutSelectionUI();

    const rarityLabels = { common: '일반 (COMMON 50%)', rare: '희귀 (RARE)', epic: '영웅 (EPIC)', legendary: '전설 (LEGENDARY)' };
    const tagEl = document.getElementById('crate-rarity-tag');
    tagEl.className = `rarity-tag rarity-${rarity}`;
    tagEl.textContent = rarityLabels[rarity];
    document.getElementById('crate-item-name').textContent = WEAPONS[chosenId].name;
    document.getElementById('crate-item-desc').textContent = isNew
      ? `🎉 새로운 무기를 해금했습니다! (보유 코인: ${profile.coins} 💰)`
      : `이미 보유 중인 무기입니다! 중복 보상 +${refund} 💰 환급 (보유 코인: ${profile.coins} 💰)`;
    crateResultEl.classList.remove('hidden');
  }

  function renderSponsorLogs() {
    const listEl = document.getElementById('sponsor-log-list');
    if (!listEl) return;
    listEl.innerHTML = '';
    profile.sponsorLogs.slice(-8).reverse().forEach((entry) => {
      const div = document.createElement('div');
      div.className = 'sponsor-log-item';
      const b = document.createElement('strong');
      b.textContent = `👑 ${entry.name}`;
      const span = document.createElement('span');
      span.textContent = entry.msg;
      div.appendChild(b);
      div.appendChild(span);
      listEl.appendChild(div);
    });
  }

  document.getElementById('btn-open-sponsor').addEventListener('click', () => {
    document.getElementById('sponsor-status').textContent = profile.supporter ? '👑 이미 응원단 배지를 보유 중입니다!' : '';
    renderSponsorLogs();
    sponsorModal.classList.remove('hidden');
  });
  document.getElementById('btn-add-sponsor-log').addEventListener('click', () => {
    const nameEl = document.getElementById('sponsor-name-input');
    const msgEl = document.getElementById('sponsor-msg-input');
    const name = nameEl.value.trim() || '익명 요원';
    const msg = msgEl.value.trim();
    if (!msg) return;
    profile.sponsorLogs.push({ name, msg });
    profile.supporter = true;
    saveProfile();
    refreshLoadoutSelectionUI();
    renderSponsorLogs();
    msgEl.value = '';
    AudioMgr.play('heal', 0.5);
    document.getElementById('sponsor-status').textContent = '📝 응원 방명록에 등록되었습니다!';
  });
  document.getElementById('btn-close-sponsor').addEventListener('click', () => sponsorModal.classList.add('hidden'));
  document.getElementById('btn-cheer-sponsor').addEventListener('click', () => {
    profile.supporter = true;
    if (!profile.cheered) {
      profile.cheered = true;
      profile.coins += 120;
      document.getElementById('sponsor-status').textContent = '💖 감사합니다! 응원단 배지 + 120 💰 보너스가 지급되었습니다!';
    } else {
      document.getElementById('sponsor-status').textContent = '💖 따뜻한 응원 감사합니다! (응원단 배지 적용 중)';
    }
    AudioMgr.play('heal', 0.6);
    saveProfile();
    refreshLoadoutSelectionUI();
  });
  document.getElementById('btn-redeem-code').addEventListener('click', () => {
    const inp = document.getElementById('sponsor-code-input');
    const code = inp.value.trim().toUpperCase();
    const rewardMap = { DOGGYVIP: 200, CRAZY2026: 150, RIVALS2026: 150, TOWER: 100 };
    if (!code) return;
    if (!rewardMap[code]) {
      document.getElementById('sponsor-status').textContent = '❌ 유효하지 않은 선물 코드입니다.';
      return;
    }
    if (profile.codes.includes(code)) {
      document.getElementById('sponsor-status').textContent = '⚠️ 이미 사용한 코드입니다.';
      return;
    }
    profile.codes.push(code);
    profile.supporter = true;
    profile.coins += rewardMap[code];
    saveProfile();
    refreshLoadoutSelectionUI();
    AudioMgr.play('heal', 0.6);
    inp.value = '';
    document.getElementById('sponsor-status').textContent = `🎉 코드 적용 완료! +${rewardMap[code]} 💰 지급되었습니다!`;
  });

  document.getElementById('btn-start-match').addEventListener('click', startMatch);
  document.getElementById('btn-rematch').addEventListener('click', () => {
    if (state.mode === 'online') sendNet({ type: 'rematch' });
    startMatch();
  });
  document.getElementById('btn-result-lobby').addEventListener('click', returnToLobby);
  document.getElementById('btn-quit-lobby').addEventListener('click', returnToLobby);
  document.getElementById('btn-hud-exit').addEventListener('click', returnToLobby);
  document.getElementById('btn-resume').addEventListener('click', () => {
    pauseEl.classList.add('hidden');
    requestLock();
  });

  function requestLock() {
    if (state.mode === '2p') return;
    if (window.TEO_TOUCH) { // 휴대폰에는 마우스 고정이 없으므로 바로 조작 가능 상태로 둔다
      pointerLocked = true;
      pauseEl.classList.add('hidden');
      return;
    }
    try {
      if (renderer.domElement.requestPointerLock) {
        const res = renderer.domElement.requestPointerLock();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function releaseLock() {
    if (window.TEO_TOUCH) pointerLocked = false;
    else if (document.pointerLockElement) document.exitPointerLock();
  }

  // touch.js 가 쓰는 연결 고리
  window.crazyTouch = {
    looking: false,
    look(dx, dy) {
      if (!pointerLocked || state.screen !== 'playing') return;
      const sens = p1.ads ? 0.0028 : 0.0058;
      p1.yaw -= dx * sens;
      p1.pitch = Math.max(-Math.PI / 2 + 0.08, Math.min(Math.PI / 2 - 0.08, p1.pitch - dy * sens));
    },
    holdAim() {
      const id = getWId(p1, p1.activeSlot);
      return id === 'bow' || !!WEAPONS[id].melee;
    },
    pause() {
      if (state.screen !== 'playing') return;
      pointerLocked = false;
      pauseEl.classList.remove('hidden');
    }
  };

  document.addEventListener('pointerlockchange', () => {
    const wasLocked = pointerLocked;
    pointerLocked = document.pointerLockElement === renderer.domElement;
    if (wasLocked && !pointerLocked && state.screen === 'playing' && state.mode !== '2p') {
      pauseEl.classList.remove('hidden');
    } else if (pointerLocked) {
      pauseEl.classList.add('hidden');
    }
  });

  window.addEventListener('resize', () => {
    updateCameraAspects();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function updateCameraAspects() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = state.mode === '2p' ? (w / 2) / h : w / h;
    p1.camera.aspect = aspect;
    p1.camera.updateProjectionMatrix();
    p2.camera.aspect = aspect;
    p2.camera.updateProjectionMatrix();
  }

  // --- Input Listeners ---
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && state.screen === 'playing' && (state.mode === '2p' || !pointerLocked)) {
      pauseEl.classList.toggle('hidden');
      return;
    }
    if (state.screen === 'playing' && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Slash'].includes(e.code)) {
      e.preventDefault();
    }
    keys[e.code] = true;
    if (state.screen !== 'playing' || state.roundFreeze > 0) return;

    if (state.mode !== '2p') {
      if (!pauseEl.classList.contains('hidden')) return;
      if (e.code === 'Digit1') switchSlot(p1, 0);
      if (e.code === 'Digit2') switchSlot(p1, 1);
      if (e.code === 'Digit3') switchSlot(p1, 2);
      if (e.code === 'Digit4' || e.code === 'KeyG') switchSlot(p1, 3);
      if (e.code === 'KeyR') startReload(p1);
      if (e.code === 'Space') tryJump(p1);
      if (e.code === 'ShiftLeft' || e.code === 'KeyC') triggerSlideDash(p1);
    } else {
      // 2P Keyboard Controls
      if (e.code === 'Space') tryJump(p1);
      if (e.code === 'ShiftLeft') triggerSlideDash(p1);
      if (e.code === 'Digit1') switchSlot(p1, 0);
      if (e.code === 'Digit2') switchSlot(p1, 1);
      if (e.code === 'Digit3') switchSlot(p1, 2);
      if (e.code === 'Digit4') switchSlot(p1, 3);
      if (e.code === 'KeyC') cycleSlot(p1, 1);
      if (e.code === 'KeyR') startReload(p1);
      if (e.code === 'KeyF') tryFire(p1, p2);

      if (e.code === 'ShiftRight' || e.code === 'Numpad0') tryJump(p2);
      if (e.code === 'Quote') triggerSlideDash(p2);
      if (e.code === 'Numpad1') switchSlot(p2, 0);
      if (e.code === 'Numpad2') switchSlot(p2, 1);
      if (e.code === 'Numpad3') switchSlot(p2, 2);
      if (e.code === 'Numpad4') switchSlot(p2, 3);
      if (e.code === 'BracketRight' || e.code === 'KeyP') cycleSlot(p2, 1);
      if (e.code === 'BracketLeft') startReload(p2);
      if (e.code === 'Enter' || e.code === 'Slash') tryFire(p2, p1);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (state.mode === '2p' || state.screen !== 'playing' || !pauseEl.classList.contains('hidden')) return;
    if (!pointerLocked && !mouseDownLeft && !mouseDownRight) return;
    const sens = p1.ads ? 0.0012 : 0.0022;
    p1.yaw -= e.movementX * sens;
    p1.pitch -= e.movementY * sens;
    p1.pitch = Math.max(-Math.PI / 2 + 0.08, Math.min(Math.PI / 2 - 0.08, p1.pitch));
  });

  window.addEventListener('mousedown', (e) => {
    if (state.mode === '2p' || state.screen !== 'playing') return;
    if (!pauseEl.classList.contains('hidden')) return;
    if (!pointerLocked && e.target === renderer.domElement) {
      requestLock();
    }
    if (e.button === 0) {
      mouseDownLeft = true;
      tryFire(p1, p2);
    } else if (e.button === 2) {
      mouseDownRight = true;
      const wId = getWId(p1, p1.activeSlot);
      if (wId === 'scythe') triggerScytheDash(p1);
      if (wId === 'katana' && p1.deflectCd <= 0) {
        p1.deflectTimer = 1.0;
        p1.deflectCd = 3.2;
      }
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouseDownLeft = false;
    if (e.button === 2) {
      mouseDownRight = false;
      if (state.screen === 'playing' && getWId(p1, p1.activeSlot) === 'bow' && p1.bowCharge > 0.12) {
        tryFire(p1, p2);
      }
      p1.bowCharge = 0;
    }
  });

  window.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('wheel', (e) => {
    if (state.mode === '2p' || state.screen !== 'playing' || !pauseEl.classList.contains('hidden')) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    cycleSlot(p1, dir);
  });

  // --- Match & Round Control ---
  function rebuildDogModels() {
    if (p1.dogModel) scene.remove(p1.dogModel.root);
    if (p2.dogModel) scene.remove(p2.dogModel.root);
    p1.dogModel = window.RivalsModels.createDogModel(p1.team);
    p2.dogModel = window.RivalsModels.createDogModel(p2.team);
    scene.add(p1.dogModel.root);
    scene.add(p2.dogModel.root);
  }

  function startMatch() {
    state.scores = { blue: 0, red: 0 };
    state.round = 1;
    state.stats = { kills: 0, headshots: 0, damage: 0 };

    if (state.mode === '2p') {
      p1.team = 'blue';
      p2.team = 'red';
    } else if (state.mode === 'online') {
      p1.team = net.isHost ? 'blue' : 'red';
      p2.team = net.isHost ? 'red' : 'blue';
    } else {
      p1.team = state.playerTeam;
      p2.team = state.aiTeam;
    }

    const is2P = state.mode === '2p';
    document.body.classList.toggle('split-screen', is2P);
    document.getElementById('split-divider').classList.toggle('hidden', !is2P);
    document.getElementById('crosshair-p2').classList.toggle('hidden', !is2P);
    document.getElementById('hud-p2-panel').classList.toggle('hidden', !is2P);
    pauseEl.classList.add('hidden');

    lobbyEl.classList.add('hidden');
    resultEl.classList.add('hidden');
    hudEl.classList.remove('hidden');

    const allowed = getAllowedSlots();
    document.querySelectorAll('.slot-item').forEach((el, idx) => {
      el.classList.toggle('hidden', !allowed.includes(idx));
    });
    for (let i = 0; i < 4; i++) {
      document.getElementById(`slot-name-${i}`).textContent = WEAPONS[getWId(p1, i)].name;
    }

    const badge = document.getElementById('player-team-badge');
    badge.textContent = is2P ? '1P BLUE' : (p1.team === 'blue' ? 'BLUE SQUAD' : 'RED SQUAD');
    badge.className = 'hp-badge' + (p1.team === 'red' ? ' red' : '');

    arena = window.RivalsArena.buildArena(scene, state.map);
    rebuildDogModels();
    updateCameraAspects();
    AudioMgr.startBgm();
    startRound();
    if (!is2P) requestLock();
  }

  function returnToLobby() {
    state.screen = 'lobby';
    cleanupNet();
    document.body.classList.remove('split-screen');
    releaseLock();
    AudioMgr.stopBgm();
    hudEl.classList.add('hidden');
    resultEl.classList.add('hidden');
    pauseEl.classList.add('hidden');
    scopeEl.classList.add('hidden');
    lobbyEl.classList.remove('hidden');
  }

  function resetFighterForRound(f) {
    const spawn = arena.spawns[f.team];
    f.pos.copy(spawn);
    f.vel.set(0, 0, 0);
    f.yaw = f.team === 'blue' ? Math.PI : 0;
    f.pitch = 0;
    f.hp = f.maxHp;
    f.jumpsLeft = 2;
    f.dashCd = 0;
    f.dashTimer = 0;
    f.scytheDashCd = 0;
    f.deflecting = false;
    f.deflectTimer = 0;
    f.deflectCd = 0;
    f.bowCharge = 0;
    f.stimTimer = 0;
    f.freezeTimer = 0;
    f.stunTimer = 0;
    f.burnTimer = 0;
    f.burnTick = 0;
    f.burnOwner = null;
    f.lavaCd = 0;
    f.zipline.active = false;
    f.zipline.cd = 0;
    clearGrapple(f);
    f.reloading = false;
    f.fireCd = 0.5;
    for (let i = 0; i < 4; i++) {
      const w = WEAPONS[getWId(f, i)];
      f.ammo[i] = w.mag || w.charges || 1;
    }
    switchSlot(f, getAllowedSlots()[0]);
    f.dogModel.root.position.copy(f.pos);
    f.dogModel.root.visible = true;
  }

  function startRound() {
    state.screen = 'playing';
    state.roundTimer = ROUND_SECONDS;
    state.roundFreeze = 1.4;
    pauseEl.classList.add('hidden');

    tracers.forEach((t) => scene.remove(t.mesh));
    tracers.length = 0;
    grenades.forEach((g) => scene.remove(g.mesh));
    grenades.length = 0;
    rockets.forEach((r) => scene.remove(r.mesh));
    rockets.length = 0;
    fireZones.forEach((fz) => scene.remove(fz.mesh));
    fireZones.length = 0;
    blackHoles.forEach((bh) => scene.remove(bh.group));
    blackHoles.length = 0;
    clearGrapple(p1);
    clearGrapple(p2);

    resetFighterForRound(p1);
    resetFighterForRound(p2);
    net.remoteTargetPos.copy(p2.pos);
    net.remoteTargetYaw = p2.team === 'blue' ? Math.PI : 0;

    updateScoreUI();
    showBanner(`ROUND ${state.round}`, state.mode === '2p' ? '1P BLUE vs 2P RED — FIGHT!' : '특수부대 전술 듀얼 — FIGHT!', 1400);
  }

  function endRound(winnerTeam, reason) {
    if (state.screen !== 'playing') return;
    state.screen = 'round_end';
    state.scores[winnerTeam]++;
    updateScoreUI();

    if (state.mode === '2p' || winnerTeam === p1.team) {
      profile.coins += 40;
      saveProfile();
    }

    const msg = state.mode === '2p'
      ? `${winnerTeam === 'blue' ? '1P (BLUE)' : '2P (RED)'} 라운드 승리! (${reason}) [+40 💰]`
      : (winnerTeam === p1.team ? `🏆 라운드 승리! (${reason}) [+40 💰]` : `💀 상대가 라운드를 가져갔습니다. (${reason})`);
    addKillfeed(msg);
    showBanner(
      state.mode === '2p' ? `${winnerTeam.toUpperCase()} ROUND WIN!` : (winnerTeam === p1.team ? 'ROUND WIN!' : 'ROUND LOST'),
      `${winnerTeam.toUpperCase()} TEAM POINT (${state.scores.blue} : ${state.scores.red})`,
      2000
    );

    setTimeout(() => {
      if (state.scores.blue >= FIRST_TO_WINS || state.scores.red >= FIRST_TO_WINS) {
        finishMatch();
      } else {
        state.round++;
        startRound();
      }
    }, 2200);
  }

  const winStreaks = {};
  function finishMatch() {
    state.screen = 'match_end';
    document.body.classList.remove('split-screen');
    releaseLock();
    scopeEl.classList.add('hidden');
    hudEl.classList.add('hidden');
    resultEl.classList.remove('hidden');

    const blueWon = state.scores.blue >= FIRST_TO_WINS;
    if (state.mode === '2p') {
      profile.coins += 150;
      saveProfile();
      refreshLoadoutSelectionUI();
      document.getElementById('result-trophy').textContent = '🏆';
      document.getElementById('result-title').textContent = blueWon ? '1P BLUE WIN!' : '2P RED WIN!';
      document.getElementById('result-subtitle').textContent = '특수부대 2인용 아레나 챔피언! (+150 💰 보너스)';
      AudioMgr.playVictory();
    } else {
      const playerWon = state.scores[p1.team] >= FIRST_TO_WINS;
      const bonus = playerWon ? 150 : 25;
      profile.coins += bonus;
      saveProfile();
      refreshLoadoutSelectionUI();
      document.getElementById('result-trophy').textContent = playerWon ? '🏆' : '🎖️';
      document.getElementById('result-title').textContent = playerWon ? 'VICTORY!' : 'DEFEAT';
      document.getElementById('result-subtitle').textContent = playerWon
        ? `특수부대 아레나 최종 챔피언! (+${bonus} 💰 획득)`
        : `아쉽습니다! 참가 보상 +${bonus} 💰 획득`;
      if (playerWon) AudioMgr.playVictory();
      else AudioMgr.stopBgm();
      if (state.mode === '1p') {
        // Teo Games 홈페이지 랭킹용: 난이도별 연승
        const streak = winStreaks[state.difficulty] = playerWon ? (winStreaks[state.difficulty] || 0) + 1 : 0;
        if (streak) dispatchEvent(new CustomEvent('teogames:score', { detail: { board: state.difficulty, value: streak } }));
      }
    }

    document.getElementById('res-blue-score').textContent = state.scores.blue;
    document.getElementById('res-red-score').textContent = state.scores.red;
    document.getElementById('res-kills').textContent = state.stats.kills;
    document.getElementById('res-headshots').textContent = state.stats.headshots;
    document.getElementById('res-damage').textContent = Math.round(state.stats.damage);
  }

  function getAllowedSlots() {
    if (state.rule === 'knife') return [2];
    if (state.rule === 'sniper' || state.rule === 'oneweapon') return [0, 2];
    return [0, 1, 2, 3];
  }

  function getWId(f, slot = f.activeSlot) {
    if (state.rule === 'sniper' && slot === 0) return 'sniper';
    return state.loadouts[f.id][slot];
  }

  function cycleSlot(f, dir = 1) {
    const allowed = getAllowedSlots();
    const idx = allowed.indexOf(f.activeSlot);
    const next = allowed[(idx + dir + allowed.length) % allowed.length];
    switchSlot(f, next);
  }

  // --- Weapons & Combat ---
  function switchSlot(f, slot) {
    if (slot < 0 || slot > 3) return;
    if (!getAllowedSlots().includes(slot)) return;
    f.activeSlot = slot;
    f.reloading = false;
    f.bowCharge = 0;
    if (f.id === 1) {
      document.getElementById('reload-wrap').classList.add('hidden');
      document.querySelectorAll('.slot-item').forEach((el, idx) => el.classList.toggle('active', idx === slot));
    }

    const wId = getWId(f, slot);
    if (f.currentVm) f.vmAnchor.remove(f.currentVm);
    f.currentVm = window.RivalsModels.createViewmodel(wId, f.team);
    f.currentVm.position.set(0.24, -0.22, -0.44);
    f.vmAnchor.add(f.currentVm);
    updateWeaponHUD(f);
  }

  function startReload(f) {
    const w = WEAPONS[getWId(f, f.activeSlot)];
    if (w.melee || w.utility || f.reloading) return;
    if (f.ammo[f.activeSlot] >= w.mag) return;
    f.reloading = true;
    f.reloadTimer = w.reload;
    if (f.id === 1) document.getElementById('reload-wrap').classList.remove('hidden');
    AudioMgr.play('reload', 0.45);
  }

  function clearGrapple(f) {
    if (!f || !f.grapple) return;
    if (f.grapple.ropeMesh) {
      scene.remove(f.grapple.ropeMesh);
      f.grapple.ropeMesh = null;
    }
    if (f.grapple.hookMesh) {
      scene.remove(f.grapple.hookMesh);
      f.grapple.hookMesh = null;
    }
    f.grapple.active = false;
    f.grapple.timer = 0;
  }

  function tryJump(f) {
    if (f.stunTimer > 0) return;
    if (f.zipline && f.zipline.active) {
      f.zipline.active = false;
      f.zipline.cd = 0.7;
      f.vel.y = 9.5;
      f.onGround = false;
      f.jumpsLeft = 1;
      AudioMgr.play('double_jump', 0.45);
      return;
    }
    if (f.grapple && f.grapple.active) {
      clearGrapple(f);
      f.vel.y = Math.max(f.vel.y, 10.2);
      f.onGround = false;
      f.jumpsLeft = 1;
      AudioMgr.play('double_jump', 0.45);
      return;
    }
    if (f.jumpsLeft > 0) {
      const isDouble = !f.onGround;
      f.vel.y = isDouble ? 9.8 : 9.4;
      f.onGround = false;
      f.jumpsLeft--;
      AudioMgr.play(isDouble ? 'double_jump' : 'jump', 0.4);
    }
  }

  function triggerSlideDash(f, moveForwardKey, moveBackKey, moveRightKey, moveLeftKey) {
    if (f.dashCd > 0 || f.stunTimer > 0) return;
    const forward = new THREE.Vector3(-Math.sin(f.yaw), 0, -Math.cos(f.yaw));
    const right = new THREE.Vector3(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
    const dir = new THREE.Vector3();
    const fk = moveForwardKey || (f.id === 1 ? 'KeyW' : 'ArrowUp');
    const bk = moveBackKey || (f.id === 1 ? 'KeyS' : 'ArrowDown');
    const rk = moveRightKey || (f.id === 1 ? 'KeyD' : 'ArrowRight');
    const lk = moveLeftKey || (f.id === 1 ? 'KeyA' : 'ArrowLeft');
    if (keys[fk]) dir.add(forward);
    if (keys[bk]) dir.sub(forward);
    if (keys[rk]) dir.add(right);
    if (keys[lk]) dir.sub(right);
    if (dir.lengthSq() < 0.01) dir.copy(forward);
    dir.normalize();

    f.dashDir.copy(dir);
    f.dashTimer = 0.24;
    f.dashCd = 2.0;
    AudioMgr.play('roll', 0.45);
  }

  function triggerScytheDash(f) {
    if (f.scytheDashCd > 0 || f.stunTimer > 0) return;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(f.camera.quaternion);
    const flat = new THREE.Vector3(dir.x, 0, dir.z);
    if (flat.lengthSq() < 0.001) flat.set(-Math.sin(f.yaw), 0, -Math.cos(f.yaw));
    flat.normalize();
    f.dashDir.copy(flat);
    f.dashTimer = 0.25;
    f.scytheDashCd = 1.2;
    f.vel.y = Math.max(f.vel.y, dir.y > 0.15 ? 8.5 : 4.2);
    f.vmSwing = 0.85;
    AudioMgr.play('roll', 0.55);
  }

  function deflectHit(defender, attacker, dmg, hitPoint, color = 0x38f2ff) {
    AudioMgr.play('melee', 0.65);
    AudioMgr.playHitTick(true);
    spawnImpactSpark(hitPoint, color);

    const origin = defender.camera.position.clone();
    const aimDir = new THREE.Vector3(0, 0, -1).applyQuaternion(defender.camera.quaternion).normalize();
    raycaster.set(origin, aimDir);
    raycaster.far = 120;

    const envHits = raycaster.intersectObjects(arena.shootables, false);
    const envDist = envHits.length > 0 ? envHits[0].distance : 120;
    const targetHits = attacker.hp > 0 ? raycaster.intersectObjects(attacker.dogModel.hitMeshes, false) : [];
    let endPoint = origin.clone().addScaledVector(aimDir, envDist);

    const startPt = origin.clone().add(new THREE.Vector3(0.06, -0.14, -0.45).applyQuaternion(defender.camera.quaternion));
    if (targetHits.length > 0 && targetHits[0].distance < envDist) {
      const hit = targetHits[0];
      endPoint = hit.point;
      const isHead = hit.object.userData.hitbox === 'head';
      const finalDmg = isHead ? Math.round(dmg * 1.5) : dmg;
      applyDamage(defender, attacker, finalDmg, isHead, hit.point);
      addKillfeed(`🛡️ ${defender.id === 1 ? '1P' : '2P'} 카타나 조준 반사!`);
    } else if (envHits.length > 0) {
      spawnImpactSpark(envHits[0].point, 0x38f2ff);
    }
    spawnTracer(startPt, endPoint, 0x38f2ff);
  }

  function tryFire(shooter, target) {
    if (state.screen !== 'playing' || state.roundFreeze > 0 || shooter.stunTimer > 0) return;
    if (state.mode !== '2p' && shooter.id === 1 && !pauseEl.classList.contains('hidden')) return;
    if (shooter.fireCd > 0 || shooter.reloading) return;

    const slot = shooter.activeSlot;
    const wId = getWId(shooter, slot);
    const w = WEAPONS[wId];

    if (w.utility) {
      if (shooter.ammo[slot] <= 0 && state.mode !== 'practice') return;
      const used = useUtility(shooter, wId);
      if (used === false) return;
      if (state.mode !== 'practice') shooter.ammo[slot]--;
      shooter.fireCd = 60 / w.rpm;
      updateWeaponHUD(shooter);
      return;
    }

    if (w.melee) {
      shooter.fireCd = 60 / w.rpm;
      shooter.vmSwing = 1.0;
      AudioMgr.play(w.sfx, 0.5);
      performMelee(shooter, target, w);
      return;
    }

    if (shooter.ammo[slot] <= 0) {
      startReload(shooter);
      return;
    }

    if (!w.infinite && state.mode !== 'practice') shooter.ammo[slot]--;
    shooter.fireCd = 60 / w.rpm;
    shooter.vmRecoil = 0.14;
    shooter.recoilPitch += wId === 'sniper' ? 0.055 : (wId === 'rocket' ? 0.045 : 0.012);
    AudioMgr.play(w.sfx, wId === 'minigun' ? 0.28 : 0.42);

    if (shooter.currentVm && shooter.currentVm.userData.flash) {
      shooter.currentVm.userData.flash.visible = true;
      setTimeout(() => {
        if (shooter.currentVm && shooter.currentVm.userData.flash) shooter.currentVm.userData.flash.visible = false;
      }, 45);
    }

    if (w.projectile === 'rocket' || w.projectile === 'blackhole') {
      launchRocket(shooter, w);
    } else {
      const pellets = w.pellets || 1;
      const spread = shooter.ads ? w.adsSpread : w.spread;
      for (let i = 0; i < pellets; i++) {
        fireRay(shooter, target, w, spread);
      }
    }
    if (wId === 'bow') shooter.bowCharge = 0;

    updateWeaponHUD(shooter);
    if (!w.infinite && shooter.ammo[slot] === 0) startReload(shooter);
  }

  function fireRay(shooter, target, w, spread) {
    const dir = new THREE.Vector3(0, 0, -1);
    dir.x += (Math.random() - 0.5) * spread * 2;
    dir.y += (Math.random() - 0.5) * spread * 2;
    dir.normalize();
    dir.applyQuaternion(shooter.camera.quaternion);

    const origin = shooter.camera.position.clone();
    const maxRange = w.range || 120;
    raycaster.set(origin, dir);
    raycaster.far = maxRange;

    const envHits = raycaster.intersectObjects(arena.shootables, false);
    const envDist = envHits.length > 0 ? envHits[0].distance : maxRange;

    const targetHits = target.hp > 0 ? raycaster.intersectObjects(target.dogModel.hitMeshes, false) : [];
    let endPoint = origin.clone().addScaledVector(dir, envDist);

    if (targetHits.length > 0 && targetHits[0].distance < envDist) {
      const hit = targetHits[0];
      endPoint = hit.point;
      const isHead = hit.object.userData.hitbox === 'head';
      const bowMult = w === WEAPONS.bow ? (0.65 + 0.7 * (shooter.bowCharge || 0)) : 1;
      const dmg = Math.round(w.dmg * bowMult * (isHead ? w.headMult : 1));
      if (target.deflecting) {
        deflectHit(target, shooter, dmg, hit.point, 0x38f2ff);
      } else {
        applyDamage(shooter, target, dmg, isHead, hit.point);
        if (w === WEAPONS.flamethrower && target.hp > 0) {
          target.burnTimer = 4.0;
          target.burnOwner = shooter;
          if (target.burnTick <= 0) target.burnTick = 0.45;
        }
        if (w === WEAPONS.bug && target.hp > 0) {
          target.stunTimer = 4.0;
          spawnImpactSpark(hit.point, 0x00ff66);
          spawnImpactSpark(hit.point, 0xff00ff);
          addKillfeed(`👾 ${shooter.id === 1 ? '1P' : '2P'} 버그 해킹 명중! (상대 4초 시스템 정지)`);
        }
      }
    } else if (envHits.length > 0) {
      spawnImpactSpark(envHits[0].point, 0xffd43b);
    }

    const startPt = origin.clone().add(new THREE.Vector3(0.18, -0.15, -0.4).applyQuaternion(shooter.camera.quaternion));
    spawnTracer(startPt, endPoint, w.tracer || 0xffe066);
    if (state.mode === 'online' && shooter.id === 1) {
      sendNet({
        type: 'tracer',
        a: [startPt.x, startPt.y, startPt.z],
        b: [endPoint.x, endPoint.y, endPoint.z],
        color: w.tracer || 0xffe066,
        sfx: w.sfx
      });
    }
  }

  function performMelee(shooter, target, w) {
    const wId = getWId(shooter, shooter.activeSlot);
    if (wId === 'scythe') {
      const fwd = new THREE.Vector3(-Math.sin(shooter.yaw), 0, -Math.cos(shooter.yaw));
      shooter.vel.x += fwd.x * 13;
      shooter.vel.z += fwd.z * 13;
      shooter.vel.y = Math.max(shooter.vel.y, 2.8);
    }
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(shooter.camera.quaternion);
    const toTarget = target.pos.clone().add(new THREE.Vector3(0, 1.1, 0)).sub(shooter.camera.position);
    const dist = toTarget.length();
    if (dist <= w.range && dir.dot(toTarget.normalize()) > 0.55) {
      applyDamage(shooter, target, w.dmg, false, target.pos.clone().add(new THREE.Vector3(0, 1.2, 0)));
    }
  }

  function launchRocket(shooter, w) {
    const isBH = w.projectile === 'blackhole';
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(shooter.camera.quaternion).normalize();
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(isBH ? 0.22 : 0.14, 10, 10),
      new THREE.MeshBasicMaterial({ color: isBH ? 0xa855f7 : 0xff6a2b })
    );
    mesh.position.copy(shooter.camera.position).addScaledVector(dir, 0.8);
    scene.add(mesh);
    rockets.push({
      mesh,
      vel: dir.multiplyScalar(isBH ? 24 : 38),
      life: isBH ? 1.2 : 3.5,
      owner: shooter,
      dmg: w.dmg,
      kind: isBH ? 'blackhole' : 'rocket'
    });
  }

  function spawnBlackHole(pos, owner) {
    const group = new THREE.Group();
    const center = pos.clone();
    if (center.y < 1.3) center.y = 1.3;
    group.position.copy(center);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x05050a })
    );
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.65, 0.14, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xa855f7 })
    );
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.08, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x38f2ff, transparent: true, opacity: 0.75 })
    );
    ring2.rotation.x = Math.PI / 2.4;
    group.add(core, ring1, ring2);
    scene.add(group);

    AudioMgr.play('lightning', 0.75);
    addKillfeed(`🕳️ ${owner.id === 1 ? '1P' : '2P'} 블랙홀 소환!`);
    blackHoles.push({ group, ring1, ring2, pos: center, life: 4.5, tick: 0.25, owner });
  }

  function useUtility(shooter, wId) {
    const tag = shooter.id === 1 ? '1P' : '2P';
    if (wId === 'medkit') {
      shooter.hp = Math.min(shooter.maxHp, shooter.hp + 40);
      AudioMgr.play('heal', 0.55);
      addKillfeed(`🩹 ${tag} 구급키트 사용 (+40 HP)`);
    } else if (wId === 'stim') {
      shooter.stimTimer = 4.0;
      AudioMgr.play('heal', 0.5);
      addKillfeed(`⚡ ${tag} 전술 부스터 발동!`);
    } else if (wId === 'grappler') {
      const w = WEAPONS.grappler;
      const origin = shooter.camera.position.clone();
      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(shooter.camera.quaternion).normalize();
      raycaster.set(origin, dir);
      raycaster.far = w.range;
      const hits = raycaster.intersectObjects(arena.shootables, false);
      if (!hits.length) return false;

      const hitPt = hits[0].point.clone();
      clearGrapple(shooter);
      shooter.grapple.active = true;
      shooter.grapple.target.copy(hitPt);
      shooter.grapple.timer = 1.45;
      shooter.onGround = false;
      shooter.jumpsLeft = 1;
      shooter.vmRecoil = 0.16;

      const ropeMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 1, 6),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      const hookMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      hookMesh.position.copy(hitPt);
      scene.add(ropeMesh);
      scene.add(hookMesh);
      shooter.grapple.ropeMesh = ropeMesh;
      shooter.grapple.hookMesh = hookMesh;

      AudioMgr.play('roll', 0.55);
      AudioMgr.playHitTick(false);
      spawnImpactSpark(hitPt, 0x00f0ff);
      return true;
    } else if (wId === 'jumppad') {
      clearGrapple(shooter);
      shooter.vel.y = 20.5;
      shooter.onGround = false;
      shooter.jumpsLeft = 1;
      AudioMgr.play('double_jump', 0.65);
      addKillfeed(`🚀 ${tag} 비상 점프패드 발동!`);
    } else if (wId === 'nuke') {
      AudioMgr.play('explosion', 0.85);
      addKillfeed(`☢️ ${tag} 초토화 공습 발동!`);
      shooter.vel.y = Math.max(shooter.vel.y, 20);
      shooter.onGround = false;
      shooter.jumpsLeft = 1;
      const flash = new THREE.Mesh(
        new THREE.SphereGeometry(14, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0xffd43b, transparent: true, opacity: 0.45 })
      );
      flash.position.copy(shooter.pos);
      scene.add(flash);
      setTimeout(() => scene.remove(flash), 320);
      const enemy = shooter.id === 1 ? p2 : p1;
      const dist = shooter.pos.distanceTo(enemy.pos);
      if (dist < 15.0) {
        const dmg = Math.round(85 * (1 - dist / 18.0));
        if (dmg > 0) applyDamage(shooter, enemy, dmg, false, enemy.pos.clone().add(new THREE.Vector3(0, 1.2, 0)));
      }
    } else if (wId === 'grenade' || wId === 'thunder' || wId === 'molotov' || wId === 'flashbang' || wId === 'freeze' || wId === 'satchel') {
      const colorMap = { grenade: 0x456b40, thunder: 0x38d9ff, molotov: 0xff6a1a, flashbang: 0xffffff, freeze: 0x7df9ff, satchel: 0x4b5563 };
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 10),
        new THREE.MeshStandardMaterial({ color: colorMap[wId], roughness: 0.5 })
      );
      const dir = new THREE.Vector3(0, 0.25, -1).normalize().applyQuaternion(shooter.camera.quaternion);
      mesh.position.copy(shooter.camera.position).addScaledVector(dir, 0.7);
      scene.add(mesh);
      grenades.push({
        mesh,
        vel: dir.multiplyScalar(17),
        fuse: wId === 'thunder' ? 0.9 : (wId === 'molotov' ? 2.5 : (wId === 'satchel' || wId === 'flashbang' ? 1.0 : 1.4)),
        owner: shooter,
        kind: wId
      });
      if (state.mode === 'online' && shooter.id === 1) {
        sendNet({
          type: 'grenade',
          pos: [mesh.position.x, mesh.position.y, mesh.position.z],
          vel: [dir.x, dir.y, dir.z],
          kind: wId
        });
      }
    }
  }

  function applyDamage(shooter, target, dmg, isHead, hitPoint) {
    if (target.hp <= 0 || state.screen !== 'playing') return;

    if (state.mode === 'online' && shooter && shooter.id === 1 && target.id === 2) {
      state.stats.damage += dmg;
      if (isHead) state.stats.headshots++;
      AudioMgr.playHitTick(isHead);
      showHitmarker(1, isHead);
      showFloatingDamage(hitPoint, dmg, isHead);
      spawnImpactSpark(hitPoint, isHead ? 0xff3b5c : 0xffffff);
      sendNet({ type: 'hit', dmg, isHead });
      return;
    }

    target.hp = Math.max(0, target.hp - dmg);

    if (shooter) {
      if (shooter.id === 1) {
        state.stats.damage += dmg;
        if (isHead) state.stats.headshots++;
      }
      if (state.mode === '2p' || shooter.id === 1) {
        AudioMgr.playHitTick(isHead);
        showHitmarker(shooter.id, isHead);
        if (state.mode === '1p' || state.mode === 'practice') showFloatingDamage(hitPoint, dmg, isHead);
      }
    }

    if (target.id === 1) {
      AudioMgr.play('hurt', 0.45);
      dmgVignetteEl.classList.add('hurt');
      setTimeout(() => dmgVignetteEl.classList.remove('hurt'), 150);
    } else {
      AudioMgr.play('hurt', 0.3);
    }

    spawnImpactSpark(hitPoint, isHead ? 0xff3b5c : 0xffffff);

    if (state.mode === 'practice') {
      if (target.id === 1) {
        target.hp = Math.max(20, target.hp);
        return;
      }
      if (target.hp <= 0) {
        target.dogModel.root.visible = false;
        profile.coins += 5;
        saveProfile();
        refreshLoadoutSelectionUI();
        addKillfeed(`🎯 연습 표적 처치! (+5 💰)`);
        setTimeout(() => {
          if (state.mode !== 'practice' || state.screen !== 'playing') return;
          const wps = arena.waypoints || [new THREE.Vector3(0, 0, 0)];
          const wp = wps[Math.floor(Math.random() * wps.length)];
          target.pos.copy(wp);
          target.hp = target.maxHp;
          target.dogModel.root.position.copy(target.pos);
          target.dogModel.root.visible = true;
        }, 900);
      }
      return;
    }

    if (target.hp <= 0) {
      if (shooter && shooter.id === 1) state.stats.kills++;
      target.dogModel.root.visible = false;
      endRound(shooter ? shooter.team : (target.team === 'blue' ? 'red' : 'blue'), isHead ? 'HEADSHOT!' : 'ELIMINATED');
    }
  }

  // --- Visual FX ---
  function spawnTracer(a, b, color) {
    const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    tracers.push({ mesh: line, life: 0.08 });
  }

  function spawnImpactSpark(pos, color) {
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.08, 0.08),
        new THREE.MeshBasicMaterial({ color })
      );
      m.position.copy(pos);
      scene.add(m);
      particles.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6),
        life: 0.28
      });
    }
  }

  function showHitmarker(playerId, isHead) {
    const el = playerId === 2 ? hitmarkerP2 : hitmarkerP1;
    el.classList.remove('hidden');
    el.classList.toggle('headshot', isHead);
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 130);
  }

  function showFloatingDamage(worldPos, dmg, isHead) {
    const v = worldPos.clone().project(p1.camera);
    if (v.z > 1) return;
    const x = (v.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    const el = document.createElement('div');
    el.className = 'dmg-float' + (isHead ? ' head' : '');
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.textContent = isHead ? `${dmg}!` : `${dmg}`;
    dmgNumbersEl.appendChild(el);
    setTimeout(() => el.remove(), 750);
  }

  function addKillfeed(msg) {
    const kf = document.getElementById('killfeed');
    const item = document.createElement('div');
    item.className = 'kf-item';
    item.textContent = msg;
    kf.appendChild(item);
    setTimeout(() => item.remove(), 3500);
  }

  function showBanner(title, sub, ms) {
    const b = document.getElementById('round-banner');
    document.getElementById('round-banner-title').textContent = title;
    document.getElementById('round-banner-sub').textContent = sub;
    b.classList.remove('hidden');
    clearTimeout(b._t);
    b._t = setTimeout(() => b.classList.add('hidden'), ms);
  }

  // --- HUD Updaters ---
  function updateScoreUI() {
    document.getElementById('blue-score').textContent = state.scores.blue;
    document.getElementById('red-score').textContent = state.scores.red;
    document.getElementById('round-label').textContent = `ROUND ${state.round}`;

    const bluePips = document.getElementById('blue-pips');
    const redPips = document.getElementById('red-pips');
    bluePips.innerHTML = '';
    redPips.innerHTML = '';
    for (let i = 0; i < FIRST_TO_WINS; i++) {
      const bp = document.createElement('div');
      bp.className = 'pip' + (i < state.scores.blue ? ' blue-won' : '');
      bluePips.appendChild(bp);
      const rp = document.createElement('div');
      rp.className = 'pip' + (i < state.scores.red ? ' red-won' : '');
      redPips.appendChild(rp);
    }
  }

  function updateWeaponHUD(f) {
    const slot = f.activeSlot;
    const w = WEAPONS[getWId(f, slot)];
    const isInf = w.melee || w.infinite;
    if (f.id === 1) {
      document.getElementById('hud-weapon-name').textContent = w.hud;
      document.getElementById('ammo-cur').textContent = isInf ? '∞' : f.ammo[slot];
      document.getElementById('ammo-max').textContent = isInf ? '∞' : (w.mag || w.charges);
      document.getElementById('util-charges').textContent = `×${f.ammo[3]}`;
    } else {
      document.getElementById('p2-weapon-name').textContent = w.hud;
      document.getElementById('p2-ammo-text').textContent = isInf ? '∞' : `${f.ammo[slot]} / ${w.mag || w.charges}`;
    }
  }

  function updateBurn(f, dt) {
    if (!f || f.hp <= 0 || f.burnTimer <= 0 || state.screen !== 'playing') return;
    f.burnTimer = Math.max(0, f.burnTimer - dt);
    f.burnTick -= dt;
    if (Math.random() < 0.35) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshBasicMaterial({ color: Math.random() < 0.5 ? 0xff5a1a : 0xffd43b })
      );
      m.position.set(
        f.pos.x + (Math.random() - 0.5) * 0.7,
        f.pos.y + 0.6 + Math.random() * 1.1,
        f.pos.z + (Math.random() - 0.5) * 0.7
      );
      scene.add(m);
      particles.push({ mesh: m, vel: new THREE.Vector3(0, 3.2, 0), life: 0.25 });
    }
    if (f.burnTick <= 0) {
      f.burnTick = 0.45;
      applyDamage(f.burnOwner, f, 6, false, f.pos.clone().add(new THREE.Vector3(0, 1.2, 0)));
    }
  }

  // --- Main Update Loop ---
  let prevTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    if (state.screen === 'playing') {
      if (state.roundFreeze > 0) {
        state.roundFreeze -= dt;
        syncCameraAndViewmodel(p1, dt);
        if (state.mode === '2p') syncCameraAndViewmodel(p2, dt);
      } else {
        if (state.mode !== 'practice') {
          state.roundTimer -= dt;
          if (state.roundTimer <= 0) {
            state.roundTimer = 0;
            if (state.mode !== 'online' || net.isHost) {
              const winner = p1.hp >= p2.hp ? p1.team : p2.team;
              if (state.mode === 'online') sendNet({ type: 'round_end', winnerTeam: winner, reason: 'TIME UP' });
              endRound(winner, 'TIME UP');
            }
          }
        }

        const isPaused = !pauseEl.classList.contains('hidden');
        if (state.mode === '1p' || state.mode === 'practice') {
          if (!isPaused) {
            updateHumanFighter(p1, p2, dt, 'mouse');
            updateBurn(p1, dt);
            updateBurn(p2, dt);
          } else {
            syncCameraAndViewmodel(p1, dt);
          }
          if (state.mode === '1p' && !isPaused) updateAI(p2, p1, dt);
        } else if (state.mode === 'online') {
          if (!isPaused) {
            updateHumanFighter(p1, p2, dt, 'mouse');
            updateBurn(p1, dt);
          } else {
            syncCameraAndViewmodel(p1, dt);
          }
          updateRemoteFighter(p2, dt);
          net.sendAccum += dt;
          if (net.sendAccum >= 0.033) {
            net.sendAccum = 0;
            sendNet({
              type: 'state',
              x: p1.pos.x,
              y: p1.pos.y,
              z: p1.pos.z,
              yaw: p1.yaw,
              walkPhase: p1.walkPhase,
              hp: p1.hp
            });
          }
        } else {
          updateHumanFighter(p1, p2, dt, 'kb1');
          updateHumanFighter(p2, p1, dt, 'kb2');
          updateBurn(p1, dt);
          updateBurn(p2, dt);
        }
      }
      updateProjectiles(dt);
      updateHUDFrame();
    }

    renderFrame();
  }

  function renderFrame() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (state.mode === '2p' && state.screen !== 'lobby') {
      const halfW = Math.floor(w / 2);
      renderer.setScissorTest(true);

      // Left Viewport: P1
      p1.dogModel.root.visible = false;
      p2.dogModel.root.visible = p2.hp > 0;
      p1.vmAnchor.visible = true;
      p2.vmAnchor.visible = false;
      renderer.setViewport(0, 0, halfW, h);
      renderer.setScissor(0, 0, halfW, h);
      renderer.render(scene, p1.camera);

      // Right Viewport: P2
      p1.dogModel.root.visible = p1.hp > 0;
      p2.dogModel.root.visible = false;
      p1.vmAnchor.visible = false;
      p2.vmAnchor.visible = true;
      renderer.setViewport(halfW, 0, w - halfW, h);
      renderer.setScissor(halfW, 0, w - halfW, h);
      renderer.render(scene, p2.camera);

      renderer.setScissorTest(false);
    } else {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, w, h);
      if (p1.dogModel) p1.dogModel.root.visible = false;
      if (p2.dogModel) p2.dogModel.root.visible = p2.hp > 0;
      p1.vmAnchor.visible = true;
      p2.vmAnchor.visible = false;
      renderer.render(scene, p1.camera);
    }
  }

  function updateHumanFighter(f, enemy, dt, scheme) {
    const w = WEAPONS[getWId(f, f.activeSlot)];

    if (f.fireCd > 0) f.fireCd -= dt;
    if (f.dashCd > 0) f.dashCd = Math.max(0, f.dashCd - dt);
    if (f.scytheDashCd > 0) f.scytheDashCd = Math.max(0, f.scytheDashCd - dt);
    if (f.deflectTimer > 0) f.deflectTimer = Math.max(0, f.deflectTimer - dt);
    if (f.deflectCd > 0) f.deflectCd = Math.max(0, f.deflectCd - dt);
    if (f.stimTimer > 0) f.stimTimer = Math.max(0, f.stimTimer - dt);
    if (f.freezeTimer > 0) f.freezeTimer = Math.max(0, f.freezeTimer - dt);
    if (f.stunTimer > 0) f.stunTimer = Math.max(0, f.stunTimer - dt);
    if (f.lavaCd > 0) f.lavaCd = Math.max(0, f.lavaCd - dt);
    if (f.zipline.cd > 0) f.zipline.cd = Math.max(0, f.zipline.cd - dt);

    if (f.reloading) {
      f.reloadTimer -= dt;
      if (f.id === 1) {
        const pct = Math.max(0, Math.min(100, (1 - f.reloadTimer / w.reload) * 100));
        document.getElementById('reload-bar-fill').style.width = `${pct}%`;
      }
      if (f.reloadTimer <= 0) {
        f.reloading = false;
        f.ammo[f.activeSlot] = w.mag;
        if (f.id === 1) document.getElementById('reload-wrap').classList.add('hidden');
        updateWeaponHUD(f);
      }
    }

    // Keyboard rotation (yaw + pitch) + auto-fire in 2P
    if (scheme === 'kb1') {
      if (keys['KeyQ']) f.yaw += 2.4 * dt;
      if (keys['KeyE']) f.yaw -= 2.4 * dt;
      if (keys['KeyT']) f.pitch += 1.9 * dt;
      if (keys['KeyG']) f.pitch -= 1.9 * dt;
      if (!keys['KeyT'] && !keys['KeyG']) applyVerticalAimAssist(f, enemy, dt);
      f.pitch = Math.max(-Math.PI / 2 + 0.08, Math.min(Math.PI / 2 - 0.08, f.pitch));
      if (keys['KeyF'] && w.auto) tryFire(f, enemy);
    } else if (scheme === 'kb2') {
      if (keys['Comma']) f.yaw += 2.4 * dt;
      if (keys['Period']) f.yaw -= 2.4 * dt;
      if (keys['KeyO']) f.pitch += 1.9 * dt;
      if (keys['KeyL']) f.pitch -= 1.9 * dt;
      if (!keys['KeyO'] && !keys['KeyL']) applyVerticalAimAssist(f, enemy, dt);
      f.pitch = Math.max(-Math.PI / 2 + 0.08, Math.min(Math.PI / 2 - 0.08, f.pitch));
      if ((keys['Enter'] || keys['Slash']) && w.auto) tryFire(f, enemy);
    } else {
      if (keys['ArrowLeft']) f.yaw += 2.2 * dt;
      if (keys['ArrowRight']) f.yaw -= 2.2 * dt;
      if (keys['ArrowUp']) f.pitch = Math.min(Math.PI / 2 - 0.08, f.pitch + 1.8 * dt);
      if (keys['ArrowDown']) f.pitch = Math.max(-Math.PI / 2 + 0.08, f.pitch - 1.8 * dt);
      if (mouseDownLeft && w.auto) tryFire(f, enemy);
    }
    // 터치는 위아래 조준이 어려워서, 화면을 밀지 않을 때 2인용과 같은 높이 도움을 준다
    if (window.TEO_TOUCH && scheme === 'mouse' && !window.crazyTouch.looking && enemy.hp > 0) applyVerticalAimAssist(f, enemy, dt);

    // ADS, Scope, Katana Deflect & Bow Draw
    const activeWId = getWId(f, f.activeSlot);
    if (!mouseDownRight) f.deflectTimer = 0;
    f.deflecting = scheme === 'mouse' && mouseDownRight && activeWId === 'katana' && f.deflectTimer > 0;
    const isDrawingBow = scheme === 'mouse' && mouseDownRight && activeWId === 'bow' && !f.reloading && f.ammo[f.activeSlot] > 0;
    if (isDrawingBow) {
      f.bowCharge = Math.min(1, f.bowCharge + dt / 0.75);
    } else if (!mouseDownRight) {
      f.bowCharge = Math.max(0, f.bowCharge - dt * 4);
    }
    f.ads = scheme === 'mouse' && mouseDownRight && !w.melee && !w.utility;
    const targetFov = activeWId === 'bow' && f.bowCharge > 0
      ? 75 - (75 - (w.adsFov || 48)) * f.bowCharge
      : (f.ads ? (w.adsFov || 58) : (f.dashTimer > 0 ? 84 : 75));
    f.camera.fov += (targetFov - f.camera.fov) * Math.min(1, dt * 14);
    f.camera.updateProjectionMatrix();
    if (scheme === 'mouse') {
      const scoped = !!(f.ads && w.isScope);
      scopeEl.classList.toggle('hidden', !scoped);
      document.getElementById('crosshair').classList.toggle('hidden', scoped);
    }

    // Movement
    const forward = new THREE.Vector3(-Math.sin(f.yaw), 0, -Math.cos(f.yaw));
    const right = new THREE.Vector3(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
    const move = new THREE.Vector3();

    const fk = scheme === 'kb2' ? 'ArrowUp' : 'KeyW';
    const bk = scheme === 'kb2' ? 'ArrowDown' : 'KeyS';
    const rk = scheme === 'kb2' ? 'ArrowRight' : 'KeyD';
    const lk = scheme === 'kb2' ? 'ArrowLeft' : 'KeyA';
    if (keys[fk]) move.add(forward);
    if (keys[bk]) move.sub(forward);
    if (keys[rk]) move.add(right);
    if (keys[lk]) move.sub(right);
    if (move.lengthSq() > 0) move.normalize();

    const speed = f.stunTimer > 0
      ? 0
      : 8.4 * (w.speedBoost || 1) * (f.stimTimer > 0 ? 1.32 : 1) * (f.freezeTimer > 0 ? 0.48 : 1) * (f.ads ? 0.68 : 1);
    const grav = GRAVITY * (arena.gravityMult || 1);

    // Auto-attach Zipline when near glowing anchor rings
    if (!f.zipline.active && f.zipline.cd <= 0 && arena.ziplines) {
      const chest = f.pos.clone().add(new THREE.Vector3(0, 1.4, 0));
      for (let i = 0; i < arena.ziplines.length; i++) {
        const zl = arena.ziplines[i];
        if (chest.distanceTo(zl.start) < 2.1) {
          clearGrapple(f);
          f.zipline.active = true;
          f.zipline.target.copy(zl.end);
          AudioMgr.play('roll', 0.5);
          break;
        }
        if (chest.distanceTo(zl.end) < 2.1) {
          clearGrapple(f);
          f.zipline.active = true;
          f.zipline.target.copy(zl.start);
          AudioMgr.play('roll', 0.5);
          break;
        }
      }
    }

    if (f.zipline && f.zipline.active) {
      const chest = f.pos.clone().add(new THREE.Vector3(0, 1.4, 0));
      const toZip = f.zipline.target.clone().sub(chest);
      if (toZip.length() < 1.55) {
        f.zipline.active = false;
        f.zipline.cd = 0.85;
        f.vel.y = 4.5;
        f.jumpsLeft = 1;
      } else {
        f.vel.copy(toZip.normalize().multiplyScalar(22));
      }
    } else if (f.grapple && f.grapple.active) {
      f.grapple.timer -= dt;
      const anchor = f.pos.clone().add(new THREE.Vector3(0, PLAYER_EYE_HEIGHT * 0.72, 0));
      const toTarget = f.grapple.target.clone().sub(anchor);
      const dist = toTarget.length();
      if (dist < 1.85 || f.grapple.timer <= 0) {
        clearGrapple(f);
        f.vel.y = Math.max(f.vel.y, 5.5);
      } else {
        const pullDir = toTarget.clone().divideScalar(dist);
        f.vel.copy(pullDir.multiplyScalar(WEAPONS.grappler.pullSpeed));
        if (f.grapple.ropeMesh) {
          const ropeStart = f.camera.position.clone().add(
            new THREE.Vector3(0.22, -0.18, -0.4).applyQuaternion(f.camera.quaternion)
          );
          const ropeVec = f.grapple.target.clone().sub(ropeStart);
          const ropeLen = Math.max(0.1, ropeVec.length());
          f.grapple.ropeMesh.position.copy(ropeStart).addScaledVector(ropeVec, 0.5);
          f.grapple.ropeMesh.scale.set(1, ropeLen, 1);
          f.grapple.ropeMesh.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            ropeVec.divideScalar(ropeLen)
          );
        }
      }
    } else if (f.dashTimer > 0) {
      f.dashTimer -= dt;
      f.vel.x = f.dashDir.x * 19;
      f.vel.z = f.dashDir.z * 19;
      f.vel.y -= grav * dt;
    } else {
      f.vel.x += (move.x * speed - f.vel.x) * Math.min(1, dt * 12);
      f.vel.z += (move.z * speed - f.vel.z) * Math.min(1, dt * 12);
      f.vel.y -= grav * dt;
    }

    f.pos.addScaledVector(f.vel, dt);

    const col = window.RivalsArena.resolveEntityCollision(
      f.pos,
      f.vel,
      PLAYER_RADIUS,
      PLAYER_HEIGHT,
      arena.colliders,
      arena.ramps,
      arena.jumpPads
    );
    if (col.launched) {
      AudioMgr.play('double_jump', 0.45);
      f.jumpsLeft = 1;
    }
    if (col.onGround) {
      f.onGround = true;
      f.jumpsLeft = 2;
    } else {
      f.onGround = false;
    }

    // Hazardous Lava Zone Burn & Bounce
    if (arena.lavaZones && f.pos.y < 0.45 && f.lavaCd <= 0) {
      for (let i = 0; i < arena.lavaZones.length; i++) {
        const lz = arena.lavaZones[i];
        if (f.pos.x >= lz.minX && f.pos.x <= lz.maxX && f.pos.z >= lz.minZ && f.pos.z <= lz.maxZ) {
          f.lavaCd = 0.55;
          f.vel.y = 10.5;
          f.onGround = false;
          applyDamage(null, f, 12, false, f.pos.clone().add(new THREE.Vector3(0, 0.8, 0)));
          break;
        }
      }
    }

    f.recoilPitch *= Math.pow(0.05, dt);
    syncCameraAndViewmodel(f, dt);

    // Sync third-person dog model for split-screen opponent view
    f.dogModel.root.position.copy(f.pos);
    f.dogModel.root.rotation.y = f.yaw + Math.PI;
    const spd = Math.hypot(f.vel.x, f.vel.z);
    if (spd > 0.6) f.walkPhase += dt * spd * 1.8;
    const swing = Math.sin(f.walkPhase) * 0.55;
    f.dogModel.leftLeg.rotation.x = swing;
    f.dogModel.rightLeg.rotation.x = -swing;
    f.dogModel.leftArm.rotation.x = -swing * 0.6;
    f.dogModel.rightArm.rotation.x = swing * 0.6;
    f.dogModel.tailPivot.rotation.y = Math.sin(performance.now() * 0.012) * 0.45;
  }

  function updateRemoteFighter(remote, dt) {
    if (!remote.dogModel) return;
    remote.pos.lerp(net.remoteTargetPos, Math.min(1, dt * 16));
    remote.dogModel.root.position.copy(remote.pos);
    remote.dogModel.root.rotation.y = net.remoteTargetYaw + Math.PI;
    remote.dogModel.root.visible = remote.hp > 0;
    const swing = Math.sin(remote.walkPhase) * 0.55;
    remote.dogModel.leftLeg.rotation.x = swing;
    remote.dogModel.rightLeg.rotation.x = -swing;
    remote.dogModel.leftArm.rotation.x = -swing * 0.6;
    remote.dogModel.rightArm.rotation.x = swing * 0.6;
  }

  function applyVerticalAimAssist(f, enemy, dt) {
    const dx = enemy.pos.x - f.pos.x;
    const dz = enemy.pos.z - f.pos.z;
    const horizDist = Math.hypot(dx, dz);
    if (horizDist < 0.5) return;
    const forwardX = -Math.sin(f.yaw);
    const forwardZ = -Math.cos(f.yaw);
    const dot = (dx * forwardX + dz * forwardZ) / horizDist;
    if (dot > 0.8) {
      const targetPitch = Math.atan2((enemy.pos.y + 1.25) - (f.pos.y + PLAYER_EYE_HEIGHT), horizDist);
      f.pitch += (targetPitch - f.pitch) * Math.min(1, dt * 6);
    }
  }

  function syncCameraAndViewmodel(f, dt) {
    const w = WEAPONS[getWId(f, f.activeSlot)];
    const totalPitch = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, f.pitch + f.recoilPitch));

    const eyeOffset = f.dashTimer > 0 ? 1.15 : PLAYER_EYE_HEIGHT;
    f.camera.position.set(f.pos.x, f.pos.y + eyeOffset, f.pos.z);
    f.camera.quaternion.setFromEuler(new THREE.Euler(totalPitch, f.yaw, 0, 'YXZ'));

    if (f.currentVm) {
      const horizSpeed = Math.hypot(f.vel.x, f.vel.z);
      if (f.onGround && horizSpeed > 0.5) f.vmBob += dt * horizSpeed * 1.4;
      f.vmRecoil *= Math.pow(0.002, dt);
      f.vmSwing = Math.max(0, f.vmSwing - dt * 5.5);

      const drawPull = f.bowCharge || 0;
      const baseX = f.deflecting ? 0.06 : (f.ads ? 0.0 : 0.24) - drawPull * 0.08;
      const baseY = f.deflecting ? -0.14 : (f.ads ? -0.14 : -0.22);
      const baseZ = f.deflecting ? -0.34 : (f.ads ? -0.34 : -0.44) + drawPull * 0.08;
      if (f.currentVm.userData.arrow) {
        f.currentVm.userData.arrow.position.z = -0.2 + drawPull * 0.16;
      }
      f.currentVm.visible = !(f.ads && w.isScope);
      f.currentVm.position.set(
        baseX + (f.deflecting ? 0 : Math.sin(f.vmBob) * 0.008) - f.vmSwing * 0.16,
        baseY + (f.deflecting ? 0 : Math.abs(Math.cos(f.vmBob)) * 0.01) - (f.reloading ? 0.14 : 0) + f.vmSwing * 0.06,
        baseZ + f.vmRecoil
      );
      f.currentVm.rotation.set(
        -f.vmSwing * 0.9 + (f.reloading ? -0.45 : (f.deflecting ? -0.2 : 0)),
        f.vmSwing * 0.4 + (f.deflecting ? 0.35 : 0),
        f.deflecting ? 0.9 : (f.dashTimer > 0 ? 0.18 : 0)
      );
    }
  }

  function updateAI(ai, target, dt) {
    if (!ai || ai.hp <= 0) return;
    const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
    if (ai.stunTimer > 0) ai.stunTimer = Math.max(0, ai.stunTimer - dt);
    if (ai.fireCd > 0) ai.fireCd -= dt;

    const toTarget = new THREE.Vector3().subVectors(target.pos, ai.pos);
    const flatDist = Math.hypot(toTarget.x, toTarget.z);
    ai.dogModel.root.rotation.y = Math.atan2(toTarget.x, toTarget.z);

    const aiEye = ai.pos.clone().add(new THREE.Vector3(0, 1.55, 0));
    const tEye = target.pos.clone().add(new THREE.Vector3(0, 1.45, 0));
    const losDir = tEye.clone().sub(aiEye).normalize();
    raycaster.set(aiEye, losDir);
    raycaster.far = flatDist;
    const hasLOS = raycaster.intersectObjects(arena.shootables, false).length === 0;

    ai.strafeTimer -= dt;
    if (ai.strafeTimer <= 0) {
      ai.strafeDir *= -1;
      ai.strafeTimer = 0.8 + Math.random() * 1.4;
    }

    ai.jumpTimer -= dt;
    if (ai.jumpTimer <= 0 && ai.onGround && ai.stunTimer <= 0) {
      ai.vel.y = 9.0;
      ai.onGround = false;
      ai.jumpTimer = 2.0 + Math.random() * 2.5;
    }

    const moveDir = new THREE.Vector3();
    if (!hasLOS) {
      const wp = arena.waypoints[ai.wpIndex];
      const toWp = wp.clone().sub(ai.pos);
      if (Math.hypot(toWp.x, toWp.z) < 2.2) ai.wpIndex = Math.floor(Math.random() * arena.waypoints.length);
      moveDir.set(toWp.x, 0, toWp.z).normalize();
    } else {
      const forward = new THREE.Vector3(toTarget.x, 0, toTarget.z).normalize();
      const right = new THREE.Vector3(-forward.z, 0, forward.x);
      if (ai.stunTimer > 0) {
      // System frozen by Bug Rifle: cannot attack
    } else if (state.rule === 'knife') {
        if (flatDist > 1.8) moveDir.add(forward);
        moveDir.addScaledVector(right, ai.strafeDir * 0.35);
      } else {
        if (flatDist > 16) moveDir.add(forward);
        else if (flatDist < 7) moveDir.sub(forward);
        moveDir.addScaledVector(right, ai.strafeDir * 0.9);
      }
      if (moveDir.lengthSq() > 0) moveDir.normalize();
    }

    const aiSpd = ai.stunTimer > 0 ? 0 : diff.speed;
    ai.vel.x += (moveDir.x * aiSpd - ai.vel.x) * Math.min(1, dt * 8);
    ai.vel.z += (moveDir.z * aiSpd - ai.vel.z) * Math.min(1, dt * 8);
    ai.vel.y -= GRAVITY * dt;
    ai.pos.addScaledVector(ai.vel, dt);

    const aiCol = window.RivalsArena.resolveEntityCollision(
      ai.pos,
      ai.vel,
      PLAYER_RADIUS,
      PLAYER_HEIGHT,
      arena.colliders,
      arena.ramps,
      arena.jumpPads
    );
    ai.onGround = aiCol.onGround;

    ai.dogModel.root.position.copy(ai.pos);
    const spd = Math.hypot(ai.vel.x, ai.vel.z);
    if (spd > 0.6) ai.walkPhase += dt * spd * 1.8;
    const swing = Math.sin(ai.walkPhase) * 0.55;
    ai.dogModel.leftLeg.rotation.x = swing;
    ai.dogModel.rightLeg.rotation.x = -swing;
    ai.dogModel.leftArm.rotation.x = -swing * 0.6;
    ai.dogModel.rightArm.rotation.x = swing * 0.6;
    ai.dogModel.tailPivot.rotation.y = Math.sin(performance.now() * 0.012) * 0.45;

    if (ai.stunTimer > 0) {
      // System frozen by Bug Rifle: cannot attack
    } else if (state.rule === 'knife') {
      if (flatDist < 2.9 && Math.abs(ai.pos.y - target.pos.y) < 1.8 && ai.fireCd <= 0) {
        ai.fireCd = 0.72 / diff.fireRateMult;
        AudioMgr.play('melee', 0.45);
        applyDamage(ai, target, 26, false, target.pos.clone().add(new THREE.Vector3(0, 1.2, 0)));
      }
    } else if (hasLOS && ai.fireCd <= 0) {
      const isSniperRule = state.rule === 'sniper';
      ai.fireCd = isSniperRule
        ? (1.15 + Math.random() * 0.45) / diff.fireRateMult
        : (0.24 + Math.random() * 0.18) / diff.fireRateMult;
      const aimDir = tEye.clone().sub(aiEye).normalize();
      aimDir.x += (Math.random() - 0.5) * diff.aimJitter * (isSniperRule ? 1.2 : 2);
      aimDir.y += (Math.random() - 0.5) * diff.aimJitter * (isSniperRule ? 1.2 : 2);
      aimDir.z += (Math.random() - 0.5) * diff.aimJitter * (isSniperRule ? 1.2 : 2);
      aimDir.normalize();

      const muzzleStart = aiEye.clone().addScaledVector(aimDir, 0.65);
      const toT = tEye.clone().sub(muzzleStart);
      const proj = toT.dot(aimDir);
      let endPt = muzzleStart.clone().addScaledVector(aimDir, 45);
      if (proj > 0 && proj < flatDist + 1.5) {
        const closest = muzzleStart.clone().addScaledVector(aimDir, proj);
        if (closest.distanceTo(tEye) < 0.55) {
          endPt = closest;
          const aiDmg = isSniperRule ? 42 : 10;
          if (target.deflecting) deflectHit(target, ai, aiDmg, closest, 0x38f2ff);
          else applyDamage(ai, target, aiDmg, false, closest);
        }
      }
      const tracerCol = isSniperRule ? 0x9be7ff : (ai.team === 'red' ? 0xff4d6d : 0x4da6ff);
      spawnTracer(muzzleStart, endPt, tracerCol);
      AudioMgr.play('shoot', isSniperRule ? 0.4 : 0.22);
    }
  }

  function updateProjectiles(dt) {
    for (let i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      tracers[i].mesh.material.opacity = Math.max(0, tracers[i].life / 0.08);
      if (tracers[i].life <= 0) {
        scene.remove(tracers[i].mesh);
        tracers.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.vel.y -= 15 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles.splice(i, 1);
      }
    }

    for (let i = grenades.length - 1; i >= 0; i--) {
      const g = grenades[i];
      g.fuse -= dt;
      g.vel.y -= GRAVITY * dt;
      g.mesh.position.addScaledVector(g.vel, dt);
      let hitGround = false;
      if (g.mesh.position.y < 0.16) {
        g.mesh.position.y = 0.16;
        g.vel.y *= -0.45;
        g.vel.x *= 0.7;
        g.vel.z *= 0.7;
        hitGround = true;
      }
      if (g.fuse <= 0 || (g.kind === 'molotov' && hitGround)) {
        const pos = g.mesh.position.clone();
        scene.remove(g.mesh);
        grenades.splice(i, 1);
        if (g.kind === 'molotov') {
          AudioMgr.play('explosion', 0.4);
          const fMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(4.0, 4.0, 0.12, 18),
            new THREE.MeshBasicMaterial({ color: 0xff5a1a, transparent: true, opacity: 0.55 })
          );
          fMesh.position.set(pos.x, 0.06, pos.z);
          scene.add(fMesh);
          fireZones.push({ mesh: fMesh, pos: new THREE.Vector3(pos.x, 0, pos.z), life: 4.0, tick: 0.1, owner: g.owner });
        } else if (g.kind === 'thunder') {
          AudioMgr.play('lightning', 0.7);
          const bolt = new THREE.Mesh(
            new THREE.CylinderGeometry(0.35, 0.35, 16, 8),
            new THREE.MeshBasicMaterial({ color: 0x5ce1ff, transparent: true, opacity: 0.85 })
          );
          bolt.position.set(pos.x, 8, pos.z);
          scene.add(bolt);
          setTimeout(() => scene.remove(bolt), 180);
          spawnImpactSpark(pos, 0x38f2ff);
          [p1, p2].forEach((f) => {
            const center = f.pos.clone().add(new THREE.Vector3(0, 1, 0));
            const d = pos.distanceTo(center);
            if (d < 6.5) {
              if (f === g.owner) {
                const push = center.sub(pos).normalize();
                f.vel.x += push.x * 10;
                f.vel.z += push.z * 10;
                f.vel.y = Math.max(f.vel.y, 20 * (1 - d / 9.5));
                f.onGround = false;
                f.jumpsLeft = 1;
              } else {
                const dmg = Math.round(65 * (1 - d / 7.0));
                if (dmg > 0) applyDamage(g.owner, f, dmg, false, pos);
              }
            }
          });
        } else if (g.kind === 'flashbang') {
          AudioMgr.play('lightning', 0.55);
          spawnImpactSpark(pos, 0xffffff);
          [p1, p2].forEach((f) => {
            const d = pos.distanceTo(f.pos.clone().add(new THREE.Vector3(0, 1, 0)));
            if (d < 7.5 && f !== g.owner) {
              f.freezeTimer = Math.max(f.freezeTimer, 1.5);
              applyDamage(g.owner, f, 20, false, pos);
            }
          });
        } else if (g.kind === 'freeze') {
          AudioMgr.play('lightning', 0.55);
          spawnImpactSpark(pos, 0x7df9ff);
          [p1, p2].forEach((f) => {
            const center = f.pos.clone().add(new THREE.Vector3(0, 1, 0));
            const d = pos.distanceTo(center);
            if (d < 6.5) {
              if (f === g.owner) {
                f.vel.y = Math.max(f.vel.y, 17 * (1 - d / 9.5));
                f.onGround = false;
                f.jumpsLeft = 1;
              } else {
                f.freezeTimer = Math.max(f.freezeTimer, 2.5);
                const dmg = Math.round(28 * (1 - d / 7.5));
                if (dmg > 0) applyDamage(g.owner, f, dmg, false, pos);
              }
            }
          });
        } else {
          const maxDmg = g.kind === 'satchel' ? 75 : 68;
          const rad = g.kind === 'satchel' ? 7.2 : 6.0;
          AudioMgr.play('explosion', 0.65);
          spawnImpactSpark(pos, 0xff7b29);
          [p1, p2].forEach((f) => {
            const center = f.pos.clone().add(new THREE.Vector3(0, 1, 0));
            const d = pos.distanceTo(center);
            if (d < rad) {
              if (f === g.owner) {
                const push = center.sub(pos).normalize();
                f.vel.x += push.x * 11;
                f.vel.z += push.z * 11;
                f.vel.y = Math.max(f.vel.y, 21.5 * (1 - d / (rad * 1.45)));
                f.onGround = false;
                f.jumpsLeft = 1;
              } else {
                const dmg = Math.round(maxDmg * (1 - d / (rad + 0.5)));
                if (dmg > 0) applyDamage(g.owner, f, dmg, false, pos);
              }
            }
          });
        }
      }
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.life -= dt;
      const step = r.vel.clone().multiplyScalar(dt);
      raycaster.set(r.mesh.position, r.vel.clone().normalize());
      raycaster.far = step.length() + 0.3;
      const hits = raycaster.intersectObjects(arena.shootables, false);
      const enemy = r.owner.id === 1 ? p2 : p1;
      const enemyDist = r.mesh.position.distanceTo(enemy.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
      if (enemyDist < 1.25 && enemy.deflecting) {
        const spd = r.vel.length();
        const aimDir = new THREE.Vector3(0, 0, -1).applyQuaternion(enemy.camera.quaternion).normalize();
        r.vel.copy(aimDir.multiplyScalar(spd));
        r.owner = enemy;
        r.mesh.position.copy(enemy.camera.position).addScaledVector(aimDir, 1.3);
        AudioMgr.play('melee', 0.65);
        AudioMgr.playHitTick(true);
        spawnImpactSpark(r.mesh.position, 0x38f2ff);
        addKillfeed(`🛡️ ${enemy.id === 1 ? '1P' : '2P'} 카타나 로켓 조준 반사!`);
        continue;
      }
      if (hits.length > 0 || enemyDist < 1.0 || r.life <= 0) {
        const pos = hits.length > 0 ? hits[0].point : r.mesh.position.clone();
        scene.remove(r.mesh);
        rockets.splice(i, 1);
        if (r.kind === 'blackhole') {
          spawnBlackHole(pos, r.owner);
        } else {
          AudioMgr.play('explosion', 0.7);
          spawnImpactSpark(pos, 0xff7b29);
          [p1, p2].forEach((f) => {
            const center = f.pos.clone().add(new THREE.Vector3(0, 1, 0));
            const d = pos.distanceTo(center);
            if (d < 6.5) {
              if (f === r.owner) {
                const push = center.sub(pos).normalize();
                f.vel.x += push.x * 12;
                f.vel.z += push.z * 12;
                f.vel.y = Math.max(f.vel.y, 21 * (1 - d / 9.5));
                f.onGround = false;
                f.jumpsLeft = 1;
              } else {
                const dmg = Math.round(r.dmg * (1 - d / 7.0));
                if (dmg > 0) applyDamage(r.owner, f, dmg, false, pos);
              }
            }
          });
        }
      } else {
        r.mesh.position.add(step);
      }
    }

    for (let i = blackHoles.length - 1; i >= 0; i--) {
      const bh = blackHoles[i];
      bh.life -= dt;
      bh.tick -= dt;
      bh.ring1.rotation.y += dt * 4.5;
      bh.ring1.rotation.x += dt * 2.2;
      bh.ring2.rotation.z -= dt * 5.0;

      [p1, p2].forEach((f) => {
        if (f.hp <= 0 || f === bh.owner) return;
        const center = f.pos.clone().add(new THREE.Vector3(0, 1.0, 0));
        const toBH = bh.pos.clone().sub(center);
        const dist = toBH.length();
        if (dist < 11.5 && dist > 0.4) {
          toBH.normalize();
          f.vel.x += toBH.x * 26 * dt;
          f.vel.z += toBH.z * 26 * dt;
          f.vel.y += toBH.y * 18 * dt;
          f.pos.addScaledVector(toBH, 5.5 * dt);
        }
      });

      if (bh.tick <= 0) {
        bh.tick = 0.45;
        [p1, p2].forEach((f) => {
          if (f.hp <= 0 || f === bh.owner) return;
          const d = bh.pos.distanceTo(f.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
          if (d < 4.8) applyDamage(bh.owner, f, 8, false, bh.pos);
        });
      }

      if (bh.life <= 0) {
        scene.remove(bh.group);
        blackHoles.splice(i, 1);
      }
    }

    for (let i = fireZones.length - 1; i >= 0; i--) {
      const fz = fireZones[i];
      fz.life -= dt;
      fz.tick -= dt;
      if (fz.tick <= 0) {
        fz.tick = 0.45;
        [p1, p2].forEach((f) => {
          if (f === fz.owner) return;
          const d = Math.hypot(f.pos.x - fz.pos.x, f.pos.z - fz.pos.z);
          if (d < 4.1 && f.pos.y < 1.5) {
            applyDamage(fz.owner, f, 12, false, f.pos.clone().add(new THREE.Vector3(0, 1, 0)));
          }
        });
      }
      if (fz.life <= 0) {
        scene.remove(fz.mesh);
        fireZones.splice(i, 1);
      }
    }
  }

  function updateHUDFrame() {
    if (state.mode === 'practice') {
      document.getElementById('round-timer').textContent = '∞';
    } else {
      const mins = Math.floor(state.roundTimer / 60);
      const secs = Math.floor(state.roundTimer % 60);
      document.getElementById('round-timer').textContent =
        `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    document.getElementById('hp-text').textContent = Math.ceil(p1.hp);
    const hpBar = document.getElementById('hp-bar');
    hpBar.style.width = `${(p1.hp / p1.maxHp) * 100}%`;
    hpBar.classList.toggle('low', p1.hp <= 30);
    document.getElementById('dash-cd-fill').style.width = `${((2.0 - p1.dashCd) / 2.0) * 100}%`;

    if (state.mode === '2p') {
      document.getElementById('p2-hp-text').textContent = Math.ceil(p2.hp);
      const p2Bar = document.getElementById('p2-hp-bar');
      p2Bar.style.width = `${(p2.hp / p2.maxHp) * 100}%`;
      p2Bar.classList.toggle('low', p2.hp <= 30);
    }
  }

  requestAnimationFrame(animate);
})();
