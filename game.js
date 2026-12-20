const ADVENTURER_RANKS = [
  { name: 'Bronz', cost: 0, quests: 0 },
  { name: 'Ezüst', cost: 100, quests: 1 },
  { name: 'Arany', cost: 220, quests: 2 },
  { name: 'Platina', cost: 400, quests: 3 }
];

const REGIONS = [
  {
    id: 'everburg',
    type: 'town',
    name: 'Everburg',
    tag: 'Város',
    description: 'Küldetések felvétele és leadása, pihenés és felszerelés.',
    background: 'linear-gradient(135deg, #3b2d1f, #1d181e)'
  },
  {
    id: 'needle-forest',
    type: 'wild',
    name: 'Tűlevelű erdő',
    tag: 'Könnyű',
    description: 'Sűrű fenyves, ahol farkasfalkák vadásznak.',
    background: "url('images/needle-forest.png')",
    goldPerBattle: 15,
    dropChance: 0.65,
    encounters: [
      [
        {
          name: 'Vérszomjas farkas',
          tag: 'Vadállat',
          avatar: '🐺',
          portrait: 'images/Wolf.png',
          maxHp: 95,
          atk: 9,
          atkInterval: 1.8,
          castTime: 1.2,
          castName: 'Ugrás'
        }
      ],
      [
        {
          name: 'Farkas felderítő',
          tag: 'Vadállat',
          avatar: '🐺',
          portrait: 'images/Wolf.png',
          maxHp: 68,
          atk: 7,
          atkInterval: 1.75,
          castTime: 1.1,
          castName: 'Harapás'
        },
        {
          name: 'Vérszomjas farkas',
          tag: 'Vadállat',
          avatar: '🐺',
          portrait: 'images/Wolf.png',
          maxHp: 82,
          atk: 8,
          atkInterval: 1.85,
          castTime: 1.25,
          castName: 'Ugrás'
        }
      ]
    ]
  },
  {
    id: 'red-pass',
    type: 'wild',
    name: 'Vörös hágó',
    tag: 'Közepes',
    description: 'Útonállók és zsoldosok lesnek a sziklák mögött.',
    background: 'linear-gradient(135deg, #5c1f24, #1b141a)',
    goldPerBattle: 25,
    dropChance: 0.85,
    encounters: [
      [
        {
          name: 'Hágó-rablóvezér',
          tag: 'Bűnöző',
          avatar: '🗡️',
          maxHp: 110,
          atk: 11,
          atkInterval: 1.65,
          castTime: 1.35,
          castName: 'Végzetes döfés'
        },
        {
          name: 'Zsoldos íjász',
          tag: 'Bűnöző',
          avatar: '🏹',
          maxHp: 80,
          atk: 9,
          atkInterval: 1.85,
          castTime: 1.25,
          castName: 'Sortűz'
        }
      ]
    ]
  },
  {
    id: 'ash-ruins',
    type: 'wild',
    name: 'Hamvak romjai',
    tag: 'Nehéz',
    description: 'Ősi őrzők és rémálmok a pernye alatt.',
    background: 'linear-gradient(135deg, #2d1b38, #120f16)',
    goldPerBattle: 40,
    dropChance: 1.0,
    encounters: [
      [
        {
          name: 'Hamvak őre',
          tag: 'Boss',
          avatar: '💀',
          maxHp: 195,
          atk: 16,
          atkInterval: 1.5,
          castTime: 1.5,
          castName: 'Hamuhullám'
        }
      ]
    ]
  }
];

const QUEST_TEMPLATES = [
  {
    id: 'hunt-wolves',
    title: 'Farkasirtás',
    description: 'Ölj meg 5 farkast a Tűlevelű erdőben.',
    type: 'kill',
    targetMatch: 'farkas',
    required: 5,
    rewardGold: 80
  },
  {
    id: 'elena-necklace',
    title: 'Elena nyaklánca',
    description: 'Találd meg Elena nyakláncát (portyák során eshet).',
    type: 'item',
    itemId: 'elena-necklace',
    itemName: 'Elena nyaklánca',
    required: 1,
    rewardGold: 120
  },
  {
    id: 'clear-pass',
    title: 'Hágótisztítás',
    description: 'Győzz le 4 ellenfelet a Vörös hágón vagy a Hamvak romjaiban.',
    type: 'kill_any',
    required: 4,
    rewardGold: 140
  }
];

const LOOT_POOL = [
  { id: 'rusty-dagger', name: 'Rozsdás tőr', slot: 'weapon', rarity: 'common', atk: 4, hp: 0, value: 12 },
  { id: 'crimson-blade', name: 'Vörös penge', slot: 'weapon', rarity: 'rare', atk: 9, hp: 0, value: 28 },
  { id: 'shadowfang', name: 'Árnyékfog', slot: 'weapon', rarity: 'epic', atk: 16, hp: 10, value: 55 },
  { id: 'leather-jerkin', name: 'Bőrzeke', slot: 'armor', rarity: 'common', atk: 0, hp: 20, value: 12 },
  { id: 'warden-coat', name: 'Őrző kabát', slot: 'armor', rarity: 'rare', atk: 0, hp: 45, value: 30 },
  { id: 'ash-mail', name: 'Hamupáncél', slot: 'armor', rarity: 'epic', atk: 5, hp: 80, value: 60 },
  { id: 'copper-ring', name: 'Rézgyűrű', slot: 'jewelry', rarity: 'common', atk: 2, hp: 10, value: 14 },
  { id: 'ruby-locket', name: 'Rubin medál', slot: 'jewelry', rarity: 'rare', atk: 5, hp: 25, value: 32 },
  { id: 'crown-amulet', name: 'Vörös csillag amulett', slot: 'jewelry', rarity: 'epic', atk: 10, hp: 45, value: 65 }
];

const SLOT_LABELS = { weapon: 'Fegyver', armor: 'Páncél', jewelry: 'Ékszer' };
const RARITY_LABELS = { common: 'Közönséges', rare: 'Ritka', epic: 'Epikus', quest: 'Küldetés' };

const SKILLS = [
  { id: 'backstab', name: 'Hátbaszúrás', castTime: 0, cooldown: 5.0, damageMultiplier: 1.5, stunDuration: 0 },
  { id: 'fireball', name: 'Tűzgolyó', castTime: 1.0, cooldown: 10.0, damageMultiplier: 3.0, stunDuration: 0 },
  { id: 'kick', name: 'Rúgás', castTime: 0, cooldown: 5.0, damageMultiplier: 1.0, stunDuration: 1.0 }
];

let nextItemUid = 1;
let transitionTimer = null;

const state = {
  gold: 0,
  completedQuests: 0,
  rankIndex: 0,
  sellMode: false,
  screen: 'map',
  activeQuests: [],
  questItems: {},
  equipped: { weapon: null, armor: null, jewelry: null },
  inventory: [],
  player: {
    baseMaxHp: 100,
    maxHp: 100,
    hp: 100,
    baseAtk: 10,
    atk: 10,
    atkInterval: 1.0,
    atkTimer: 0,
    cooldowns: [0, 0, 0],
    casting: null,
    stunTimer: 0
  },
  expedition: {
    active: false,
    region: null,
    duration: 10.0,
    elapsed: 0,
    nextBattleAt: 2.0,
    battles: 0,
    kills: 0,
    lastTick: 0
  },
  battle: {
    active: false,
    targetIndex: 0,
    enemies: [],
    lastTick: 0
  }
};

const el = {
  sceneTransition: document.getElementById('scene-transition'),
  mapScreen: document.getElementById('map-screen'),
  townScreen: document.getElementById('town-screen'),
  expeditionScreen: document.getElementById('expedition-screen'),
  battleScreen: document.getElementById('battle-screen'),
  regionGrid: document.getElementById('region-grid'),
  activeQuestsStrip: document.getElementById('active-quests-strip'),
  availableQuests: document.getElementById('available-quests'),
  trackedQuests: document.getElementById('tracked-quests'),
  btnMenu: document.getElementById('btn-menu'),
  btnGear: document.getElementById('btn-gear'),
  btnPromote: document.getElementById('btn-promote'),
  rankDisplay: document.getElementById('rank-display'),
  goldDisplay: document.getElementById('gold-display'),
  questsDisplay: document.getElementById('quests-display'),
  bannerRank: document.getElementById('banner-rank'),
  bannerHp: document.getElementById('banner-hp'),
  bannerAtk: document.getElementById('banner-atk'),
  promoteHint: document.getElementById('promote-hint'),
  expeditionStage: document.getElementById('expedition-stage'),
  expRegionName: document.getElementById('exp-region-name'),
  expRegionDesc: document.getElementById('exp-region-desc'),
  expPlayerHp: document.getElementById('exp-player-hp'),
  expProgressBar: document.getElementById('exp-progress-bar'),
  battleBackdrop: document.getElementById('battle-backdrop'),
  playerHpBar: document.getElementById('player-hp-bar'),
  playerHpText: document.getElementById('player-hp-text'),
  playerCastBar: document.getElementById('player-cast-bar'),
  playerCastText: document.getElementById('player-cast-text'),
  playerBuffs: document.getElementById('player-buffs'),
  playerSwordIcon: document.getElementById('player-sword-icon'),
  playerSwordSweep: document.getElementById('player-sword-sweep'),
  playerPortraitFrame: document.querySelector('.player-card .portrait-frame'),
  enemyRoster: document.getElementById('enemy-roster'),
  battleStatus: document.getElementById('battle-status'),
  resultModal: document.getElementById('result-modal'),
  resultTitle: document.getElementById('result-title'),
  resultDesc: document.getElementById('result-desc'),
  resultLoot: document.getElementById('result-loot'),
  btnBackQuests: document.getElementById('btn-back-quests'),
  playerCard: document.querySelector('.player-card'),
  gearModal: document.getElementById('gear-modal'),
  btnSellMode: document.getElementById('btn-sell-mode'),
  btnCloseGear: document.getElementById('btn-close-gear'),
  gearSummary: document.getElementById('gear-summary'),
  inventoryList: document.getElementById('inventory-list')
};

function getCurrentRank() {
  return ADVENTURER_RANKS[state.rankIndex];
}

function getRankBonus() {
  return { atk: state.rankIndex * 10, hp: state.rankIndex * 50 };
}

function getGearBonus() {
  let atk = 0;
  let hp = 0;
  for (const slot of ['weapon', 'armor', 'jewelry']) {
    const item = state.equipped[slot];
    if (item) {
      atk += item.atk;
      hp += item.hp;
    }
  }
  return { atk, hp };
}

function recalculatePlayerStats() {
  const rankBonus = getRankBonus();
  const gearBonus = getGearBonus();
  const prevMaxHp = state.player.maxHp;

  state.player.atk = state.player.baseAtk + rankBonus.atk + gearBonus.atk;
  state.player.maxHp = state.player.baseMaxHp + rankBonus.hp + gearBonus.hp;

  if (!state.expedition.active && !state.battle.active) {
    state.player.hp = state.player.maxHp;
  } else {
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + Math.max(0, state.player.maxHp - prevMaxHp));
  }
}

function showScreen(name, onShown) {
  const screens = {
    map: el.mapScreen,
    town: el.townScreen,
    expedition: el.expeditionScreen,
    battle: el.battleScreen
  };

  if (transitionTimer) clearTimeout(transitionTimer);

  const isBattleSwitch =
    (state.screen === 'expedition' && name === 'battle') ||
    (state.screen === 'battle' && name === 'expedition');

  const fadeDurationMs = isBattleSwitch ? 500 : 1000;
  const swapDelayMs = isBattleSwitch ? 250 : 500;

  el.sceneTransition.classList.remove('battle-fade', 'black-fade');
  el.sceneTransition.classList.add(isBattleSwitch ? 'battle-fade' : 'black-fade');
  el.sceneTransition.classList.add('active');

  transitionTimer = setTimeout(() => {
    state.screen = name;
    Object.entries(screens).forEach(([key, node]) => {
      const active = key === name;
      node.classList.toggle('active', active);
      node.classList.toggle('entering', active && isBattleSwitch);
    });

    requestAnimationFrame(() => {
      screens[name].classList.remove('entering');
      el.sceneTransition.classList.remove('active');
      if (typeof onShown === 'function') onShown();
    });

    transitionTimer = setTimeout(() => {
      el.sceneTransition.classList.remove('battle-fade', 'black-fade');
    }, fadeDurationMs);
  }, swapDelayMs);

  el.btnMenu.classList.toggle('hidden', name === 'map');
}

function acceptQuest(templateId) {
  if (state.activeQuests.some((q) => q.templateId === templateId)) return;
  state.activeQuests.push({ templateId, progress: 0, completed: false });
  renderTownQuests();
  renderActiveQuestsStrip();
}

function isQuestReadyToTurnIn(active) {
  const tpl = QUEST_TEMPLATES.find((q) => q.id === active.templateId);
  if (!tpl) return false;
  if (tpl.type === 'item') {
    return (state.questItems[tpl.itemId] || 0) >= tpl.required;
  }
  return active.progress >= tpl.required;
}

function turnInQuest(templateId) {
  const idx = state.activeQuests.findIndex((q) => q.templateId === templateId);
  if (idx === -1) return;
  const active = state.activeQuests[idx];
  const tpl = QUEST_TEMPLATES.find((q) => q.id === templateId);
  if (!tpl || !isQuestReadyToTurnIn(active)) return;

  if (tpl.type === 'item') {
    state.questItems[tpl.itemId] = Math.max(0, (state.questItems[tpl.itemId] || 0) - tpl.required);
  }

  state.gold += tpl.rewardGold;
  state.completedQuests += 1;
  state.activeQuests.splice(idx, 1);
  renderTownQuests();
  renderActiveQuestsStrip();
  updateUI();
}

function registerEnemyKill(enemyName) {
  for (const active of state.activeQuests) {
    const tpl = QUEST_TEMPLATES.find((q) => q.id === active.templateId);
    if (!tpl) continue;
    if (tpl.type === 'kill' && enemyName.toLowerCase().includes(tpl.targetMatch)) {
      active.progress = Math.min(tpl.required, active.progress + 1);
    } else if (tpl.type === 'kill_any') {
      active.progress = Math.min(tpl.required, active.progress + 1);
    }
  }
}

function renderActiveQuestsStrip() {
  if (!state.activeQuests.length) {
    el.activeQuestsStrip.innerHTML = `<span style="color:var(--muted);font-size:0.88rem;">Nincs aktív küldetés. Menj <strong>Everburg</strong> városába a térképen!</span>`;
    return;
  }

  el.activeQuestsStrip.innerHTML = state.activeQuests
    .map((active) => {
      const tpl = QUEST_TEMPLATES.find((q) => q.id === active.templateId);
      const ready = isQuestReadyToTurnIn(active);
      const progText = tpl.type === 'item'
        ? `${state.questItems[tpl.itemId] || 0}/${tpl.required} (${tpl.itemName})`
        : `${active.progress}/${tpl.required}`;
      return `<div class="tracker-chip ${ready ? 'ready' : ''}">${tpl.title}: <strong>${progText}</strong>${ready ? ' • Leadható Everburgban!' : ''}</div>`;
    })
    .join('');
}

function renderTownQuests() {
  el.availableQuests.innerHTML = '';
  for (const tpl of QUEST_TEMPLATES) {
    const already = state.activeQuests.some((q) => q.templateId === tpl.id);
    const card = document.createElement('div');
    card.className = 'quest-item-card';
    card.innerHTML = `
      <div class="quest-item-title">${tpl.title}</div>
      <div class="quest-item-desc">${tpl.description}</div>
      <div class="quest-item-meta">
        <span>Jutalom: +${tpl.rewardGold} arany</span>
        <button class="btn btn-primary" style="padding:6px 12px;font-size:0.82rem;" ${already ? 'disabled' : ''}>
          ${already ? 'Felvéve' : 'Felvétel'}
        </button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => acceptQuest(tpl.id));
    el.availableQuests.appendChild(card);
  }

  if (!state.activeQuests.length) {
    el.trackedQuests.innerHTML = `<p style="color:var(--muted);margin:0;">Még nem vettél fel küldetést.</p>`;
    return;
  }

  el.trackedQuests.innerHTML = '';
  for (const active of state.activeQuests) {
    const tpl = QUEST_TEMPLATES.find((q) => q.id === active.templateId);
    const ready = isQuestReadyToTurnIn(active);
    const progText = tpl.type === 'item'
      ? `${state.questItems[tpl.itemId] || 0} / ${tpl.required} ${tpl.itemName}`
      : `${active.progress} / ${tpl.required}`;

    const card = document.createElement('div');
    card.className = 'quest-item-card';
    card.innerHTML = `
      <div class="quest-item-title">${tpl.title}</div>
      <div class="quest-item-desc">${tpl.description}</div>
      <div class="quest-item-meta">
        <span>Haladás: <strong>${progText}</strong></span>
        <button class="btn ${ready ? 'btn-primary' : 'btn-secondary'}" style="padding:6px 12px;font-size:0.82rem;" ${ready ? '' : 'disabled'}>
          ${ready ? `Leadás (+${tpl.rewardGold})` : 'Folyamatban'}
        </button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => turnInQuest(tpl.id));
    el.trackedQuests.appendChild(card);
  }
}

function renderMap() {
  el.regionGrid.innerHTML = '';
  for (const region of REGIONS) {
    const card = document.createElement('article');
    card.className = 'region-card';
    card.style.backgroundImage = region.background;
    card.innerHTML = `
      <div class="region-card-overlay">
        <div class="region-top">
          <span class="region-tag">${region.tag}</span>
        </div>
        <h4>${region.name}</h4>
        <p>${region.description}</p>
        <button class="btn btn-primary" style="width:100%;">
          ${region.type === 'town' ? 'Belépés a városba' : 'Portya indítása'}
        </button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => {
      if (region.type === 'town') {
        renderTownQuests();
        showScreen('town');
      } else {
        startExpedition(region.id);
      }
    });
    el.regionGrid.appendChild(card);
  }
}

function startExpedition(regionId) {
  const region = REGIONS.find((r) => r.id === regionId && r.type === 'wild');
  if (!region) return;

  recalculatePlayerStats();
  state.player.hp = state.player.maxHp;
  state.player.atkTimer = 0;
  state.player.cooldowns = [0, 0, 0];
  state.player.casting = null;
  state.player.stunTimer = 0;

  state.expedition = {
    active: true,
    region,
    duration: 10.0,
    elapsed: 0,
    nextBattleAt: 2.0,
    battles: 0,
    kills: 0,
    lastTick: performance.now()
  };

  el.expeditionStage.style.backgroundImage = region.background;
  el.expRegionName.textContent = region.name;
  el.expRegionDesc.textContent = region.description;
  el.resultModal.classList.add('hidden');

  showScreen('expedition', () => {
    state.expedition.lastTick = performance.now();
    updateUI();
    requestAnimationFrame(expeditionLoop);
  });
}

function expeditionLoop(now) {
  if (!state.expedition.active || state.battle.active) return;

  const dt = Math.min(0.1, (now - state.expedition.lastTick) / 1000);
  state.expedition.lastTick = now;
  state.expedition.elapsed = Math.min(state.expedition.duration, state.expedition.elapsed + dt);

  if (state.expedition.elapsed >= state.expedition.nextBattleAt && state.expedition.elapsed < state.expedition.duration) {
    state.expedition.nextBattleAt += 3.2;
    startBattleEncounter();
    return;
  }

  updateUI();

  if (state.expedition.elapsed >= state.expedition.duration) {
    finishExpedition('A portya sikeresen véget ért!', false);
    return;
  }

  requestAnimationFrame(expeditionLoop);
}

function finishExpedition(summaryText, defeated = false) {
  state.expedition.active = false;
  state.battle.active = false;

  const exp = state.expedition;
  const region = exp.region;
  const lootParts = [];

  if (!defeated && region && exp.battles > 0) {
    const goldGain = (region.goldPerBattle || 15) * exp.battles;
    state.gold += goldGain;
    lootParts.push(`+${goldGain} arany`);

    const itemRolls = exp.battles;
    const effectiveDropChance = Math.min(1, region.dropChance * 0.75);
    for (let i = 0; i < itemRolls; i++) {
      if (Math.random() <= effectiveDropChance) {
        const drop = createLootItem(region);
        state.inventory.push(drop);
        lootParts.push(drop.name);
      }
    }

    const necklaceQuest = state.activeQuests.find((q) => q.templateId === 'elena-necklace');
    if (necklaceQuest && (state.questItems['elena-necklace'] || 0) < 1 && Math.random() < Math.min(0.95, 0.35 * exp.battles)) {
      state.questItems['elena-necklace'] = 1;
      lootParts.push('Elena nyaklánca (küldetés tárgy)');
    }
  }

  el.resultTitle.textContent = defeated ? 'Vereség!' : 'Portya eredménye';
  el.resultDesc.textContent = summaryText;

  if (lootParts.length) {
    el.resultLoot.textContent = `Zsákmány: ${lootParts.join(', ')}`;
    el.resultLoot.classList.remove('hidden');
  } else {
    el.resultLoot.classList.add('hidden');
  }

  renderActiveQuestsStrip();
  updateUI();
  el.resultModal.classList.remove('hidden');
}

function startBattleEncounter() {
  const region = state.expedition.region;
  const templates = region.encounters[Math.floor(Math.random() * region.encounters.length)];

  state.battle.active = true;
  state.battle.targetIndex = 0;
  state.battle.enemies = templates.map((e) => ({
    ...e,
    hp: e.maxHp,
    atkTimer: 0,
    casting: null,
    stunTimer: 0
  }));

  state.player.atkTimer = 0;
  state.player.cooldowns = [0, 0, 0];
  state.player.casting = null;
  state.player.stunTimer = 0;

  state.expedition.battles += 1;
  el.battleBackdrop.style.backgroundImage = region.background;
  el.battleStatus.textContent = 'Harc folyamatban...';

  renderEnemyRoster();
  showScreen('battle', () => {
    state.battle.lastTick = performance.now();
    updateUI();
    requestAnimationFrame(battleLoop);
  });
}

function renderEnemyRoster() {
  const isMulti = state.battle.enemies.length > 1;
  el.enemyRoster.classList.toggle('multi', isMulti);
  el.enemyRoster.innerHTML = '';

  state.battle.enemies.forEach((enemy, idx) => {
    const card = document.createElement('div');
    card.className = 'combatant enemy-card';
    card.dataset.index = String(idx);

    const avatarContent = enemy.portrait
      ? `<img src="${enemy.portrait}" alt="${enemy.name}" class="enemy-portrait" />`
      : enemy.avatar;

    card.innerHTML = `
      <div class="combatant-stage">
        <div class="combatant-name-row">
          <span class="name enemy-name">${enemy.name}</span>
        </div>
        <div class="portrait-frame">
          <div class="enemy-avatar">${avatarContent}</div>
          <div class="auto-sword-icon enemy-sword-icon" title="${enemy.name} automatikus alaptámadása">
            <span class="sword-glyph" aria-hidden="true">⚔️</span>
            <span class="sword-sweep"></span>
          </div>
        </div>
        <div class="combatant-meta">
          <div class="bar-wrap">
            <div class="bar hp-bar">
              <div class="bar-fill enemy-hp"></div>
              <span class="bar-center-text enemy-hp-text">${enemy.maxHp} / ${enemy.maxHp}</span>
            </div>
          </div>
          <div class="bar-wrap thin">
            <div class="bar">
              <div class="bar-fill enemy-cast"></div>
            </div>
            <div class="cast-caption enemy-cast-text"></div>
          </div>
          <div class="buffs enemy-buffs"></div>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      if (!state.battle.active || state.battle.enemies[idx].hp <= 0) return;
      state.battle.targetIndex = idx;
      updateUI();
    });

    el.enemyRoster.appendChild(card);
  });
}

function getCurrentTarget() {
  const enemies = state.battle.enemies;
  if (enemies[state.battle.targetIndex]?.hp > 0) return enemies[state.battle.targetIndex];
  const aliveIdx = enemies.findIndex((e) => e.hp > 0);
  if (aliveIdx !== -1) {
    state.battle.targetIndex = aliveIdx;
    return enemies[aliveIdx];
  }
  return null;
}

function cycleTarget() {
  if (!state.battle.active || state.battle.enemies.length <= 1) return;
  const alive = state.battle.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter((i) => i !== -1);
  if (!alive.length) return;
  const pos = alive.indexOf(state.battle.targetIndex);
  state.battle.targetIndex = alive[(pos + 1) % alive.length];
  updateUI();
}

function spawnFloatOnFrame(frameEl, text, color) {
  if (!frameEl) return;
  const div = document.createElement('div');
  div.className = 'float-dmg';
  div.textContent = text;
  div.style.color = color;
  frameEl.appendChild(div);
  setTimeout(() => div.remove(), 850);
}

function flashHit(cardEl) {
  if (!cardEl) return;
  cardEl.classList.add('hit');
  setTimeout(() => cardEl.classList.remove('hit'), 130);
}

function createLootItem(region) {
  const roll = Math.random();
  const pool = region.id === 'ash-ruins'
    ? LOOT_POOL.filter((i) => i.rarity !== 'common')
    : LOOT_POOL.filter((i) => (roll < 0.75 ? i.rarity === 'common' : i.rarity === 'rare'));
  const tpl = pool[Math.floor(Math.random() * pool.length)] || LOOT_POOL[0];
  return { ...tpl, uid: nextItemUid++ };
}

function damageEnemy(targetIndex, amount, labelPrefix = '') {
  const enemy = state.battle.enemies[targetIndex];
  if (!enemy || enemy.hp <= 0) return;

  enemy.hp = Math.max(0, enemy.hp - amount);
  const cardEl = el.enemyRoster.querySelector(`.enemy-card[data-index="${targetIndex}"]`);
  const frameEl = cardEl?.querySelector('.portrait-frame');
  flashHit(cardEl);
  spawnFloatOnFrame(frameEl, `${labelPrefix}-${amount}`, '#ff6b6b');

  if (enemy.hp <= 0) {
    enemy.casting = null;
    state.expedition.kills += 1;
    registerEnemyKill(enemy.name);
    getCurrentTarget();
  }

  if (state.battle.active && state.battle.enemies.every((e) => e.hp <= 0)) {
    state.battle.active = false;

    if (state.expedition.elapsed >= state.expedition.duration) {
      finishExpedition('A portya sikeresen véget ért!', false);
    } else {
      showScreen('expedition', () => {
        state.expedition.lastTick = performance.now();
        updateUI();
        requestAnimationFrame(expeditionLoop);
      });
    }
  }
}

function damagePlayer(enemy, amount) {
  state.player.hp = Math.max(0, state.player.hp - amount);
  flashHit(el.playerCard);
  spawnFloatOnFrame(el.playerPortraitFrame, `-${amount}`, '#ffa8a8');

  if (state.player.hp <= 0 && state.battle.active) {
    state.battle.active = false;
    finishExpedition('Anna elesett a portya során.', true);
  }
}

function resolveSkillEffect(index, targetIndex) {
  const skill = SKILLS[index];
  const enemy = state.battle.enemies[targetIndex];
  if (!enemy || enemy.hp <= 0) return;

  const dmg = Math.round(state.player.atk * skill.damageMultiplier);
  damageEnemy(targetIndex, dmg, index === 1 ? '🔥 ' : index === 2 ? '🦶 ' : '🗡️ ');

  if (index === 2 && state.battle.active && enemy.hp > 0) {
    enemy.stunTimer = Math.max(enemy.stunTimer, skill.stunDuration);
    if (enemy.casting) {
      const frameEl = el.enemyRoster.querySelector(`.enemy-card[data-index="${targetIndex}"] .portrait-frame`);
      spawnFloatOnFrame(frameEl, 'MEGSZAKÍTVA', '#ffd43b');
      enemy.casting = null;
      enemy.atkTimer = 0;
    }
  }
}

function useSkill(index) {
  if (!state.battle.active) return;
  const skill = SKILLS[index];
  if (!skill || state.player.cooldowns[index] > 0 || state.player.casting || state.player.stunTimer > 0) return;
  const target = getCurrentTarget();
  if (!target) return;

  state.player.cooldowns[index] = skill.cooldown;
  if (skill.castTime > 0) {
    state.player.casting = { skillIndex: index, targetIndex: state.battle.targetIndex, elapsed: 0, duration: skill.castTime };
  } else {
    resolveSkillEffect(index, state.battle.targetIndex);
  }
  updateUI();
}

function battleLoop(now) {
  if (!state.battle.active) return;

  const dt = Math.min(0.1, (now - state.battle.lastTick) / 1000);
  state.battle.lastTick = now;

  for (let i = 0; i < state.player.cooldowns.length; i++) {
    if (state.player.cooldowns[i] > 0) state.player.cooldowns[i] = Math.max(0, state.player.cooldowns[i] - dt);
  }

  if (state.player.stunTimer > 0) {
    state.player.stunTimer = Math.max(0, state.player.stunTimer - dt);
  } else if (state.player.casting) {
    state.player.casting.elapsed += dt;
    if (state.player.casting.elapsed >= state.player.casting.duration) {
      const { skillIndex, targetIndex } = state.player.casting;
      state.player.casting = null;
      const fallbackIdx = state.battle.enemies[targetIndex]?.hp > 0 ? targetIndex : state.battle.enemies.findIndex((e) => e.hp > 0);
      if (fallbackIdx !== -1) resolveSkillEffect(skillIndex, fallbackIdx);
    }
  } else {
    state.player.atkTimer += dt;
    if (state.player.atkTimer >= state.player.atkInterval) {
      state.player.atkTimer -= state.player.atkInterval;
      const targetIdx = state.battle.enemies[state.battle.targetIndex]?.hp > 0
        ? state.battle.targetIndex
        : state.battle.enemies.findIndex((e) => e.hp > 0);
      if (targetIdx !== -1) damageEnemy(targetIdx, state.player.atk);
    }
  }

  for (const enemy of state.battle.enemies) {
    if (!state.battle.active) break;
    if (enemy.hp <= 0) continue;

    if (enemy.stunTimer > 0) {
      enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
    } else if (enemy.casting) {
      enemy.casting.elapsed += dt;
      if (enemy.casting.elapsed >= enemy.casting.duration) {
        enemy.casting = null;
        damagePlayer(enemy, enemy.atk);
      }
    } else {
      enemy.atkTimer += dt;
      if (enemy.atkTimer >= enemy.atkInterval) {
        enemy.atkTimer -= enemy.atkInterval;
        enemy.casting = { elapsed: 0, duration: enemy.castTime };
      }
    }
  }

  updateUI();
  if (state.battle.active) requestAnimationFrame(battleLoop);
}

function formatItemStats(item) {
  const parts = [];
  if (item.atk) parts.push(`+${item.atk} sebzés`);
  if (item.hp) parts.push(`+${item.hp} HP`);
  return parts.join(' • ') || 'Nincs bónusz';
}

function renderGearModal() {
  const rankBonus = getRankBonus();
  const gearBonus = getGearBonus();
  el.gearSummary.innerHTML = `
    <span>Szint: <strong>${getCurrentRank().name}</strong> (+${rankBonus.atk} sebzés, +${rankBonus.hp} HP)</span>
    <span>Összes HP: <strong>${state.player.maxHp}</strong> (+${gearBonus.hp} tárgy)</span>
    <span>Összes sebzés: <strong>${state.player.atk}</strong> (+${gearBonus.atk} tárgy)</span>
    <span>Arany: <strong>${state.gold}</strong></span>
  `;

  for (const slot of ['weapon', 'armor', 'jewelry']) {
    const slotEl = document.getElementById(`equipped-${slot}`);
    const item = state.equipped[slot];
    if (!item) {
      slotEl.innerHTML = `<span style="color:var(--muted);">Üres</span>`;
    } else {
      slotEl.innerHTML = `
        <div class="rarity-${item.rarity}">${item.name}</div>
        <div class="item-stats">${formatItemStats(item)}</div>
        <button class="btn btn-ghost" style="margin-top:8px;padding:5px 9px;font-size:0.78rem;" data-unequip="${slot}">Levesz</button>
      `;
      slotEl.querySelector('button').addEventListener('click', () => unequipSlot(slot));
    }
  }

  el.btnSellMode.textContent = `Eladás mód: ${state.sellMode ? 'BE' : 'KI'}`;
  el.btnSellMode.classList.toggle('btn-sell-active', state.sellMode);

  if (!state.inventory.length) {
    el.inventoryList.innerHTML = `<p style="color:var(--muted);margin:0;">A táskád üres.</p>`;
    return;
  }

  el.inventoryList.innerHTML = '';
  for (const item of state.inventory) {
    const card = document.createElement('div');
    card.className = `item-card ${state.sellMode ? 'sell-target' : ''}`;
    card.innerHTML = `
      <div>
        <div class="item-name">${item.name}</div>
        <div class="item-rarity rarity-${item.rarity}">${SLOT_LABELS[item.slot]} • ${RARITY_LABELS[item.rarity]}</div>
        <div class="item-stats">${formatItemStats(item)}</div>
      </div>
      <div class="item-footer">
        <span class="item-price">${item.value} arany</span>
        <button class="btn ${state.sellMode ? 'btn-primary' : 'btn-secondary'}" style="padding:6px 10px;font-size:0.8rem;">
          ${state.sellMode ? 'Eladás' : 'Használat'}
        </button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => (state.sellMode ? sellItem(item.uid) : equipItem(item.uid)));
    el.inventoryList.appendChild(card);
  }
}

function equipItem(uid) {
  const idx = state.inventory.findIndex((i) => i.uid === uid);
  if (idx === -1) return;
  const item = state.inventory.splice(idx, 1)[0];
  if (state.equipped[item.slot]) state.inventory.push(state.equipped[item.slot]);
  state.equipped[item.slot] = item;
  recalculatePlayerStats();
  renderGearModal();
  updateUI();
}

function unequipSlot(slot) {
  const item = state.equipped[slot];
  if (!item) return;
  state.equipped[slot] = null;
  state.inventory.push(item);
  recalculatePlayerStats();
  renderGearModal();
  updateUI();
}

function sellItem(uid) {
  const idx = state.inventory.findIndex((i) => i.uid === uid);
  if (idx === -1) return;
  const [item] = state.inventory.splice(idx, 1);
  state.gold += item.value;
  renderGearModal();
  updateUI();
}

function promoteRank() {
  if (state.expedition.active || state.battle.active) return;
  const next = ADVENTURER_RANKS[state.rankIndex + 1];
  if (!next || state.gold < next.cost || state.completedQuests < next.quests) return;
  state.gold -= next.cost;
  state.rankIndex += 1;
  recalculatePlayerStats();
  updateUI();
}

function updateSwordIndicator(iconEl, sweepEl, combatant, isDead = false) {
  const progress = Math.min(1, combatant.atkTimer / combatant.atkInterval);
  const isPaused = Boolean(combatant.casting) || combatant.stunTimer > 0 || isDead;
  const isReady = !state.battle.active || (!isPaused && progress <= 0.02);
  iconEl.classList.toggle('ready', isReady);
  iconEl.classList.toggle('paused', isPaused);
  sweepEl.style.setProperty('--auto-deg', `${(progress * 360).toFixed(1)}deg`);
}

function updateUI() {
  const rank = getCurrentRank();
  const nextRank = ADVENTURER_RANKS[state.rankIndex + 1];
  const isBusy = state.expedition.active || state.battle.active;

  el.btnGear.disabled = isBusy;
  el.rankDisplay.textContent = rank.name;
  el.bannerRank.textContent = rank.name;
  el.goldDisplay.textContent = state.gold;
  el.questsDisplay.textContent = state.completedQuests;
  el.bannerHp.textContent = state.player.maxHp;
  el.bannerAtk.textContent = state.player.atk;

  if (!nextRank) {
    el.btnPromote.textContent = 'Maximális szint: Platina';
    el.btnPromote.disabled = true;
    el.promoteHint.textContent = 'Elérted a legmagasabb kalandor szintet.';
  } else {
    const canPromote = !isBusy && state.gold >= nextRank.cost && state.completedQuests >= nextRank.quests;
    el.btnPromote.textContent = `Szintlépés: ${nextRank.name} (${nextRank.cost} arany, ${nextRank.quests} küldetés)`;
    el.btnPromote.disabled = !canPromote;
    el.promoteHint.textContent = `Következő szint: +10 sebzés, +50 max HP (kell: ${nextRank.cost} arany, ${nextRank.quests} küldetés).`;
  }

  const expPct = (state.expedition.elapsed / state.expedition.duration) * 100;
  el.expProgressBar.style.width = `${expPct}%`;
  el.expPlayerHp.textContent = `${Math.ceil(state.player.hp)} / ${state.player.maxHp} HP`;

  const pHpPct = (state.player.hp / state.player.maxHp) * 100;
  el.playerHpBar.style.width = `${pHpPct}%`;
  el.playerHpText.textContent = `${Math.ceil(state.player.hp)} / ${state.player.maxHp}`;

  if (state.player.stunTimer > 0) {
    el.playerCastBar.style.width = '0%';
    el.playerCastText.textContent = 'KÁBÍTOTT';
  } else if (state.player.casting) {
    const c = state.player.casting;
    el.playerCastBar.style.width = `${Math.min(100, (c.elapsed / c.duration) * 100)}%`;
    el.playerCastText.textContent = SKILLS[c.skillIndex].name;
  } else {
    el.playerCastBar.style.width = '0%';
    el.playerCastText.textContent = '';
  }

  el.playerBuffs.innerHTML = [
    state.player.stunTimer > 0 ? `<span class="buff-chip stun">💫 Kábítva: ${state.player.stunTimer.toFixed(1)}s</span>` : '',
    state.player.casting ? `<span class="buff-chip">🔥 ${SKILLS[state.player.casting.skillIndex].name}</span>` : ''
  ].join('');

  updateSwordIndicator(el.playerSwordIcon, el.playerSwordSweep, state.player, false);

  state.battle.enemies.forEach((enemy, idx) => {
    const card = el.enemyRoster.querySelector(`.enemy-card[data-index="${idx}"]`);
    if (!card) return;
    const isDead = enemy.hp <= 0;
    const isTarget = !isDead && idx === state.battle.targetIndex;

    card.classList.toggle('targeted', isTarget);
    card.classList.toggle('dead', isDead);
    card.querySelector('.enemy-hp').style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;
    card.querySelector('.enemy-hp-text').textContent = isDead ? 'HALOTT' : `${Math.ceil(enemy.hp)} / ${enemy.maxHp}`;

    const castBar = card.querySelector('.enemy-cast');
    const castText = card.querySelector('.enemy-cast-text');
    if (isDead) {
      castBar.style.width = '0%';
      castText.textContent = '';
    } else if (enemy.stunTimer > 0) {
      castBar.style.width = '0%';
      castText.textContent = 'KÁBÍTOTT';
    } else if (enemy.casting) {
      castBar.style.width = `${Math.min(100, (enemy.casting.elapsed / enemy.casting.duration) * 100)}%`;
      castText.textContent = enemy.castName;
    } else {
      castBar.style.width = '0%';
      castText.textContent = '';
    }

    card.querySelector('.enemy-buffs').innerHTML = [
      !isDead && enemy.stunTimer > 0 ? `<span class="buff-chip stun">💫 Kábítva: ${enemy.stunTimer.toFixed(1)}s</span>` : '',
      !isDead && enemy.casting ? `<span class="buff-chip">⚠️ ${enemy.castName}</span>` : ''
    ].join('');

    updateSwordIndicator(
      card.querySelector('.enemy-sword-icon'),
      card.querySelector('.enemy-sword-icon .sword-sweep'),
      enemy,
      isDead
    );
  });

  SKILLS.forEach((skill, idx) => {
    const cd = state.player.cooldowns[idx];
    const btn = document.getElementById(`skill-${idx}`);
    const cdLabel = document.getElementById(`cd-${idx}`);
    const cdSweep = document.getElementById(`cd-sweep-${idx}`);
    const isCastingThis = state.player.casting && state.player.casting.skillIndex === idx;

    btn.classList.toggle('casting', Boolean(isCastingThis));
    if (cd > 0) {
      btn.classList.add('on-cd');
      btn.disabled = true;
      cdLabel.textContent = `${cd.toFixed(1)}s`;
      cdLabel.style.color = '#ffa94d';
      cdSweep.style.setProperty('--cd-deg', `${((cd / skill.cooldown) * 360).toFixed(1)}deg`);
    } else {
      btn.classList.remove('on-cd');
      btn.disabled = !state.battle.active || Boolean(state.player.casting) || state.player.stunTimer > 0;
      cdLabel.textContent = isCastingThis ? 'KASZT...' : 'KÉSZ';
      cdLabel.style.color = isCastingThis ? '#fcc419' : '#40c057';
      cdSweep.style.setProperty('--cd-deg', '0deg');
    }
  });
}

document.querySelectorAll('.skill-btn').forEach((btn) => {
  btn.addEventListener('click', () => useSkill(Number(btn.dataset.skill)));
});

window.addEventListener('keydown', (e) => {
  if (!state.battle.active) return;
  if (e.key === 'Tab') {
    e.preventDefault();
    cycleTarget();
    return;
  }
  if (e.key === '1') useSkill(0);
  if (e.key === '2') useSkill(1);
  if (e.key === '3') useSkill(2);
});

el.btnPromote.addEventListener('click', promoteRank);
el.btnMenu.addEventListener('click', () => {
  state.expedition.active = false;
  state.battle.active = false;
  showScreen('map');
});

el.btnGear.addEventListener('click', () => {
  if (state.expedition.active || state.battle.active) return;
  renderGearModal();
  el.gearModal.classList.remove('hidden');
});
el.btnCloseGear.addEventListener('click', () => {
  state.sellMode = false;
  el.gearModal.classList.add('hidden');
});
el.btnSellMode.addEventListener('click', () => {
  state.sellMode = !state.sellMode;
  renderGearModal();
});

el.btnBackQuests.addEventListener('click', () => {
  el.resultModal.classList.add('hidden');
  showScreen('map');
});

recalculatePlayerStats();
renderMap();
renderActiveQuestsStrip();
updateUI();