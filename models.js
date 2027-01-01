// 3D Tactical Military Human Soldier Character & First-Person Weapon Viewmodels
window.RivalsModels = (function () {
  function createSoldierModel(team) {
    const isBlue = team === 'blue';
    const gearColor = isBlue ? 0x1e6bff : 0xe62e4d;
    const gearDark = isBlue ? 0x123e99 : 0x8f182d;
    const visorColor = isBlue ? 0x5cc4ff : 0xff5c77;
    const skinColor = isBlue ? 0xf2c6a0 : 0xe8b992;
    const pantsColor = isBlue ? 0x243147 : 0x33242b;

    const root = new THREE.Group();

    const matSkin = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
    const matHair = new THREE.MeshStandardMaterial({ color: 0x231f20, roughness: 0.85 });
    const matGear = new THREE.MeshStandardMaterial({ color: gearColor, roughness: 0.5, metalness: 0.2 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x1c222e, roughness: 0.6, metalness: 0.25 });
    const matGearDark = new THREE.MeshStandardMaterial({ color: gearDark, roughness: 0.55 });
    const matPants = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.75 });
    const matVisor = new THREE.MeshStandardMaterial({
      color: visorColor,
      emissive: visorColor,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.5
    });
    const matGold = new THREE.MeshStandardMaterial({ color: 0xffd43b, metalness: 0.7, roughness: 0.3 });

    const hitMeshes = [];
    function tagHit(mesh, type) {
      mesh.userData.hitbox = type;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      hitMeshes.push(mesh);
      return mesh;
    }

    // Torso + Tactical Kevlar Vest
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 1.04;
    root.add(torsoGroup);

    const torso = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.76, 0.38), matGearDark), 'body');
    torsoGroup.add(torso);

    const vest = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.62, 0.44), matGear), 'body');
    vest.position.y = 0.04;
    torsoGroup.add(vest);

    // Tactical pouches + belt
    const belt = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.11, 0.46), matDark), 'body');
    belt.position.y = -0.3;
    torsoGroup.add(belt);

    const pouchL = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 0.1), matGearDark), 'body');
    pouchL.position.set(-0.19, -0.1, 0.24);
    torsoGroup.add(pouchL);

    const pouchR = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 0.1), matGearDark), 'body');
    pouchR.position.set(0.19, -0.1, 0.24);
    torsoGroup.add(pouchR);

    // Tactical ID Plate on chest
    const idPlate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.03), matGold);
    idPlate.position.set(0, 0.16, 0.23);
    torsoGroup.add(idPlate);

    // Tactical Backpack
    const backpack = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.22), matGearDark), 'body');
    backpack.position.set(0, 0.05, -0.3);
    torsoGroup.add(backpack);

    // Neck
    const neck = tagHit(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 8), matSkin), 'body');
    neck.position.set(0, 1.44, 0);
    root.add(neck);

    // Human Head + Tactical Helmet & Visor
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.68, 0);
    root.add(headGroup);

    const head = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.46), matSkin), 'head');
    headGroup.add(head);

    // Hair / Back & Side trim
    const hairBack = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.14), matHair), 'head');
    hairBack.position.set(0, 0.05, -0.2);
    headGroup.add(hairBack);

    // Lower Face Tactical Mask (optional sleek military gaiter)
    const mask = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.18, 0.47), matDark), 'head');
    mask.position.set(0, -0.15, 0.01);
    headGroup.add(mask);

    // Tactical Military Helmet
    const helmet = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.24, 0.54), matGear), 'head');
    helmet.position.set(0, 0.18, -0.01);
    headGroup.add(helmet);

    const helmetRim = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.56), matDark), 'head');
    helmetRim.position.set(0, 0.08, 0);
    headGroup.add(helmetRim);

    // Tactical Visor Goggles
    const visor = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.08), matVisor), 'head');
    visor.position.set(0, 0.03, 0.23);
    headGroup.add(visor);

    // Legs + Combat Boots
    function makeLeg(x) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.64, 0);
      const thigh = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.26), matPants), 'body');
      thigh.position.y = -0.22;
      pivot.add(thigh);
      const kneePad = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 0.28), matDark), 'body');
      kneePad.position.set(0, -0.3, 0.02);
      pivot.add(kneePad);
      const boot = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.22, 0.34), matDark), 'body');
      boot.position.set(0, -0.53, 0.04);
      pivot.add(boot);
      root.add(pivot);
      return pivot;
    }
    const leftLeg = makeLeg(-0.17);
    const rightLeg = makeLeg(0.17);

    // Arms + Tactical Gloves
    function makeArm(x) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 1.32, 0);
      const sleeve = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.46, 0.22), matGear), 'body');
      sleeve.position.y = -0.18;
      pivot.add(sleeve);
      const glove = tagHit(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.2), matDark), 'body');
      glove.position.y = -0.44;
      pivot.add(glove);
      root.add(pivot);
      return pivot;
    }
    const leftArm = makeArm(-0.44);
    const rightArm = makeArm(0.44);

    // Held Rifle
    const gunGroup = new THREE.Group();
    gunGroup.position.set(0.35, 1.14, 0.38);
    const gunBody = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.65), matDark);
    const gunBarrel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.35), new THREE.MeshStandardMaterial({ color: 0x555f70, metalness: 0.7 }));
    gunBarrel.position.z = 0.42;
    const gunAccent = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.22), matGear);
    gunAccent.position.y = 0.05;
    gunGroup.add(gunBody, gunBarrel, gunAccent);
    root.add(gunGroup);

    // Keep tailPivot as dummy group for animation compatibility
    const tailPivot = new THREE.Group();

    return {
      root,
      hitMeshes,
      headGroup,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      tailPivot,
      gunGroup
    };
  }

  function createViewmodel(weaponId, team) {
    const group = new THREE.Group();
    const isBlue = team === 'blue';
    const gearColor = isBlue ? 0x1e6bff : 0xe62e4d;
    const skinColor = isBlue ? 0xf2c6a0 : 0xe8b992;

    const matMetal = new THREE.MeshStandardMaterial({ color: 0x222936, metalness: 0.65, roughness: 0.35 });
    const matSilver = new THREE.MeshStandardMaterial({ color: 0x8b97ad, metalness: 0.8, roughness: 0.25 });
    const matTeam = new THREE.MeshStandardMaterial({ color: gearColor, roughness: 0.5 });
    const matSkin = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.75 });
    const matGlove = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.7 });
    const matGold = new THREE.MeshStandardMaterial({ color: 0xffd43b, metalness: 0.6, roughness: 0.3 });

    // Right tactical human arm & gloved hand holding weapon
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.36), matTeam);
    armR.position.set(0.06, -0.09, 0.22);
    const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.05), matSkin);
    wrist.position.set(0.04, -0.06, 0.08);
    const handR = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.095, 0.1), matGlove);
    handR.position.set(0.03, -0.05, 0.03);
    group.add(armR, wrist, handR);

    if (weaponId === 'ar') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.44), matMetal);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.34);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.14, 0.08), matTeam);
      mag.position.set(0, -0.1, -0.05);
      mag.rotation.x = 0.2;
      const sight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.1), matTeam);
      sight.position.set(0, 0.07, 0.02);
      group.add(body, barrel, mag, sight);
    } else if (weaponId === 'sniper') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.1, 0.56), matTeam);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.5, 8), matMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.5);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.24, 10), matMetal);
      scope.rotation.x = Math.PI / 2;
      scope.position.set(0, 0.085, -0.04);
      group.add(body, barrel, scope);
    } else if (weaponId === 'shotgun') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.1, 0.42), matMetal);
      const pump = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.18), matTeam);
      pump.position.set(0, -0.02, -0.24);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.03, -0.34);
      group.add(body, pump, barrel);
    } else if (weaponId === 'autoshotgun') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.12, 0.44), matTeam);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.1, 12), matMetal);
      drum.rotation.z = Math.PI / 2;
      drum.position.set(0, -0.08, -0.06);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.32, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.03, -0.34);
      group.add(body, drum, barrel);
    } else if (weaponId === 'rocket') {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.65, 12), new THREE.MeshStandardMaterial({ color: 0x3b5c3a, roughness: 0.6 }));
      tube.rotation.x = Math.PI / 2;
      tube.position.set(0, 0.05, -0.14);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xff4d4d }));
      tip.rotation.x = -Math.PI / 2;
      tip.position.set(0, 0.05, -0.49);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12), matGold);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0.05, -0.38);
      group.add(tube, tip, ring);
    } else if (weaponId === 'erifle') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.11, 0.48), matTeam);
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.04, 0.28), new THREE.MeshBasicMaterial({ color: 0x38f2ff }));
      core.position.set(0, 0.02, -0.14);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.36);
      group.add(body, core, barrel);
    } else if (weaponId === 'minigun') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.32), matTeam);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 12), matMetal);
      drum.position.set(0, -0.1, 0.02);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), matSilver);
        b.rotation.x = Math.PI / 2;
        b.position.set(Math.cos(ang) * 0.04, Math.sin(ang) * 0.04, -0.36);
        group.add(b);
      }
      group.add(body, drum);
    } else if (weaponId === 'bow') {
      const riser = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.04), matTeam);
      riser.position.set(0, 0.04, -0.14);
      const limbTop = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.2, 0.025), matMetal);
      limbTop.position.set(0, 0.24, -0.1);
      limbTop.rotation.x = 0.38;
      const limbBot = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.2, 0.025), matMetal);
      limbBot.position.set(0, -0.16, -0.1);
      limbBot.rotation.x = -0.38;
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.38, 6), matSilver);
      arrow.rotation.x = Math.PI / 2;
      arrow.position.set(0, 0.04, -0.2);
      group.add(riser, limbTop, limbBot, arrow);
      group.userData.arrow = arrow;
    } else if (weaponId === 'crossbow') {
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.075, 0.42), matMetal);
      stock.position.set(0, 0.02, -0.1);
      const bowBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.04), matTeam);
      bowBar.position.set(0, 0.03, -0.28);
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.28, 6), matGold);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(0, 0.065, -0.2);
      group.add(stock, bowBar, bolt);
    } else if (weaponId === 'smg') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.085, 0.3), matMetal);
      body.position.set(0, 0.02, -0.08);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.16, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.025, -0.28);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.15, 0.045), matTeam);
      mag.position.set(0, -0.09, -0.1);
      group.add(body, barrel, mag);
    } else if (weaponId === 'burst') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.095, 0.44), matTeam);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 8), matMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.34);
      const optic = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.045, 0.12), matGold);
      optic.position.set(0, 0.07, -0.02);
      group.add(body, barrel, optic);
    } else if (weaponId === 'flamethrower') {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 10), new THREE.MeshStandardMaterial({ color: 0xff5a1a, roughness: 0.45 }));
      tank.rotation.x = Math.PI / 2;
      tank.position.set(0, -0.02, -0.08);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.34, 8), matMetal);
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(0, 0.03, -0.3);
      const pilot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
      pilot.position.set(0, 0.03, -0.48);
      group.add(tank, nozzle, pilot);
    } else if (weaponId === 'glauncher') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.36), matMetal);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 8), matTeam);
      drum.rotation.x = Math.PI / 2;
      drum.position.set(0, 0.01, -0.1);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.28, 10), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.03, -0.3);
      group.add(body, drum, barrel);
    } else if (weaponId === 'paintball') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.32), new THREE.MeshStandardMaterial({ color: 0xff2ec4, roughness: 0.4 }));
      const hopper = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), new THREE.MeshStandardMaterial({ color: 0x38f2ff, roughness: 0.4 }));
      hopper.position.set(0.04, 0.09, -0.06);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8), matSilver);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.26);
      group.add(body, hopper, barrel);
    } else if (weaponId === 'bug') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.095, 0.44), matMetal);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 8), matMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.02, -0.34);
      const matrixCore = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.032, 0.24), new THREE.MeshBasicMaterial({ color: 0x00ff66 }));
      matrixCore.position.set(0, 0.02, -0.1);
      const holoSight = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.045, 0.07), new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.75 }));
      holoSight.position.set(0, 0.075, -0.02);
      const glitch1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.025), new THREE.MeshBasicMaterial({ color: 0xff00ff }));
      glitch1.position.set(-0.048, 0.06, -0.2);
      const glitch2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0x00ff66 }));
      glitch2.position.set(0.05, 0.07, -0.28);
      group.add(body, barrel, matrixCore, holoSight, glitch1, glitch2);
    } else if (weaponId === 'blackhole') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.1, 0.4), matMetal);
      body.position.set(0, 0.02, -0.12);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), new THREE.MeshBasicMaterial({ color: 0x05050a }));
      orb.position.set(0, 0.03, -0.38);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 8, 16), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
      ring.position.copy(orb.position);
      ring.rotation.x = 0.5;
      group.add(body, orb, ring);
    } else if (weaponId === 'pistol') {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.24), matMetal);
      slide.position.set(0, 0.02, -0.08);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.02, 0.18), matTeam);
      stripe.position.set(0, 0.03, -0.08);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.07), matGlove);
      grip.position.set(0, -0.06, 0.01);
      grip.rotation.x = 0.2;
      group.add(slide, stripe, grip);
    } else if (weaponId === 'dual') {
      [-0.14, 0.06].forEach((ox) => {
        const slide = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.065, 0.22), matMetal);
        slide.position.set(ox, 0.02, -0.08);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.02, 0.16), matTeam);
        stripe.position.set(ox, 0.03, -0.08);
        group.add(slide, stripe);
      });
    } else if (weaponId === 'energy') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.09, 0.3), matTeam);
      body.position.set(0, 0.01, -0.08);
      const core = new THREE.Mesh(
        new THREE.BoxGeometry(0.072, 0.035, 0.18),
        new THREE.MeshBasicMaterial({ color: 0x38f2ff })
      );
      core.position.set(0, 0.02, -0.1);
      group.add(body, core);
    } else if (weaponId === 'revolver') {
      const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.055, 0.24), matSilver);
      barrel.position.set(0, 0.03, -0.12);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.07, 8), matMetal);
      cyl.rotation.x = Math.PI / 2;
      cyl.position.set(0, 0.02, -0.04);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matGold);
      grip.position.set(0, -0.05, 0.02);
      grip.rotation.x = 0.25;
      group.add(barrel, cyl, grip);
    } else if (weaponId === 'uzi') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.2), matMetal);
      body.position.set(0, 0.02, -0.06);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.15, 0.045), matTeam);
      mag.position.set(0, -0.09, -0.04);
      group.add(body, mag);
    } else if (weaponId === 'daggers') {
      [-0.08, 0.06].forEach((ox) => {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.035, 0.22), matSilver);
        blade.position.set(ox, 0.02, -0.12);
        const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.06), matTeam);
        hilt.position.set(ox, 0.02, -0.02);
        group.add(blade, hilt);
      });
    } else if (weaponId === 'slingshot') {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.12, 8), new THREE.MeshStandardMaterial({ color: 0x8c5a3c }));
      handle.position.set(0, -0.04, -0.05);
      const forkL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6), matGold);
      forkL.position.set(-0.04, 0.05, -0.08);
      forkL.rotation.z = 0.35;
      const forkR = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6), matGold);
      forkR.position.set(0.04, 0.05, -0.08);
      forkR.rotation.z = -0.35;
      group.add(handle, forkL, forkR);
    } else if (weaponId === 'flare') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.22), new THREE.MeshStandardMaterial({ color: 0xff4500, roughness: 0.4 }));
      body.position.set(0, 0.02, -0.08);
      const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.1, 8), matMetal);
      muzzle.rotation.x = Math.PI / 2;
      muzzle.position.set(0, 0.025, -0.18);
      group.add(body, muzzle);
    } else if (weaponId === 'knife') {
      const kGroup = new THREE.Group();
      kGroup.position.set(0.03, -0.02, 0.01);
      kGroup.rotation.set(-0.55, 0.12, 0.08);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.13, 8), matGlove);
      const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.016, 0.025, 8), matGold);
      pommel.position.y = -0.07;
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.014, 0.028), matTeam);
      guard.position.y = 0.065;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.17, 0.034), matSilver);
      blade.position.y = 0.155;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 4), matSilver);
      tip.position.y = 0.265;
      tip.rotation.y = Math.PI / 4;
      kGroup.add(handle, pommel, guard, blade, tip);
      group.add(kGroup);
    } else if (weaponId === 'chainsaw') {
      const cGroup = new THREE.Group();
      cGroup.position.set(0.04, -0.12, -0.06);
      const motor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, 0.22), new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.45 }));
      const topHandle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, 0.14), matGlove);
      topHandle.position.set(0, 0.08, -0.01);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.07, 0.36), matMetal);
      bar.position.set(0, -0.01, -0.26);
      for (let i = 0; i < 8; i++) {
        const toothTop = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.02), matSilver);
        toothTop.position.set(0, 0.032, -0.11 - i * 0.042);
        const toothBot = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.02), matSilver);
        toothBot.position.set(0, -0.052, -0.11 - i * 0.042);
        cGroup.add(toothTop, toothBot);
      }
      cGroup.add(motor, topHandle, bar);
      group.add(cGroup);
    } else if (weaponId === 'spear') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.58, 8), new THREE.MeshStandardMaterial({ color: 0x7a4e2d }));
      shaft.rotation.x = Math.PI / 2;
      shaft.position.set(0.03, -0.02, -0.18);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 8), matGold);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0.03, -0.02, -0.45);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.16, 4), matSilver);
      tip.rotation.x = -Math.PI / 2;
      tip.position.set(0.03, -0.02, -0.54);
      group.add(shaft, collar, tip);
    } else if (weaponId === 'trex') {
      const tGroup = new THREE.Group();
      tGroup.position.set(0.03, -0.03, 0.01);
      tGroup.rotation.set(-0.45, 0.1, 0);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 8), matGold);
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.28, 0.085), new THREE.MeshStandardMaterial({ color: 0x3b8c3b, roughness: 0.5 }));
      jaw.position.set(0, 0.21, -0.01);
      const teeth = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.03), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      teeth.position.set(0, 0.21, -0.052);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      eye.position.set(-0.032, 0.16, 0.01);
      tGroup.add(handle, jaw, teeth, eye);
      group.add(tGroup);
    } else if (weaponId === 'katana') {
      const kGroup = new THREE.Group();
      kGroup.position.set(0.03, -0.03, 0.01);
      kGroup.rotation.set(-0.62, 0.12, 0.12);
      // Tsuka (Japanese wrapped hilt)
      const tsuka = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.18, 8), matGlove);
      const kashira = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.017, 0.022, 8), matGold);
      kashira.position.y = -0.095;
      for (let i = -2; i <= 2; i++) {
        const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.004, 6, 10), new THREE.MeshStandardMaterial({ color: 0xb91c1c }));
        wrap.rotation.x = Math.PI / 2;
        wrap.position.y = i * 0.028;
        kGroup.add(wrap);
      }
      // Tsuba (Circular Japanese handguard)
      const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.012, 16), matGold);
      tsuba.position.y = 0.095;
      // Habaki (blade collar)
      const habaki = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.03, 0.032), matGold);
      habaki.position.y = 0.115;
      // Curved Katana Blade (2 segments + sharp kissaki tip)
      const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.24, 0.028), matSilver);
      blade1.position.set(0, 0.245, 0);
      const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.22, 0.025), matSilver);
      blade2.position.set(0, 0.465, 0.014);
      blade2.rotation.x = 0.12;
      const kissaki = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.07, 4), matSilver);
      kissaki.position.set(0, 0.595, 0.028);
      kissaki.rotation.set(0.12, Math.PI / 4, 0);
      kGroup.add(tsuka, kashira, tsuba, habaki, blade1, blade2, kissaki);
      group.add(kGroup);
    } else if (weaponId === 'scythe') {
      const sGroup = new THREE.Group();
      sGroup.position.set(0.03, -0.04, -0.02);
      sGroup.rotation.set(-0.48, 0.08, 0);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.016, 0.65, 8), matMetal);
      pole.position.y = 0.18;
      const core = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.01, 8, 14), new THREE.MeshBasicMaterial({ color: 0xc77dff }));
      core.position.set(0, 0.49, 0);
      const bladeBase = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.055, 0.22), new THREE.MeshStandardMaterial({ color: 0x9333ea, emissive: 0x7e22ce, emissiveIntensity: 0.45 }));
      bladeBase.position.set(-0.02, 0.51, -0.1);
      bladeBase.rotation.x = 0.2;
      const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.18, 4), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
      bladeTip.position.set(-0.03, 0.46, -0.25);
      bladeTip.rotation.x = -Math.PI / 1.65;
      sGroup.add(pole, core, bladeBase, bladeTip);
      group.add(sGroup);
    } else if (weaponId === 'fists') {
      // Right knuckle directly fitted over handR (0.03, -0.05, 0.03)
      const rKnuckle = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.045, 0.045), matGold);
      rKnuckle.position.set(0.03, -0.045, -0.025);
      group.add(rKnuckle);
      for (let i = 0; i < 4; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.028, 6), matSilver);
        spike.rotation.x = -Math.PI / 2;
        spike.position.set(-0.008 + i * 0.025, -0.045, -0.058);
        group.add(spike);
      }
      // Left arm + gloved fist + knuckle on left side
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.34), matTeam);
      armL.position.set(-0.28, -0.1, 0.2);
      const handL = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.095, 0.1), matGlove);
      handL.position.set(-0.26, -0.06, 0.02);
      const lKnuckle = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.045, 0.045), matGold);
      lKnuckle.position.set(-0.26, -0.055, -0.035);
      group.add(armL, handL, lKnuckle);
      for (let i = 0; i < 4; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.028, 6), matSilver);
        spike.rotation.x = -Math.PI / 2;
        spike.position.set(-0.298 + i * 0.025, -0.055, -0.068);
        group.add(spike);
      }
    } else if (weaponId === 'battleaxe') {
      const aGroup = new THREE.Group();
      aGroup.position.set(0.03, -0.03, 0.01);
      aGroup.rotation.set(-0.5, 0.1, 0);
      const haft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.48, 8), new THREE.MeshStandardMaterial({ color: 0x7a4e2d }));
      haft.position.y = 0.16;
      const headMid = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.08, 0.09), matGold);
      headMid.position.set(0, 0.34, 0);
      const edgeF = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.17, 0.09), matSilver);
      edgeF.position.set(0, 0.34, -0.065);
      const edgeB = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.14, 0.07), matSilver);
      edgeB.position.set(0, 0.34, 0.055);
      aGroup.add(haft, headMid, edgeF, edgeB);
      group.add(aGroup);
    } else if (weaponId === 'grenade') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3d5c3a, roughness: 0.6 }));
      body.position.set(0, 0.02, -0.05);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.005, 6, 12), matGold);
      ring.position.set(0, 0.09, -0.05);
      group.add(body, ring);
    } else if (weaponId === 'thunder') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), new THREE.MeshStandardMaterial({ color: 0x2b6bff, emissive: 0x38d9ff, emissiveIntensity: 0.4 }));
      body.position.set(0, 0.02, -0.05);
      group.add(body);
    } else if (weaponId === 'molotov') {
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.16, 10), new THREE.MeshStandardMaterial({ color: 0xff6a1a, roughness: 0.3 }));
      bottle.position.set(0, 0.02, -0.05);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
      flame.position.set(0, 0.11, -0.05);
      group.add(bottle, flame);
    } else if (weaponId === 'nuke') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.14), new THREE.MeshStandardMaterial({ color: 0x2a2e38, metalness: 0.5 }));
      body.position.set(0, 0.02, -0.05);
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.03, 10), new THREE.MeshBasicMaterial({ color: 0xff2e4c }));
      btn.position.set(0, 0.075, -0.05);
      group.add(body, btn);
    } else if (weaponId === 'medkit') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.12), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      box.position.set(0, 0.02, -0.06);
      const cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.022, 0.125), new THREE.MeshBasicMaterial({ color: 0xff2e4c }));
      const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.07, 0.125), new THREE.MeshBasicMaterial({ color: 0xff2e4c }));
      cross1.position.copy(box.position);
      cross2.position.copy(box.position);
      group.add(box, cross1, cross2);
    } else if (weaponId === 'stim') {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.18, 10), new THREE.MeshBasicMaterial({ color: 0x42f59b }));
      tube.position.set(0, 0.03, -0.06);
      tube.rotation.x = -0.4;
      group.add(tube);
    } else if (weaponId === 'grappler') {
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.1, 0.05), matGlove);
      grip.position.set(0, -0.055, 0.02);
      grip.rotation.x = 0.22;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.24), matMetal);
      body.position.set(0, 0.02, -0.08);
      const coil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.08, 10),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      coil.rotation.x = Math.PI / 2;
      coil.position.set(0, 0.02, -0.14);
      const hookHead = new THREE.Mesh(
        new THREE.ConeGeometry(0.042, 0.09, 4),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 })
      );
      hookHead.rotation.x = -Math.PI / 2;
      hookHead.position.set(0, 0.02, -0.25);
      group.add(grip, body, coil, hookHead);
    } else if (weaponId === 'flashbang') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 10), matSilver);
      body.position.set(0, 0.02, -0.05);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      band.position.copy(body.position);
      group.add(body, band);
    } else if (weaponId === 'freeze') {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), new THREE.MeshBasicMaterial({ color: 0x7df9ff }));
      orb.position.set(0, 0.02, -0.05);
      group.add(orb);
    } else if (weaponId === 'jumppad') {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.03, 12), matMetal);
      pad.position.set(0, 0.02, -0.06);
      const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.035, 12), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
      glow.position.copy(pad.position);
      group.add(pad, glow);
    } else if (weaponId === 'satchel') {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.13), new THREE.MeshStandardMaterial({ color: 0x4b5563 }));
      pack.position.set(0, 0.02, -0.06);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.03), new THREE.MeshBasicMaterial({ color: 0xff2e4c }));
      led.position.set(0, 0.06, -0.06);
      group.add(pack, led);
    }

    // Muzzle flash
    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xffdd55 })
    );
    flash.position.set(0, 0.02, -0.45);
    flash.visible = false;
    group.add(flash);
    group.userData.flash = flash;

    return group;
  }

  return {
    createSoldierModel,
    createDogModel: createSoldierModel,
    createViewmodel
  };
})();
