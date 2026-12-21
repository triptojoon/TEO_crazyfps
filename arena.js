// Tactical 1v1 Rivals Arena Builder (Rivals-Style Ramps, Jump Pads, 6 Maps) + Collision
window.RivalsArena = (function () {
  const ARENA_HALF_W = 24;
  const ARENA_HALF_D = 28;
  let currentArenaGroup = null;

  function makeGridTexture(baseColor, lineColor, accentColor = null, size = 512, step = 64) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    if (accentColor) {
      ctx.fillStyle = accentColor;
      ctx.fillRect(0, 0, 10, 10);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 16);
    return tex;
  }

  function makeHazardTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#22262e';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#f5b82e';
    for (let i = -128; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 16, 0);
      ctx.lineTo(i - 48, 128);
      ctx.lineTo(i - 64, 128);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1);
    return tex;
  }

  function buildArena(scene, mapId = 'rivals') {
    if (currentArenaGroup) {
      scene.remove(currentArenaGroup);
    }
    const group = new THREE.Group();
    scene.add(group);
    currentArenaGroup = group;

    const colliders = [];
    const shootables = [];
    const ramps = [];
    const jumpPads = [];
    const ziplines = [];
    const lavaZones = [];
    const gravityMult = mapId === 'space' ? 0.62 : 1.0;

    const themes = {
      rivals:   { bg: 0x84b8eb, fog: 0x84b8eb, floorBase: '#cfd6e3', floorLine: '#aeb8c9', wall: 0x2d3748, hemiSky: 0xffffff, hemiGnd: 0x62748f, fogDensity: 0.004 },
      compound: { bg: 0x1e2b42, fog: 0x1e2b42, floorBase: '#2a364f', floorLine: '#3d4f73', wall: 0x1c2538, hemiSky: 0xd0e4ff, hemiGnd: 0x2e3b54, fogDensity: 0.008 },
      town:     { bg: 0x76c8ff, fog: 0x8ad0ff, floorBase: '#458a52', floorLine: '#5ba368', wall: 0x8b6a4f, hemiSky: 0xffffff, hemiGnd: 0x3b6b3b, fogDensity: 0.005 },
      neon:     { bg: 0x0a091f, fog: 0x0a091f, floorBase: '#13122e', floorLine: '#00f0ff', wall: 0x141430, hemiSky: 0x80e5ff, hemiGnd: 0x2a1447, fogDensity: 0.009 },
      volcano:  { bg: 0x260f0c, fog: 0x260f0c, floorBase: '#291b18', floorLine: '#ff5e2b', wall: 0x2b1916, hemiSky: 0xffb380, hemiGnd: 0x3b120c, fogDensity: 0.009 },
      space:    { bg: 0x060414, fog: 0x060414, floorBase: '#181a33', floorLine: '#9d4edd', wall: 0x1c1738, hemiSky: 0xc77dff, hemiGnd: 0x120b29, fogDensity: 0.008 }
    };
    const t = themes[mapId] || themes.rivals;

    scene.background = new THREE.Color(t.bg);
    scene.fog = new THREE.FogExp2(t.fog, t.fogDensity);

    const hemi = new THREE.HemisphereLight(t.hemiSky, t.hemiGnd, 0.95);
    group.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xfff8eb, 1.0);
    dirLight.position.set(18, 36, 16);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 95;
    dirLight.shadow.camera.left = -32;
    dirLight.shadow.camera.right = 32;
    dirLight.shadow.camera.top = 34;
    dirLight.shadow.camera.bottom = -34;
    group.add(dirLight);

    const floorGeo = new THREE.PlaneGeometry(ARENA_HALF_W * 2, ARENA_HALF_D * 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: makeGridTexture(t.floorBase, t.floorLine),
      roughness: 0.8,
      metalness: 0.1
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);
    shootables.push(floor);

    function addBox(x, y, z, w, h, d, color, emissive = 0x000000, emissiveIntensity = 0) {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.65,
        metalness: 0.15,
        emissive,
        emissiveIntensity
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);

      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minY: y - h / 2,
        maxY: y + h / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        mesh
      });
      shootables.push(mesh);
      return mesh;
    }

    function addDecor(x, y, z, w, h, d, color) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshBasicMaterial({ color })
      );
      mesh.position.set(x, y, z);
      group.add(mesh);
    }

    // Smooth Walkable Ramp along Z or X
    function addRamp(x1, z1, x2, z2, startY, endY, axis, color = 0x4a5568) {
      const minX = Math.min(x1, x2);
      const maxX = Math.max(x1, x2);
      const minZ = Math.min(z1, z2);
      const maxZ = Math.max(z1, z2);
      const w = maxX - minX;
      const d = maxZ - minZ;
      const dy = endY - startY;
      const span = axis === 'z' ? d : w;
      const len = Math.hypot(span, dy);
      const angle = Math.atan2(dy, span);

      const geo = new THREE.BoxGeometry(axis === 'z' ? w : len, 0.28, axis === 'z' ? len : d);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((minX + maxX) / 2, (startY + endY) / 2 - 0.14, (minZ + maxZ) / 2);
      if (axis === 'z') mesh.rotation.x = -angle;
      else mesh.rotation.z = angle;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      shootables.push(mesh);

      ramps.push({ minX, maxX, minZ, maxZ, startY, endY, axis });
    }

    // Glowing Jump Pad
    function addJumpPad(x, y, z, power = 16.5) {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.3, 0.18, 16),
        new THREE.MeshStandardMaterial({ color: 0x1a202c, metalness: 0.6 })
      );
      base.position.set(x, y + 0.09, z);
      group.add(base);

      const glow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.9, 0.2, 16),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      glow.position.set(x, y + 0.1, z);
      group.add(glow);

      jumpPads.push({ x, y, z, power, radius: 1.45 });
    }

    // Tactical Multi-Tier Tower with Battlements & Optional Base Jump Pad
    function addTower(x, z, size, height, mainColor, accentColor, jumpPadOffset = null) {
      // Main tower shaft
      addBox(x, height / 2, z, size, height, size, mainColor);
      // Glowing rim near top
      addDecor(x, height - 0.25, z, size + 0.16, 0.28, size + 0.16, accentColor);
      // Upper observation overhang platform
      const deckSize = size + 1.2;
      addBox(x, height + 0.2, z, deckSize, 0.4, deckSize, mainColor);
      const deckTop = height + 0.4;
      const dHalf = deckSize / 2;
      // Corner battlements / low cover walls (leave center gaps for firing & grappling)
      const wallT = 0.45;
      const wallH = 1.05;
      const seg = deckSize * 0.34;
      const off = dHalf - wallT / 2;
      const cornerOff = dHalf - seg / 2;
      // North & South partial walls
      addBox(x - cornerOff, deckTop + wallH / 2, z - off, seg, wallH, wallT, accentColor);
      addBox(x + cornerOff, deckTop + wallH / 2, z - off, seg, wallH, wallT, accentColor);
      addBox(x - cornerOff, deckTop + wallH / 2, z + off, seg, wallH, wallT, accentColor);
      addBox(x + cornerOff, deckTop + wallH / 2, z + off, seg, wallH, wallT, accentColor);
      // East & West partial walls
      addBox(x - off, deckTop + wallH / 2, z - cornerOff, wallT, wallH, seg, accentColor);
      addBox(x - off, deckTop + wallH / 2, z + cornerOff, wallT, wallH, seg, accentColor);
      addBox(x + off, deckTop + wallH / 2, z - cornerOff, wallT, wallH, seg, accentColor);
      addBox(x + off, deckTop + wallH / 2, z + cornerOff, wallT, wallH, seg, accentColor);

      if (jumpPadOffset) {
        addJumpPad(x + jumpPadOffset[0], 0, z + jumpPadOffset[1], Math.max(17.5, height * 1.9 + 3.5));
      }
    }

    // Rideable 3D Zipline with Glowing Anchor Pylons
    function addZipline(x1, y1, z1, x2, y2, z2, color = 0xfacc15) {
      const p1 = new THREE.Vector3(x1, y1, z1);
      const p2 = new THREE.Vector3(x2, y2, z2);
      const diff = p2.clone().sub(p1);
      const len = diff.length();

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, len, 6),
        new THREE.MeshBasicMaterial({ color })
      );
      cable.position.copy(p1).addScaledVector(diff, 0.5);
      cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.clone().normalize());
      group.add(cable);

      [p1, p2].forEach((pt) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.55, 0.09, 8, 16),
          new THREE.MeshBasicMaterial({ color })
        );
        ring.position.copy(pt);
        group.add(ring);
      });

      ziplines.push({ start: p1, end: p2 });
    }

    // Hazardous Bubbling Lava Zone
    function addLavaZone(x, z, w, d) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.14, d),
        new THREE.MeshStandardMaterial({
          color: 0xff4500,
          emissive: 0xff2a00,
          emissiveIntensity: 0.85,
          roughness: 0.3
        })
      );
      mesh.position.set(x, 0.07, z);
      group.add(mesh);
      lavaZones.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
    }

    // Perimeter Walls (tall enough for tower & grappler verticality)
    const wallH = 14.5;
    addBox(0, wallH / 2, -ARENA_HALF_D - 0.5, ARENA_HALF_W * 2 + 2, wallH, 1, t.wall);
    addBox(0, wallH / 2, ARENA_HALF_D + 0.5, ARENA_HALF_W * 2 + 2, wallH, 1, t.wall);
    addBox(-ARENA_HALF_W - 0.5, wallH / 2, 0, 1, wallH, ARENA_HALF_D * 2, t.wall);
    addBox(ARENA_HALF_W + 0.5, wallH / 2, 0, 1, wallH, ARENA_HALF_D * 2, t.wall);

    // Team Base Stripes
    addDecor(0, 4.4, -ARENA_HALF_D + 0.1, ARENA_HALF_W * 1.6, 0.55, 0.2, 0x2f80ff);
    addDecor(0, 4.4, ARENA_HALF_D - 0.1, ARENA_HALF_W * 1.6, 0.55, 0.2, 0xff3b5c);

    if (mapId === 'rivals') {
      // ROBLOX RIVALS ARENA STYLE — Bright Esports Compound with Smooth Ramps, Catwalks & Jump Pads!
      const hazardMat = new THREE.MeshStandardMaterial({ map: makeHazardTexture(), roughness: 0.6 });

      // Central Elevated Bridge Platform
      addBox(0, 1.2, 0, 9.0, 2.4, 8.0, 0x475569);
      // Hazard trim on center platform
      const trim = new THREE.Mesh(new THREE.BoxGeometry(9.1, 0.28, 8.1), hazardMat);
      trim.position.set(0, 2.28, 0);
      group.add(trim);

      // Center Peek Head-Glitch Walls
      addBox(-2.6, 3.0, 0, 0.7, 1.2, 3.8, 0xf59e0b);
      addBox(2.6, 3.0, 0, 0.7, 1.2, 3.8, 0xf59e0b);

      // 2 Smooth Ramps up to Center Bridge (North & South)
      addRamp(-2.4, -9.5, 2.4, -4.0, 0, 2.4, 'z', 0x64748b);
      addRamp(-2.4, 4.0, 2.4, 9.5, 2.4, 0, 'z', 0x64748b);

      // Left & Right Elevated Catwalks
      addBox(-17.5, 1.5, 0, 5.5, 3.0, 16.0, 0x334155);
      addBox(17.5, 1.5, 0, 5.5, 3.0, 16.0, 0x334155);
      // Ramps to Catwalks
      addRamp(-20.0, -14.0, -15.0, -8.0, 0, 3.0, 'z', 0x475569);
      addRamp(15.0, 8.0, 20.0, 14.0, 3.0, 0, 'z', 0x475569);

      // Mid-lane Tactical Shipping Containers & Cover Crates
      addBox(-9.5, 1.3, -6.5, 3.4, 2.6, 5.5, 0x2563eb);
      addBox(9.5, 1.3, 6.5, 3.4, 2.6, 5.5, 0xe11d48);
      addBox(9.5, 1.3, -6.5, 3.4, 2.6, 5.5, 0x16a34a);
      addBox(-9.5, 1.3, 6.5, 3.4, 2.6, 5.5, 0x16a34a);

      // Spawn Archway Pillars & Cover
      addBox(0, 0.85, -17.5, 6.2, 1.7, 1.2, 0x2563eb);
      addBox(0, 0.85, 17.5, 6.2, 1.7, 1.2, 0xe11d48);
      addBox(-8.5, 1.0, -16.5, 2.8, 2.0, 1.4, 0x475569);
      addBox(8.5, 1.0, -16.5, 2.8, 2.0, 1.4, 0x475569);
      addBox(-8.5, 1.0, 16.5, 2.8, 2.0, 1.4, 0x475569);
      addBox(8.5, 1.0, 16.5, 2.8, 2.0, 1.4, 0x475569);

      // 4 Jump Pads for high-flying Rivals movement!
      addJumpPad(-12.5, 0, -14.5, 16.5);
      addJumpPad(12.5, 0, -14.5, 16.5);
      addJumpPad(-12.5, 0, 14.5, 16.5);
      addJumpPad(12.5, 0, 14.5, 16.5);

      // Tall Sniper Towers & Multi-Level Complexity
      addTower(-19.0, 13.5, 4.2, 10.5, 0x334155, 0x38bdf8, [3.6, 0]);
      addTower(19.0, -13.5, 4.2, 10.5, 0x334155, 0xf43f5e, [-3.6, 0]);
      addTower(19.0, 19.5, 3.6, 8.0, 0x475569, 0xf59e0b, [-3.2, 0]);
      addTower(-19.0, -19.5, 3.6, 8.0, 0x475569, 0x2563eb, [3.2, 0]);

      // Central High Skybridge Overlook above Center Bridge
      addBox(-4.8, 3.1, 0, 1.3, 6.2, 1.3, 0x334155, 0xf59e0b, 0.2);
      addBox(4.8, 3.1, 0, 1.3, 6.2, 1.3, 0x334155, 0xf59e0b, 0.2);
      addBox(0, 6.4, 0, 11.2, 0.5, 3.2, 0x475569);
      addBox(0, 7.1, -1.4, 4.5, 0.9, 0.4, 0xf59e0b);
      addBox(0, 7.1, 1.4, 4.5, 0.9, 0.4, 0xf59e0b);
      addJumpPad(-6.5, 0, 0, 19.0);
      addJumpPad(6.5, 0, 0, 19.0);

      // Mid-lane Tactical Pillars, Double-Stacked Crates & Cross-Cover
      addBox(-5.5, 1.4, -11.5, 2.2, 2.8, 2.2, 0x3b495e);
      addBox(5.5, 1.4, -11.5, 2.2, 2.8, 2.2, 0x3b495e);
      addBox(-5.5, 1.4, 11.5, 2.2, 2.8, 2.2, 0x3b495e);
      addBox(5.5, 1.4, 11.5, 2.2, 2.8, 2.2, 0x3b495e);
      addBox(-9.5, 3.3, -6.5, 2.0, 1.4, 2.2, 0xf59e0b);
      addBox(9.5, 3.3, 6.5, 2.0, 1.4, 2.2, 0xf59e0b);
      addBox(-13.5, 1.1, 0, 1.8, 2.2, 3.6, 0x475569);
      addBox(13.5, 1.1, 0, 1.8, 2.2, 3.6, 0x475569);

      // 2 Diagonal Ziplines connecting the Tall Towers across the Arena
      addZipline(-16.5, 11.4, 13.5, 16.5, 11.4, -13.5, 0x00f0ff);
      addZipline(16.5, 8.9, 19.5, -16.5, 8.9, -19.5, 0xfacc15);
    } else if (mapId === 'neon') {
      addBox(0, 1.1, 0, 7, 2.2, 12, 0x1b1a3a);
      addDecor(0, 2.25, 0, 7.1, 0.12, 12.1, 0x00f0ff);
      addRamp(-2.2, -10.5, 2.2, -6.0, 0, 2.2, 'z', 0x2a275e);
      addRamp(-2.2, 6.0, 2.2, 10.5, 2.2, 0, 'z', 0x2a275e);

      addBox(-15, 1.8, 0, 5, 3.6, 6, 0x1e1d42);
      addDecor(-15, 3.65, 0, 5.1, 0.15, 6.1, 0xff2ec4);
      addBox(15, 1.8, 0, 5, 3.6, 6, 0x1e1d42);
      addDecor(15, 3.65, 0, 5.1, 0.15, 6.1, 0x00f0ff);

      addJumpPad(-15, 0, -7, 17.5);
      addJumpPad(15, 0, 7, 17.5);

      addBox(-7, 1.0, -13, 3.2, 2.0, 2.2, 0x2a2d4a);
      addBox(7, 1.0, -13, 3.2, 2.0, 2.2, 0x2a2d4a);
      addBox(-7, 1.0, 13, 3.2, 2.0, 2.2, 0x2a2d4a);
      addBox(7, 1.0, 13, 3.2, 2.0, 2.2, 0x2a2d4a);

      addBox(0, 0.75, -18, 6.0, 1.5, 1.2, 0x1e56b8);
      addBox(0, 0.75, 18, 6.0, 1.5, 1.2, 0xb81e42);

      // Neon Skyscraper Towers & Skywalk
      addTower(-18.5, -14.5, 4.0, 11.0, 0x1b1a3a, 0x00f0ff, [3.5, 0]);
      addTower(18.5, 14.5, 4.0, 11.0, 0x1b1a3a, 0xff2ec4, [-3.5, 0]);
      addBox(0, 5.8, 0, 3.2, 0.45, 9.0, 0x1e1d42, 0x00f0ff, 0.25);
      addJumpPad(0, 2.2, 0, 16.5);

      // Cyberpunk L-Shaped Glass Maze, Side Skywalks & Dual Ziplines
      addBox(-10.5, 1.4, -5.5, 5.0, 2.8, 0.8, 0x1b1a3a, 0x00f0ff, 0.35);
      addBox(-8.4, 1.4, -3.4, 0.8, 2.8, 4.2, 0x1b1a3a, 0x00f0ff, 0.35);
      addBox(10.5, 1.4, 5.5, 5.0, 2.8, 0.8, 0x1b1a3a, 0xff2ec4, 0.35);
      addBox(8.4, 1.4, 3.4, 0.8, 2.8, 4.2, 0x1b1a3a, 0xff2ec4, 0.35);
      addRamp(-15, 3, -10.5, 9.5, 3.6, 0, 'z', 0x2a275e);
      addRamp(10.5, -9.5, 15, -3, 0, 3.6, 'z', 0x2a275e);
      addZipline(-16.0, 11.8, -14.5, 16.0, 11.8, 14.5, 0xff2ec4);
      addZipline(-15.0, 4.4, 0, 15.0, 4.4, 0, 0x00f0ff);
    } else if (mapId === 'volcano') {
      // Hazardous Lava Rivers on East & West Flanks
      addLavaZone(-12.0, 0, 5.2, ARENA_HALF_D * 1.45);
      addLavaZone(12.0, 0, 5.2, ARENA_HALF_D * 1.45);

      // Central Multi-Tier Erupting Volcano with Glowing Magma Crater
      addBox(0, 0.9, 0, 11.0, 1.8, 11.0, 0x2b2221);
      addBox(0, 2.4, 0, 7.8, 1.4, 7.8, 0x382522);
      addBox(0, 3.8, 0, 4.8, 1.4, 4.8, 0x452620);
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(2.3, 4.2, 2.8, 12),
        new THREE.MeshStandardMaterial({ color: 0x291a18, roughness: 0.85 })
      );
      cone.position.set(0, 5.4, 0);
      group.add(cone);
      const crater = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 1.7, 0.4, 12),
        new THREE.MeshBasicMaterial({ color: 0xff5500 })
      );
      crater.position.set(0, 6.7, 0);
      group.add(crater);

      // 4 Ramps up the Volcano Tiers
      addRamp(-2.2, -9.0, 2.2, -5.5, 0, 1.8, 'z', 0x422a24);
      addRamp(-2.2, 5.5, 2.2, 9.0, 1.8, 0, 'z', 0x422a24);
      addRamp(-9.0, -2.0, -5.5, 2.0, 0, 1.8, 'x', 0x422a24);
      addRamp(5.5, -2.0, 9.0, 2.0, 1.8, 0, 'x', 0x422a24);

      // Obsidian Stepping Pillars over Lava
      [-12.0, 12.0].forEach((lx) => {
        [-10, 0, 10].forEach((lz) => {
          addBox(lx, 0.9, lz, 2.6, 1.8, 2.6, 0x1c1917, 0xff4500, 0.25);
        });
      });

      addBox(-18.5, 1.6, -7, 4.2, 3.2, 4.2, 0x362422);
      addBox(18.5, 1.6, 7, 4.2, 3.2, 4.2, 0x362422);
      addBox(0, 0.85, -18, 5.5, 1.7, 1.4, 0x264b8a);
      addBox(0, 0.85, 18, 5.5, 1.7, 1.4, 0x8a2634);

      // Obsidian Watchtowers + Ziplines crossing Lava & Volcano
      addTower(-18.5, 14.5, 4.0, 10.0, 0x2b2221, 0xff4500, [3.5, 0]);
      addTower(18.5, -14.5, 4.0, 10.0, 0x2b2221, 0xff4500, [-3.5, 0]);
      addJumpPad(0, 4.5, 3.6, 18.0);
      addJumpPad(0, 4.5, -3.6, 18.0);
      addZipline(-16.0, 10.8, 14.5, 16.0, 10.8, -14.5, 0xff6a1a);
      addZipline(-16.5, 3.6, -7, 16.5, 3.6, 7, 0xffaa00);
    } else if (mapId === 'town') {
      addBox(0, 0.45, 0, 9, 0.9, 9, 0xc9b38c);
      addBox(-3.8, 1.8, -3.8, 0.7, 2.7, 0.7, 0x8c5a3c);
      addBox(3.8, 1.8, -3.8, 0.7, 2.7, 0.7, 0x8c5a3c);
      addBox(-3.8, 1.8, 3.8, 0.7, 2.7, 0.7, 0x8c5a3c);
      addBox(3.8, 1.8, 3.8, 0.7, 2.7, 0.7, 0x8c5a3c);
      addBox(0, 3.4, 0, 9.6, 0.6, 9.6, 0xb84a39);

      addBox(-15, 2.0, -5, 5.5, 4.0, 7.0, 0xe8dcc4);
      addBox(-15, 4.5, -5, 6.0, 1.0, 7.5, 0xc94a38);
      addBox(15, 2.0, 5, 5.5, 4.0, 7.0, 0xe8dcc4);
      addBox(15, 4.5, 5, 6.0, 1.0, 7.5, 0x3b6ea8);

      addBox(-7.5, 0.85, -12, 4.0, 1.7, 1.0, 0x2f6e38);
      addBox(7.5, 0.85, -12, 4.0, 1.7, 1.0, 0x2f6e38);
      addBox(-7.5, 0.85, 12, 4.0, 1.7, 1.0, 0x2f6e38);
      addBox(7.5, 0.85, 12, 4.0, 1.7, 1.0, 0x2f6e38);

      addBox(0, 0.75, -17.5, 5.2, 1.5, 1.2, 0x275aa8);
      addBox(0, 0.75, 17.5, 5.2, 1.5, 1.2, 0xa8273e);

      // Town Clock & Bell Towers + Rooftop Ramps & Alley Cover
      addRamp(-17.5, -13.5, -12.5, -8.5, 0, 5.0, 'z', 0x8c5a3c);
      addRamp(12.5, 8.5, 17.5, 13.5, 5.0, 0, 'z', 0x8c5a3c);
      addBox(-8.5, 0.8, 0, 2.2, 1.6, 4.5, 0x8c5a3c);
      addBox(8.5, 0.8, 0, 2.2, 1.6, 4.5, 0x8c5a3c);
      addTower(-18.0, 14.0, 4.0, 10.5, 0xd8ccb4, 0xc94a38, [3.5, 0]);
      addTower(18.0, -14.0, 4.0, 10.5, 0xd8ccb4, 0x3b6ea8, [-3.5, 0]);
      addZipline(-15.5, 11.4, 14.0, 15.5, 11.4, -14.0, 0xfacc15);
    } else if (mapId === 'space') {
      addBox(0, 0.8, 0, 8, 1.6, 8, 0x241b47);
      addBox(0, 2.4, 0, 2.2, 1.8, 2.2, 0x4b1d7a, 0xc77dff, 0.55);
      addRamp(-2.0, -8.0, 2.0, -4.0, 0, 1.6, 'z', 0x322563);
      addRamp(-2.0, 4.0, 2.0, 8.0, 1.6, 0, 'z', 0x322563);

      addBox(-13, 2.0, -5, 2.8, 4.0, 2.8, 0x211b42, 0x38f2ff, 0.3);
      addBox(13, 2.0, -5, 2.8, 4.0, 2.8, 0x211b42, 0x38f2ff, 0.3);
      addBox(-13, 2.0, 5, 2.8, 4.0, 2.8, 0x211b42, 0xff4dff, 0.3);
      addBox(13, 2.0, 5, 2.8, 4.0, 2.8, 0x211b42, 0xff4dff, 0.3);

      addJumpPad(-13, 0, 0, 17.0);
      addJumpPad(13, 0, 0, 17.0);

      addBox(-7, 0.9, -12, 3.4, 1.8, 1.4, 0x30295c);
      addBox(7, 0.9, -12, 3.4, 1.8, 1.4, 0x30295c);
      addBox(-7, 0.9, 12, 3.4, 1.8, 1.4, 0x30295c);
      addBox(7, 0.9, 12, 3.4, 1.8, 1.4, 0x30295c);

      addBox(0, 0.75, -18, 5.5, 1.5, 1.2, 0x275aa8);
      addBox(0, 0.75, 18, 5.5, 1.5, 1.2, 0xa8273e);

      // Orbital Spire Towers + Floating Anti-Gravity Platforms & Ziplines
      addBox(-8, 4.2, 0, 4.2, 0.5, 4.2, 0x322563, 0x38f2ff, 0.3);
      addBox(8, 4.2, 0, 4.2, 0.5, 4.2, 0x322563, 0xff4dff, 0.3);
      addBox(0, 7.2, -9, 4.5, 0.5, 3.8, 0x241b47, 0xc77dff, 0.35);
      addBox(0, 7.2, 9, 4.5, 0.5, 3.8, 0x241b47, 0xc77dff, 0.35);
      addJumpPad(0, 0, -12, 16.5);
      addJumpPad(0, 0, 12, 16.5);
      addTower(-18.5, -14.0, 4.0, 11.0, 0x211b42, 0x38f2ff, [3.5, 0]);
      addTower(18.5, 14.0, 4.0, 11.0, 0x211b42, 0xff4dff, [-3.5, 0]);
      addZipline(-16.0, 11.8, -14.0, 16.0, 11.8, 14.0, 0x38f2ff);
      addZipline(-8.0, 5.2, 0, 8.0, 5.2, 0, 0xff4dff);
    } else {
      // compound — Tactical CQB Shoot-house Labyrinth & Container Ramps
      addBox(0, 0.5, 0, 10, 1.0, 10, 0x394867);
      addBox(0, 0.5, 0, 10, 1.0, 10, 0x394867);
      addBox(0, 1.25, 0, 6, 0.5, 6, 0x4b5d82);
      addBox(-2.2, 2.0, 0, 0.6, 1.0, 3.2, 0xd4a345);
      addBox(2.2, 2.0, 0, 0.6, 1.0, 3.2, 0xd4a345);
      addBox(0, 0.3, -6.2, 4.5, 0.6, 2.4, 0x415273);
      addBox(0, 0.3, 6.2, 4.5, 0.6, 2.4, 0x415273);

      addBox(-13, 1.6, -4, 3.6, 3.2, 8.5, 0x2b5b84);
      addBox(13, 1.6, 4, 3.6, 3.2, 8.5, 0x8f2d3b);
      addBox(13, 1.6, -5, 3.6, 3.2, 7.0, 0x3f6b4e);
      addBox(-13, 1.6, 5, 3.6, 3.2, 7.0, 0x3f6b4e);

      addBox(-6.5, 1.8, -11, 2.2, 3.6, 2.2, 0x2e3b54);
      addBox(6.5, 1.8, -11, 2.2, 3.6, 2.2, 0x2e3b54);
      addBox(-6.5, 1.8, 11, 2.2, 3.6, 2.2, 0x2e3b54);
      addBox(6.5, 1.8, 11, 2.2, 3.6, 2.2, 0x2e3b54);

      addBox(0, 0.75, -17.5, 5.2, 1.5, 1.2, 0x275aa8);
      addBox(0, 0.75, 17.5, 5.2, 1.5, 1.2, 0xa8273e);

      // Compound Sniper Towers & Shoot-house Labyrinth Walls
      addBox(-7.5, 1.2, 0, 1.0, 2.4, 6.0, 0x4b5d82);
      addBox(7.5, 1.2, 0, 1.0, 2.4, 6.0, 0x4b5d82);
      addBox(0, 1.2, -13.5, 7.5, 2.4, 1.0, 0x394867);
      addBox(0, 1.2, 13.5, 7.5, 2.4, 1.0, 0x394867);
      addRamp(-14.8, -13.0, -11.2, -8.2, 0, 3.2, 'z', 0x4b5d82);
      addRamp(11.2, 8.2, 14.8, 13.0, 3.2, 0, 'z', 0x4b5d82);
      addTower(-18.5, 14.5, 4.0, 10.0, 0x2e3b54, 0xd4a345, [3.5, 0]);
      addTower(18.5, -14.5, 4.0, 10.0, 0x2e3b54, 0xd4a345, [-3.5, 0]);
    }

    return {
      colliders,
      shootables,
      ramps,
      jumpPads,
      ziplines,
      lavaZones,
      gravityMult,
      bounds: { halfW: ARENA_HALF_W, halfD: ARENA_HALF_D },
      spawns: {
        blue: new THREE.Vector3(0, 0, -22),
        red: new THREE.Vector3(0, 0, 22)
      },
      waypoints: [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(-8, 0, 0),
        new THREE.Vector3(8, 0, 0),
        new THREE.Vector3(-18, 0, 0),
        new THREE.Vector3(18, 0, 0),
        new THREE.Vector3(-9, 0, -13),
        new THREE.Vector3(9, 0, -13),
        new THREE.Vector3(-9, 0, 13),
        new THREE.Vector3(9, 0, 13),
        new THREE.Vector3(0, 0, -15),
        new THREE.Vector3(0, 0, 15)
      ]
    };
  }

  function resolveEntityCollision(pos, vel, radius, height, colliders, ramps = [], jumpPads = []) {
    let onGround = false;
    let launched = false;

    if (pos.y <= 0) {
      pos.y = 0;
      if (vel.y < 0) vel.y = 0;
      onGround = true;
    }

    // Check Ramps
    for (let i = 0; i < ramps.length; i++) {
      const r = ramps[i];
      if (pos.x >= r.minX - 0.2 && pos.x <= r.maxX + 0.2 && pos.z >= r.minZ - 0.2 && pos.z <= r.maxZ + 0.2) {
        const t = r.axis === 'z'
          ? Math.max(0, Math.min(1, (pos.z - r.minZ) / (r.maxZ - r.minZ)))
          : Math.max(0, Math.min(1, (pos.x - r.minX) / (r.maxX - r.minX)));
        const rampY = r.startY + t * (r.endY - r.startY);
        if (pos.y <= rampY + 0.45 && pos.y >= rampY - 0.9 && vel.y <= 1.2) {
          pos.y = rampY;
          if (vel.y < 0) vel.y = 0;
          onGround = true;
        }
      }
    }

    // Check Colliders
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        const entBottom = pos.y;
        const entTop = pos.y + height;

        if (entTop > c.minY && entBottom < c.maxY) {
          const penTop = c.maxY - entBottom;
          if (penTop > 0 && penTop <= 0.65 && vel.y <= 0.5) {
            pos.y = c.maxY;
            if (vel.y < 0) vel.y = 0;
            onGround = true;
            continue;
          }
          const penBottom = entTop - c.minY;
          if (penBottom > 0 && penBottom <= 0.4 && vel.y > 0) {
            pos.y = c.minY - height;
            vel.y = 0;
            continue;
          }

          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const push = radius - dist;
            pos.x += (dx / dist) * push;
            pos.z += (dz / dist) * push;
          } else {
            const ox1 = Math.abs(pos.x - c.minX);
            const ox2 = Math.abs(c.maxX - pos.x);
            const oz1 = Math.abs(pos.z - c.minZ);
            const oz2 = Math.abs(c.maxZ - pos.z);
            const m = Math.min(ox1, ox2, oz1, oz2);
            if (m === ox1) pos.x = c.minX - radius;
            else if (m === ox2) pos.x = c.maxX + radius;
            else if (m === oz1) pos.z = c.minZ - radius;
            else pos.z = c.maxZ + radius;
          }
        }
      }
    }

    // Check Jump Pads
    for (let i = 0; i < jumpPads.length; i++) {
      const jp = jumpPads[i];
      const d = Math.hypot(pos.x - jp.x, pos.z - jp.z);
      if (d <= jp.radius && Math.abs(pos.y - jp.y) < 0.7 && vel.y < jp.power * 0.5) {
        vel.y = jp.power;
        onGround = false;
        launched = true;
      }
    }

    return { onGround, launched };
  }

  return { buildArena, resolveEntityCollision };
})();
