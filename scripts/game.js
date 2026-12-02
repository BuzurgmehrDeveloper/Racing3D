    // =========================================================================
    // ДАННЫЕ КАРТ (ТРАСС) И АВТОМОБИЛЕЙ
    // =========================================================================
    const MAPS_DATA = [
      {
        id: 'neon_city',
        name: 'Неоновый Мегаполис',
        subtitle: 'Городская трасса с движением в обе стороны',
        price: 0,
        bonusMult: 1.0,
        badge: 'Бесплатно',
        skyColor: 0x060918,
        fogColor: 0x091128,
        roadColor: 0x111827,
        laneColor: 0x38bdf8,
        edgeColor: 0x06b6d4,
        ambientLight: 0x3b82f6,
        sunColor: 0x60a5fa,
        buildingColors: [0x0f172a, 0x1e1b4b, 0x172554],
        windowColors: [0x38bdf8, 0xf472b6, 0xa855f7]
      },
      {
        id: 'sunset_canyon',
        name: 'Закатный Каньон',
        subtitle: 'Пустынная трасса с встречным потоком',
        price: 1500,
        bonusMult: 1.3,
        badge: '1500 🪙',
        skyColor: 0x2a0f1d,
        fogColor: 0x451a2b,
        roadColor: 0x1f191d,
        laneColor: 0xfbbf24,
        edgeColor: 0xf97316,
        ambientLight: 0xfb923c,
        sunColor: 0xfdba74,
        buildingColors: [0x7c2d12, 0x9a3412, 0x431407],
        windowColors: [0xfbbf24, 0xf97316, 0xfef08a]
      },
      {
        id: 'arctic_aurora',
        name: 'Арктическая Аврора',
        subtitle: 'Ледяная трасса под северным сиянием',
        price: 3000,
        bonusMult: 1.6,
        badge: '3000 🪙',
        skyColor: 0x041b24,
        fogColor: 0x082f3e,
        roadColor: 0x0f293a,
        laneColor: 0x34d399,
        edgeColor: 0x10b981,
        ambientLight: 0x2dd4bf,
        sunColor: 0x99f6e4,
        buildingColors: [0x164e63, 0x0e7490, 0x155e75],
        windowColors: [0x34d399, 0x22d3ee, 0xa7f3d0]
      }
    ];
    const CARS_DATA = [
      {
        id: 'pulse_gt',
        name: 'Neon Pulse GT',
        carClass: 'Спорткупе',
        price: 0,
        topSpeed: 235,
        accel: 62,
        handling: 74,
        nitroPower: 55,
        steerSpeed: 13.5,
        bodyStyle: 'coupe',
        defaultColor: '#06b6d4',
        desc: 'Лёгкое и послушное спорткупе. Идеально для уверенного старта и маневрирования в потоке.'
      },
      {
        id: 'vortex_v8',
        name: 'Vortex V8 Muscle',
        carClass: 'Маслкар',
        price: 900,
        topSpeed: 270,
        accel: 76,
        handling: 70,
        nitroPower: 70,
        steerSpeed: 13.0,
        bodyStyle: 'muscle',
        defaultColor: '#f97316',
        desc: 'Мощный турбированный двигатель с агрессивным ускорением и широким корпусом.'
      },
      {
        id: 'cyber_blade',
        name: 'CyberBlade X',
        carClass: 'Суперкар',
        price: 2200,
        topSpeed: 310,
        accel: 86,
        handling: 88,
        nitroPower: 82,
        steerSpeed: 16.0,
        bodyStyle: 'super',
        defaultColor: '#a855f7',
        desc: 'Аэродинамический болид с антикрылом и мгновенным откликом на поворот руля.'
      },
      {
        id: 'hyper_nova',
        name: 'HyperNova GTR',
        carClass: 'Гиперкар',
        price: 4500,
        topSpeed: 355,
        accel: 96,
        handling: 95,
        nitroPower: 98,
        steerSpeed: 18.0,
        bodyStyle: 'hyper',
        defaultColor: '#eab308',
        desc: 'Вершина инженерной мысли: сумасшедшая максималка и реактивное нитро.'
      },
      {
        id: 'elon_cyberfly',
        name: 'CyberFly X (Илон)',
        carClass: 'Летающий Родстер',
        price: 7500,
        topSpeed: 390,
        accel: 100,
        handling: 98,
        nitroPower: 110,
        steerSpeed: 19.5,
        bodyStyle: 'cyberfly',
        canFly: true,
        defaultColor: '#e2e8f0',
        desc: 'Космический родстер Илона Маска на антигравитационных двигателях! Жми F или кнопку ПОЛЁТ, чтобы парить над машинами.'
      }
    ];

    const CAR_COLORS = [
      { name: 'Неон Циан', hex: '#06b6d4' },
      { name: 'Огненный Оранж', hex: '#f97316' },
      { name: 'Ультрафиолет', hex: '#a855f7' },
      { name: 'Золото', hex: '#eab308' },
      { name: 'Алый Рубин', hex: '#ef4444' },
      { name: 'Изумруд', hex: '#10b981' },
      { name: 'Белый Титан', hex: '#f8fafc' },
      { name: 'Чёрный Карбон', hex: '#1e293b' }
    ];

    // =========================================================================
    // СОХРАНЕНИЕ ПРОГРЕССА И НАСТРОЕК В LOCALSTORAGE
    // =========================================================================
    const STORAGE_KEY = 'neon_racer_3d_save_v1';
    const MISSIONS_DATA = [
      { id: 'm1', type: 'distance', target: 1800, unit: 'м', title: 'Ночной старт: проехать 1800 м за гонку', reward: 120 },
      { id: 'm2', type: 'nearmiss', target: 4, unit: 'обг.', title: 'Опасный манёвр: 4 близких обгона', reward: 200 },
      { id: 'm3', type: 'distance', target: 3000, unit: 'м', title: 'Скоростной курьер: проехать 3000 м за одну поездку', reward: 300 },
      { id: 'm4', type: 'highspeed_dist', target: 500, unit: 'м', title: 'Форсаж: проехать 500 м на скорости выше 250 км/ч', reward: 420 },
      { id: 'm5', type: 'nearmiss', target: 8, unit: 'обг.', title: 'Король трафика: 8 близких обгонов за гонку', reward: 600 },
      { id: 'm6', type: 'distance', target: 3000, unit: 'м', title: 'Финишёр: проехать 3000 м за одну поездку', reward: 850 }
    ];
    let playerState = {
      coins: 150,
      bestDistance: 0,
      missionIndex: 0,
      raceLevelsUnlocked: false,
      openWorldOwned: false,
      selectedMapId: 'neon_city',
      ownedMaps: ['neon_city'],
      ownedTwoWayMaps: ['neon_city'],
      roadDirection: 'twoway',
      roadModeVersion: 2,
      selectedCarId: 'pulse_gt',
      ownedCars: ['pulse_gt'],
      carColors: {
        pulse_gt: '#06b6d4',
        vortex_v8: '#f97316',
        cyber_blade: '#a855f7',
        hyper_nova: '#eab308',
        elon_cyberfly: '#e2e8f0'
      },
      settings: {
        quality: 'high',
        cameraMode: 'chase',
        sensitivity: 1.0,
        volume: 75,
        soundEnabled: true,
        dynamicFov: true
      }
    };

    function loadProgress() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const savedState = { ...parsed };
          const migrateRoadMode = savedState.roadModeVersion !== 2;
          delete savedState.careerXp;
          delete savedState.careerWins;
          delete savedState.selectedRaceId;
          playerState = {
            ...playerState,
            ...savedState,
            openWorldOwned: savedState.openWorldOwned === true,
            ownedMaps: Array.isArray(savedState.ownedMaps) && savedState.ownedMaps.length ? savedState.ownedMaps : ['neon_city'],
            ownedTwoWayMaps: Array.isArray(savedState.ownedTwoWayMaps) ? savedState.ownedTwoWayMaps : ['neon_city'],
            roadDirection: savedState.roadModeVersion === 2 && parsed.roadDirection === 'oneway' ? 'oneway' : 'twoway',
            roadModeVersion: 2,
            carColors: { ...playerState.carColors, ...(savedState.carColors || {}) },
            settings: { ...playerState.settings, ...(savedState.settings || {}) }
          };
          if (migrateRoadMode) saveProgress();
        }
      } catch (e) {
        console.warn('Не удалось загрузить сохранение:', e);
      }
    }

    function saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(playerState));
      } catch (e) {
        console.warn('Не удалось сохранить прогресс:', e);
      }
    }

    loadProgress();

    // =========================================================================
    // СИНТЕЗАТОР ЗВУКОВ НА TONE.JS (БЕЗ ВНЕШНИХ АУДИОФАЙЛОВ)
    // =========================================================================
    class SoundManager {
      constructor() {
        this.initialized = false;
        this.engineOsc = null;
        this.engineGain = null;
        this.sfxGain = null;
        this.lastCoinTime = 0;
      }

      async init() {
        if (this.initialized) return;
        try {
          await Tone.start();
          this.sfxGain = new Tone.Gain(this.getGainValue()).toDestination();
          this.engineGain = new Tone.Gain(0).toDestination();
          this.engineOsc = new Tone.Oscillator({
            type: 'sawtooth',
            frequency: 55
          });
          const filter = new Tone.Filter(240, 'lowpass');
          this.engineOsc.connect(filter);
          filter.connect(this.engineGain);
          this.engineOsc.start();
          this.initialized = true;
        } catch (e) {
          console.warn('Аудио ожидает взаимодействия:', e);
        }
      }

      getGainValue() {
        if (!playerState.settings.soundEnabled) return 0;
        return (playerState.settings.volume / 100) * 0.35;
      }

      updateVolume() {
        if (!this.initialized) return;
        this.sfxGain.gain.rampTo(this.getGainValue(), 0.1);
      }

      setEngineState(active, speedRatio, isNitro) {
        if (!this.initialized) return;
        if (!active || !playerState.settings.soundEnabled || playerState.settings.volume === 0) {
          this.engineGain.gain.rampTo(0, 0.15);
          return;
        }
        const targetVol = (playerState.settings.volume / 100) * (isNitro ? 0.12 : 0.07);
        const targetFreq = 48 + speedRatio * 95 + (isNitro ? 35 : 0);
        this.engineGain.gain.rampTo(targetVol, 0.1);
        this.engineOsc.frequency.rampTo(targetFreq, 0.1);
      }

      playCoin() {
        if (!this.initialized || !playerState.settings.soundEnabled) return;
        try {
          const now = Tone.now();
          const t1 = Math.max(now + 0.005, this.lastCoinTime + 0.045);
          const t2 = t1 + 0.055;
          this.lastCoinTime = t2;

          const synth = new Tone.Synth({
            oscillator: { type: 'sine' },
            envelope: { attack: 0.005, decay: 0.12, sustain: 0, release: 0.08 }
          }).connect(this.sfxGain);

          synth.triggerAttackRelease('B5', '32n', t1);
          synth.triggerAttackRelease('E6', '16n', t2);
          setTimeout(() => {
            try { synth.dispose(); } catch (_) {}
          }, 450);
        } catch (e) {}
      }

      playClick() {
        if (!this.initialized || !playerState.settings.soundEnabled) return;
        try {
          const t = Tone.now() + 0.005;
          const synth = new Tone.MembraneSynth({
            envelope: { attack: 0.002, decay: 0.05, sustain: 0, release: 0.02 }
          }).connect(this.sfxGain);
          synth.triggerAttackRelease('C4', '64n', t);
          setTimeout(() => {
            try { synth.dispose(); } catch (_) {}
          }, 200);
        } catch (e) {}
      }

      playCrash() {
        if (!this.initialized || !playerState.settings.soundEnabled) return;
        try {
          const t = Tone.now() + 0.005;
          const noise = new Tone.NoiseSynth({
            noise: { type: 'brown' },
            envelope: { attack: 0.005, decay: 0.45, sustain: 0, release: 0.2 }
          }).connect(this.sfxGain);
          noise.triggerAttackRelease('4n', t);
          setTimeout(() => {
            try { noise.dispose(); } catch (_) {}
          }, 900);
        } catch (e) {}
      }
    }

    const sound = new SoundManager();

    // =========================================================================
    // ИНИЦИАЛИЗАЦИЯ THREE.JS И CANNON.JS
    // =========================================================================
    const canvas = document.getElementById('game-canvas');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: playerState.settings.quality !== 'low',
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, playerState.settings.quality === 'high' ? 2 : 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = playerState.settings.quality !== 'low';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 360);

    // Физический мир Cannon.js
    const world = new CANNON.World();
    world.gravity.set(0, -25, 0);
    world.broadphase = new CANNON.NaiveBroadphase();

    // Улучшенное трёхточечное + полусферическое освещение сцены
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x090d16, 0.75);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0x3b82f6, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x60a5fa, 1.55);
    dirLight.position.set(20, 38, 24);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 130;
    const d = 30;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(0xf472b6, 1.8, 55);
    rimLight.position.set(-12, 9, -14);
    scene.add(rimLight);

    // =========================================================================
    // ПОСТРОЕНИЕ 3D ДОРОГИ И ОКРУЖЕНИЯ
    // =========================================================================
    const ROAD_WIDTH = 10.5;
    const ROAD_HALF_WIDTH = ROAD_WIDTH / 2;
    const RACE_DISTANCE = 3000;
    const RACE_LEVELS_DATA = {
      rookie: { botCount: 3, speeds: [165, 175, 185], reward: 300 },
      club: { botCount: 5, speeds: [205, 212, 219, 226, 232], reward: 500 },
      elite: { botCount: 5, speeds: [225, 235, 245, 255, 265], reward: 700 }
    };
    let selectedRaceLevel = 'club';
    let isFreeDrive = false;
    let isOpenWorldDrive = false;
    const ROAD_FRONT = 20;
    const ROAD_BACK = 300;
    const ROAD_ROWS = 160;
    const LANES = [-3.3, 0, 3.3];
    const TWO_WAY_LANES = [
      { x: -3.75, oncoming: true },
      { x: -1.25, oncoming: true },
      { x: 1.25, oncoming: false },
      { x: 3.75, oncoming: false }
    ];

    function getActiveLanes() {
      return playerState.roadDirection === 'twoway'
        ? TWO_WAY_LANES.map((l) => l.x)
        : LANES;
    }

    function trackCenterX(progress) {
      return 0;
    }

    function trackAngle(progress) {
      return 0;
    }

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);
    const openWorldGroup = new THREE.Group();
    openWorldGroup.visible = false;
    scene.add(openWorldGroup);
    const cityBuildingBounds = [];
    const CITY_BLOCK_SPACING = 120;
    const CITY_ROAD_HALF_WIDTH = 11;
    const CITY_WORLD_LIMIT = 500;
    let openWorldYaw = 0;
    let openWorldMapId = null;

    function isOnOpenRoad(x, z) {
      const nearestRoadX = Math.round(x / CITY_BLOCK_SPACING) * CITY_BLOCK_SPACING;
      const nearestRoadZ = Math.round(z / CITY_BLOCK_SPACING) * CITY_BLOCK_SPACING;
      return Math.abs(x - nearestRoadX) <= CITY_ROAD_HALF_WIDTH ||
        Math.abs(z - nearestRoadZ) <= CITY_ROAD_HALF_WIDTH;
    }

    function isInsideCityBuilding(x, z) {
      return cityBuildingBounds.some((building) =>
        Math.abs(x - building.x) < building.halfW + 1.1 &&
        Math.abs(z - building.z) < building.halfD + 2.2
      );
    }

    function buildOpenWorld() {
      if (openWorldMapId === playerState.selectedMapId && openWorldGroup.children.length) return;
      openWorldMapId = playerState.selectedMapId;
      const mapCfg = MAPS_DATA.find((map) => map.id === openWorldMapId) || MAPS_DATA[0];
      cityBuildingBounds.length = 0;
      for (const child of openWorldGroup.children) {
        child.geometry?.dispose();
        if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
        else child.material?.dispose();
      }
      openWorldGroup.clear();

      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(CITY_WORLD_LIMIT * 2, CITY_WORLD_LIMIT * 2),
        new THREE.MeshStandardMaterial({
          color: openWorldMapId === 'sunset_canyon'
            ? 0x50321f
            : openWorldMapId === 'arctic_aurora'
              ? 0x65727a
              : 0x18251e,
          roughness: 1
        })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -0.08;
      ground.receiveShadow = true;
      openWorldGroup.add(ground);

      const roadMaterial = new THREE.MeshStandardMaterial({ color: mapCfg.roadColor, roughness: 0.88 });
      const roadGeo = new THREE.PlaneGeometry(CITY_WORLD_LIMIT * 2, CITY_ROAD_HALF_WIDTH * 2);
      roadGeo.rotateX(-Math.PI / 2);
      const longRoadGeo = new THREE.PlaneGeometry(CITY_ROAD_HALF_WIDTH * 2, CITY_WORLD_LIMIT * 2);
      longRoadGeo.rotateX(-Math.PI / 2);
      const roadPositions = Array.from({ length: 9 }, (_, index) => (index - 4) * CITY_BLOCK_SPACING);
      roadPositions.forEach((position) => {
        const roadX = new THREE.Mesh(longRoadGeo, roadMaterial);
        roadX.position.set(position, 0, 0);
        roadX.receiveShadow = true;
        openWorldGroup.add(roadX);

        const roadZ = new THREE.Mesh(roadGeo, roadMaterial);
        roadZ.position.set(0, 0, position);
        roadZ.receiveShadow = true;
        openWorldGroup.add(roadZ);
      });

      const whiteMarking = new THREE.MeshBasicMaterial({ color: 0xd7e2ea, transparent: true, opacity: 0.76 });
      const centerMarking = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
      const dashAcross = new THREE.BoxGeometry(0.13, 0.035, 3.2);
      const dashAlong = new THREE.BoxGeometry(3.2, 0.035, 0.13);
      const doubleLineAcross = new THREE.BoxGeometry(0.12, 0.04, CITY_WORLD_LIMIT * 2);
      const doubleLineAlong = new THREE.BoxGeometry(CITY_WORLD_LIMIT * 2, 0.04, 0.12);
      const lineOffset = 1.1;
      const verticalDashes = [];
      const horizontalDashes = [];
      const verticalCenterlines = [];
      const horizontalCenterlines = [];
      roadPositions.forEach((position) => {
        [-5.5, 5.5].forEach((offset) => {
          for (let z = -CITY_WORLD_LIMIT + 8; z < CITY_WORLD_LIMIT; z += 13) {
            if (Math.abs(z - Math.round(z / CITY_BLOCK_SPACING) * CITY_BLOCK_SPACING) < 18) continue;
            verticalDashes.push([position + offset, z]);
          }
          for (let x = -CITY_WORLD_LIMIT + 8; x < CITY_WORLD_LIMIT; x += 13) {
            if (Math.abs(x - Math.round(x / CITY_BLOCK_SPACING) * CITY_BLOCK_SPACING) < 18) continue;
            horizontalDashes.push([x, position + offset]);
          }
        });

        [-lineOffset, lineOffset].forEach((offset) => {
          verticalCenterlines.push(position + offset);
          horizontalCenterlines.push(position + offset);
        });
      });

      const marker = new THREE.Object3D();
      const verticalCenterlineInstances = new THREE.InstancedMesh(
        doubleLineAcross,
        centerMarking,
        verticalCenterlines.length
      );
      verticalCenterlines.forEach((x, index) => {
        marker.position.set(x, 0.04, 0);
        marker.updateMatrix();
        verticalCenterlineInstances.setMatrixAt(index, marker.matrix);
      });
      verticalCenterlineInstances.instanceMatrix.needsUpdate = true;
      openWorldGroup.add(verticalCenterlineInstances);
      const horizontalCenterlineInstances = new THREE.InstancedMesh(
        doubleLineAlong,
        centerMarking,
        horizontalCenterlines.length
      );
      horizontalCenterlines.forEach((z, index) => {
        marker.position.set(0, 0.04, z);
        marker.updateMatrix();
        horizontalCenterlineInstances.setMatrixAt(index, marker.matrix);
      });
      horizontalCenterlineInstances.instanceMatrix.needsUpdate = true;
      openWorldGroup.add(horizontalCenterlineInstances);

      const verticalDashInstances = new THREE.InstancedMesh(dashAcross, whiteMarking, verticalDashes.length);
      verticalDashes.forEach(([x, z], index) => {
        marker.position.set(x, 0.03, z);
        marker.updateMatrix();
        verticalDashInstances.setMatrixAt(index, marker.matrix);
      });
      verticalDashInstances.instanceMatrix.needsUpdate = true;
      openWorldGroup.add(verticalDashInstances);
      const horizontalDashInstances = new THREE.InstancedMesh(dashAlong, whiteMarking, horizontalDashes.length);
      horizontalDashes.forEach(([x, z], index) => {
        marker.position.set(x, 0.03, z);
        marker.updateMatrix();
        horizontalDashInstances.setMatrixAt(index, marker.matrix);
      });
      horizontalDashInstances.instanceMatrix.needsUpdate = true;
      openWorldGroup.add(horizontalDashInstances);

      const buildingMaterials = [
        ...mapCfg.buildingColors.map((color) =>
          new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.22 })
        )
      ];
      const windowMaterial = new THREE.MeshBasicMaterial({ color: mapCfg.windowColors[0] });
      const buildingGeometry = new THREE.BoxGeometry(1, 1, 1);
      const buildingsByMaterial = buildingMaterials.map((material) => {
        const instances = new THREE.InstancedMesh(buildingGeometry, material, 128);
        instances.count = 0;
        instances.castShadow = true;
        instances.receiveShadow = true;
        openWorldGroup.add(instances);
        return instances;
      });
      const windowInstances = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 1, 1),
        windowMaterial,
        128
      );
      windowInstances.count = 0;
      openWorldGroup.add(windowInstances);
      const cityBlocks = Array.from({ length: 8 }, (_, index) => (index - 3.5) * CITY_BLOCK_SPACING);
      for (const cellX of cityBlocks) {
        for (const cellZ of cityBlocks) {
          const placement = Math.random() < 0.5 ? [-20, 20] : [20, -20];
          for (const sign of [-1, 1]) {
            const width = 17 + Math.random() * 8;
            const depth = 18 + Math.random() * 8;
            const height = 13 + Math.random() * 32;
            const x = cellX + sign * 19;
            const z = cellZ + placement[sign > 0 ? 1 : 0];
            const buildingInstances = buildingsByMaterial[Math.floor(Math.random() * buildingsByMaterial.length)];
            marker.position.set(x, height / 2, z);
            marker.scale.set(width, height, depth);
            marker.updateMatrix();
            buildingInstances.setMatrixAt(buildingInstances.count, marker.matrix);
            buildingInstances.count += 1;
            cityBuildingBounds.push({ x, z, halfW: width / 2, halfD: depth / 2 });

            marker.position.set(x, height * (0.32 + Math.random() * 0.35), z);
            marker.scale.set(width + 0.08, 0.18, depth + 0.08);
            marker.updateMatrix();
            windowInstances.setMatrixAt(windowInstances.count, marker.matrix);
            windowInstances.count += 1;
          }
        }
      }
      buildingsByMaterial.forEach((instances) => {
        instances.instanceMatrix.needsUpdate = true;
      });
      windowInstances.instanceMatrix.needsUpdate = true;
    }

    buildOpenWorld();

    // Полотно дороги с процедурной текстурой асфальта и разметки
    function createRoadTexture() {
      const texCanvas = document.createElement('canvas');
      texCanvas.width = 512;
      texCanvas.height = 512;
      const ctx = texCanvas.getContext('2d');
      ctx.fillStyle = '#141c2e';
      ctx.fillRect(0, 0, 512, 512);

      // Зернистость асфальта и лёгкие продольные колеи
      for (let i = 0; i < 3200; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const shade = Math.random() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
        ctx.fillStyle = shade;
        ctx.fillRect(x, y, 2, 2);
      }

      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      [110, 210, 302, 402].forEach((rx) => {
        ctx.fillRect(rx - 14, 0, 28, 512);
      });

      const tex = new THREE.CanvasTexture(texCanvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 36);
      return tex;
    }

    const roadTexture = createRoadTexture();
    function createTrackSurface() {
      const positions = new Float32Array((ROAD_ROWS + 1) * 2 * 3);
      const uvs = new Float32Array((ROAD_ROWS + 1) * 2 * 2);
      const indices = [];
      for (let row = 0; row <= ROAD_ROWS; row += 1) {
        const uvIndex = row * 4;
        const v = row / ROAD_ROWS;
        uvs[uvIndex] = 0;
        uvs[uvIndex + 1] = v;
        uvs[uvIndex + 2] = 1;
        uvs[uvIndex + 3] = v;
        if (row < ROAD_ROWS) {
          const current = row * 2;
          const next = current + 2;
          indices.push(current, current + 1, next, current + 1, next + 1, next);
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
      geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      return geometry;
    }

    function updateTrackSurface(geometry, distance, startOffset, endOffset, y) {
      const positions = geometry.attributes.position.array;
      for (let row = 0; row <= ROAD_ROWS; row += 1) {
        const z = ROAD_FRONT - ((ROAD_FRONT + ROAD_BACK) * row) / ROAD_ROWS;
        const progress = distance - z;
        const centerX = trackCenterX(progress);
        const angle = trackAngle(progress);
        const lateralCos = Math.cos(angle);
        const lateralSin = Math.sin(angle);
        const rowIndex = row * 6;
        positions[rowIndex] = centerX + startOffset * lateralCos;
        positions[rowIndex + 1] = y;
        positions[rowIndex + 2] = z + startOffset * lateralSin;
        positions[rowIndex + 3] = centerX + endOffset * lateralCos;
        positions[rowIndex + 4] = y;
        positions[rowIndex + 5] = z + endOffset * lateralSin;
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
    }

    const roadGeo = createTrackSurface();
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTexture,
      roughness: 0.72,
      metalness: 0.15
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true;
    worldGroup.add(roadMesh);

    const groundGeo = new THREE.PlaneGeometry(900, 600);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x060918,
      roughness: 0.9,
      metalness: 0.05
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.set(0, -0.05, -110);
    groundMesh.receiveShadow = true;
    worldGroup.add(groundMesh);

    const leftEdgeGeo = createTrackSurface();
    const rightEdgeGeo = createTrackSurface();
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
    const leftEdge = new THREE.Mesh(leftEdgeGeo, edgeMat);
    const rightEdge = new THREE.Mesh(rightEdgeGeo, edgeMat);
    worldGroup.add(leftEdge, rightEdge);

    // Атмосферные элементы неба (солнце в каньоне, ленты северного сияния в Арктике, звёзды/огоньки в мегаполисе)
    const skyDecorGroup = new THREE.Group();
    scene.add(skyDecorGroup);

    const canyonSun = new THREE.Mesh(
      new THREE.CircleGeometry(24, 32),
      new THREE.MeshBasicMaterial({ color: 0xfde047, fog: false })
    );
    canyonSun.position.set(0, 26, -240);
    canyonSun.visible = false;
    skyDecorGroup.add(canyonSun);

    const canyonSunHalo = new THREE.Mesh(
      new THREE.RingGeometry(24, 38, 32),
      new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.35, fog: false, side: THREE.DoubleSide })
    );
    canyonSunHalo.position.set(0, 26, -241);
    canyonSunHalo.visible = false;
    skyDecorGroup.add(canyonSunHalo);

    const auroraRibbons = [];
    [
      { color: 0x34d399, y: 40, x: -18, rotZ: 0.1, width: 176, height: 28 },
      { color: 0x22d3ee, y: 35, x: 14, rotZ: -0.12, width: 164, height: 23 },
      { color: 0xa7f3d0, y: 48, x: 0, rotZ: 0.05, width: 184, height: 25 },
      { color: 0x10b981, y: 32, x: -6, rotZ: -0.04, width: 148, height: 20 }
    ].forEach((cfg, idx) => {
      const geometry = new THREE.PlaneGeometry(cfg.width, cfg.height, 64, 12);
      const positions = geometry.attributes.position;
      for (let row = 0; row <= 12; row += 1) {
        for (let column = 0; column <= 64; column += 1) {
          const vertex = row * 65 + column;
          const x = positions.getX(vertex);
          const y = positions.getY(vertex);
          const edgeFade = Math.sin((column / 64) * Math.PI);
          const foldHeight = 1.5 + (row / 12) * 4.5;
          positions.setY(
            vertex,
            (y + Math.sin(x * 0.055 + idx * 1.8 + row * 0.18) * foldHeight + Math.sin(x * 0.022 - y * 0.12) * 1.6) * edgeFade
          );
        }
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
      const ribbon = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.2 - idx * 0.025,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: false
        })
      );
      ribbon.position.set(cfg.x, cfg.y, -215 - idx * 9);
      ribbon.rotation.set(0.12 + idx * 0.025, 0, cfg.rotZ);
      ribbon.userData.baseY = cfg.y;
      ribbon.visible = false;
      skyDecorGroup.add(ribbon);
      auroraRibbons.push(ribbon);
    });

    // Снежинки для Арктической Авроры
    const snowGeo = new THREE.BufferGeometry();
    const snowCount = 420;
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 46;
      snowPositions[i * 3 + 1] = Math.random() * 22;
      snowPositions[i * 3 + 2] = -Math.random() * 190 + 10;
    }
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowParticles = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.28, transparent: true, opacity: 0.85 })
    );
    snowParticles.visible = false;
    scene.add(snowParticles);

    const laneStripes = [];
    const stripeGeo = new THREE.PlaneGeometry(0.16, 4.2);
    stripeGeo.rotateX(-Math.PI / 2);
    const laneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.78
    });
    const dividerMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.92
    });
    const centerDividerGeo = createTrackSurface();
    const centerDivider = new THREE.Mesh(centerDividerGeo, dividerMat);
    centerDivider.visible = false;
    worldGroup.add(centerDivider);

    function rebuildLaneMarkings() {
      for (const s of laneStripes) worldGroup.remove(s);
      laneStripes.length = 0;

      const isTwoWay = playerState.roadDirection === 'twoway';
      centerDivider.visible = isTwoWay;
      const stripeXPositions = isTwoWay ? [-2.5, 2.5] : [-1.65, 1.65];

      stripeXPositions.forEach((lx) => {
        for (let z = 15; z > -255; z -= 12) {
          const stripe = new THREE.Mesh(stripeGeo, laneMat);
          stripe.position.set(lx, 0.02, z);
          stripe.userData.laneOffset = lx;
          worldGroup.add(stripe);
          laneStripes.push(stripe);
        }
      });
    }

    function updateCurvedTrack(distance = distanceMeters) {
      updateTrackSurface(roadGeo, distance, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH, 0.015);
      updateTrackSurface(leftEdgeGeo, distance, -ROAD_HALF_WIDTH - 0.14, -ROAD_HALF_WIDTH + 0.14, 0.12);
      updateTrackSurface(rightEdgeGeo, distance, ROAD_HALF_WIDTH - 0.14, ROAD_HALF_WIDTH + 0.14, 0.12);
      if (centerDivider.visible) {
        updateTrackSurface(centerDividerGeo, distance, -0.09, 0.09, 0.075);
      }
      for (const stripe of laneStripes) {
        const progress = distance - stripe.position.z;
        stripe.position.x = trackCenterX(progress) + stripe.userData.laneOffset;
        stripe.rotation.y = -trackAngle(progress);
      }
    }

    rebuildLaneMarkings();
    updateCurvedTrack(0);

    const finishGate = new THREE.Group();
    const finishGateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.32 });
    const finishNeonMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
    const finishPostGeo = new THREE.BoxGeometry(0.35, 5.2, 0.45);
    const finishPostLeft = new THREE.Mesh(finishPostGeo, finishGateMat);
    finishPostLeft.position.set(-ROAD_HALF_WIDTH - 0.2, 2.6, 0);
    const finishPostRight = finishPostLeft.clone();
    finishPostRight.position.x = ROAD_HALF_WIDTH + 0.2;
    const finishTop = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 0.9, 0.42, 0.55), finishGateMat);
    finishTop.position.y = 5.1;
    const finishGlow = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH, 0.12, 0.6), finishNeonMat);
    finishGlow.position.set(0, 4.82, 0);
    const checkerCanvas = document.createElement('canvas');
    checkerCanvas.width = 256;
    checkerCanvas.height = 64;
    const checkerContext = checkerCanvas.getContext('2d');
    for (let row = 0; row < 2; row += 1) {
      for (let column = 0; column < 8; column += 1) {
        checkerContext.fillStyle = (row + column) % 2 === 0 ? '#f8fafc' : '#0f172a';
        checkerContext.fillRect(column * 32, row * 32, 32, 32);
      }
    }
    const checkerTexture = new THREE.CanvasTexture(checkerCanvas);
    const finishStripe = new THREE.Mesh(
      new THREE.PlaneGeometry(ROAD_WIDTH, 1.1),
      new THREE.MeshBasicMaterial({ map: checkerTexture, side: THREE.DoubleSide })
    );
    finishStripe.rotation.x = -Math.PI / 2;
    finishStripe.position.set(0, 0.035, 0.5);
    finishGate.add(finishPostLeft, finishPostRight, finishTop, finishGlow, finishStripe);
    finishGate.visible = false;
    worldGroup.add(finishGate);

    const sceneryObjects = [];
    const buildingMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.5, metalness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.4, metalness: 0.6 })
    ];
    const windowStripMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      new THREE.MeshBasicMaterial({ color: 0xf472b6 }),
      new THREE.MeshBasicMaterial({ color: 0xa855f7 })
    ];
    const rockMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.88, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.85, metalness: 0.1 }),
      new THREE.MeshStandardMaterial({ color: 0x431407, roughness: 0.92, metalness: 0.05 })
    ];
    const iceMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x164e63, roughness: 0.25, metalness: 0.45 }),
      new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.2, metalness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xcffafe, roughness: 0.35, metalness: 0.25 })
    ];
    const cactusMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 });
    const cactusMaterials = [
      cactusMat,
      new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.88 })
    ];
    const pineMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x0f5132, roughness: 0.88 }),
      new THREE.MeshStandardMaterial({ color: 0x155e4b, roughness: 0.82 })
    ];
    const pineTrunkMat = new THREE.MeshStandardMaterial({ color: 0x654b36, roughness: 0.92 });
    const pineTierGeometry = new THREE.ConeGeometry(1, 1, 7);
    const pineSnowGeometry = new THREE.ConeGeometry(1, 1, 7);
    const pineTrunkGeometry = new THREE.CylinderGeometry(1, 1, 1, 7);
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.8 });
    const billboardSurfaceMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const billboardFrameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.4 });

    function buildScenery(mapId = playerState.selectedMapId) {
      for (const obj of sceneryObjects) worldGroup.remove(obj);
      sceneryObjects.length = 0;

      if (mapId === 'sunset_canyon') {
        // ЗАКАТНЫЙ КАНЬОН: меняющиеся скальные хребты, извилистая долина и разнокалиберные кактусы
        let section = 0;
        for (let z = 18; z > -250; z -= 14) {
          section += 1;
          [-1, 1].forEach((side) => {
            const canyonGroup = new THREE.Group();
            const baseW = 8 + Math.random() * 12;
            const baseH = 7 + Math.random() * 18;
            const baseD = 9 + Math.random() * 11;
            const mat1 = rockMaterials[Math.floor(Math.random() * rockMaterials.length)];
            const mat2 = rockMaterials[Math.floor(Math.random() * rockMaterials.length)];
            const formationType = Math.random();

            if (formationType < 0.38) {
              const lowerMesa = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH * 0.55, baseD), mat1);
              lowerMesa.position.y = baseH * 0.275;
              lowerMesa.rotation.y = (Math.random() - 0.5) * 0.16;
              canyonGroup.add(lowerMesa);

              const upperMesa = new THREE.Mesh(
                new THREE.BoxGeometry(baseW * (0.46 + Math.random() * 0.25), baseH * 0.45, baseD * 0.68),
                mat2
              );
              upperMesa.position.set((Math.random() - 0.5) * baseW * 0.3, baseH * 0.72, (Math.random() - 0.5) * 1.2);
              upperMesa.rotation.y = lowerMesa.rotation.y;
              canyonGroup.add(upperMesa);
            } else if (formationType < 0.72) {
              const peak = new THREE.Mesh(
                new THREE.ConeGeometry(baseW * (0.38 + Math.random() * 0.15), baseH, 5 + Math.floor(Math.random() * 3)),
                mat1
              );
              peak.position.y = baseH * 0.48;
              peak.scale.z = baseD / baseW;
              peak.rotation.set((Math.random() - 0.5) * 0.12, Math.random() * Math.PI, (Math.random() - 0.5) * 0.16);
              canyonGroup.add(peak);
            } else {
              const ridge = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mat1);
              ridge.scale.set(baseW * 0.58, baseH * 0.7, baseD * 0.54);
              ridge.position.set((Math.random() - 0.5) * 2, baseH * 0.32, 0);
              canyonGroup.add(ridge);
              const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), mat2);
              boulder.scale.set(baseW * 0.22, baseH * 0.3, baseD * 0.24);
              boulder.position.set(side * baseW * 0.26, baseH * 0.46, -baseD * 0.2);
              canyonGroup.add(boulder);
            }

            const valleyBend = Math.sin(z * 0.027 + side * 0.85) * 3.2;
            const xOffset = side * (ROAD_HALF_WIDTH + 4.2 + baseW * 0.5) + valleyBend;
            if (section % 2 === 0 && side === (section % 4 === 0 ? 1 : -1)) {
              const cactus = new THREE.Group();
              const cactusSize = 0.78 + Math.random() * 1.08;
              const cactusMaterial = cactusMaterials[Math.floor(Math.random() * cactusMaterials.length)];
              const trunkHeight = (3.2 + Math.random() * 1.8) * cactusSize;
              const trunkRadius = 0.24 * cactusSize;
              const trunk = new THREE.Mesh(
                new THREE.CylinderGeometry(trunkRadius * 0.88, trunkRadius, trunkHeight, 10),
                cactusMaterial
              );
              trunk.position.y = trunkHeight / 2;
              const crown = new THREE.Mesh(
                new THREE.SphereGeometry(trunkRadius * 0.92, 8, 6),
                cactusMaterial
              );
              crown.position.y = trunkHeight;
              cactus.add(trunk, crown);

              const armCount = Math.random() < 0.34 ? 1 : 2;
              for (let arm = 0; arm < armCount; arm += 1) {
                const direction = arm === 0 ? -1 : 1;
                const armStartY = trunkHeight * (0.42 + Math.random() * 0.22);
                const armLength = (0.55 + Math.random() * 0.4) * cactusSize;
                const armRise = (0.85 + Math.random() * 0.75) * cactusSize;
                const armRadius = trunkRadius * 0.72;
                const horizontalArm = new THREE.Mesh(
                  new THREE.CylinderGeometry(armRadius * 0.9, armRadius, armLength, 8),
                  cactusMaterial
                );
                horizontalArm.position.set(direction * armLength / 2, armStartY, 0);
                horizontalArm.rotation.z = direction * Math.PI / 2;
                const elbow = new THREE.Mesh(
                  new THREE.SphereGeometry(armRadius, 8, 6),
                  cactusMaterial
                );
                elbow.position.set(direction * armLength, armStartY, 0);
                const uprightArm = new THREE.Mesh(
                  new THREE.CylinderGeometry(armRadius * 0.9, armRadius, armRise, 8),
                  cactusMaterial
                );
                uprightArm.position.set(direction * armLength, armStartY + armRise / 2, 0);
                const armCrown = new THREE.Mesh(
                  new THREE.SphereGeometry(armRadius * 0.9, 8, 6),
                  cactusMaterial
                );
                armCrown.position.set(direction * armLength, armStartY + armRise, 0);
                cactus.add(horizontalArm, elbow, uprightArm, armCrown);
              }
              const cactusOffset = ROAD_HALF_WIDTH + 4.5 + Math.max(0, side * valleyBend);
              cactus.position.set(side * cactusOffset - xOffset, 0, (Math.random() - 0.5) * 7);
              canyonGroup.add(cactus);
            }

            canyonGroup.position.set(xOffset, 0, z);
            canyonGroup.userData.trackOffsetX = xOffset;
            worldGroup.add(canyonGroup);
            sceneryObjects.push(canyonGroup);
          });
        }
      } else if (mapId === 'arctic_aurora') {
        // АРКТИЧЕСКАЯ АВРОРА: неровная снежная местность и хвойный лес за обочинами
        for (let z = 18; z > -250; z -= 10) {
          [-1, 1].forEach((side) => {
            const arcticGroup = new THREE.Group();
            const terrainWidth = 3.5 + Math.random() * 4.5;
            for (let moundIndex = 0; moundIndex < 2; moundIndex += 1) {
              const mound = new THREE.Mesh(
                new THREE.SphereGeometry(1, 9, 7),
                moundIndex === 1 ? iceMaterials[Math.floor(Math.random() * iceMaterials.length)] : snowCapMat
              );
              const moundWidth = 1.5 + Math.random() * 1.7;
              const moundHeight = 0.18 + Math.random() * 0.35;
              mound.scale.set(moundWidth, moundHeight, 1.8 + Math.random() * 1.7);
              mound.position.set(
                side * (0.6 + Math.random() * terrainWidth * 0.18),
                moundHeight * 0.48,
                (Math.random() - 0.5) * 12
              );
              mound.rotation.y = Math.random() * Math.PI;
              arcticGroup.add(mound);
            }

            const treeCount = 5 + Math.floor(Math.random() * 3);
            const treeTrunks = new THREE.InstancedMesh(pineTrunkGeometry, pineTrunkMat, treeCount);
            treeTrunks.count = 0;
            const treeCones = pineMaterials.map((material) => {
              const instances = new THREE.InstancedMesh(pineTierGeometry, material, treeCount * 4);
              instances.count = 0;
              return instances;
            });
            const snowCaps = new THREE.InstancedMesh(pineSnowGeometry, snowCapMat, treeCount * 2);
            snowCaps.count = 0;
            const treeMarker = new THREE.Object3D();
            for (let treeIndex = 0; treeIndex < treeCount; treeIndex += 1) {
              const tierCount = 2 + Math.floor(Math.random() * 3);
              const treeScale = 0.58 + Math.random() * 1.12;
              const trunkHeight = (0.68 + Math.random() * 0.22) * treeScale;
              const treeX = side * (terrainWidth * 0.16 + 0.6 + treeIndex * 1.1);
              const treeZ = -5.5 + treeIndex * 1.8 + (Math.random() - 0.5) * 2;
              treeMarker.position.set(treeX, trunkHeight / 2, treeZ);
              treeMarker.scale.set(0.18 * treeScale, trunkHeight, 0.18 * treeScale);
              treeMarker.rotation.set(0, Math.random() * Math.PI, 0);
              treeMarker.updateMatrix();
              treeTrunks.setMatrixAt(treeTrunks.count, treeMarker.matrix);
              treeTrunks.count += 1;

              for (let tier = 0; tier < tierCount; tier += 1) {
                const tierWidth = (0.85 + (tierCount - tier) * (0.2 + Math.random() * 0.2)) * treeScale;
                const tierHeight = (1.4 + Math.random() * 0.9) * treeScale;
                const tierY = (0.8 + tier * (0.9 + Math.random() * 0.2)) * treeScale;
                treeMarker.position.set(
                  treeX + (Math.random() - 0.5) * 0.35,
                  tierY,
                  treeZ + (Math.random() - 0.5) * 0.35
                );
                treeMarker.scale.set(tierWidth, tierHeight, tierWidth);
                treeMarker.rotation.set(0, Math.random() * Math.PI, 0);
                treeMarker.updateMatrix();
                const coneInstances = treeCones[Math.floor(Math.random() * treeCones.length)];
                coneInstances.setMatrixAt(coneInstances.count, treeMarker.matrix);
                coneInstances.count += 1;

                if (tier === tierCount - 1 || (tier === 1 && tierCount > 2 && Math.random() < 0.3)) {
                  treeMarker.position.y = tierY + tierHeight * 0.16;
                  treeMarker.scale.set(
                    tierWidth * (0.62 + Math.random() * 0.2),
                    tierHeight * 0.34,
                    tierWidth * (0.62 + Math.random() * 0.2)
                  );
                  treeMarker.updateMatrix();
                  snowCaps.setMatrixAt(snowCaps.count, treeMarker.matrix);
                  snowCaps.count += 1;
                }
              }
            }
            [treeTrunks, ...treeCones, snowCaps].forEach((instances) => {
              instances.instanceMatrix.needsUpdate = true;
              arcticGroup.add(instances);
            });

            const xOffset = side * (ROAD_HALF_WIDTH + 3.4 + terrainWidth * 0.2);
            arcticGroup.position.set(xOffset, 0, z);
            arcticGroup.userData.trackOffsetX = xOffset;
            worldGroup.add(arcticGroup);
            sceneryObjects.push(arcticGroup);
          });
        }
      } else {
        // НЕОНОВЫЙ МЕГАПОЛИС: разные силуэты зданий, рекламные панели и редкие уличные фонари
        let blockIdx = 0;
        for (let z = 18; z > -250; z -= 14) {
          blockIdx++;
          [-1, 1].forEach((side) => {
            const bGroup = new THREE.Group();
            const buildingType = Math.floor(Math.random() * 3);
            const bw = buildingType === 0
              ? 7 + Math.random() * 5
              : buildingType === 1
                ? 10 + Math.random() * 6
                : 14 + Math.random() * 5;
            const bh = buildingType === 0
              ? 27 + Math.random() * 21
              : buildingType === 1
                ? 14 + Math.random() * 18
                : 9 + Math.random() * 12;
            const bd = 7 + Math.random() * 8;
            const mat = buildingMaterials[Math.floor(Math.random() * buildingMaterials.length)];
            const winMat = windowStripMaterials[Math.floor(Math.random() * windowStripMaterials.length)];

            const bMesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
            bMesh.position.y = bh / 2;
            bGroup.add(bMesh);

            const stripCount = Math.max(2, Math.floor(bh / (3.8 + Math.random() * 2.4)));
            for (let s = 1; s < stripCount; s++) {
              const strip = new THREE.Mesh(
                new THREE.BoxGeometry(bw + 0.16, 0.1 + Math.random() * 0.12, bd + 0.16),
                winMat
              );
              strip.position.y = (s / stripCount) * bh;
              bGroup.add(strip);
            }

            if (buildingType === 1 || Math.random() < 0.5) {
              const roofWidth = bw * (0.52 + Math.random() * 0.28);
              const roof = new THREE.Mesh(
                new THREE.BoxGeometry(roofWidth, 1.2 + Math.random() * 2.4, bd * 0.72),
                buildingMaterials[Math.floor(Math.random() * buildingMaterials.length)]
              );
              roof.position.set((Math.random() - 0.5) * bw * 0.18, bh + roof.geometry.parameters.height / 2, 0);
              bGroup.add(roof);
            }

            if (blockIdx % 3 === 0 && side === (Math.floor(blockIdx / 3) % 2 === 0 ? -1 : 1)) {
              const billboardY = Math.min(bh * 0.64, 10 + Math.random() * 5);
              const billboardX = -side * (bw / 2 + 0.2);
              const billboardBack = new THREE.Mesh(
                new THREE.BoxGeometry(0.2, 3.2, 4.9),
                billboardFrameMat
              );
              billboardBack.position.set(billboardX, billboardY, 0);
              bGroup.add(billboardBack);

              const billboard = new THREE.Mesh(
                new THREE.PlaneGeometry(4.5, 2.8),
                billboardSurfaceMat
              );
              billboard.name = 'advertising-slot';
              billboard.userData.adSlot = { imageUrl: null, mapId };
              billboard.position.set(-side * (bw / 2 + 0.32), billboardY, 0);
              billboard.rotation.y = -side * Math.PI / 2;
              bGroup.add(billboard);

              const frameX = -side * (bw / 2 + 0.34);
              [-2.35, 2.35].forEach((frameZ) => {
                const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.05, 0.1), billboardFrameMat);
                rail.position.set(frameX, billboardY, frameZ);
                bGroup.add(rail);
              });
              [-1.52, 1.52].forEach((frameY) => {
                const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 4.8), billboardFrameMat);
                rail.position.set(frameX, billboardY + frameY, 0);
                bGroup.add(rail);
              });
            }

            if (blockIdx % 3 === 0 && side === (Math.floor(blockIdx / 3) % 2 === 0 ? -1 : 1)) {
              const lampHeight = 5.1 + Math.random() * 1.4;
              const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, lampHeight, 8), steelMat);
              pole.position.set(-side * (bw * 0.5 + 4.4), lampHeight / 2, 0);
              const lampArm = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 0.24), steelMat);
              lampArm.position.set(-side * (bw * 0.5 + 3.75), lampHeight - 0.12, 0);
              const bulb = new THREE.Mesh(
                new THREE.SphereGeometry(0.2, 10, 8),
                new THREE.MeshBasicMaterial({ color: winMat.color, toneMapped: false })
              );
              bulb.position.set(-side * (bw * 0.5 + 3.08), lampHeight - 0.22, 0);
              const lampLight = new THREE.PointLight(winMat.color, 2.1, 25, 2);
              lampLight.position.copy(bulb.position);
              bGroup.add(pole, lampArm, bulb, lampLight);
            }

            const xOffset = side * (ROAD_HALF_WIDTH + 5.2 + bw * 0.5);
            bGroup.position.set(xOffset, 0, z);
            bGroup.userData.trackOffsetX = xOffset;
            worldGroup.add(bGroup);
            sceneryObjects.push(bGroup);

            if (blockIdx % 8 === 0 && side === -1) {
              const gantry = new THREE.Group();
              const gantryWidth = ROAD_WIDTH + 5.2;
              const gantryHeight = 8.8 + Math.random() * 0.6;
              const signType = Math.floor(blockIdx / 8) % 3;
              const panelSpecs = signType === 0
                ? [{ x: 0, width: gantryWidth - 0.6, height: 2.6, format: 'wide' }]
                : signType === 1
                  ? [
                    { x: -3.3, width: 6.4, height: 2.4, format: 'split-left' },
                    { x: 3.2, width: 5.0, height: 1.9, format: 'split-right' }
                  ]
                  : [{ x: 1.4, width: 8.2, height: 3.0, format: 'compact' }];
              panelSpecs.forEach((panel) => {
                const panelY = gantryHeight - panel.height / 2 - 0.2;
                const backing = new THREE.Mesh(
                  new THREE.BoxGeometry(panel.width, panel.height, 0.24),
                  billboardFrameMat
                );
                backing.position.set(panel.x, panelY, 0);
                const surface = new THREE.Mesh(
                  new THREE.PlaneGeometry(panel.width - 0.3, panel.height - 0.3),
                  billboardSurfaceMat
                );
                surface.name = 'advertising-slot';
                surface.userData.adSlot = {
                  imageUrl: null,
                  mapId,
                  placement: 'overhead',
                  format: panel.format
                };
                surface.position.set(panel.x, panelY, 0.13);
                gantry.add(backing, surface);
              });
              const crossbar = new THREE.Mesh(
                new THREE.BoxGeometry(gantryWidth + 0.5, 0.22, 0.34),
                steelMat
              );
              crossbar.position.y = gantryHeight;
              gantry.add(crossbar);

              [-1, 1].forEach((postSide) => {
                const post = new THREE.Mesh(
                  new THREE.CylinderGeometry(0.13, 0.18, gantryHeight, 8),
                  steelMat
                );
                post.position.set(postSide * (ROAD_HALF_WIDTH + 2.6), gantryHeight / 2, 0);
                gantry.add(post);
              });

              gantry.position.z = z;
              gantry.userData.trackOffsetX = 0;
              worldGroup.add(gantry);
              sceneryObjects.push(gantry);
            }
          });
        }
      }
    }

    buildScenery(playerState.selectedMapId);

    // =========================================================================
    // 3D АВТОСАЛОН, МОДЕЛИ АВТОМОБИЛЕЙ, ТРАФИК И ВОЗДУШНЫЕ ПРЕПЯТСТВИЯ
    // =========================================================================
    const showroomGroup = new THREE.Group();
    showroomGroup.visible = false;
    scene.add(showroomGroup);

    const turntableRing = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.05, 48),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    turntableRing.rotation.x = -Math.PI / 2;
    turntableRing.position.y = 0.02;
    showroomGroup.add(turntableRing);

    const turntableBase = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.45, 0.14, 48),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7 })
    );
    turntableBase.position.y = -0.06;
    showroomGroup.add(turntableBase);

    const playerShape = new CANNON.Box(new CANNON.Vec3(0.85, 0.55, 1.9));
    const playerBody = new CANNON.Body({
      mass: 1,
      shape: playerShape,
      position: new CANNON.Vec3(0, 0.5, 0),
      linearDamping: 0.05
    });
    world.addBody(playerBody);

    let playerCarObj = null;
    const trafficList = [];
    const botRacers = [];
    const aerialHazardsList = [];

    function createCarMesh(carCfg, hexColor, isShowroom = false, isTraffic = false) {
      const group = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(hexColor),
        roughness: 0.25,
        metalness: 0.65
      });
      const darkMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.5,
        metalness: 0.4
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x1e3a8a,
        roughness: 0.16,
        metalness: 0.75
      });
      const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xdbeafe,
        roughness: 0.2,
        metalness: 0.9
      });

      const style = carCfg.bodyStyle || 'coupe';
      let wheelRadius = 0.36;
      let wheelWidth = 0.28;
      let wheelTrackX = 0.86;
      let wheelZFront = -1.15;
      let wheelZRear = 1.15;
      let flamePositions = [-0.42, 0.42];
      let flameY = 0.48;
      let flameZ = 2.15;

      if (style === 'muscle') {
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.62, 4.05), bodyMat);
        chassis.position.y = 0.56;
        chassis.castShadow = !isShowroom;
        group.add(chassis);

        const hood = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 1.55), bodyMat);
        hood.position.set(0, 0.9, -1.05);
        group.add(hood);

        const blower = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.68), chromeMat);
        blower.position.set(0, 1.06, -1.02);
        group.add(blower);

        const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.44, 1.55), glassMat);
        cabin.position.set(0, 1.04, 0.22);
        group.add(cabin);

        const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 1.35), bodyMat);
        roofCap.position.set(0, 1.27, 0.26);
        group.add(roofCap);

        const ducktail = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.18, 0.22), darkMat);
        ducktail.position.set(0, 0.94, 1.92);
        group.add(ducktail);

        wheelRadius = 0.4;
        wheelWidth = 0.34;
        wheelTrackX = 0.96;
        wheelZFront = -1.28;
        wheelZRear = 1.28;
        flamePositions = [-0.55, 0.55];
        flameY = 0.42;
        flameZ = 2.38;
      } else if (style === 'super') {
        const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.38, 3.95), bodyMat);
        lowerBody.position.y = 0.42;
        lowerBody.castShadow = !isShowroom;
        group.add(lowerBody);

        const noseWedge = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.26, 1.35), bodyMat);
        noseWedge.position.set(0, 0.48, -1.45);
        noseWedge.rotation.x = 0.16;
        group.add(noseWedge);

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.36, 1.85), glassMat);
        canopy.position.set(0, 0.76, -0.18);
        group.add(canopy);

        const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.08, 0.36), darkMat);
        wingBlade.position.set(0, 1.02, 1.82);
        group.add(wingBlade);

        wheelRadius = 0.37;
        wheelWidth = 0.32;
        wheelTrackX = 0.96;
        wheelZFront = -1.24;
        wheelZRear = 1.24;
        flamePositions = [-0.26, 0.26];
        flameY = 0.46;
        flameZ = 2.3;
      } else if (style === 'hyper') {
        const coreHull = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.4, 4.15), bodyMat);
        coreHull.position.y = 0.44;
        coreHull.castShadow = !isShowroom;
        group.add(coreHull);

        const bubbleCanopy = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), glassMat);
        bubbleCanopy.scale.set(0.95, 0.52, 1.55);
        bubbleCanopy.position.set(0, 0.72, -0.2);
        group.add(bubbleCanopy);

        const dorsalFin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 1.45), bodyMat);
        dorsalFin.position.set(0, 0.92, 1.1);
        group.add(dorsalFin);

        const upperWing = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.08, 0.38), bodyMat);
        upperWing.position.set(0, 1.14, 1.9);
        group.add(upperWing);

        wheelRadius = 0.38;
        wheelWidth = 0.34;
        wheelTrackX = 1.0;
        wheelZFront = -1.3;
        wheelZRear = 1.3;
        flamePositions = [-0.32, 0.32];
        flameY = 0.52;
        flameZ = 2.42;
      } else if (style === 'cyberfly') {
        const mainBody = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.42, 4.15), bodyMat);
        mainBody.position.set(0, 0.42, -0.05);
        mainBody.castShadow = !isShowroom;
        group.add(mainBody);

        const smoothHood = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.16, 1.35), bodyMat);
        smoothHood.position.set(0, 0.58, -1.35);
        smoothHood.rotation.x = 0.09;
        group.add(smoothHood);

        const canopyGlass = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.34, 1.85), glassMat);
        canopyGlass.position.set(0, 0.78, -0.08);
        group.add(canopyGlass);

        const roofArch = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.06, 1.18), bodyMat);
        roofArch.position.set(0, 0.96, 0.06);
        group.add(roofArch);

        const activeSpoiler = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.06, 0.28), darkMat);
        activeSpoiler.position.set(0, 0.88, 1.84);
        group.add(activeSpoiler);

        const frontLedBar = new THREE.Mesh(
          new THREE.BoxGeometry(1.48, 0.06, 0.06),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        frontLedBar.position.set(0, 0.44, -2.14);
        group.add(frontLedBar);

        wheelRadius = 0.37;
        wheelWidth = 0.3;
        wheelTrackX = 0.94;
        wheelZFront = -1.22;
        wheelZRear = 1.22;
        flamePositions = [-0.44, 0.44];
        flameY = 0.42;
        flameZ = 2.34;
      } else {
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.48, 3.55), bodyMat);
        chassis.position.y = 0.48;
        chassis.castShadow = !isShowroom;
        group.add(chassis);

        const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.4, 1.65), glassMat);
        cabin.position.set(0, 0.86, -0.1);
        group.add(cabin);

        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 1.15), bodyMat);
        roof.position.set(0, 1.08, 0.02);
        group.add(roof);

        const lipSpoiler = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.22), darkMat);
        lipSpoiler.position.set(0, 0.78, 1.68);
        group.add(lipSpoiler);

        wheelRadius = 0.35;
        wheelWidth = 0.26;
        wheelTrackX = 0.82;
        wheelZFront = -1.1;
        wheelZRear = 1.1;
        flamePositions = [-0.38, 0.38];
        flameY = 0.45;
        flameZ = 2.1;
      }

      const headMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2a55 });
      const frontZ = style === 'cyberfly' ? -2.14 : style === 'hyper' ? -2.08 : style === 'muscle' ? -2.03 : style === 'super' ? -1.98 : -1.78;
      const rearZ = style === 'hyper' ? 2.08 : style === 'muscle' ? 2.03 : style === 'super' ? 1.98 : style === 'cyberfly' ? 1.93 : 1.78;

      const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.055), darkMat);
      frontGrille.position.set(0, 0.37, frontZ - 0.035);
      group.add(frontGrille);

      const frontSplitter = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.08, 0.24), darkMat);
      frontSplitter.position.set(0, 0.25, frontZ - 0.06);
      group.add(frontSplitter);

      const rearDiffuser = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.09, 0.3), darkMat);
      rearDiffuser.position.set(0, 0.25, rearZ - 0.02);
      group.add(rearDiffuser);

      [-1, 1].forEach((side) => {
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.2), bodyMat);
        mirror.position.set(side * 0.88, 0.88, -0.5);
        group.add(mirror);

        const mirrorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.085, 0.14), chromeMat);
        mirrorGlass.position.set(side * 0.99, 0.89, -0.5);
        group.add(mirrorGlass);

        const sideSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 2.05), darkMat);
        sideSkirt.position.set(side * 0.85, 0.27, 0.02);
        group.add(sideSkirt);
      });

      [-0.52, 0.52].forEach((lx) => {
        const headlightHousing = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.09), darkMat);
        headlightHousing.position.set(lx, 0.5, frontZ - 0.045);
        group.add(headlightHousing);

        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.06), headMat);
        hl.position.set(lx, 0.5, frontZ - 0.1);
        group.add(hl);

        const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.13, 0.09), darkMat);
        tailHousing.position.set(lx, 0.54, rearZ + 0.035);
        group.add(tailHousing);

        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.06), tailMat);
        tl.position.set(lx, 0.54, rearZ + 0.085);
        group.add(tl);
      });

      const exhaustPositions = style === 'muscle' ? [-0.62, -0.42, 0.42, 0.62] : [-0.48, 0.48];
      exhaustPositions.forEach((exhaustX) => {
        const exhaust = new THREE.Mesh(
          new THREE.CylinderGeometry(0.075, 0.09, 0.24, 12),
          chromeMat
        );
        exhaust.rotation.x = Math.PI / 2;
        exhaust.position.set(exhaustX, 0.29, rearZ + 0.12);
        group.add(exhaust);
      });

      const wheels = [];
      const wheelGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 18);
      wheelGeo.rotateZ(Math.PI / 2);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7, metalness: 0.25 });
      const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.56, wheelRadius * 0.56, wheelWidth + 0.02, 12);
      rimGeo.rotateZ(Math.PI / 2);
      const brakeDiscGeo = new THREE.CylinderGeometry(wheelRadius * 0.43, wheelRadius * 0.43, 0.035, 16);
      brakeDiscGeo.rotateZ(Math.PI / 2);
      const hubGeo = new THREE.CylinderGeometry(wheelRadius * 0.12, wheelRadius * 0.12, 0.075, 12);
      hubGeo.rotateZ(Math.PI / 2);
      const spokeGeo = new THREE.BoxGeometry(0.045, wheelRadius * 0.48, 0.065);
      const spokeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.88 });
      const hoverCoreGeo = new THREE.CylinderGeometry(wheelRadius * 0.68, wheelRadius * 0.68, wheelWidth + 0.04, 16);
      hoverCoreGeo.rotateZ(Math.PI / 2);
      const hoverCoreMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

      [
        [-wheelTrackX, wheelRadius, wheelZFront, -1],
        [wheelTrackX, wheelRadius, wheelZFront, 1],
        [-wheelTrackX, wheelRadius, wheelZRear, -1],
        [wheelTrackX, wheelRadius, wheelZRear, 1]
      ].forEach(([wx, wy, wz, side]) => {
        const wheelPivot = new THREE.Group();
        wheelPivot.position.set(wx, wy, wz);
        wheelPivot.userData.side = side;

        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        const rim = new THREE.Mesh(rimGeo, chromeMat);
        wheel.add(rim);

        const brakeDisc = new THREE.Mesh(brakeDiscGeo, darkMat);
        brakeDisc.position.x = side * wheelWidth * 0.2;
        wheel.add(brakeDisc);

        const hub = new THREE.Mesh(hubGeo, chromeMat);
        hub.position.x = side * wheelWidth * 0.53;
        wheel.add(hub);

        const spokeCount = isTraffic ? 3 : 5;
        for (let spokeIndex = 0; spokeIndex < spokeCount; spokeIndex += 1) {
          const spoke = new THREE.Mesh(spokeGeo, spokeMat);
          spoke.position.set(side * wheelWidth * 0.52, 0, 0);
          spoke.rotation.x = (spokeIndex * Math.PI) / spokeCount;
          wheel.add(spoke);
        }

        if (style === 'cyberfly') {
          const glowCore = new THREE.Mesh(hoverCoreGeo, hoverCoreMat);
          wheel.add(glowCore);
        }

        wheelPivot.add(wheel);
        group.add(wheelPivot);
        wheels.push(wheelPivot);
      });

      const flameGeo = new THREE.ConeGeometry(0.18, 1.05, 12);
      flameGeo.rotateX(Math.PI / 2);
      const flameMat = new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.85
      });
      const nitroFlames = isTraffic
        ? []
        : flamePositions.map((fx) => {
            const flame = new THREE.Mesh(flameGeo, flameMat.clone());
            flame.position.set(fx, flameY, flameZ);
            flame.visible = false;
            group.add(flame);
            return flame;
          });

      return { mesh: group, wheels, nitroFlames };
    }

    function disposeCarMesh(car) {
      if (!car) return;
      const geometries = new Set();
      const materials = new Set();
      car.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => materials.add(material));
        } else if (object.material) {
          materials.add(object.material);
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
    }

    function rebuildPlayerCar() {
      const carCfg = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];
      const hex = playerState.carColors[carCfg.id] || carCfg.defaultColor;
      if (playerCarObj) {
        scene.remove(playerCarObj.mesh);
        disposeCarMesh(playerCarObj.mesh);
      }
      playerCarObj = createCarMesh(carCfg, hex, false);
      playerCarObj.mesh.position.set(trackCenterX(distanceMeters) + playerBody.position.x, 0, 0);
      scene.add(playerCarObj.mesh);
    }

    function clearEntities() {
      for (const t of trafficList) {
        scene.remove(t.mesh);
        disposeCarMesh(t.mesh);
      }
      trafficList.length = 0;

      for (const bot of botRacers) {
        scene.remove(bot.mesh);
        disposeCarMesh(bot.mesh);
      }
      botRacers.length = 0;

      for (const a of aerialHazardsList) scene.remove(a.mesh);
      aerialHazardsList.length = 0;
    }

    function spawnTrafficCar(zPos) {
      const isTwoWay = playerState.roadDirection === 'twoway';
      let laneX = 0;
      let isOncoming = true;
      let carForwardSpeed = -26;

      const speedTier = Math.random();
      if (isTwoWay) {
        const laneInfo = TWO_WAY_LANES[Math.floor(Math.random() * TWO_WAY_LANES.length)];
        laneX = laneInfo.x;
        isOncoming = laneInfo.oncoming;
        if (isOncoming) {
          if (speedTier < 0.35) carForwardSpeed = -(18 + Math.random() * 4);
          else if (speedTier < 0.78) carForwardSpeed = -(25 + Math.random() * 6);
          else carForwardSpeed = -(33 + Math.random() * 5);
        } else {
          if (speedTier < 0.35) carForwardSpeed = 7 + Math.random() * 3;
          else if (speedTier < 0.78) carForwardSpeed = 12 + Math.random() * 4;
          else carForwardSpeed = 18 + Math.random() * 4;
        }
      } else {
        laneX = LANES[Math.floor(Math.random() * LANES.length)];
        isOncoming = false;
        if (speedTier < 0.35) carForwardSpeed = 7 + Math.random() * 3.5;
        else if (speedTier < 0.78) carForwardSpeed = 13 + Math.random() * 4.5;
        else carForwardSpeed = 19 + Math.random() * 5;
      }

      for (const existing of trafficList) {
        if (Math.abs(existing.laneX - laneX) < 1.2 && Math.abs(existing.mesh.position.z - zPos) < 34) {
          return;
        }
      }

      const palette = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xec4899, 0x8b5cf6];
      const colorHex = palette[Math.floor(Math.random() * palette.length)];
      const trafficCarOptions = CARS_DATA.filter((car) => !car.canFly);
      const trafficConfig = trafficCarOptions[Math.floor(Math.random() * trafficCarOptions.length)];
      const trafficCar = createCarMesh(trafficConfig, `#${colorHex.toString(16).padStart(6, '0')}`, false, true);
      const trafficGroup = trafficCar.mesh;
      const progress = distanceMeters - zPos;
      trafficGroup.rotation.y = -trackAngle(progress) + (isOncoming ? Math.PI : 0);
      trafficGroup.position.set(trackCenterX(progress) + laneX, 0, zPos);
      scene.add(trafficGroup);

      trafficList.push({
        mesh: trafficGroup,
        wheels: trafficCar.wheels,
        laneX,
        isOncoming,
        forwardSpeed: carForwardSpeed,
        halfW: trafficConfig.bodyStyle === 'muscle' ? 0.96 : 0.9,
        halfL: trafficConfig.bodyStyle === 'hyper' ? 2.15 : trafficConfig.bodyStyle === 'muscle' ? 2.05 : 1.95,
        nearMissed: false
      });
    }

    function spawnOpenWorldTraffic() {
      const verticalRoad = Math.random() < 0.5;
      const roadPosition = (Math.floor(Math.random() * 9) - 4) * CITY_BLOCK_SPACING;
      const direction = Math.random() < 0.5 ? -1 : 1;
      const speed = 55 + Math.random() * 70;
      const offset = direction < 0 ? 5.5 : -5.5;
      const along = (Math.random() < 0.5 ? -1 : 1) * (65 + Math.random() * 170);
      const x = verticalRoad
        ? roadPosition + offset
        : playerBody.position.x + along;
      const z = verticalRoad
        ? playerBody.position.z + along
        : roadPosition + (direction > 0 ? -5.5 : 5.5);
      if (
        Math.abs(x) > CITY_WORLD_LIMIT - 20 ||
        Math.abs(z) > CITY_WORLD_LIMIT - 20 ||
        cityBuildingBounds.some((building) =>
          Math.abs(x - building.x) < building.halfW + 4 &&
          Math.abs(z - building.z) < building.halfD + 4
        )
      ) {
        return;
      }

      const palette = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xec4899, 0x8b5cf6];
      const colorHex = palette[Math.floor(Math.random() * palette.length)];
      const trafficCarOptions = CARS_DATA.filter((car) => !car.canFly);
      const trafficConfig = trafficCarOptions[Math.floor(Math.random() * trafficCarOptions.length)];
      const trafficCar = createCarMesh(trafficConfig, `#${colorHex.toString(16).padStart(6, '0')}`, false, true);
      const trafficGroup = trafficCar.mesh;
      const heading = verticalRoad
        ? direction < 0 ? 0 : Math.PI
        : direction > 0 ? -Math.PI / 2 : Math.PI / 2;
      trafficGroup.position.set(x, 0, z);
      trafficGroup.rotation.y = heading;
      scene.add(trafficGroup);
      const speedMeters = speed / 3.6 * direction;
      trafficList.push({
        mesh: trafficGroup,
        wheels: trafficCar.wheels,
        laneX: x,
        isOncoming: false,
        forwardSpeed: speedMeters,
        vx: verticalRoad ? 0 : speedMeters,
        vz: verticalRoad ? speedMeters : 0,
        heading,
        previousAlong: 0,
        halfW: trafficConfig.bodyStyle === 'muscle' ? 0.96 : 0.9,
        halfL: trafficConfig.bodyStyle === 'hyper' ? 2.15 : trafficConfig.bodyStyle === 'muscle' ? 2.05 : 1.95,
        nearMissed: false,
        openWorld: true
      });
    }

    function spawnBotRacers() {
      const raceLevel = RACE_LEVELS_DATA[selectedRaceLevel] || RACE_LEVELS_DATA.club;
      const botCars = CARS_DATA.filter((car) => !car.canFly);
      const lanes = playerState.roadDirection === 'twoway'
        ? [3.75, 3.75, 3.75, 3.75, 3.75]
        : [-3.3, 3.3, -3.3, 3.3, -3.3];
      const startOffsets = [12, 22, 32, 42, 52];
      const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#a855f7'];

      for (let index = 0; index < raceLevel.botCount; index += 1) {
        const car = botCars[index % botCars.length];
        const progress = startOffsets[index];
        const model = createCarMesh(car, colors[index], false, true);
        model.mesh.position.set(trackCenterX(progress) + lanes[index], 0, -progress);
        model.mesh.rotation.y = -trackAngle(progress);
        scene.add(model.mesh);
        botRacers.push({
          mesh: model.mesh,
          wheels: model.wheels,
          name: `Бот ${index + 1}`,
          progress,
          speed: raceLevel.speeds[index],
          currentSpeed: 0,
          laneX: lanes[index],
          targetLaneX: lanes[index],
          laneChangeTimer: 1.5 + Math.random() * 2.5,
          finished: false
        });
      }
    }

    function updateBotRacers(dt, playerOffsetX) {
      for (const bot of botRacers) {
        if (bot.progress < RACE_DISTANCE) {
          bot.currentSpeed = Math.min(bot.speed, bot.currentSpeed + 44 * dt);
          bot.progress = Math.min(RACE_DISTANCE, bot.progress + (bot.currentSpeed / 3.6) * dt);
          bot.finished = bot.progress >= RACE_DISTANCE;
        }

        const nearbyPlayer = Math.abs(bot.progress - distanceMeters) < 45;
        bot.laneChangeTimer -= dt;
        if (bot.laneChangeTimer <= 0) {
          const nearbyBot = botRacers.some((other) =>
            other !== bot &&
            Math.abs(other.progress - bot.progress) < 16 &&
            Math.abs(other.laneX - bot.laneX) < 1.5
          );
          const lanes = playerState.roadDirection === 'twoway'
            ? [1.25, 3.75]
            : [-3.3, 0, 3.3];
          const available = lanes.filter((lane) => Math.abs(lane - bot.laneX) > 0.5);
          if (nearbyBot || Math.random() < 0.32) {
            bot.targetLaneX = available[Math.floor(Math.random() * available.length)];
          }
          bot.laneChangeTimer = 1.5 + Math.random() * 2.5;
        }
        if (nearbyPlayer) {
          const lanes = playerState.roadDirection === 'twoway'
            ? [1.25, 3.75]
            : [-3.3, 0, 3.3];
          const safeLanes = lanes.filter((lane) => Math.abs(lane - playerOffsetX) >= 2.3);
          const escapeLanes = safeLanes.length ? safeLanes : lanes;
          bot.targetLaneX = escapeLanes.reduce((best, lane) => {
            const laneGap = Math.abs(lane - playerOffsetX);
            const bestGap = Math.abs(best - playerOffsetX);
            return laneGap > bestGap ||
              (laneGap === bestGap && Math.abs(lane - bot.laneX) < Math.abs(best - bot.laneX))
              ? lane
              : best;
          }, escapeLanes[0]);
        }
        bot.laneX += (bot.targetLaneX - bot.laneX) * Math.min(1, dt * 1.8);

        const relativeZ = distanceMeters - bot.progress;
        bot.mesh.position.x = trackCenterX(bot.progress) + bot.laneX;
        bot.mesh.position.z = relativeZ;
        bot.mesh.rotation.y = -trackAngle(bot.progress);
        bot.wheels.forEach((wheelPivot) => {
          const wheelMesh = wheelPivot.children[0] || wheelPivot;
          wheelMesh.rotation.x -= (bot.currentSpeed / 3.6) * 1.1 * dt;
        });
      }
    }

    function spawnAerialHazard(zPos) {
      for (const existing of aerialHazardsList) {
        if (Math.abs(existing.mesh.position.z - zPos) < 65) {
          return;
        }
      }
      const mapId = playerState.selectedMapId;
      // Светофоры появляются только на первой карте в городе ('neon_city')
      const useSideGantry = mapId === 'neon_city' && Math.random() < 0.28;

      if (useSideGantry) {
        // Г-образные светофорные стойки по двум сторонам дороги с широким свободным пролётом по центру
        const sideGantryGroup = new THREE.Group();
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.78 });
        const boxMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
        const armLength = 3.15;
        const armHeight = 3.55;

        [-1, 1].forEach((side) => {
          const postX = side * (ROAD_HALF_WIDTH + 0.15);
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, armHeight + 0.3, 10), poleMat);
          post.position.set(postX, (armHeight + 0.3) / 2, 0);
          sideGantryGroup.add(post);

          const armCenterX = side * (ROAD_HALF_WIDTH + 0.15 - armLength / 2);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(armLength, 0.18, 0.22), poleMat);
          arm.position.set(armCenterX, armHeight, 0);
          sideGantryGroup.add(arm);

          const tipX = side * (ROAD_HALF_WIDTH + 0.15 - armLength + 0.35);
          const signalBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.92, 0.32), boxMat);
          signalBox.position.set(tipX, armHeight - 0.52, 0.12);
          sideGantryGroup.add(signalBox);

          const lamps = [
            { y: 0.26, color: 0xff2a55 },
            { y: 0.0, color: 0xfbbf24 },
            { y: -0.26, color: 0x10b981 }
          ];
          const activeIdx = Math.floor(Math.random() * lamps.length);
          lamps.forEach((l, idx) => {
            const bulb = new THREE.Mesh(
              new THREE.SphereGeometry(0.09, 10, 10),
              new THREE.MeshBasicMaterial({ color: idx === activeIdx ? l.color : 0x1e293b })
            );
            bulb.position.set(tipX, armHeight - 0.52 + l.y, 0.3);
            sideGantryGroup.add(bulb);
          });
        });

        sideGantryGroup.position.set(0, 0, zPos);
        scene.add(sideGantryGroup);

        aerialHazardsList.push({
          type: 'side_gantry',
          mesh: sideGantryGroup,
          laneX: 0,
          isOncoming: false,
          speed: 0,
          gapHalfWidth: ROAD_HALF_WIDTH - armLength + 0.2,
          halfL: 0.35,
          minY: 2.55,
          maxY: 3.85
        });
      } else {
        const isTwoWay = playerState.roadDirection === 'twoway';
        let laneX = 0;
        let isOncoming = false;
        let airSpeed = 10 + Math.random() * 9;

        if (isTwoWay) {
          const laneInfo = TWO_WAY_LANES[Math.floor(Math.random() * TWO_WAY_LANES.length)];
          laneX = laneInfo.x;
          isOncoming = laneInfo.oncoming;
          airSpeed = isOncoming ? -(18 + Math.random() * 9) : (10 + Math.random() * 8);
        } else {
          laneX = LANES[Math.floor(Math.random() * LANES.length)];
        }

        const altY = 2.75;
        const flyCarGroup = new THREE.Group();

        const airPalette = [0xf8fafc, 0x38bdf8, 0xf472b6, 0xfbbf24, 0xa855f7];
        const hullHex = airPalette[Math.floor(Math.random() * airPalette.length)];
        const hullMat = new THREE.MeshStandardMaterial({
          color: hullHex,
          roughness: 0.25,
          metalness: 0.65
        });
        const cockpitMat = new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          roughness: 0.15,
          metalness: 0.85
        });
        const thrusterGlowMat = new THREE.MeshBasicMaterial({ color: isOncoming ? 0xfbbf24 : 0x38bdf8 });

        const mainHull = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.48, 3.65), hullMat);
        mainHull.position.y = 0.08;
        flyCarGroup.add(mainHull);

        const noseCone = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.34, 0.9), hullMat);
        noseCone.position.set(0, 0.04, -1.95);
        flyCarGroup.add(noseCone);

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.38, 1.65), cockpitMat);
        canopy.position.set(0, 0.42, -0.05);
        flyCarGroup.add(canopy);

        const wing = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 0.72), hullMat);
        wing.position.set(0, 0.12, 0.85);
        flyCarGroup.add(wing);

        [
          [-0.96, -0.04, -1.15],
          [0.96, -0.04, -1.15],
          [-0.96, -0.04, 1.15],
          [0.96, -0.04, 1.15]
        ].forEach(([px, py, pz]) => {
          const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.28, 16), cockpitMat);
          pod.position.set(px, py, pz);
          flyCarGroup.add(pod);

          const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.1, 14), thrusterGlowMat);
          nozzle.position.set(px, py - 0.16, pz);
          flyCarGroup.add(nozzle);
        });

        const headLightMat = new THREE.MeshBasicMaterial({ color: isOncoming ? 0xfef08a : 0xe0f2fe });
        [-0.55, 0.55].forEach((hx) => {
          const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.08), headLightMat);
          hl.position.set(hx, 0.12, -1.84);
          flyCarGroup.add(hl);
        });

        const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff2a55 });
        [-0.52, 0.52].forEach((tx) => {
          const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.08), tailLightMat);
          tl.position.set(tx, 0.14, 1.84);
          flyCarGroup.add(tl);
        });

        if (isOncoming) {
          flyCarGroup.rotation.y = Math.PI;
        }

        flyCarGroup.position.set(laneX, altY, zPos);
        scene.add(flyCarGroup);

        aerialHazardsList.push({
          type: 'drone',
          mesh: flyCarGroup,
          laneX,
          baseY: altY,
          phase: Math.random() * Math.PI * 2,
          speed: airSpeed,
          isOncoming: isOncoming,
          halfW: 0.85,
          halfL: 1.75,
          minY: altY - 0.55,
          maxY: altY + 0.65
        });
      }
    }

    const elScreenMenu = document.getElementById('screen-menu');
    const elScreenTrackSelect = document.getElementById('screen-track-select');
    const elScreenRaceLevels = document.getElementById('screen-race-levels');
    const elScreenGarage = document.getElementById('screen-garage');
    const elScreenSettings = document.getElementById('screen-settings');
    const elScreenHud = document.getElementById('screen-hud');
    const elScreenModal = document.getElementById('screen-modal');
    const elTopBar = document.getElementById('top-bar');
    const elMenuStaticBg = document.getElementById('menu-static-bg');

    function renderStaticMenuBackdrop(mapId = playerState.selectedMapId) {
      if (!elMenuStaticBg) return;
      if (mapId === 'sunset_canyon') {
        elMenuStaticBg.innerHTML = `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
            <defs>
              <linearGradient id="canyonSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e0b18"/>
                <stop offset="48%" stop-color="#7c2d12"/>
                <stop offset="76%" stop-color="#ea580c"/>
                <stop offset="100%" stop-color="#431407"/>
              </linearGradient>
              <radialGradient id="canyonSunGrad" cx="50%" cy="54%" r="35%">
                <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
                <stop offset="45%" stop-color="#fb923c" stop-opacity="0.45"/>
                <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#canyonSky)"/>
            <circle cx="800" cy="470" r="320" fill="url(#canyonSunGrad)"/>
            <circle cx="800" cy="470" r="115" fill="#fde047" opacity="0.92"/>
            <!-- Дальние плато-мезы -->
            <polygon points="0,540 160,540 210,390 420,390 470,540 1130,540 1180,370 1420,370 1470,540 1600,540 1600,900 0,900" fill="#451a03"/>
            <polygon points="0,565 110,565 150,455 310,455 350,565 1250,565 1290,440 1480,440 1520,565 1600,565 1600,900 0,900" fill="#290f04"/>
            <!-- Шоссе в перспективе -->
            <polygon points="695,540 905,540 1280,900 320,900" fill="#1c1917"/>
            <line x1="695" y1="540" x2="320" y2="900" stroke="#f97316" stroke-width="6"/>
            <line x1="905" y1="540" x2="1280" y2="900" stroke="#f97316" stroke-width="6"/>
            <line x1="800" y1="550" x2="800" y2="900" stroke="#fbbf24" stroke-width="5" stroke-dasharray="28 24"/>
          </svg>`;
      } else if (mapId === 'arctic_aurora') {
        elMenuStaticBg.innerHTML = `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
            <defs>
              <linearGradient id="arcticSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#021019"/>
                <stop offset="55%" stop-color="#062c3a"/>
                <stop offset="100%" stop-color="#0f293a"/>
              </linearGradient>
              <linearGradient id="auroraWave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#10b981" stop-opacity="0.05"/>
                <stop offset="35%" stop-color="#34d399" stop-opacity="0.45"/>
                <stop offset="68%" stop-color="#22d3ee" stop-opacity="0.42"/>
                <stop offset="100%" stop-color="#10b981" stop-opacity="0.05"/>
              </linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#arcticSky)"/>
            <!-- Северное сияние -->
            <path d="M0,260 Q400,140 800,240 T1600,190 L1600,340 Q1200,260 800,350 T0,370 Z" fill="url(#auroraWave)"/>
            <path d="M0,330 Q450,230 900,310 T1600,270 L1600,410 Q1150,350 750,420 T0,430 Z" fill="url(#auroraWave)" opacity="0.7"/>
            <!-- Ледяные пики и снежная равнина -->
            <polygon points="0,550 140,390 270,550 380,420 510,550 1090,550 1220,400 1350,550 1470,380 1600,550 1600,900 0,900" fill="#0e3a4d"/>
            <polygon points="0,565 1600,565 1600,900 0,900" fill="#cfe8f3" opacity="0.18"/>
            <!-- Ледяная трасса -->
            <polygon points="695,540 905,540 1280,900 320,900" fill="#0b2230"/>
            <line x1="695" y1="540" x2="320" y2="900" stroke="#10b981" stroke-width="6"/>
            <line x1="905" y1="540" x2="1280" y2="900" stroke="#10b981" stroke-width="6"/>
            <line x1="800" y1="550" x2="800" y2="900" stroke="#34d399" stroke-width="5" stroke-dasharray="28 24"/>
          </svg>`;
      } else {
        elMenuStaticBg.innerHTML = `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
            <defs>
              <linearGradient id="neonSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#040714"/>
                <stop offset="55%" stop-color="#0c1533"/>
                <stop offset="100%" stop-color="#171038"/>
              </linearGradient>
              <radialGradient id="cityGlow" cx="50%" cy="55%" r="45%">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.32"/>
                <stop offset="55%" stop-color="#a855f7" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#040714" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#neonSky)"/>
            <rect width="1600" height="900" fill="url(#cityGlow)"/>
            <!-- Силуэты небоскрёбов с неоновыми полосами -->
            <g fill="#0b1226" stroke="#1e293b" stroke-width="2">
              <rect x="60" y="250" width="120" height="330"/>
              <rect x="200" y="180" width="140" height="400"/>
              <rect x="360" y="290" width="110" height="290"/>
              <rect x="1130" y="270" width="115" height="310"/>
              <rect x="1265" y="170" width="145" height="410"/>
              <rect x="1430" y="240" width="120" height="340"/>
            </g>
            <g stroke="#38bdf8" stroke-width="3" opacity="0.75">
              <line x1="220" y1="220" x2="320" y2="220"/>
              <line x1="220" y1="280" x2="320" y2="280"/>
              <line x1="1285" y1="215" x2="1390" y2="215"/>
              <line x1="1285" y1="285" x2="1390" y2="285"/>
            </g>
            <g stroke="#f472b6" stroke-width="3" opacity="0.75">
              <line x1="80" y1="300" x2="160" y2="300"/>
              <line x1="375" y1="340" x2="455" y2="340"/>
              <line x1="1145" y1="320" x2="1230" y2="320"/>
              <line x1="1450" y1="295" x2="1530" y2="295"/>
            </g>
            <!-- Неоновый хайвей -->
            <polygon points="0,560 1600,560 1600,900 0,900" fill="#060918"/>
            <polygon points="695,540 905,540 1280,900 320,900" fill="#0f172a"/>
            <line x1="695" y1="540" x2="320" y2="900" stroke="#06b6d4" stroke-width="6"/>
            <line x1="905" y1="540" x2="1280" y2="900" stroke="#06b6d4" stroke-width="6"/>
            <line x1="800" y1="550" x2="800" y2="900" stroke="#38bdf8" stroke-width="5" stroke-dasharray="28 24"/>
          </svg>`;
      }
    }

    let gameMode = 'menu'; // 'menu' | 'race-levels' | 'garage' | 'race' | 'pause' | 'gameover'
    let showroomPreviewCarId = playerState.selectedCarId;
    let multiplayerSocket = null;
    let multiplayerRoom = null;
    let multiplayerPlayerId = null;
    let multiplayerIsHost = false;
    let multiplayerRaceActive = false;
    let multiplayerSendTimer = 0;
    const multiplayerRacers = new Map();
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    const inputState = { left: false, right: false, nitro: false, brake: false, accelerate: false };

    function requiresTouchThrottle() {
      return window.innerWidth < 768 || coarsePointerQuery.matches;
    }

    function updateOrientationHint() {
      const hint = document.getElementById('orientation-hint');
      if (!hint) return;
      const showHint = gameMode === 'race' &&
        requiresTouchThrottle() &&
        window.innerHeight > window.innerWidth;
      hint.classList.toggle('hidden', !showHint);
    }

    let toastTimeout = null;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      const txt = document.getElementById('toast-text');
      if (!box || !txt) return;
      txt.textContent = msg;
      box.classList.remove('opacity-0', '-translate-y-3');
      box.classList.add('opacity-100', 'translate-y-0');
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        box.classList.remove('opacity-100', 'translate-y-0');
        box.classList.add('opacity-0', '-translate-y-3');
      }, 2400);
    }

    // Состояние активного заезда
    let forwardSpeed = 0;
    let distanceMeters = 0;
    let highSpeedMeters = 0;
    let runCoins = 0;
    let bonusRunCoins = 0;
    let nearMissCount = 0;
    let nearMissCombo = 0;
    let nearMissComboTimer = 0;
    let vehicleContactCooldown = 0;
    let nextTrafficSpawnDist = 35;
    let trafficDensityPhase = 'sparse';
    let nextTrafficPhaseDist = 500;
    let nextOpenTrafficSpawnTime = 0;
    let nextAerialSpawnDist = 950;
    let nitroFuel = 100;
    let isFlying = false;
    let flightAltitude = 0;
    let jumpHeight = 0;
    let jumpVelocityY = 0;

    function handleVehicleContact(laneX) {
      const pushDirection = playerBody.position.x <= laneX ? -1 : 1;
      const maxRoadX = ROAD_HALF_WIDTH - 1.05;
      playerBody.position.x = Math.max(
        -maxRoadX,
        Math.min(maxRoadX, playerBody.position.x + pushDirection * 0.8)
      );
      playerBody.velocity.x = pushDirection * 5;
      forwardSpeed = Math.max(80, forwardSpeed - 55);
      vehicleContactCooldown = 1.1;
      showToast('Контакт с машиной: потеря скорости');
    }

    function getTotalCoinMultiplier() {
      const activeMap = MAPS_DATA.find((m) => m.id === playerState.selectedMapId) || MAPS_DATA[0];
      const isTwoWay = playerState.roadDirection === 'twoway';
      return Number((activeMap.bonusMult + (isTwoWay ? 0.5 : 0)).toFixed(1));
    }

    function toggleFlightMode() {
      if (gameMode !== 'race') return;
      const carCfg = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];
      if (!carCfg.canFly) return;
      isFlying = !isFlying;
      sound.playClick();
      updateFlyControlsUI();
      showToast(isFlying ? '🚀 Режим полёта активирован' : '🛞 Посадка на трассу');
    }

    function triggerJump() {
      if (gameMode !== 'race') return;
      const carCfg = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];
      if (!carCfg.canFly || isFlying) return;
      if (jumpHeight <= 0.05 && jumpVelocityY === 0) {
        jumpVelocityY = 14.5;
        sound.playClick();
      }
    }

    function getActiveMission() {
      const idx = Math.max(0, playerState.missionIndex || 0);
      if (idx < MISSIONS_DATA.length) return MISSIONS_DATA[idx];
      const tier = idx - MISSIONS_DATA.length + 1;
      return {
        id: `endless_${tier}`,
        type: 'distance',
        target: RACE_DISTANCE,
        unit: 'м',
        title: `Элитный контракт #${idx + 1}: финишировать в гонке на 3 км`,
        reward: 850 + tier * 150
      };
    }

    function getMissionCurrentValue(mission) {
      if (mission.type === 'nearmiss') return nearMissCount;
      if (mission.type === 'highspeed_dist') return Math.floor(highSpeedMeters);
      return Math.floor(distanceMeters);
    }

    function updateMissionUI(liveInRace = false) {
      const m = getActiveMission();
      const idx = (playerState.missionIndex || 0) + 1;
      const cur = liveInRace ? getMissionCurrentValue(m) : 0;
      const pct = Math.min(100, Math.round((cur / m.target) * 100));

      const badge = document.getElementById('mission-rank-badge');
      const title = document.getElementById('mission-title');
      const bar = document.getElementById('mission-progress-bar');
      const txt = document.getElementById('mission-progress-text');
      const rew = document.getElementById('mission-reward-badge');

      if (badge) badge.textContent = `Контракт #${idx}`;
      if (title) title.textContent = m.title;
      if (bar) bar.style.width = `${pct}%`;
      if (txt) txt.textContent = `${cur} / ${m.target} ${m.unit}`;
      if (rew) rew.textContent = `Награда: +${m.reward} 🪙`;

      const hudName = document.getElementById('hud-mission-name');
      const hudVal = document.getElementById('hud-mission-val');
      const hudBar = document.getElementById('hud-mission-bar');
      if (hudName) hudName.textContent = `Контракт #${idx}`;
      if (hudVal) hudVal.textContent = `${Math.min(cur, m.target)}/${m.target} ${m.unit}`;
      if (hudBar) hudBar.style.width = `${pct}%`;
    }

    function areRacesUnlocked() {
      return playerState.raceLevelsUnlocked === true || (playerState.missionIndex || 0) >= MISSIONS_DATA.length;
    }

    function updateProgressionButtons() {
      const raceButton = document.getElementById('btn-open-race-levels');
      const openWorldButton = document.getElementById('btn-open-world-map');
      const completedMissions = Math.min(MISSIONS_DATA.length, Math.max(0, playerState.missionIndex || 0));
      const racesUnlocked = areRacesUnlocked();

      raceButton.innerHTML = racesUnlocked
        ? '<span>🏁</span> ГОНОЧНЫЕ УРОВНИ'
        : `<span>🔒</span> ГОНОКИ ПОСЛЕ ЗАДАНИЙ (${completedMissions}/${MISSIONS_DATA.length})`;
      raceButton.setAttribute('aria-disabled', String(!racesUnlocked));
      raceButton.classList.toggle('opacity-60', !racesUnlocked);

      openWorldButton.innerHTML = '<span>🌆</span> ОТКРЫТЫЙ МИР · НА РАЗРАБОТКЕ';
    }

    function updateTopStatsUI() {
      document.getElementById('coin-balance').textContent = playerState.coins;
      document.getElementById('best-score-top').textContent = `${Math.floor(playerState.bestDistance)} м`;
      const selectedCar = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];
      document.getElementById('garage-selected-car-name').textContent = selectedCar.name;
      updateMissionUI(false);
      updateProgressionButtons();
    }

    function setMultiplayerStatus(message, isError = false) {
      const status = document.getElementById('multiplayer-status');
      if (!status) return;
      status.textContent = message;
      status.className = `text-[11px] ${isError ? 'text-rose-300' : 'text-slate-400'}`;
    }

    function updateOnlineStartButton(players = []) {
      const button = document.getElementById('btn-online-start');
      if (!button) return;
      const inRoom = Boolean(multiplayerRoom);
      document.getElementById('btn-create-room').classList.toggle('hidden', inRoom);
      document.getElementById('btn-join-room').classList.toggle('hidden', inRoom);
      document.getElementById('btn-leave-room').classList.toggle('hidden', !inRoom);
      const canStart = Boolean(multiplayerRoom && multiplayerIsHost && players.length > 1);
      button.disabled = !canStart;
      button.textContent = canStart
        ? `СТАРТ СЕТЕВОЙ ГОНКИ (${players.length}/4)`
        : multiplayerRoom
          ? multiplayerIsHost ? `ЖДЁМ ИГРОКОВ (${players.length}/4)` : 'ЖДЁМ СТАРТА ХОСТА'
          : 'ЖДЁМ ИГРОКОВ';
      button.className = canStart
        ? 'px-4 py-2 rounded-xl bg-fuchsia-500/25 border border-fuchsia-300/60 text-fuchsia-100 text-[11px] font-bold hover:bg-fuchsia-500/35 transition cursor-pointer'
        : 'px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-500 text-[11px] font-bold cursor-not-allowed';
    }

    function removeRemoteRacer(id) {
      const racer = multiplayerRacers.get(id);
      if (!racer) return;
      scene.remove(racer.model.mesh);
      disposeCarMesh(racer.model.mesh);
      multiplayerRacers.delete(id);
    }

    function upsertRemoteRacer(player) {
      if (player.id === multiplayerPlayerId) return;
      let racer = multiplayerRacers.get(player.id);
      if (!racer) {
        const car = CARS_DATA.find((entry) => entry.id === player.carId && !entry.canFly) || CARS_DATA[0];
        const color = /^#[0-9a-f]{6}$/i.test(player.color || '') ? player.color : car.defaultColor;
        racer = {
          model: createCarMesh(car, color, false, true),
          name: player.name,
          distance: 0,
          laneX: 0,
          speed: 0
        };
        scene.add(racer.model.mesh);
        racer.model.mesh.visible = false;
        multiplayerRacers.set(player.id, racer);
      }
      racer.name = player.name;
      if (Number.isFinite(player.distance)) racer.distance = Math.max(0, Math.min(RACE_DISTANCE, player.distance));
      if (Number.isFinite(player.x)) racer.laneX = Math.max(-4.2, Math.min(4.2, player.x));
      if (Number.isFinite(player.speed)) racer.speed = Math.max(0, Math.min(450, player.speed));
    }

    function syncRoomPlayers(players) {
      const activeIds = new Set();
      players.forEach((player) => {
        if (player.id === multiplayerPlayerId) return;
        activeIds.add(player.id);
        upsertRemoteRacer(player);
      });
      for (const id of multiplayerRacers.keys()) {
        if (!activeIds.has(id)) removeRemoteRacer(id);
      }
      updateOnlineStartButton(players);
    }

    function handleMultiplayerMessage(message) {
      if (message.type === 'error') {
        setMultiplayerStatus(message.message || 'Ошибка сетевой комнаты', true);
        return;
      }
      if (message.type === 'joined') {
        multiplayerRoom = message.code;
        multiplayerPlayerId = message.playerId;
        multiplayerIsHost = Boolean(message.host);
        const codeInput = document.getElementById('multiplayer-room-code');
        if (codeInput) codeInput.value = message.code;
        syncRoomPlayers(message.players || []);
        setMultiplayerStatus(`Комната ${message.code} · ${message.players.length}/4 игроков${multiplayerIsHost ? ' · вы хост' : ''}`);
        showToast(`Комната ${message.code}: отправь код другу`);
        return;
      }
      if (message.type === 'room') {
        multiplayerIsHost = message.hostId === multiplayerPlayerId;
        syncRoomPlayers(message.players || []);
        setMultiplayerStatus(`Комната ${message.code} · ${(message.players || []).length}/4 игроков${multiplayerIsHost ? ' · вы хост' : ''}`);
        return;
      }
      if (message.type === 'player-state') {
        if (message.player && message.player.id !== multiplayerPlayerId) {
          upsertRemoteRacer(message.player);
        }
        return;
      }
      if (message.type === 'race-start') {
        if (multiplayerRoom && !multiplayerRaceActive) {
          const delay = Math.max(0, Number(message.startAt) - Date.now());
          setMultiplayerStatus('Старт через секунду…');
          showToast('Сетевая гонка стартует!');
          window.setTimeout(() => {
            if (!multiplayerRoom || !multiplayerSocket || multiplayerSocket.readyState !== WebSocket.OPEN) return;
            if (startNewRace(true)) {
              showToast('Сетевая гонка началась!');
            }
          }, delay);
        }
      }
    }

    function connectToRoom(action) {
      if (multiplayerSocket && multiplayerSocket.readyState === WebSocket.OPEN) {
        multiplayerSocket.send(JSON.stringify(action));
        return;
      }
      if (multiplayerSocket && multiplayerSocket.readyState === WebSocket.CONNECTING) {
        setMultiplayerStatus('Подключение к серверу…');
        return;
      }
      if (location.protocol === 'file:' || !location.host) {
        setMultiplayerStatus('Для мультиплеера запусти сервер командой npm start', true);
        return;
      }

      const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
      let socket;
      try {
        socket = new WebSocket(`${protocol}//${location.host}/multiplayer`);
      } catch (error) {
        setMultiplayerStatus(`Ошибка подключения: ${error.message}`, true);
        return;
      }
      multiplayerSocket = socket;
      setMultiplayerStatus('Подключение к серверу…');
      socket.addEventListener('open', () => socket.send(JSON.stringify(action)), { once: true });
      socket.addEventListener('message', (event) => {
        let message;
        try {
          message = JSON.parse(event.data);
        } catch (error) {
          setMultiplayerStatus('Сервер прислал некорректный ответ', true);
          return;
        }
        handleMultiplayerMessage(message);
      });
      socket.addEventListener('error', () => {
        setMultiplayerStatus('Не удалось подключиться. Запусти Node-сервер и обнови страницу.', true);
      });
      socket.addEventListener('close', () => {
        if (multiplayerSocket !== socket) return;
        multiplayerSocket = null;
        multiplayerRoom = null;
        multiplayerPlayerId = null;
        multiplayerIsHost = false;
        multiplayerRaceActive = false;
        for (const id of multiplayerRacers.keys()) removeRemoteRacer(id);
        updateOnlineStartButton();
        setMultiplayerStatus('Соединение с сервером закрыто');
      });
    }

    function leaveMultiplayerRoom() {
      if (multiplayerSocket && multiplayerSocket.readyState === WebSocket.OPEN) {
        multiplayerSocket.send(JSON.stringify({ type: 'leave' }));
        multiplayerSocket.close();
      }
      multiplayerSocket = null;
      multiplayerRoom = null;
      multiplayerPlayerId = null;
      multiplayerIsHost = false;
      multiplayerRaceActive = false;
      for (const id of multiplayerRacers.keys()) removeRemoteRacer(id);
      updateOnlineStartButton();
      setMultiplayerStatus('Ожидание подключения');
    }

    function updateRemoteRacers(dt) {
      multiplayerRacers.forEach((racer) => {
        const relativeZ = distanceMeters - racer.distance;
        racer.model.mesh.position.set(trackCenterX(racer.distance) + racer.laneX, 0, relativeZ);
        racer.model.mesh.rotation.y = -trackAngle(racer.distance);
        racer.model.mesh.visible = multiplayerRaceActive && relativeZ > -ROAD_BACK && relativeZ < ROAD_FRONT;
        racer.model.wheels.forEach((wheelPivot) => {
          const wheel = wheelPivot.children[0] || wheelPivot;
          wheel.rotation.x -= (racer.speed / 3.6) * 1.1 * dt;
        });
      });
    }

    function updateRacePositionsUI() {
      const onlineProgress = multiplayerRaceActive
        ? Array.from(multiplayerRacers.values(), (racer) => racer.distance)
        : [];
      const otherProgress = [
        ...botRacers.map((bot) => bot.progress),
        ...onlineProgress
      ];
      const position = 1 + otherProgress.filter((progress) => progress > distanceMeters).length;
      const total = otherProgress.length + 1;
      const positionEl = document.getElementById('hud-race-position');
      const progressEl = document.getElementById('hud-race-opponents');
      if (positionEl) positionEl.textContent = `${position}-е место из ${total}`;
      if (progressEl) {
        progressEl.textContent = `${multiplayerRaceActive ? 'Сетевая гонка · ' : ''}До финиша: ${Math.max(0, Math.ceil(RACE_DISTANCE - distanceMeters))} м`;
      }
    }

    function sendMultiplayerState(dt) {
      if (!multiplayerRaceActive || !multiplayerSocket || multiplayerSocket.readyState !== WebSocket.OPEN) return;
      multiplayerSendTimer -= dt;
      if (multiplayerSendTimer > 0) return;
      multiplayerSendTimer = 0.1;
      const car = CARS_DATA.find((entry) => entry.id === playerState.selectedCarId) || CARS_DATA[0];
      multiplayerSocket.send(JSON.stringify({
        type: 'state',
        state: {
          name: document.getElementById('multiplayer-name').value.trim().slice(0, 20) || 'Гонщик',
          carId: car.id,
          color: playerState.carColors[car.id] || car.defaultColor,
          distance: distanceMeters,
          x: playerBody.position.x,
          speed: forwardSpeed
        }
      }));
    }

    function triggerFlash(colorRgba) {
      const flash = document.getElementById('screen-flash');
      if (!flash) return;
      flash.style.backgroundColor = colorRgba;
      flash.style.opacity = '1';
      setTimeout(() => {
        flash.style.opacity = '0';
      }, 150);
    }

    function applyMapTheme(mapId = playerState.selectedMapId) {
      const mapCfg = MAPS_DATA.find((m) => m.id === mapId) || MAPS_DATA[0];
      scene.background = new THREE.Color(mapCfg.skyColor);
      scene.fog = new THREE.FogExp2(mapCfg.fogColor, mapId === 'sunset_canyon' ? 0.0068 : 0.0092);
      roadMat.color.setHex(mapCfg.roadColor);
      groundMat.color.setHex(
        mapId === 'sunset_canyon'
          ? 0x78350f
          : mapId === 'arctic_aurora'
            ? 0xdbeafe
            : mapCfg.skyColor
      );
      laneMat.color.setHex(mapCfg.laneColor);
      edgeMat.color.setHex(mapCfg.edgeColor);
      ambientLight.color.setHex(mapCfg.ambientLight);
      dirLight.color.setHex(mapCfg.sunColor);

      // Переключение уникальных небесных и погодных эффектов каждой карты
      canyonSun.visible = mapId === 'sunset_canyon';
      canyonSunHalo.visible = mapId === 'sunset_canyon';
      auroraRibbons.forEach((r) => { r.visible = mapId === 'arctic_aurora'; });
      snowParticles.visible = mapId === 'arctic_aurora';
      buildScenery(mapId);
      buildOpenWorld();
      renderStaticMenuBackdrop(mapId);
    }

    function applyGraphicsSettings() {
      const q = playerState.settings.quality;
      const dpr = q === 'high' ? Math.min(window.devicePixelRatio, 2) : q === 'medium' ? Math.min(window.devicePixelRatio, 1.5) : 1;
      renderer.setPixelRatio(dpr);
      renderer.shadowMap.enabled = q !== 'low';
      dirLight.castShadow = q !== 'low';
      applyMapTheme(playerState.selectedMapId);
    }

    function updateFlyControlsUI() {
      const carCfg = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];
      const canFlyCar = Boolean(carCfg.canFly);
      const btnJump = document.getElementById('touch-jump');
      const btnFly = document.getElementById('touch-fly');
      const flyHint = document.getElementById('hud-fly-hint');
      const driveHint = document.getElementById('hud-drive-hint');
      if (driveHint) {
        driveHint.textContent = isOpenWorldDrive
          ? '← → / A D — поворот'
          : '← → / A D — руль';
      }

      if (canFlyCar) {
        btnJump.classList.remove('hidden');
        btnJump.classList.add('flex');
        btnFly.classList.remove('hidden');
        btnFly.classList.add('flex');
        if (flyHint) flyHint.classList.remove('hidden');
      } else {
        btnJump.classList.add('hidden');
        btnJump.classList.remove('flex');
        btnFly.classList.add('hidden');
        btnFly.classList.remove('flex');
        if (flyHint) flyHint.classList.add('hidden');
        isFlying = false;
      }

      if (canFlyCar) {
        btnFly.className = isFlying
          ? 'flex bg-cyan-500/35 border-2 border-cyan-300 h-16 sm:h-20 px-4 sm:px-5 rounded-2xl font-display font-black text-xs sm:text-base text-white items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.6)]'
          : 'flex glass-panel active:bg-cyan-500/40 h-16 sm:h-20 px-4 sm:px-5 rounded-2xl font-display font-black text-xs sm:text-base text-cyan-300 border-cyan-400/60 items-center justify-center gap-1.5 cursor-pointer';
      }
    }

    // =========================================================================
    // 3D АВТОСАЛОН (ГАРАЖ): ОТРИСОВКА ВКЛАДОК, ХАРАКТЕРИСТИК И ПРОМОКОД
    // =========================================================================
    function rebuildShowroomCar(carId) {
      const carCfg = CARS_DATA.find((c) => c.id === carId) || CARS_DATA[0];
      const hex = playerState.carColors[carCfg.id] || carCfg.defaultColor;
      if (playerCarObj) {
        scene.remove(playerCarObj.mesh);
        disposeCarMesh(playerCarObj.mesh);
      }
      playerCarObj = createCarMesh(carCfg, hex, true);
      playerCarObj.mesh.position.set(0, 0, 0);
      if (window.innerWidth < 640) {
        playerCarObj.mesh.scale.setScalar(0.86);
      }
      scene.add(playerCarObj.mesh);
    }

    function renderGarageUI() {
      const tabsEl = document.getElementById('garage-car-tabs');
      tabsEl.innerHTML = '';

      CARS_DATA.forEach((car) => {
        const isPreview = car.id === showroomPreviewCarId;
        const isOwned = playerState.ownedCars.includes(car.id);
        const tab = document.createElement('button');
        tab.className = `px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-display font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
          isPreview
            ? 'bg-cyan-500/25 border-cyan-400 text-white shadow-[0_0_16px_rgba(56,189,248,0.35)]'
            : 'bg-slate-900/75 border-slate-700/80 text-slate-300 hover:border-slate-500'
        }`;
        tab.innerHTML = `
          <span>${car.name}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full ${
            isOwned ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
          }">${isOwned ? '✓' : `${car.price} 🪙`}</span>
        `;
        tab.addEventListener('click', () => {
          sound.init();
          sound.playClick();
          showroomPreviewCarId = car.id;
          rebuildShowroomCar(car.id);
          renderGarageUI();
        });
        tabsEl.appendChild(tab);
      });

      const carCfg = CARS_DATA.find((c) => c.id === showroomPreviewCarId) || CARS_DATA[0];
      const isOwned = playerState.ownedCars.includes(carCfg.id);
      const isSelected = playerState.selectedCarId === carCfg.id;
      const currentColor = playerState.carColors[carCfg.id] || carCfg.defaultColor;

      document.getElementById('car-class-badge').textContent = carCfg.carClass;
      document.getElementById('car-title').textContent = carCfg.name;
      document.getElementById('car-desc').textContent = carCfg.desc;

      const ownedBadge = document.getElementById('car-owned-badge');
      if (isSelected) {
        ownedBadge.textContent = 'Выбрано';
        ownedBadge.className = 'px-3 py-1 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-xs font-bold';
      } else if (isOwned) {
        ownedBadge.textContent = 'В гараже';
        ownedBadge.className = 'px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold';
      } else {
        ownedBadge.textContent = `${carCfg.price} 🪙`;
        ownedBadge.className = 'px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold';
      }

      const speedPct = Math.min(100, Math.round(((carCfg.topSpeed - 200) / 210) * 100));
      document.getElementById('stat-speed-val').textContent = `${carCfg.topSpeed} км/ч`;
      document.getElementById('stat-speed-bar').style.width = `${Math.max(15, speedPct)}%`;

      document.getElementById('stat-accel-val').textContent = `${carCfg.accel}%`;
      document.getElementById('stat-accel-bar').style.width = `${carCfg.accel}%`;

      document.getElementById('stat-handling-val').textContent = `${carCfg.handling}%`;
      document.getElementById('stat-handling-bar').style.width = `${carCfg.handling}%`;

      const swatchesEl = document.getElementById('color-swatches');
      swatchesEl.innerHTML = '';
      CAR_COLORS.forEach((col) => {
        const active = col.hex.toLowerCase() === currentColor.toLowerCase();
        const btn = document.createElement('button');
        btn.title = col.name;
        btn.className = `w-7 h-7 rounded-full border-2 transition cursor-pointer ${
          active ? 'border-white scale-110 shadow-[0_0_12px_rgba(255,255,255,0.75)]' : 'border-slate-600 hover:scale-105'
        }`;
        btn.style.backgroundColor = col.hex;
        btn.addEventListener('click', () => {
          sound.init();
          sound.playClick();
          playerState.carColors[carCfg.id] = col.hex;
          saveProgress();
          rebuildShowroomCar(carCfg.id);
          renderGarageUI();
        });
        swatchesEl.appendChild(btn);
      });

      const actionBtn = document.getElementById('btn-car-action');
      const raceBtn = document.getElementById('btn-garage-race');
      if (!isOwned) {
        actionBtn.className = 'neon-btn-gold w-full py-3.5 px-4 rounded-2xl font-display font-bold text-sm sm:text-base text-white flex items-center justify-center gap-2 cursor-pointer';
        actionBtn.textContent = `КУПИТЬ (${carCfg.price} 🪙)`;
        raceBtn.classList.add('opacity-50', 'pointer-events-none');
      } else if (!isSelected) {
        actionBtn.className = 'neon-btn w-full py-3.5 px-4 rounded-2xl font-display font-bold text-sm sm:text-base text-white flex items-center justify-center gap-2 cursor-pointer';
        actionBtn.textContent = 'ВЫБРАТЬ АВТО';
        raceBtn.classList.remove('opacity-50', 'pointer-events-none');
      } else {
        actionBtn.className = 'glass-panel border-emerald-400/50 w-full py-3.5 px-4 rounded-2xl font-display font-bold text-sm sm:text-base text-emerald-300 flex items-center justify-center gap-2 cursor-pointer';
        actionBtn.textContent = '✓ ВЫБРАНО ДЛЯ ГОНКИ';
        raceBtn.classList.remove('opacity-50', 'pointer-events-none');
      }
    }

    document.getElementById('btn-car-action').addEventListener('click', () => {
      sound.init();
      const carCfg = CARS_DATA.find((c) => c.id === showroomPreviewCarId) || CARS_DATA[0];
      const isOwned = playerState.ownedCars.includes(carCfg.id);

      if (!isOwned) {
        if (playerState.coins >= carCfg.price) {
          playerState.coins -= carCfg.price;
          playerState.ownedCars.push(carCfg.id);
          playerState.selectedCarId = carCfg.id;
          saveProgress();
          updateTopStatsUI();
          renderGarageUI();
          sound.playCoin();
          showToast(`🎉 Куплено: ${carCfg.name}!`);
        } else {
          sound.playClick();
          showToast(`Недостаточно монет! Нужно ещё ${carCfg.price - playerState.coins} 🪙`);
        }
      } else {
        sound.playClick();
        playerState.selectedCarId = carCfg.id;
        saveProgress();
        updateTopStatsUI();
        renderGarageUI();
        showToast(`Выбрано авто: ${carCfg.name}`);
      }
    });

    function applyPromoCode() {
      sound.init();
      const input = document.getElementById('promo-code-input');
      if (!input) return;
      const code = input.value.trim().toUpperCase();
      const carCodes = ['ELON', 'MARS', 'VIP', 'ALLCARS'];
      const levelCodes = ['ALLLEVELS', 'ALLRACES'];
      if (!carCodes.includes(code) && !levelCodes.includes(code)) {
        sound.playClick();
        showToast('Неверный промокод. Попробуйте ELON или ALLLEVELS');
        return;
      }
      if (levelCodes.includes(code)) {
        playerState.raceLevelsUnlocked = true;
        saveProgress();
        updateProgressionButtons();
        sound.playCoin();
        input.value = '';
        showToast('🏁 Промокод активирован! Все гоночные уровни открыты');
        return;
      }
      playerState.ownedCars = CARS_DATA.map((c) => c.id);
      playerState.selectedCarId = 'elon_cyberfly';
      showroomPreviewCarId = 'elon_cyberfly';
      playerState.coins += 5000;
      saveProgress();
      updateTopStatsUI();
      rebuildShowroomCar('elon_cyberfly');
      renderGarageUI();
      sound.playCoin();
      input.value = '';
      showToast('🚀 Промокод активирован! Все авто открыты + 5000 🪙');
    }

    document.getElementById('btn-apply-promo').addEventListener('click', applyPromoCode);
    document.getElementById('promo-code-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyPromoCode();
      }
    });

    // =========================================================================
    // УПРАВЛЕНИЕ РЕЖИМАМИ ЭКРАНА И ЖИЗНЕННЫМ ЦИКЛОМ ГОНКИ
    // =========================================================================
    function setMode(newMode) {
      gameMode = newMode;
      if (newMode === 'menu' || newMode === 'track-select' || newMode === 'race-levels') clearEntities();
      if (newMode !== 'race') {
        multiplayerRacers.forEach((racer) => {
          racer.model.mesh.visible = false;
        });
      }
      inputState.left = false;
      inputState.right = false;
      inputState.nitro = false;
      inputState.brake = false;
      inputState.accelerate = false;

      elScreenMenu.classList.add('hidden');
      elScreenTrackSelect.classList.add('hidden');
      elScreenTrackSelect.classList.remove('flex');
      elScreenRaceLevels.classList.add('hidden');
      elScreenRaceLevels.classList.remove('flex');
      elScreenGarage.classList.add('hidden');
      elScreenGarage.classList.remove('flex');
      elScreenHud.classList.add('hidden');
      elScreenHud.classList.remove('flex');
      elScreenModal.classList.add('hidden');
      elScreenModal.classList.remove('flex');

      if (newMode === 'menu') {
        isFreeDrive = false;
        isOpenWorldDrive = false;
        elTopBar.classList.remove('hidden');
        elScreenMenu.classList.remove('hidden');
        if (elMenuStaticBg) elMenuStaticBg.classList.remove('hidden');
        worldGroup.visible = false;
        openWorldGroup.visible = false;
        showroomGroup.visible = false;
        if (playerCarObj) playerCarObj.mesh.visible = false;
        applyMapTheme(playerState.selectedMapId);
        rebuildLaneMarkings();
        updateTopStatsUI();
        renderMapCards();
        sound.setEngineState(false, 0, false);
      } else if (newMode === 'track-select') {
        elTopBar.classList.remove('hidden');
        elScreenTrackSelect.classList.remove('hidden');
        elScreenTrackSelect.classList.add('flex');
        if (elMenuStaticBg) elMenuStaticBg.classList.remove('hidden');
        worldGroup.visible = false;
        openWorldGroup.visible = false;
        showroomGroup.visible = false;
        if (playerCarObj) playerCarObj.mesh.visible = false;
        applyMapTheme(playerState.selectedMapId);
        rebuildLaneMarkings();
        updateTopStatsUI();
        renderMapCards();
        sound.setEngineState(false, 0, false);
      } else if (newMode === 'race-levels') {
        elTopBar.classList.remove('hidden');
        elScreenRaceLevels.classList.remove('hidden');
        elScreenRaceLevels.classList.add('flex');
        if (elMenuStaticBg) elMenuStaticBg.classList.remove('hidden');
        worldGroup.visible = false;
        openWorldGroup.visible = false;
        showroomGroup.visible = false;
        if (playerCarObj) playerCarObj.mesh.visible = false;
        sound.setEngineState(false, 0, false);
      } else if (newMode === 'garage') {
        clearEntities();
        elTopBar.classList.remove('hidden');
        elScreenGarage.classList.remove('hidden');
        elScreenGarage.classList.add('flex');
        if (elMenuStaticBg) elMenuStaticBg.classList.add('hidden');
        worldGroup.visible = false;
        openWorldGroup.visible = false;
        showroomGroup.visible = true;
        scene.background = new THREE.Color(0x070b19);
        scene.fog = new THREE.FogExp2(0x070b19, 0.015);
        showroomPreviewCarId = playerState.selectedCarId;
        if (window.innerWidth < 640) {
          showroomYaw = 0.2;
        }
        rebuildShowroomCar(showroomPreviewCarId);
        if (playerCarObj) playerCarObj.mesh.visible = true;
        renderGarageUI();
        sound.setEngineState(false, 0, false);
      } else if (newMode === 'race') {
        elTopBar.classList.add('hidden');
        elScreenHud.classList.remove('hidden');
        elScreenHud.classList.add('flex');
        if (elMenuStaticBg) elMenuStaticBg.classList.add('hidden');
        worldGroup.visible = !isOpenWorldDrive;
        openWorldGroup.visible = isOpenWorldDrive;
        skyDecorGroup.visible = !isOpenWorldDrive;
        snowParticles.visible = !isOpenWorldDrive && playerState.selectedMapId === 'arctic_aurora';
        showroomGroup.visible = false;
        if (playerCarObj) playerCarObj.mesh.visible = true;
        applyMapTheme(playerState.selectedMapId);
        rebuildLaneMarkings();
        updateFlyControlsUI();
      } else if (newMode === 'pause' || newMode === 'gameover') {
        elTopBar.classList.add('hidden');
        elScreenHud.classList.remove('hidden');
        elScreenHud.classList.add('flex');
        if (elMenuStaticBg) elMenuStaticBg.classList.add('hidden');
        elScreenModal.classList.remove('hidden');
        elScreenModal.classList.add('flex');
        sound.setEngineState(false, 0, false);
      }
      updateOrientationHint();
    }

    function startNewRace(isOnlineRace = false, freeDrive = false, openWorldDrive = false) {
      if (!freeDrive && !areRacesUnlocked()) {
        const completed = Math.min(MISSIONS_DATA.length, Math.max(0, playerState.missionIndex || 0));
        showToast(`Выполни стартовые задания, чтобы открыть гонки: ${completed}/${MISSIONS_DATA.length}`);
        return false;
      }
      sound.init();
      sound.playClick();
      ensureValidRoadSelection();
      multiplayerRaceActive = isOnlineRace;
      isFreeDrive = freeDrive;
      isOpenWorldDrive = openWorldDrive;
      openWorldYaw = 0;
      playerBody.position.set(
        openWorldDrive ? 5.5 : playerState.roadDirection === 'twoway' ? 1.25 : 0,
        0.5,
        openWorldDrive ? 48 : 0
      );
      playerBody.velocity.set(0, 0, 0);
      clearEntities();

      forwardSpeed = 0;
      distanceMeters = 0;
      highSpeedMeters = 0;
      runCoins = 0;
      bonusRunCoins = 0;
      nearMissCount = 0;
      nearMissCombo = 0;
      nearMissComboTimer = 0;
      vehicleContactCooldown = 0;
      nextTrafficSpawnDist = 35;
      trafficDensityPhase = 'sparse';
      nextTrafficPhaseDist = 450 + Math.random() * 500;
      nextOpenTrafficSpawnTime = 0;
      nextAerialSpawnDist = 950;
      nitroFuel = 100;
      isFlying = false;
      flightAltitude = 0;
      jumpHeight = 0;
      jumpVelocityY = 0;
      multiplayerSendTimer = 0;
      rebuildPlayerCar();
      if (openWorldDrive) {
        playerCarObj.mesh.position.set(playerBody.position.x, 0, playerBody.position.z);
      }
      if (!isFreeDrive) spawnBotRacers();
      if (!openWorldDrive) {
        const densityRoll = Math.random();
        trafficDensityPhase = densityRoll < 0.12
          ? 'jam'
          : densityRoll < 0.80
            ? 'dense'
            : densityRoll < 0.95
              ? 'sparse'
              : 'empty';
        if (trafficDensityPhase === 'jam') {
          [-35, -65, -95, -125, -155, -185, -215, -245, -275].forEach((zPos) => spawnTrafficCar(zPos));
        } else if (trafficDensityPhase === 'dense') {
          [-35, -75, -115, -155, -195, -235].forEach((zPos) => spawnTrafficCar(zPos));
        } else if (trafficDensityPhase === 'sparse') {
          [-55, -115, -175].forEach((zPos) => spawnTrafficCar(zPos));
        }
      } else if (openWorldDrive) {
        for (let i = 0; i < 10; i++) spawnOpenWorldTraffic();
        nextOpenTrafficSpawnTime = performance.now() + 180;
      }
      updateCurvedTrack(0);
      updateMissionUI(true);
      updateRacePositionsUI();

      setMode('race');
      if (openWorldDrive) showToast('Открытый город: A/D или ←/→ — поворот. Тормози перед перекрёстками.');
      return true;
    }

    function openPauseModal() {
      if (gameMode !== 'race') return;
      if (multiplayerRaceActive) {
        showToast('Пауза недоступна во время сетевой гонки');
        return;
      }
      setMode('pause');
      document.getElementById('modal-badge').textContent = 'Пауза';
      document.getElementById('modal-badge').className = 'inline-block px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2';
      document.getElementById('modal-title').textContent = 'ИГРА НА ПАУЗЕ';
      document.getElementById('modal-subtitle').textContent = 'Передохните и продолжайте гонку с того же места.';
      document.getElementById('modal-stats').classList.add('hidden');
      document.getElementById('btn-modal-primary').textContent = '▶ ПРОДОЛЖИТЬ';
    }

    function endRaceByCrash(reason) {
      endRaceRun(true, reason);
    }

    function finishRaceAtDistance() {
      endRaceRun(false);
    }

    function endRaceRun(collision, crashReason = '') {
      if (gameMode !== 'race') return;
      if (collision) {
        sound.playCrash();
        triggerFlash('rgba(244, 63, 94, 0.45)');
      }

      const totalMult = getTotalCoinMultiplier();
      const activeMission = getActiveMission();
      const missionCompleted = getMissionCurrentValue(activeMission) >= activeMission.target;
      const racesWereUnlocked = areRacesUnlocked();
      let missionReward = 0;
      if (missionCompleted) {
        missionReward = activeMission.reward;
        playerState.missionIndex = (playerState.missionIndex || 0) + 1;
      }
      const racesJustUnlocked = !racesWereUnlocked && areRacesUnlocked();
      const position = 1 + [
        ...botRacers.map((bot) => bot.progress),
        ...(multiplayerRaceActive ? Array.from(multiplayerRacers.values(), (racer) => racer.distance) : [])
      ].filter((progress) => progress > distanceMeters).length;
      const onlineRacerCount = multiplayerRaceActive ? multiplayerRacers.size : 0;
      const totalRacers = botRacers.length + onlineRacerCount + 1;
      const raceLevel = RACE_LEVELS_DATA[selectedRaceLevel] || RACE_LEVELS_DATA.club;
      const raceReward = collision || isFreeDrive
        ? 0
        : Math.max(0, raceLevel.reward - (position - 1) * 80);
      if (multiplayerRaceActive) sendMultiplayerState(1);
      multiplayerRaceActive = false;

      const totalEarned = Math.max(
        0,
        Math.round((runCoins + bonusRunCoins) * totalMult) + missionReward + raceReward
      );

      playerState.coins += totalEarned;
      if (distanceMeters > playerState.bestDistance) {
        playerState.bestDistance = Math.floor(distanceMeters);
      }
      saveProgress();
      updateTopStatsUI();

      setMode('gameover');
      if (racesJustUnlocked) showToast('Все стартовые задания выполнены! Гоночные уровни открыты.');
      document.getElementById('modal-badge').textContent = collision
        ? 'Столкновение!'
        : position === 1 ? 'Победа! 🏆' : `${position}-е место из ${totalRacers}`;
      document.getElementById('modal-badge').className = !collision && position === 1
        ? 'inline-block px-3 py-1 rounded-full bg-amber-500/25 border border-amber-400/50 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2'
        : 'inline-block px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2';
      document.getElementById('modal-title').textContent = collision
        ? isFreeDrive ? 'ПОЕЗДКА ЗАВЕРШЕНА' : 'ГОНКА ПРЕРВАНА'
        : position === 1 ? 'ТЫ ПРИШЁЛ ПЕРВЫМ!' : `ФИНИШ: ${position}-Е МЕСТО`;
      document.getElementById('modal-subtitle').textContent = collision
        ? `Столкновение${crashReason ? ` с ${crashReason}` : ''} на ${Math.floor(distanceMeters)} м · Близких обгонов: ${nearMissCount}`
        : `${position === 1 ? 'Победа' : 'Финиш'} · награда за место: +${raceReward} 🪙${missionCompleted ? ` · контракт выполнен: +${missionReward} 🪙` : ''} · обгонов: ${nearMissCount}`;
      document.getElementById('modal-stats').classList.remove('hidden');
      document.getElementById('res-distance').textContent = `${Math.floor(distanceMeters)} м`;
      document.getElementById('res-coins').textContent = `+${totalEarned} 🪙`;
      document.getElementById('btn-modal-primary').textContent = '🔄 ИГРАТЬ СНОВА';
    }

    // =========================================================================
    // РЕНДЕР КАРТОЧЕК КАРТ И ВЫБОРА ТИПА ДОРОГИ В ГЛАВНОМ МЕНЮ
    // =========================================================================
    function ensureValidRoadSelection() {
      const isMapOwned = playerState.ownedMaps.includes(playerState.selectedMapId);
      if (!isMapOwned) {
        playerState.roadDirection = 'oneway';
        return;
      }
    }

    function renderRoadModeUI(activeMap) {
      const isMapOwned = playerState.ownedMaps.includes(activeMap.id);
      const btnOneWay = document.getElementById('btn-road-oneway');
      const btnTwoWay = document.getElementById('btn-road-twoway');
      const descEl = document.getElementById('road-mode-desc');

      const oneWaySelected = playerState.roadDirection === 'oneway';
      btnOneWay.className = `px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
        oneWaySelected && isMapOwned
          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-[0_0_14px_rgba(16,185,129,0.28)]'
          : 'bg-slate-900/75 border-slate-700 text-slate-300 hover:border-slate-500'
      }`;
      btnOneWay.textContent = isMapOwned ? 'Односторонняя (Открыта)' : 'Односторонняя (Бесплатно с картой)';

      const twoWaySelected = playerState.roadDirection === 'twoway' && isMapOwned;
      btnTwoWay.className = `px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
        twoWaySelected
          ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow-[0_0_14px_rgba(245,158,11,0.28)]'
          : 'bg-slate-900/75 border-slate-700 text-amber-300 hover:border-amber-400/60'
      }`;
      btnTwoWay.textContent = 'Двухсторонняя (+0.5x 🪙)';

      if (!isMapOwned) {
        descEl.textContent = `Сначала купите карту «${activeMap.name}» — односторонняя откроется бесплатно`;
      } else if (playerState.roadDirection === 'twoway') {
        descEl.textContent = 'Четыре полосы: две в каждом направлении · бонус +0.5x к монетам';
      } else {
        descEl.textContent = 'Все полосы в одном направлении — спокойный попутный поток';
      }

      document.getElementById('selected-map-bonus').textContent = `Итоговый множитель монет: x${getTotalCoinMultiplier().toFixed(1)}`;
    }

    function renderMapCards() {
      ensureValidRoadSelection();
      const container = document.getElementById('map-cards-container');
      container.innerHTML = '';
      const activeMap = MAPS_DATA.find((m) => m.id === playerState.selectedMapId) || MAPS_DATA[0];
      document.getElementById('selected-map-bonus').textContent = `Итоговый множитель монет: x${getTotalCoinMultiplier().toFixed(1)}`;

      MAPS_DATA.forEach((mapItem) => {
        const isSelected = mapItem.id === playerState.selectedMapId;
        const isOwned = playerState.ownedMaps.includes(mapItem.id);
        const card = document.createElement('button');
        card.className = `text-left p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
          isSelected
            ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.3)]'
            : 'bg-slate-900/65 border-slate-700/70 hover:border-slate-500'
        }`;
        const statusText = isOwned
          ? 'Открыта'
          : mapItem.price === 0
            ? 'Бесплатно'
            : `${mapItem.price} 🪙`;

        card.innerHTML = `
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="font-display font-bold text-sm text-white">${mapItem.name}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isOwned
                ? (isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40')
                : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
            }">${statusText}</span>
          </div>
          <p class="text-xs text-slate-300/90 leading-snug mb-2">${mapItem.subtitle}</p>
          <div class="flex items-center justify-between pt-1.5 border-t border-slate-700/50 text-[11px]">
            <span class="text-slate-400">Доход монет:</span>
            <span class="font-display font-bold text-amber-300">x${mapItem.bonusMult.toFixed(1)} 🪙</span>
          </div>
        `;
        card.addEventListener('click', () => {
          sound.init();
          sound.playClick();
          if (playerState.ownedMaps.includes(mapItem.id)) {
            playerState.selectedMapId = mapItem.id;
            ensureValidRoadSelection();
            saveProgress();
            applyMapTheme(mapItem.id);
            rebuildLaneMarkings();
            renderMapCards();
          } else if (playerState.coins >= mapItem.price) {
            playerState.coins -= mapItem.price;
            playerState.ownedMaps.push(mapItem.id);
            playerState.selectedMapId = mapItem.id;
            playerState.roadDirection = 'twoway';
            saveProgress();
            updateTopStatsUI();
            applyMapTheme(mapItem.id);
            rebuildLaneMarkings();
            renderMapCards();
            sound.playCoin();
            showToast(`🗺️ Карта «${mapItem.name}» открыта! Можно выбрать одностороннее или двухстороннее движение.`);
          } else {
            showToast(`Недостаточно монет для карты! Нужно ещё ${mapItem.price - playerState.coins} 🪙`);
          }
        });
        container.appendChild(card);
      });

      renderRoadModeUI(activeMap);
    }

    document.getElementById('btn-road-oneway').addEventListener('click', () => {
      sound.init();
      sound.playClick();
      const activeMap = MAPS_DATA.find((m) => m.id === playerState.selectedMapId) || MAPS_DATA[0];
      if (!playerState.ownedMaps.includes(activeMap.id)) {
        showToast(`Сначала откройте карту «${activeMap.name}»`);
        return;
      }
      playerState.roadDirection = 'oneway';
      saveProgress();
      rebuildLaneMarkings();
      renderRoadModeUI(activeMap);
      showToast('Выбрана односторонняя дорога');
    });

    document.getElementById('btn-road-twoway').addEventListener('click', () => {
      sound.init();
      sound.playClick();
      const activeMap = MAPS_DATA.find((m) => m.id === playerState.selectedMapId) || MAPS_DATA[0];
      if (!playerState.ownedMaps.includes(activeMap.id)) {
        showToast(`Сначала откройте карту «${activeMap.name}»`);
        return;
      }
      playerState.roadDirection = 'twoway';
      saveProgress();
      rebuildLaneMarkings();
      renderRoadModeUI(activeMap);
      showToast(`Включено встречное движение (множитель x${getTotalCoinMultiplier().toFixed(1)})`);
    });

    document.getElementById('btn-garage-race').addEventListener('click', () => {
      const carCfg = CARS_DATA.find((c) => c.id === showroomPreviewCarId) || CARS_DATA[0];
      if (!playerState.ownedCars.includes(carCfg.id)) return;
      sound.init();
      sound.playClick();
      playerState.selectedCarId = carCfg.id;
      saveProgress();
      rebuildPlayerCar();
      updateTopStatsUI();
      startNewRace(false);
    });

    let isDraggingShowroom = false;
    let prevPointer = { x: 0, y: 0 };
    let showroomYaw = 0.55;
    let showroomPitch = 0.22;

    // =========================================================================
    // ВРАЩЕНИЕ КАМЕРЫ В 3D АВТОСАЛОНЕ МЫШЬЮ И КАСАНИЯМИ
    // =========================================================================
    canvas.addEventListener('mousedown', (e) => {
      if (gameMode !== 'garage') return;
      isDraggingShowroom = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mouseup', () => {
      isDraggingShowroom = false;
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDraggingShowroom || gameMode !== 'garage') return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      showroomYaw -= dx * 0.012;
      showroomPitch = Math.max(0.05, Math.min(0.65, showroomPitch + dy * 0.008));
      prevPointer = { x: e.clientX, y: e.clientY };
    });

    canvas.addEventListener('touchstart', (e) => {
      if (gameMode === 'garage' && e.touches.length === 1) {
        isDraggingShowroom = true;
        prevPointer = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });
    canvas.addEventListener('touchend', () => {
      isDraggingShowroom = false;
    });
    canvas.addEventListener('touchmove', (e) => {
      if (gameMode === 'garage' && isDraggingShowroom && e.touches.length === 1) {
        const dx = e.touches[0].clientX - prevPointer.x;
        const dy = e.touches[0].clientY - prevPointer.y;
        showroomYaw -= dx * 0.014;
        showroomPitch = Math.max(0.05, Math.min(0.65, showroomPitch + dy * 0.008));
        prevPointer = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    // =========================================================================
    // ЛОГИКА ОКНА НАСТРОЕК
    // =========================================================================
    function syncSettingsUI() {
      document.querySelectorAll('.quality-btn').forEach((btn) => {
        const active = btn.dataset.quality === playerState.settings.quality;
        btn.className = `quality-btn py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer ${
          active ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900/80 border-slate-700 text-slate-400'
        }`;
      });
      document.querySelectorAll('.cam-btn').forEach((btn) => {
        const active = btn.dataset.cam === playerState.settings.cameraMode;
        btn.className = `cam-btn py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer ${
          active ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900/80 border-slate-700 text-slate-400'
        }`;
      });
      document.getElementById('slider-sensitivity').value = playerState.settings.sensitivity;
      document.getElementById('sens-value').textContent = `${Number(playerState.settings.sensitivity).toFixed(1)}x`;
      document.getElementById('slider-volume').value = playerState.settings.volume;
      document.getElementById('vol-value').textContent = `${playerState.settings.volume}%`;

      const fovBtn = document.getElementById('btn-toggle-fov');
      fovBtn.textContent = playerState.settings.dynamicFov ? 'ВКЛ' : 'ВЫКЛ';
      fovBtn.className = playerState.settings.dynamicFov
        ? 'px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-xs font-bold cursor-pointer'
        : 'px-4 py-2 rounded-xl bg-slate-800 border border-slate-600 text-slate-400 text-xs font-bold cursor-pointer';

      document.getElementById('sound-icon').textContent = playerState.settings.soundEnabled ? '🔊' : '🔇';
      document.getElementById('sound-label').textContent = playerState.settings.soundEnabled ? 'Звук ВКЛ' : 'Звук ВЫКЛ';
    }

    document.querySelectorAll('.quality-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        playerState.settings.quality = btn.dataset.quality;
        applyGraphicsSettings();
        syncSettingsUI();
        saveProgress();
      });
    });

    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        playerState.settings.cameraMode = btn.dataset.cam;
        syncSettingsUI();
        saveProgress();
      });
    });

    document.getElementById('slider-sensitivity').addEventListener('input', (e) => {
      playerState.settings.sensitivity = parseFloat(e.target.value);
      syncSettingsUI();
      saveProgress();
    });

    document.getElementById('slider-volume').addEventListener('input', (e) => {
      playerState.settings.volume = parseInt(e.target.value, 10);
      sound.updateVolume();
      syncSettingsUI();
      saveProgress();
    });

    document.getElementById('btn-toggle-fov').addEventListener('click', () => {
      sound.playClick();
      playerState.settings.dynamicFov = !playerState.settings.dynamicFov;
      syncSettingsUI();
      saveProgress();
    });

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      sound.init();
      playerState.settings.soundEnabled = !playerState.settings.soundEnabled;
      sound.updateVolume();
      syncSettingsUI();
      saveProgress();
    });

    document.getElementById('btn-open-settings').addEventListener('click', () => {
      sound.init();
      sound.playClick();
      syncSettingsUI();
      elScreenSettings.classList.remove('hidden');
      elScreenSettings.classList.add('flex');
    });

    const closeSettings = () => {
      sound.playClick();
      elScreenSettings.classList.add('hidden');
      elScreenSettings.classList.remove('flex');
    };
    document.getElementById('btn-close-settings').addEventListener('click', closeSettings);
    document.getElementById('btn-save-settings').addEventListener('click', closeSettings);

    // =========================================================================
    // НАВИГАЦИЯ ПО КНОПКАМ И УПРАВЛЕНИЕ С КЛАВИАТУРЫ / СЕНСОРА
    // =========================================================================
    document.getElementById('btn-start-free-drive').addEventListener('click', () => {
      sound.init();
      sound.playClick();
      setMode('track-select');
    });
    document.getElementById('btn-track-select-back').addEventListener('click', () => {
      sound.playClick();
      setMode('menu');
    });
    document.getElementById('btn-confirm-track-drive').addEventListener('click', () => {
      startNewRace(false, true);
    });
    document.getElementById('btn-open-world-map').addEventListener('click', () => {
      sound.init();
      showToast('🌆 Открытый мир находится на разработке');
    });
    document.getElementById('btn-open-race-levels').addEventListener('click', () => {
      sound.playClick();
      if (!areRacesUnlocked()) {
        const completed = Math.min(MISSIONS_DATA.length, Math.max(0, playerState.missionIndex || 0));
        showToast(`Сначала выполни стартовые задания: ${completed}/${MISSIONS_DATA.length}`);
        return;
      }
      setMode('race-levels');
    });
    document.getElementById('btn-race-levels-back').addEventListener('click', () => {
      sound.playClick();
      setMode('menu');
    });
    document.querySelectorAll('.race-level-start').forEach((button) => {
      button.addEventListener('click', () => {
        if (!areRacesUnlocked()) {
          showToast(`Сначала выполни стартовые задания: ${playerState.missionIndex || 0}/${MISSIONS_DATA.length}`);
          return;
        }
        selectedRaceLevel = button.dataset.raceLevel;
        startNewRace(false);
      });
    });
    document.getElementById('btn-create-room').addEventListener('click', () => {
      const name = document.getElementById('multiplayer-name').value.trim().slice(0, 20) || 'Гонщик';
      connectToRoom({ type: 'create', name });
    });
    document.getElementById('btn-join-room').addEventListener('click', () => {
      const code = document.getElementById('multiplayer-room-code').value.trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(code)) {
        setMultiplayerStatus('Введи шестизначный код комнаты', true);
        return;
      }
      const name = document.getElementById('multiplayer-name').value.trim().slice(0, 20) || 'Гонщик';
      connectToRoom({ type: 'join', code, name });
    });
    document.getElementById('btn-leave-room').addEventListener('click', leaveMultiplayerRoom);
    document.getElementById('multiplayer-room-code').addEventListener('input', (event) => {
      event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    });
    document.getElementById('btn-online-start').addEventListener('click', () => {
      if (!multiplayerRoom || !multiplayerIsHost || !multiplayerSocket || multiplayerSocket.readyState !== WebSocket.OPEN) {
        setMultiplayerStatus('Сначала создай комнату и дождись друга', true);
        return;
      }
      multiplayerSocket.send(JSON.stringify({ type: 'start' }));
    });
    document.getElementById('btn-open-garage').addEventListener('click', () => {
      sound.init();
      sound.playClick();
      setMode('garage');
    });
    document.getElementById('btn-garage-back').addEventListener('click', () => {
      sound.playClick();
      setMode('menu');
    });

    document.getElementById('btn-hud-pause').addEventListener('click', openPauseModal);
    document.getElementById('btn-hud-cam').addEventListener('click', () => {
      playerState.settings.cameraMode = playerState.settings.cameraMode === 'chase' ? 'hood' : 'chase';
      saveProgress();
      showToast(playerState.settings.cameraMode === 'chase' ? 'Камера: От 3-го лица' : 'Камера: С капота');
    });

    document.getElementById('btn-modal-primary').addEventListener('click', () => {
      sound.playClick();
      if (gameMode === 'pause') {
        setMode('race');
      } else {
        startNewRace(false, isFreeDrive, isOpenWorldDrive);
      }
    });
    document.getElementById('btn-modal-garage').addEventListener('click', () => {
      sound.playClick();
      setMode('garage');
    });
    document.getElementById('btn-modal-menu').addEventListener('click', () => {
      sound.playClick();
      leaveMultiplayerRoom();
      setMode('menu');
    });

    // Клавиатура
    window.addEventListener('keydown', (e) => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyA', 'KeyD', 'KeyW', 'KeyS'].includes(e.code)) {
        try { sound.init(); } catch (_) {}
      }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') inputState.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') inputState.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') inputState.nitro = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') inputState.brake = true;
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        triggerJump();
      }
      if (e.code === 'KeyF' && !e.repeat) toggleFlightMode();
      if (e.code === 'Escape') {
        if (gameMode === 'race') openPauseModal();
        else if (gameMode === 'pause') setMode('race');
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') inputState.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') inputState.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') inputState.nitro = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') inputState.brake = false;
    });

    // Экранные сенсорные кнопки
    function bindHoldButton(elementId, keyName) {
      const btn = document.getElementById(elementId);
      const start = (e) => {
        e.preventDefault();
        sound.init();
        if (e.currentTarget.setPointerCapture && e.pointerId !== undefined) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        inputState[keyName] = true;
      };
      const end = (e) => {
        e.preventDefault();
        inputState[keyName] = false;
      };
      btn.addEventListener('pointerdown', start, { passive: false });
      btn.addEventListener('pointerup', end, { passive: false });
      btn.addEventListener('pointercancel', end, { passive: false });
      btn.addEventListener('lostpointercapture', end, { passive: false });
      btn.addEventListener('contextmenu', (e) => e.preventDefault(), { passive: false });
    }
    bindHoldButton('touch-left', 'left');
    bindHoldButton('touch-right', 'right');
    bindHoldButton('touch-gas', 'accelerate');
    bindHoldButton('touch-nitro', 'nitro');
    bindHoldButton('touch-brake', 'brake');

    const btnTouchFly = document.getElementById('touch-fly');
    btnTouchFly.addEventListener('click', (e) => {
      e.preventDefault();
      sound.init();
      toggleFlightMode();
    });

    const btnTouchJump = document.getElementById('touch-jump');
    btnTouchJump.addEventListener('click', (e) => {
      e.preventDefault();
      triggerJump();
    });

    // Свайпы влево/вправо по экрану в гонке
    let swipeStartX = null;
    canvas.addEventListener('touchstart', (e) => {
      if (gameMode === 'race' && e.touches.length === 1) {
        swipeStartX = e.touches[0].clientX;
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (gameMode === 'race' && swipeStartX !== null && e.touches.length === 1) {
        const diff = e.touches[0].clientX - swipeStartX;
        inputState.left = diff < -18;
        inputState.right = diff > 18;
      }
    }, { passive: true });
    canvas.addEventListener('touchend', () => {
      if (gameMode === 'race') {
        swipeStartX = null;
        inputState.left = false;
        inputState.right = false;
      }
    });

    // =========================================================================
    // АДАПТИВНОСТЬ ХОЛСТА ПРИ ИЗМЕНЕНИИ ОКНА
    // =========================================================================
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateOrientationHint();
    });

    // =========================================================================
    // УПРАВЛЕНИЕ АВТОМОБИЛЕМ (ПОЛНОСТЬЮ ОБНОВЛЁННАЯ ЧИСТАЯ СИСТЕМА ДВИЖЕНИЯ)
    // =========================================================================
    function applyVehicleDrivePhysics(dt, carCfg) {
      const targetAlt = carCfg.canFly && isFlying ? 2.75 : 0;
      flightAltitude += (targetAlt - flightAltitude) * Math.min(1, dt * 6.5);

      if (!isFlying && (jumpHeight > 0 || jumpVelocityY !== 0)) {
        jumpHeight += jumpVelocityY * dt;
        jumpVelocityY -= 34 * dt;
        if (jumpHeight <= 0) {
          jumpHeight = 0;
          jumpVelocityY = 0;
        }
      } else if (isFlying) {
        jumpHeight = 0;
        jumpVelocityY = 0;
      }

      const hasThrottle = !requiresTouchThrottle() || inputState.accelerate;
      const canNitro = hasThrottle && inputState.nitro && nitroFuel > 1 && !inputState.brake;
      if (canNitro) {
        nitroFuel = Math.max(0, nitroFuel - 32 * dt);
      } else {
        nitroFuel = Math.min(100, nitroFuel + 11 * dt);
      }

      const onOpenRoad = !isOpenWorldDrive || isOnOpenRoad(playerBody.position.x, playerBody.position.z);
      const cruiseSpeed = carCfg.topSpeed + Math.min(45, distanceMeters * 0.008);
      let targetSpeed = hasThrottle ? (canNitro ? cruiseSpeed + carCfg.nitroPower : cruiseSpeed) : 0;
      if (isOpenWorldDrive && !onOpenRoad) targetSpeed = Math.min(targetSpeed, 65);
      if (inputState.brake) {
        targetSpeed = 0;
      }

      const accelRate = inputState.brake
        ? 195
        : canNitro
          ? 70 + carCfg.accel * 0.65
          : 26 + carCfg.accel * 0.42;

      if (forwardSpeed < targetSpeed) {
        forwardSpeed = Math.min(targetSpeed, forwardSpeed + accelRate * dt);
      } else if (forwardSpeed > targetSpeed) {
        forwardSpeed = Math.max(targetSpeed, forwardSpeed - accelRate * dt);
      }

      const steerDir = (inputState.right ? 1 : 0) - (inputState.left ? 1 : 0);
      const speedFactor = Math.min(1, 0.35 + (forwardSpeed / Math.max(120, carCfg.topSpeed)) * 0.65);
      const maxLateralSpeed = (carCfg.steerSpeed || 14.0) * playerState.settings.sensitivity * speedFactor;
      if (isOpenWorldDrive) {
        const speedRatio = Math.min(1, forwardSpeed / Math.max(120, carCfg.topSpeed));
        const turnRate = (carCfg.steerSpeed / 13.5) * (1.2 + (1 - speedRatio) * 0.7);
        openWorldYaw -= steerDir * turnRate * playerState.settings.sensitivity * dt;
        const forwardMetersPerSecond = forwardSpeed / 3.6;
        playerBody.velocity.x = -Math.sin(openWorldYaw) * forwardMetersPerSecond;
        playerBody.velocity.z = -Math.cos(openWorldYaw) * forwardMetersPerSecond;
      } else {
        const targetVx = steerDir * maxLateralSpeed;
        const steerSmoothing = Math.min(1, dt * (steerDir !== 0 ? 15 : 18));
        playerBody.velocity.x += (targetVx - playerBody.velocity.x) * steerSmoothing;
        playerBody.velocity.z = 0;
      }
      playerBody.velocity.y = 0;

      playerBody.position.y = 0.5 + flightAltitude + jumpHeight;

      world.step(1 / 60, dt, 3);

      if (isOpenWorldDrive) {
        if (!isOnOpenRoad(playerBody.position.x, playerBody.position.z)) {
          forwardSpeed = Math.min(forwardSpeed, 65);
        }
      } else {
        playerBody.position.z = 0;
        const maxRoadX = ROAD_HALF_WIDTH - 1.05;
        if (playerBody.position.x < -maxRoadX) {
          playerBody.position.x = -maxRoadX;
          playerBody.velocity.x = Math.max(0, playerBody.velocity.x);
        } else if (playerBody.position.x > maxRoadX) {
          playerBody.position.x = maxRoadX;
          playerBody.velocity.x = Math.min(0, playerBody.velocity.x);
        }
      }

      if (playerCarObj) {
        const hoverBob = carCfg.canFly && flightAltitude > 0.2 ? Math.sin(performance.now() * 0.006) * 0.08 : 0;
        const totalAlt = flightAltitude + jumpHeight;
        playerCarObj.mesh.position.set(
          isOpenWorldDrive ? playerBody.position.x : trackCenterX(distanceMeters) + playerBody.position.x,
          totalAlt + hoverBob,
          isOpenWorldDrive ? playerBody.position.z : 0
        );

        const latRatio = maxLateralSpeed > 0 ? playerBody.velocity.x / maxLateralSpeed : 0;
        const targetYaw = isOpenWorldDrive
          ? openWorldYaw
          : -trackAngle(distanceMeters) - latRatio * 0.22;
        const targetRoll = isOpenWorldDrive ? -steerDir * 0.1 : -latRatio * 0.13;
        const jumpPitch = !isFlying && totalAlt > 0.05 ? Math.max(-0.22, Math.min(0.28, jumpVelocityY * 0.02)) : 0;
        const targetPitch = inputState.brake && forwardSpeed > 5 ? -0.055 : canNitro ? 0.032 : (totalAlt > 0.1 ? jumpPitch : 0);

        playerCarObj.mesh.rotation.y += (targetYaw - playerCarObj.mesh.rotation.y) * Math.min(1, dt * 14);
        playerCarObj.mesh.rotation.z += (targetRoll - playerCarObj.mesh.rotation.z) * Math.min(1, dt * 14);
        playerCarObj.mesh.rotation.x += (targetPitch - playerCarObj.mesh.rotation.x) * Math.min(1, dt * 12);
        playerCarObj.nitroFlames.forEach((flame, idx) => {
          const activeFlame = canNitro || (carCfg.canFly && isFlying);
          if (activeFlame) {
            flame.visible = true;
            const t = performance.now() * 0.025 + idx * 1.7;
            const pulse = 0.85 + Math.sin(t) * 0.25 + (Math.random() - 0.5) * 0.25;
            const lengthScale = (canNitro ? 1.25 : 0.85) * pulse;
            flame.scale.set(0.85 + Math.sin(t * 1.3) * 0.15, Math.max(0.45, lengthScale), 0.85 + Math.cos(t * 1.3) * 0.15);
            if (flame.material) {
              flame.material.opacity = Math.min(1, Math.max(0.6, 0.82 + Math.sin(t * 1.6) * 0.16));
            }
          } else {
            flame.visible = false;
            flame.scale.set(0.001, 0.001, 0.001);
          }
        });
      }

      return { canNitro };
    }

    // =========================================================================
    // ГЛАВНЫЙ ЦИКЛ АНИМАЦИИ И ФИЗИКИ
    // =========================================================================
    let lastTimestamp = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (gameMode === 'menu') {
        // В главном меню показывается статичная тематическая иллюстрация выбранной карты без движения 3D-машины
      } else if (gameMode === 'garage') {
        if (!isDraggingShowroom) {
          showroomYaw += 0.45 * dt;
        }
        if (playerCarObj) {
          playerCarObj.mesh.position.set(0, 0, 0);
          playerCarObj.mesh.rotation.set(0, showroomYaw, 0);
          playerCarObj.wheels.forEach((wPivot) => {
            const wheelMesh = wPivot.children[0] || wPivot;
            wPivot.rotation.z = 0;
            wheelMesh.rotation.x -= 2.5 * dt;
          });
        }
        const compactShowroom = window.innerWidth < 640;
        const compactWidth = Math.max(320, Math.min(window.innerWidth, 390));
        const camRadius = compactShowroom ? 8.8 * (390 / compactWidth) : 5.2;
        const camY = (compactShowroom ? 1.05 : 1.2) + showroomPitch * (compactShowroom ? 2.8 : 3.2);
        const horizDist = Math.cos(showroomPitch) * camRadius;
        const compactVerticalShift = Math.min(1.3, Math.max(0, (820 - window.innerHeight) * 0.012));
        camera.fov += (55 - camera.fov) * 6 * dt;
        camera.updateProjectionMatrix();
        camera.position.set(0, camY, horizDist);
        camera.lookAt(0, compactShowroom ? -0.15 - compactVerticalShift : 0.2, 0);
      } else if (gameMode === 'race') {
        const cfg = CARS_DATA.find((c) => c.id === playerState.selectedCarId) || CARS_DATA[0];

        const { canNitro } = applyVehicleDrivePhysics(dt, cfg);

        if (isOpenWorldDrive && (
          Math.abs(playerBody.position.x) > CITY_WORLD_LIMIT ||
          Math.abs(playerBody.position.z) > CITY_WORLD_LIMIT ||
          isInsideCityBuilding(playerBody.position.x, playerBody.position.z)
        )) {
          endRaceByCrash('зданием или границей города');
          return;
        }

        const metersPerSec = forwardSpeed / 3.6;
        distanceMeters += metersPerSec * dt;
        if (forwardSpeed >= 250) {
          highSpeedMeters += metersPerSec * dt;
        }
        runCoins = Math.floor(distanceMeters / 50);
        const px = playerBody.position.x;
        updateBotRacers(dt, px);
        updateRemoteRacers(dt);
        sendMultiplayerState(dt);
        if (playerCarObj) {
          if (isOpenWorldDrive) {
            playerCarObj.mesh.position.set(playerBody.position.x, flightAltitude + jumpHeight, playerBody.position.z);
            playerCarObj.mesh.rotation.y = openWorldYaw;
          } else {
            playerCarObj.mesh.position.x = trackCenterX(distanceMeters) + px;
            playerCarObj.mesh.rotation.y = -trackAngle(distanceMeters) - playerBody.velocity.x * 0.008;
          }
        }
        if (!isFreeDrive && distanceMeters >= RACE_DISTANCE) {
          distanceMeters = RACE_DISTANCE;
          runCoins = Math.floor(distanceMeters / 50);
          document.getElementById('hud-distance').textContent = `${Math.floor(distanceMeters)} м`;
          document.getElementById('hud-coins').textContent = Math.round((runCoins + bonusRunCoins) * getTotalCoinMultiplier());
          updateMissionUI(true);
          updateRacePositionsUI();
          finishRaceAtDistance();
          return;
        }

        if (nearMissComboTimer > 0) {
          nearMissComboTimer -= dt;
          if (nearMissComboTimer <= 0) nearMissCombo = 0;
        }
        vehicleContactCooldown = Math.max(0, vehicleContactCooldown - dt);

        if (playerCarObj) {
          const airBlend = cfg.canFly ? Math.min(1, Math.max(0, (flightAltitude + jumpHeight) / 2.2)) : 0;
          playerCarObj.wheels.forEach((wPivot) => {
            const side = wPivot.userData.side || 1;
            const wheelMesh = wPivot.children[0] || wPivot;
            if (cfg.canFly) {
              // На земле колёса вертикальные и крутятся, при взлёте поворачиваются горизонтально
              wPivot.rotation.z = side * (Math.PI / 2) * airBlend;
              if (airBlend < 0.35) {
                wheelMesh.rotation.x -= metersPerSec * 1.1 * (1 - airBlend * 2.5) * dt;
              }
            } else {
              wPivot.rotation.z = 0;
              wheelMesh.rotation.x -= metersPerSec * 1.1 * dt;
            }
          });
        }

        const scrollDelta = metersPerSec * dt;
        if (!isOpenWorldDrive) {
          // Движение дороги и декора навстречу игроку на гоночных трассах
          roadTexture.offset.y -= scrollDelta * 0.078;
          for (const s of laneStripes) {
            s.position.z += scrollDelta;
            if (s.position.z > 22) s.position.z -= 270;
          }
          for (const obj of sceneryObjects) {
            obj.position.z += scrollDelta;
            if (obj.position.z > 25) obj.position.z -= 260;
            const progress = distanceMeters - obj.position.z;
            obj.position.x = trackCenterX(progress) + obj.userData.trackOffsetX;
            obj.rotation.y = -trackAngle(progress);
          }
          updateCurvedTrack(distanceMeters);
          const finishRelativeZ = distanceMeters - RACE_DISTANCE;
          finishGate.position.set(trackCenterX(RACE_DISTANCE), 0, finishRelativeZ);
          finishGate.rotation.y = -trackAngle(RACE_DISTANCE);
          finishGate.visible = finishRelativeZ > -ROAD_BACK && finishRelativeZ < ROAD_FRONT;
          if (auroraRibbons[0].visible) {
            auroraRibbons.forEach((r, idx) => {
              r.position.x = Math.sin(now * 0.001 + idx * 1.7) * 18;
              r.position.y = r.userData.baseY + Math.sin(now * 0.0007 + idx * 1.4) * 1.4;
              r.material.opacity = 0.18 - idx * 0.025 + Math.sin(now * 0.0008 + idx) * 0.04;
            });
          }
          if (snowParticles.visible) {
            const posAttr = snowParticles.geometry.attributes.position;
            for (let i = 0; i < snowCount; i++) {
              posAttr.array[i * 3 + 1] -= 4.5 * dt;
              posAttr.array[i * 3 + 2] += scrollDelta * 0.85;
              if (posAttr.array[i * 3 + 1] < 0) posAttr.array[i * 3 + 1] = 22;
              if (posAttr.array[i * 3 + 2] > 18) posAttr.array[i * 3 + 2] -= 200;
            }
            posAttr.needsUpdate = true;
          }

          if (distanceMeters >= nextTrafficPhaseDist) {
            const densityRoll = Math.random();
            trafficDensityPhase = densityRoll < 0.12
              ? 'jam'
              : densityRoll < 0.78
                ? 'dense'
                : densityRoll < 0.94
                  ? 'sparse'
                  : 'empty';
            nextTrafficPhaseDist = distanceMeters + 500 + Math.random() * 500;
          }

          const trafficMax = trafficDensityPhase === 'jam'
            ? 24
            : trafficDensityPhase === 'dense'
              ? 18
              : trafficDensityPhase === 'sparse'
                ? 8
                : 2;
          const trafficInterval = trafficDensityPhase === 'jam'
            ? 38 + Math.random() * 28
            : trafficDensityPhase === 'dense'
              ? 72 + Math.random() * 42
              : trafficDensityPhase === 'sparse'
                ? 170 + Math.random() * 90
                : 520 + Math.random() * 260;

          if (trafficDensityPhase !== 'empty' && distanceMeters >= nextTrafficSpawnDist && trafficList.length < trafficMax) {
            spawnTrafficCar(-225);
            nextTrafficSpawnDist = distanceMeters + trafficInterval;
          }

          if (distanceMeters >= nextAerialSpawnDist && aerialHazardsList.length < 3) {
            spawnAerialHazard(-225);
            nextAerialSpawnDist = distanceMeters + 650 + Math.random() * 300;
          }
        } else if (isOpenWorldDrive && trafficList.length < 16 && now >= nextOpenTrafficSpawnTime) {
          spawnOpenWorldTraffic();
          nextOpenTrafficSpawnTime = now + 180;
        }

        // Обновление и проверка столкновений с трафиком
        const pHalfW = 0.78;
        const pHalfL = 1.82;
        const currentAlt = flightAltitude + jumpHeight;

        for (let i = trafficList.length - 1; i >= 0; i--) {
          const t = trafficList[i];
          if (isOpenWorldDrive && t.openWorld) {
            t.mesh.position.x += t.vx * dt;
            t.mesh.position.z += t.vz * dt;
            t.mesh.rotation.y = t.heading;
            t.wheels.forEach((wheelPivot) => {
              const wheelMesh = wheelPivot.children[0] || wheelPivot;
              wheelMesh.rotation.x -= Math.abs(t.forwardSpeed) * dt;
            });

            const dx = t.mesh.position.x - playerBody.position.x;
            const dz = t.mesh.position.z - playerBody.position.z;
            const sinYaw = Math.sin(openWorldYaw);
            const cosYaw = Math.cos(openWorldYaw);
            const longitudinalGap = -dx * sinYaw - dz * cosYaw;
            const lateralGap = dx * cosYaw - dz * sinYaw;
            if (
              currentAlt < 1.35 &&
              Math.abs(longitudinalGap) < (t.halfL + pHalfL) &&
              Math.abs(lateralGap) < (t.halfW + pHalfW)
            ) {
              endRaceByCrash('другой машиной');
              return;
            }

            if (
              !t.nearMissed &&
              t.previousAlong > 0 &&
              longitudinalGap <= 0 &&
              Math.abs(lateralGap) >= (t.halfW + pHalfW) &&
              Math.abs(lateralGap) < 3.2 &&
              forwardSpeed > 130
            ) {
              t.nearMissed = true;
              nearMissCount += 1;
              nearMissCombo += 1;
              nearMissComboTimer = 2.2;
              const comboBonus = 1 * Math.min(2, nearMissCombo);
              bonusRunCoins += comboBonus;
              nitroFuel = Math.min(100, nitroFuel + 5);
              sound.playCoin();
              showToast(`🔥 Обгон впритирку x${nearMissCombo}! +${comboBonus} 🪙`);
            }
            t.previousAlong = longitudinalGap;

            if (
              Math.abs(t.mesh.position.x - playerBody.position.x) > CITY_WORLD_LIMIT + 20 ||
              Math.abs(t.mesh.position.z - playerBody.position.z) > CITY_WORLD_LIMIT + 20
            ) {
              scene.remove(t.mesh);
              disposeCarMesh(t.mesh);
              trafficList.splice(i, 1);
            }
            continue;
          }

          t.mesh.position.z += (scrollDelta - t.forwardSpeed * dt);
          const progress = distanceMeters - t.mesh.position.z;
          t.mesh.position.x = trackCenterX(progress) + t.laneX;
          t.mesh.rotation.y = -trackAngle(progress) + (t.isOncoming ? Math.PI : 0);
          t.wheels.forEach((wheelPivot) => {
            const wheelMesh = wheelPivot.children[0] || wheelPivot;
            wheelMesh.rotation.x += t.forwardSpeed * 0.08 * dt;
          });

          const dx = Math.abs(t.laneX - px);
          const dz = Math.abs(t.mesh.position.z - 0);
          const isHighEnough = currentAlt > 1.35;
          if (!isHighEnough && dx < (t.halfW + pHalfW) && dz < (t.halfL + pHalfL)) {
            if (isFreeDrive) {
              endRaceByCrash('другой машиной');
              return;
            }
            if (vehicleContactCooldown === 0) handleVehicleContact(t.laneX);
            continue;
          }

          // Бонус за близкий обгон впритирку (Near Miss)
          if (!t.nearMissed && !isHighEnough && t.mesh.position.z > 2.2 && forwardSpeed > 130) {
            t.nearMissed = true;
            if (dx < 2.15) {
              nearMissCount += 1;
              nearMissCombo += 1;
              nearMissComboTimer = 2.2;
              const comboBonus = 1 * Math.min(2, nearMissCombo);
              bonusRunCoins += comboBonus;
              nitroFuel = Math.min(100, nitroFuel + 5);
              sound.playCoin();
              showToast(`🔥 Обгон впритирку x${nearMissCombo}! +${comboBonus} 🪙`);
            }
          }

          if (t.mesh.position.z > 24 || t.mesh.position.z < -260) {
            scene.remove(t.mesh);
            disposeCarMesh(t.mesh);
            trafficList.splice(i, 1);
          }
        }

        // Обновление и проверка столкновений с воздушными препятствиями (летающими машинами и боковыми светофорами)
        for (let i = aerialHazardsList.length - 1; i >= 0; i--) {
          const a = aerialHazardsList[i];
          a.mesh.position.z += (scrollDelta - a.speed * dt);
          const progress = distanceMeters - a.mesh.position.z;
          a.mesh.position.x = trackCenterX(progress) + (a.laneX || 0);
          a.mesh.rotation.y = -trackAngle(progress) + (a.isOncoming ? Math.PI : 0);
          if (a.type === 'drone' && typeof a.baseY === 'number') {
            a.mesh.position.y = a.baseY + Math.sin(now * 0.0045 + (a.phase || 0)) * 0.12;
          }

          const dz = Math.abs(a.mesh.position.z - 0);
          let hitX = false;
          if (a.type === 'side_gantry') {
            // Столкновение только если машина задевает левую или правую консоль, центр дороги (|px| <= gapHalfWidth - pHalfW) свободен
            hitX = (Math.abs(px) + pHalfW) > a.gapHalfWidth;
          } else {
            hitX = Math.abs(a.laneX - px) < (a.halfW + pHalfW);
          }
          const hitY = (currentAlt + 0.55) > a.minY && currentAlt < a.maxY;

          if (hitX && hitY && dz < (a.halfL + pHalfL)) {
            endRaceByCrash('препятствием');
            return;
          }

          if (a.mesh.position.z > 24 || a.mesh.position.z < -260) {
            scene.remove(a.mesh);
            aerialHazardsList.splice(i, 1);
          }
        }

        for (const bot of botRacers) {
          const longitudinalGap = Math.abs(distanceMeters - bot.progress);
          const lateralGap = Math.abs(px - bot.laneX);
          if (currentAlt < 1.35 && longitudinalGap < 3.8 && lateralGap < 1.65) {
            if (isFreeDrive) {
              endRaceByCrash('соперником');
              return;
            }
            if (vehicleContactCooldown === 0) handleVehicleContact(bot.laneX);
            break;
          }
        }

        // Позиционирование камеры (от 3-го лица или с капота)
        const targetFov = playerState.settings.dynamicFov ? (canNitro ? 74 : 62) : 62;
        camera.fov += (targetFov - camera.fov) * 6 * dt;
        camera.updateProjectionMatrix();

        const worldPlayerX = isOpenWorldDrive ? playerBody.position.x : trackCenterX(distanceMeters) + px;
        if (isOpenWorldDrive) {
          const sinYaw = Math.sin(openWorldYaw);
          const cosYaw = Math.cos(openWorldYaw);
          if (playerState.settings.cameraMode === 'hood') {
            camera.position.set(worldPlayerX - sinYaw * 0.35, 1.18 + currentAlt, playerBody.position.z - cosYaw * 0.35);
            camera.lookAt(worldPlayerX - sinYaw * 25, 1.05 + currentAlt, playerBody.position.z - cosYaw * 25);
          } else {
            camera.position.set(worldPlayerX + sinYaw * 5.4, 2.75 + currentAlt * 0.85, playerBody.position.z + cosYaw * 5.4);
            camera.lookAt(worldPlayerX - sinYaw * 14, 0.9 + currentAlt * 0.85, playerBody.position.z - cosYaw * 14);
          }
        } else if (playerState.settings.cameraMode === 'hood') {
          camera.position.set(worldPlayerX * 0.98, 1.18 + currentAlt, -0.35);
          camera.lookAt(trackCenterX(distanceMeters + 25) + px * 0.9, 1.05 + currentAlt, -25);
        } else {
          camera.position.set(worldPlayerX * 0.72, 2.75 + currentAlt * 0.85, 5.4);
          camera.lookAt(trackCenterX(distanceMeters + 14) + px * 0.5, 0.9 + currentAlt * 0.85, -14);
        }

        // Звук двигателя и обновление HUD
        const totalMult = getTotalCoinMultiplier();
        const liveDisplayCoins = Math.round((runCoins + bonusRunCoins) * totalMult);
        sound.setEngineState(true, Math.min(1, forwardSpeed / 360), canNitro);
        document.getElementById('hud-speed').textContent = Math.round(forwardSpeed);
        document.getElementById('hud-distance').textContent = `${Math.floor(distanceMeters)} м`;
        document.getElementById('hud-coins').textContent = liveDisplayCoins;
        const nearMissEl = document.getElementById('hud-near-miss');
        if (nearMissEl) nearMissEl.textContent = nearMissCount;
        document.getElementById('hud-nitro-text').textContent = `${Math.round(nitroFuel)}%`;
        document.getElementById('hud-nitro-bar').style.width = `${nitroFuel}%`;
        updateMissionUI(true);
        updateRacePositionsUI();
      }

      renderer.render(scene, camera);
    }

    // Старт после полной загрузки окна
    window.onload = function () {
      updateTopStatsUI();
      renderMapCards();
      syncSettingsUI();
      setMode('menu');
      animate(performance.now());
    };
