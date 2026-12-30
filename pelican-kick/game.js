(() => {
  'use strict';

  // =========================================================================
  // 1. 载具、皮肤、可视化装备（围巾/帽子/衣服/锁鞋）& 能力道具配置
  // =========================================================================
  const VEHICLES = [
    {
      id: 0,
      name: 'Lv.1 经典公路自行车',
      emoji: '🚲',
      price: 0,
      maxSpeed: 48,
      accel: 28,
      kickPower: 1.0,
      bodyColor: '#f59e0b',
      bodyDark: '#b45309',
      accentColor: '#fef3c7',
      desc: '香槟金细管车架 + 复古弯把，全靠鹈鹕大长腿狂蹬，极速 48 km/h',
    },
    {
      id: 1,
      name: 'Lv.2 新国标两轮电自',
      emoji: '🛵',
      price: 180,
      maxSpeed: 80,
      accel: 44,
      kickPower: 1.3,
      bodyColor: '#0ea5e9',
      bodyDark: '#0369a1',
      accentColor: '#e0f2fe',
      desc: '圆润蓝白车身 + 前置车篮，悄悄剪了限速线，极速 80 km/h',
    },
    {
      id: 2,
      name: 'Lv.3 鬼火暴改两轮电摩',
      emoji: '⚡',
      price: 520,
      maxSpeed: 138,
      accel: 70,
      kickPower: 1.65,
      bodyColor: '#9333ea',
      bodyDark: '#581c87',
      accentColor: '#f0abfc',
      desc: '低趴宽胎 + 流动 RGB 霓虹底盘灯，极速 138 km/h',
    },
    {
      id: 3,
      name: 'Lv.4 碳纤维重机两轮摩托',
      emoji: '🏍️',
      price: 1350,
      maxSpeed: 225,
      accel: 105,
      kickPower: 2.15,
      bodyColor: '#dc2626',
      bodyDark: '#7f1d1d',
      accentColor: '#fca5a5',
      desc: '赛道级流线整流罩 + 双出钛合金排气，极速 225 km/h',
    },
    {
      id: 4,
      name: 'Lv.5 涡喷引擎改装两轮',
      emoji: '🔥',
      price: 3200,
      maxSpeed: 365,
      accel: 170,
      kickPower: 2.9,
      bodyColor: '#ea580c',
      bodyDark: '#9a3412',
      accentColor: '#fde047',
      desc: '车尾外挂航空涡轮喷气引擎！橘蓝马赫环加力狂喷，极速 365 km/h',
    },
    {
      id: 5,
      name: 'Lv.6 双发核脉冲超音速两轮',
      emoji: '🚀',
      price: 7600,
      maxSpeed: 590,
      accel: 265,
      kickPower: 4.2,
      bodyColor: '#4f46e5',
      bodyDark: '#1e1b4b',
      accentColor: '#67e8f9',
      desc: '科幻双发离子涡喷 + 音爆光环！一脚把百吨王踹出平流层，极速 590 km/h',
    },
  ];

  // 7 款鹈鹕皮肤（全部实时渲染在画布鹈鹕身上！）
  const SKINS = [
    {
      id: 'classic',
      name: '经典奶油白鹈鹕',
      emoji: '🤍',
      price: 0,
      bountyBonus: 0,
      bodyLight: '#ffffff',
      bodyMid: '#faf4e6',
      bodyDark: '#dcd3c0',
      stroke: '#b8ae99',
      beakTop: '#fde047',
      beakBot: '#ea580c',
      pouch: '#ff8577',
      tailDark: '#1e293b',
      desc: '经典原皮，洁白蓬松羽毛，清爽耐看',
    },
    {
      id: 'perlica',
      name: '🕊️ 监督官·佩丽卡鹈鹕',
      emoji: '🕊️',
      price: 0,
      bountyBonus: 0.35,
      isPerlica: true,
      bodyLight: '#f7f8f3',
      bodyMid: '#e6e9de',
      bodyDark: '#bfc6b6',
      stroke: '#64748b',
      beakTop: '#fef3c7',
      beakBot: '#f59e0b',
      pouch: '#fda4af',
      tailDark: '#334155',
      glow: '#38bdf8',
      desc: '限定定制！蓬松银白羽耳 + 小鸟发卡 + 半睁嫌弃蓝瞳 + 黑红蓝战术领结，赏金 +35%！',
    },
    {
      id: 'obsidian',
      name: '暗夜黑金鹈鹕',
      emoji: '🖤',
      price: 260,
      bountyBonus: 0.12,
      bodyLight: '#475569',
      bodyMid: '#1e293b',
      bodyDark: '#090d16',
      stroke: '#fbbf24',
      beakTop: '#fef08a',
      beakBot: '#d97706',
      pouch: '#b45309',
      tailDark: '#f59e0b',
      desc: '曜石黑羽配 24K 鎏金勾边与金喙，赏金 +12%',
    },
    {
      id: 'sakura',
      name: '樱花粉晶鹈鹕',
      emoji: '🌸',
      price: 420,
      bountyBonus: 0.18,
      bodyLight: '#fff1f5',
      bodyMid: '#fbcfe8',
      bodyDark: '#f472b6',
      stroke: '#db2777',
      beakTop: '#fde68a',
      beakBot: '#fb7185',
      pouch: '#fda4af',
      tailDark: '#be185d',
      desc: '少女心樱花粉渐变羽毛，自带落樱光点，赏金 +18%',
    },
    {
      id: 'cyber',
      name: '赛博电光蓝鹈鹕',
      emoji: '💠',
      price: 780,
      bountyBonus: 0.25,
      bodyLight: '#e0f2fe',
      bodyMid: '#38bdf8',
      bodyDark: '#1d4ed8',
      stroke: '#67e8f9',
      beakTop: '#a5f3fc',
      beakBot: '#0284c7',
      pouch: '#818cf8',
      tailDark: '#0f172a',
      glow: '#38bdf8',
      desc: '全息霓虹蓝发光羽毛与电子羽翼，赏金 +25%',
    },
    {
      id: 'gold24k',
      name: '24K 纯金土豪鹈鹕',
      emoji: '✨',
      price: 1600,
      bountyBonus: 0.38,
      bodyLight: '#fefce8',
      bodyMid: '#facc15',
      bodyDark: '#b45309',
      stroke: '#fef08a',
      beakTop: '#ffffff',
      beakBot: '#f59e0b',
      pouch: '#fbbf24',
      tailDark: '#92400e',
      glow: '#fde047',
      desc: '全身流淌 24K 黄金光泽，路过货车都被闪瞎，赏金 +38%',
    },
    {
      id: 'rainbow',
      name: '🌈 极致炫彩流光鹈鹕',
      emoji: '🌈',
      price: 3200,
      bountyBonus: 0.60,
      rainbow: true,
      desc: '全身实时流动全光谱 RGB 炫彩流光羽毛 + 彩虹星尘，赏金 +60%！',
    },
  ];

  // 4 大部位可视化装备：围巾 / 帽子 / 衣服 / 锁鞋（全在图上实时穿戴可见！）
  const GEAR_SLOTS = [
    { slot: 'scarf', title: '🧣 围巾 / 飘带' },
    { slot: 'hat', title: '🧢 帽子 / 头盔' },
    { slot: 'clothes', title: '🧥 衣服 / 骑行服' },
    { slot: 'shoes', title: '👟 锁鞋 / 踢车战靴（出脚特写可见！）' },
  ];

  const GEARS = [
    // 围巾
    { id: 'scarf_red', slot: 'scarf', name: '经典珊瑚红丝巾', emoji: '🧣', price: 0, desc: '迎风飘舞的标配红丝巾' },
    { id: 'scarf_flame', slot: 'scarf', name: '烈焰金红长围巾', emoji: '🔥', price: 240, kickBonus: 0.14, desc: '炽热金红渐变加长飘带，踹飞距离 +14%' },
    { id: 'scarf_rainbow', slot: 'scarf', name: '炫彩流光长飘带', emoji: '🌈', price: 680, bountyBonus: 0.22, speedBonus: 0.06, desc: '彩虹流动丝绸长带，极速 +6%，赏金 +22%' },

    // 帽子
    { id: 'hat_none', slot: 'hat', name: '清爽无帽（露呆毛）', emoji: '🪶', price: 0, desc: '露出三根随风飘动的俏皮头顶冠羽' },
    { id: 'hat_cap', slot: 'hat', name: '街头反戴鸭舌帽', emoji: '🧢', price: 220, windowBonus: 0.12, desc: '潮酷蓝白反戴鸭舌帽，踢击射程 +12%' },
    { id: 'hat_aero', slot: 'hat', name: '气动破风骑行头盔', emoji: '⛑️', price: 540, speedBonus: 0.12, desc: '专业环法流线气动头盔，极速 +12%' },
    { id: 'hat_crown', slot: 'hat', name: '黄金百吨王皇冠', emoji: '👑', price: 1450, bountyBonus: 0.30, desc: '镶红宝石 24K 纯金皇冠，赏金 +30%' },

    // 衣服
    { id: 'clothes_none', slot: 'clothes', name: '原生态羽毛上阵', emoji: '🕊️', price: 0, desc: '纯天然流线羽毛，无额外衣物遮挡' },
    { id: 'clothes_jersey', slot: 'clothes', name: '环法黄衫骑行服', emoji: '🎽', price: 320, speedBonus: 0.10, desc: '亮黄黑白条纹专业骑行服，极速 +10%' },
    { id: 'clothes_jacket', slot: 'clothes', name: '机车铆钉皮夹克', emoji: '🧥', price: 780, kickBonus: 0.25, desc: '硬核黑红条纹机车皮衣，踹飞力度 +25%' },
    { id: 'clothes_mech', slot: 'clothes', name: '赛博星际反应战甲', emoji: '🦾', price: 1950, speedBonus: 0.18, kickBonus: 0.35, desc: '霓虹能量核心机甲胸甲，极速 +18%、踹飞力度 +35%' },

    // 锁鞋（平时踩踏板、出脚踹大货车特写清晰可见！！）
    { id: 'shoes_none', slot: 'shoes', name: '原生态大橙鸭蹼', emoji: '🦶', price: 0, desc: '经典黑裤白杠 + 原装橙色大蹼足' },
    { id: 'shoes_carbon', slot: 'shoes', name: '碳纤维公路锁鞋', emoji: '👟', price: 380, kickBonus: 0.28, speedBonus: 0.08, desc: '白红旋钮硬底碳板锁鞋 + 金属锁片，踹飞 +28%、极速 +8%' },
    { id: 'shoes_blackflash', slot: 'shoes', name: '⚡ 雷电黑闪战靴', emoji: '🥾', price: 1180, kickBonus: 0.50, blackFlashEase: 1.4, desc: '缠绕猩红暗黑电弧！大幅降低黑闪门槛 + 踹飞距离 +50%' },
    { id: 'shoes_rocket', slot: 'shoes', name: '🚀 喷气推进锁鞋', emoji: '🚀', price: 2600, kickBonus: 0.95, speedBonus: 0.16, blackFlashEase: 1.2, desc: '脚后跟自带微型蓝焰喷口！踹飞距离近乎翻倍 + 极速 +16%' },
  ];

  const UPGRADE_DEFS = [
    {
      key: 'kickWindow',
      name: '钛合金大力鸭蹼',
      emoji: '🦵',
      maxLevel: 5,
      basePrice: 130,
      priceMult: 1.85,
      desc: (lv) => `踢击射程 +${lv * 16}%，贴脸黑闪暴击区更宽更稳！`,
    },
    {
      key: 'cooldown',
      name: '急速收脚反射',
      emoji: '⚡',
      maxLevel: 5,
      basePrice: 160,
      priceMult: 1.9,
      desc: (lv) => `踢击冷却缩短 ${lv * 12}%，失误早踢也有机会补脚救命`,
    },
    {
      key: 'bounty',
      name: '百吨王赏金倍率',
      emoji: '💰',
      maxLevel: 5,
      basePrice: 220,
      priceMult: 2.0,
      desc: (lv) => `踢飞大货车基础赏金 +${lv * 40}%（与速度、贴脸、飞天距离叠乘！）`,
    },
    {
      key: 'nitro',
      name: '氮气加力推进罐',
      emoji: '🔥',
      maxLevel: 5,
      basePrice: 240,
      priceMult: 1.95,
      desc: (lv) =>
        lv === 0
          ? '购买解锁 Shift / 氮气爆发（速度越快踢飞越远、钱越多！）'
          : `爆发极速 +${35 + lv * 18}%，持续 ${(1.8 + lv * 0.45).toFixed(1)} 秒`,
    },
    {
      key: 'liquidNitrogen',
      name: '超低温液氮瓶（消耗品）',
      emoji: '❄️',
      consumable: true,
      consumableKey: 'liquidNitrogen',
      maxStock: 999,
      price: 100000,
      desc: (cnt) => `当前持有 ${cnt} 瓶；按 E / 点【液氮加速】持续 8 秒彻底打破车子限速无限狂飙！可连续叠加不降速`,
    },
    {
      key: 'airbag',
      name: '一次性防创飞气囊',
      emoji: '🛡️',
      consumable: true,
      consumableKey: 'airbags',
      maxStock: 3,
      price: 280,
      desc: (cnt) => `当前持有 ${cnt}/3 个；贪黑闪贪过头被撞时自动弹飞保命 1 次`,
    },
  ];

  const TRUCK_TYPES = [
    { name: '经典红头大货车', cabTop: '#ef4444', cabBot: '#991b1b', trim: '#fca5a5', cargo: '#e2e8f0', plate: '鲁B·8848', minSpd: 64, maxSpd: 90, reward: 55, widthScale: 1.0 },
    { name: '蓝头重型渣土车', cabTop: '#3b82f6', cabBot: '#1e3a8a', trim: '#93c5fd', cargo: '#cbd5e1', plate: '冀J·6699', minSpd: 80, maxSpd: 112, reward: 80, widthScale: 1.06 },
    { name: '金黄百吨半挂', cabTop: '#f59e0b', cabBot: '#92400e', trim: '#fde68a', cargo: '#f1f5f9', plate: '豫A·9999', minSpd: 98, maxSpd: 134, reward: 115, widthScale: 1.12 },
    { name: '暗黑烈焰百吨王', cabTop: '#334155', cabBot: '#090d16', trim: '#f43f5e', cargo: '#475569', plate: '京A·BOSS', minSpd: 122, maxSpd: 168, reward: 185, widthScale: 1.18, isBoss: true },
  ];

  const CRASH_TIERS = [
    {
      maxRel: 105,
      tag: '🌾 乡间低空擦伤',
      theme: 'field',
      places: [
        { name: '村口小卖部遮阳棚', comment: '老板淡定地从棚顶把你捅了下来，顺手塞给你一根绿豆冰棍。' },
        { name: '路边水稻田泥坑', comment: '溅起三米高泥花，田里青蛙给你打了 9.8 分压水花。' },
      ],
    },
    {
      maxRel: 168,
      tag: '🌴 热带空中飞鸟',
      theme: 'palm',
      places: [
        { name: '隔壁镇大椰子树梢', comment: '你一头扎进椰子堆里，顺手震落了四颗大青椰。' },
        { name: '广场舞领队大妈的音箱旁', comment: '落地精准卡在《最炫民族风》的副歌鼓点上。' },
      ],
    },
    {
      maxRel: 250,
      tag: '✈️ 航空管制警告',
      theme: 'airport',
      places: [
        { name: '三亚凤凰机场跑道旁草坪', comment: '塔台紧急呼叫：有一只带两只轮子的不明大鸟强行降落！' },
        { name: '崖州湾海滩沙滩躺椅上', comment: '姿势非常优雅，游客以为你在演海上特技。' },
      ],
    },
    {
      maxRel: 365,
      tag: '🌩️ 对流层突破',
      theme: 'cloud',
      places: [
        { name: '跨海大桥 200 米斜拉索塔顶', comment: '风很大但视野极佳，能看清刚才那辆大货车逃跑的方向。' },
        { name: '三千米高空积雨云棉花糖里', comment: '云朵很软就是有点漏电，羽毛全炸成了蒲公英。' },
      ],
    },
    {
      maxRel: 520,
      tag: '🏔️ 世界屋脊空降',
      theme: 'everest',
      places: [
        { name: '珠穆朗玛峰顶测量觇标旁', comment: '登山队刚喘匀气，就看见一只戴墨镜的鹈鹕从天而降。' },
        { name: '平流层高空气象探测气球上', comment: '气象局大惊：30 公里高空检测到一只愤怒水鸟！' },
      ],
    },
    {
      maxRel: 740,
      tag: '🛰️ 第一宇宙速度',
      theme: 'orbit',
      places: [
        { name: '近地轨道空间站舷窗外', comment: '航天员隔着玻璃跟你挥手，拍下人类史上第一只轨道鹈鹕。' },
        { name: '地球同步气象卫星太阳能板上', comment: '顺手给卫星蹭了点电，两个车轮已经开始绕地球公转。' },
      ],
    },
    {
      maxRel: 1600,
      tag: '🌕 地月逃逸级创飞',
      theme: 'moon',
      places: [
        { name: '月球广寒宫桂花树下', comment: '玉兔递给你一碗胡萝卜汤，问你两轮车怎么只改引擎不装刹车。' },
        { name: '月球背面第谷环形山坑底', comment: '你回头望去，地球已经缩成了一颗悬挂在黑幕里的蓝色玻璃珠。' },
        { name: '地月拉格朗日 L2 点深空', comment: '韦伯太空望远镜拍到了你翻跟头的清晰高清特写。' },
      ],
    },
    {
      maxRel: 6500,
      tag: '🔴 跨行星深空创飞',
      theme: 'mars',
      places: [
        { name: '火星奥林帕斯山火山口', comment: '祝融号火星车发回最新照片：疑似发现超音速液氮水鸟遗迹。' },
        { name: '木星大红斑风暴眼上空', comment: '你踩着两轮车在气态巨行星大气里顺手冲了个浪。' },
        { name: '土星光环冰晶高速路', comment: '地球早已看不见了，你在土星环里继续逆行找大货车。' },
      ],
    },
    {
      maxRel: Infinity,
      tag: '🌌 跨星系光速创飞',
      theme: 'galaxy',
      places: [
        { name: '旅行者 1 号探测器高增益天线上', comment: 'NASA 收到神秘信号：一只喝满液氮的鹈鹕刚刚超车飞出了太阳系！' },
        { name: '提瓦特大陆蒙德城风神像手上', comment: '巴巴托斯都沉默了：你是怎么喝液氮一脚没踹到直接飞跨次元的？' },
        { name: '仙女座星系 M31 旋臂边缘', comment: '你回望银河系，它不过是一团飘在脚下的璀璨尘埃。' },
      ],
    },
  ];

  // =========================================================================
  // 2. 存档与装备综合属性统计
  // =========================================================================
  const SAVE_KEY = 'pelican_truck_kick_save_v1';
  const defaultSave = () => ({
    money: 0,
    totalKicks: 0,
    bestAltitude: 0,
    bestTruckDist: 0,
    bestCombo: 0,
    ownedVehicles: [0],
    equippedVehicle: 0,
    ownedSkins: ['classic', 'perlica'],
    equippedSkin: 'classic',
    ownedGear: ['scarf_red', 'hat_none', 'clothes_none', 'shoes_none'],
    equippedGear: {
      scarf: 'scarf_red',
      hat: 'hat_none',
      clothes: 'clothes_none',
      shoes: 'shoes_none',
    },
    upgrades: { kickWindow: 0, cooldown: 0, bounty: 0, nitro: 0 },
    airbags: 0,
    liquidNitrogen: 0,
    spaceTrucks: [],
  });

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultSave();
      const p = JSON.parse(raw);
      const base = defaultSave();
      const loadedSkins = Array.isArray(p.ownedSkins) && p.ownedSkins.length ? [...p.ownedSkins] : ['classic'];
      if (!loadedSkins.includes('perlica')) loadedSkins.push('perlica');
      return {
        ...base,
        ...p,
        upgrades: { ...base.upgrades, ...(p.upgrades || {}) },
        equippedGear: { ...base.equippedGear, ...(p.equippedGear || {}) },
        ownedVehicles: Array.isArray(p.ownedVehicles) && p.ownedVehicles.length ? p.ownedVehicles : [0],
        ownedSkins: loadedSkins,
        ownedGear: Array.isArray(p.ownedGear) && p.ownedGear.length ? p.ownedGear : base.ownedGear,
        spaceTrucks: Array.isArray(p.spaceTrucks) ? p.spaceTrucks.slice(-14) : [],
      };
    } catch {
      return defaultSave();
    }
  }

  let save = loadSave();
  function persistSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  }

  function getVehicle() {
    return VEHICLES[save.equippedVehicle] || VEHICLES[0];
  }

  function getSkin() {
    return SKINS.find((s) => s.id === save.equippedSkin) || SKINS[0];
  }

  function getEquippedGearStats() {
    let speedBonus = 0;
    let kickBonus = 0;
    let bountyBonus = getSkin().bountyBonus || 0;
    let windowBonus = 0;
    let blackFlashEase = 0;
    Object.values(save.equippedGear).forEach((gid) => {
      const g = GEARS.find((x) => x.id === gid);
      if (!g) return;
      if (g.speedBonus) speedBonus += g.speedBonus;
      if (g.kickBonus) kickBonus += g.kickBonus;
      if (g.bountyBonus) bountyBonus += g.bountyBonus;
      if (g.windowBonus) windowBonus += g.windowBonus;
      if (g.blackFlashEase) blackFlashEase += g.blackFlashEase;
    });
    return { speedBonus, kickBonus, bountyBonus, windowBonus, blackFlashEase };
  }

  // =========================================================================
  // 3. Web Audio API 音效引擎（含黑闪空间撕裂炸响！）
  // =========================================================================
  class SoundFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    playKickSwing() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(380, now);
      o.frequency.exponentialRampToValueAtTime(115, now + 0.13);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      o.connect(g).connect(ctx.destination);
      o.start(now); o.stop(now + 0.15);
    }
    playTruckKickHit(greedMult, isBlackFlash) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;

      // 超重低音震动冲击波
      const bass = ctx.createOscillator();
      const bg = ctx.createGain();
      bass.type = isBlackFlash ? 'sawtooth' : 'triangle';
      bass.frequency.setValueAtTime(isBlackFlash ? 260 : 170, now);
      bass.frequency.exponentialRampToValueAtTime(24, now + (isBlackFlash ? 0.52 : 0.28));
      bg.gain.setValueAtTime(isBlackFlash ? 0.55 : 0.36, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + (isBlackFlash ? 0.55 : 0.3));
      bass.connect(bg).connect(ctx.destination);
      bass.start(now); bass.stop(now + 0.58);

      // 黑闪专属：撕裂电弧爆裂音 + 空间震颤次低音！
      if (isBlackFlash) {
        const bufSize = Math.floor(ctx.sampleRate * 0.32);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          const env = Math.exp(-i / (ctx.sampleRate * 0.08));
          const crackle = (Math.random() * 2 - 1) * (i % 17 < 4 ? 1.4 : 0.45);
          ch[i] = Math.max(-1, Math.min(1, crackle * env));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.45, now);
        src.connect(ng).connect(ctx.destination);
        src.start(now);

        // 黑闪高音金属共振“嗡——！”
        const ring = ctx.createOscillator();
        const rg = ctx.createGain();
        ring.type = 'square';
        ring.frequency.setValueAtTime(1420, now);
        ring.frequency.exponentialRampToValueAtTime(180, now + 0.26);
        rg.gain.setValueAtTime(0.16, now);
        rg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        ring.connect(rg).connect(ctx.destination);
        ring.start(now); ring.stop(now + 0.3);
      }

      // 货车超远飞天多普勒滑音
      const fly = ctx.createOscillator();
      const fg = ctx.createGain();
      fly.type = 'sine';
      fly.frequency.setValueAtTime(isBlackFlash ? 820 : 540, now + 0.08);
      fly.frequency.exponentialRampToValueAtTime(isBlackFlash ? 1950 : 1280, now + 0.72);
      fg.gain.setValueAtTime(0.13, now + 0.08);
      fg.gain.exponentialRampToValueAtTime(0.001, now + 0.76);
      fly.connect(fg).connect(ctx.destination);
      fly.start(now + 0.08); fly.stop(now + 0.78);

      // 金币狂响
      const notes = isBlackFlash ? [880, 1108, 1318, 1760, 2093, 2637] : greedMult >= 2.2 ? [987, 1318, 1568] : [987, 1318];
      notes.forEach((f, i) => {
        const c = ctx.createOscillator();
        const cg = ctx.createGain();
        c.type = 'sine';
        c.frequency.setValueAtTime(f, now + 0.09 + i * 0.045);
        cg.gain.setValueAtTime(0.12, now + 0.09 + i * 0.045);
        cg.gain.exponentialRampToValueAtTime(0.001, now + 0.34 + i * 0.045);
        c.connect(cg).connect(ctx.destination);
        c.start(now + 0.09 + i * 0.045); c.stop(now + 0.36 + i * 0.045);
      });
    }
    playHorn() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [182, 228].forEach((f) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.08, now + 0.03);
        g.gain.setValueAtTime(0.08, now + 0.22);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        o.connect(g).connect(ctx.destination);
        o.start(now); o.stop(now + 0.38);
      });
    }
    playCrashLaunch() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufSize = Math.max(1, Math.floor(ctx.sampleRate * 0.35));
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.1));
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.32, now);
      noise.connect(ng).connect(ctx.destination);
      noise.start(now);

      const w = ctx.createOscillator();
      const wg = ctx.createGain();
      w.type = 'sine';
      w.frequency.setValueAtTime(320, now + 0.08);
      w.frequency.exponentialRampToValueAtTime(1220, now + 1.15);
      w.frequency.exponentialRampToValueAtTime(185, now + 2.65);
      wg.gain.setValueAtTime(0.11, now + 0.08);
      wg.gain.exponentialRampToValueAtTime(0.001, now + 2.8);
      w.connect(wg).connect(ctx.destination);
      w.start(now + 0.08); w.stop(now + 2.85);
    }
    playLandSplat() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(160, now);
      o.frequency.exponentialRampToValueAtTime(42, now + 0.24);
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      o.connect(g).connect(ctx.destination);
      o.start(now); o.stop(now + 0.28);
    }
    playAirbagBounce() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(180, now);
      o.frequency.exponentialRampToValueAtTime(520, now + 0.16);
      o.frequency.exponentialRampToValueAtTime(240, now + 0.3);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      o.connect(g).connect(ctx.destination);
      o.start(now); o.stop(now + 0.34);
    }
    playBuy() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [660, 880, 1174].forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + i * 0.06);
        g.gain.setValueAtTime(0.14, now + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.2);
        o.connect(g).connect(ctx.destination);
        o.start(now + i * 0.06); o.stop(now + i * 0.06 + 0.22);
      });
    }
    playLN2Ignite() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      // 高压液氮泄压嘶鸣 + 超音速推进爬升音
      const bufSize = Math.max(1, Math.floor(ctx.sampleRate * 0.45));
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.18));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.26, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      noise.connect(ng).connect(ctx.destination);
      noise.start(now);

      const sweep = ctx.createOscillator();
      const sg = ctx.createGain();
      sweep.type = 'sawtooth';
      sweep.frequency.setValueAtTime(190, now);
      sweep.frequency.exponentialRampToValueAtTime(1680, now + 0.55);
      sg.gain.setValueAtTime(0.16, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      sweep.connect(sg).connect(ctx.destination);
      sweep.start(now); sweep.stop(now + 0.6);
    }
  }
  const sfx = new SoundFX();

  function triggerHaptic(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) {}
  }

  // =========================================================================
  // 4. DOM 引用
  // =========================================================================
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const elMoney = document.getElementById('hud-money');
  const elKicks = document.getElementById('hud-kicks');
  const elAirbag = document.getElementById('hud-airbag');
  const elAirbagWrap = document.getElementById('hud-airbag-wrap');
  const elLn2 = document.getElementById('hud-ln2');
  const elLn2Wrap = document.getElementById('hud-ln2-wrap');
  const elSpeedBox = document.getElementById('speed-box');
  const elSpeed = document.getElementById('hud-speed');
  const elSpeedUnit = document.getElementById('hud-speed-unit');
  const elVehicle = document.getElementById('hud-vehicle');
  const elLane = document.getElementById('hud-lane');
  const elComboBadge = document.getElementById('combo-badge');
  const elComboNum = document.getElementById('combo-num');
  const elNitroWidget = document.getElementById('nitro-widget');
  const elNitroFill = document.getElementById('nitro-fill');
  const elLn2Widget = document.getElementById('ln2-widget');
  const elLn2Remain = document.getElementById('ln2-remain');
  const elLn2Fill = document.getElementById('ln2-fill');

  const elTimingHud = document.getElementById('timing-hud');
  const elTimingTitle = document.getElementById('timing-title');
  const elTimingMult = document.getElementById('timing-mult');
  const elZoneGood = document.getElementById('zone-good');
  const elZonePerfect = document.getElementById('zone-perfect');
  const elTimingCursor = document.getElementById('timing-cursor');

  const btnLeft = document.getElementById('btn-left');
  const btnRight = document.getElementById('btn-right');
  const btnKick = document.getElementById('btn-kick');
  const btnNitro = document.getElementById('btn-nitro');
  const btnLn2 = document.getElementById('btn-ln2');
  const btnLn2Sub = document.getElementById('btn-ln2-sub');
  const btnSkipCrash = document.getElementById('btn-skip-crash');
  const btnGarage = document.getElementById('btn-garage');
  const btnSound = document.getElementById('btn-sound');

  const startOverlay = document.getElementById('start-overlay');
  const crashOverlay = document.getElementById('crash-overlay');
  const garageOverlay = document.getElementById('garage-overlay');
  const garageList = document.getElementById('garage-list');
  const elGarageMoney = document.getElementById('garage-money');

  // =========================================================================
  // 5. 运行状态（含黑闪状态机、高频震屏、超远飞天货车）
  // =========================================================================
  let mode = 'menu';
  let prevModeBeforeGarage = 'menu';
  let activeGarageTab = 'vehicles';

  const keys = { left: false, right: false, up: false, down: false, nitro: false };

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  const game = {
    time: 0,
    roadDist: 0,
    wheelAngle: 0,
    curvePhase: 0,
    playerLane: 1,
    playerX: 0.52,
    leanAngle: 0,
    speed: 28,
    kickAnim: 0,
    kickMaxMultFX: 1.0,
    kickCooldown: 0,
    kickUsedThisSwing: false,
    invulnTimer: 0,
    hitstop: 0,
    shake: 0,
    shakeTime: 0,
    punchZoom: 0,        // 踹击瞬间画面弹冲放缩振动！
    flashAlpha: 0,
    blackFlash: null,    // 黑闪核心演出对象 { t, duration, x, y, bolts, isSuper }
    adrenaline: 0,
    camZoom: 1.0,
    nitroEnergy: 1.0,
    nitroActive: false,
    ln2Time: 0,
    ln2MaxTime: 8.0,
    runEarned: 0,
    runKicks: 0,
    combo: 0,
    spawnTimer: 1.4,
    trucks: [],
    flyingTrucks: [],
    runKickedTrucks: [],
    shockwaves: [],
    particles: [],
    popups: [],
    crashAnim: null,
  };

  function getKickProfile() {
    const gStats = getEquippedGearStats();
    const bonus = 1 + save.upgrades.kickWindow * 0.16 + gStats.windowBonus;
    const collisionZ = 18;
    const speedReach = Math.min(95, Math.max(0, (game.speed - 220) * 0.08));
    const kickMaxZ = Math.min(350, 168 * bonus + speedReach);
    const extremeZ = Math.min(82, 48 * (1 + save.upgrades.kickWindow * 0.1 + gStats.windowBonus * 0.5) + speedReach * 0.15);
    return { collisionZ, kickMaxZ, extremeZ };
  }

  function calcGreedMultiplier(z) {
    const { collisionZ, kickMaxZ } = getKickProfile();
    if (z > kickMaxZ || z < collisionZ) return 0;
    const closeness = Math.max(0, Math.min(1, (kickMaxZ - z) / (kickMaxZ - collisionZ)));
    // 距离太远（前 38% 射程）踢到几乎不给钱！杜绝早踢无脑白嫖！
    if (closeness < 0.38) {
      return 0.015 + (closeness / 0.38) * 0.045; // 0.015x ~ 0.06x
    }
    const t = (closeness - 0.38) / 0.62; // 0 -> 1
    return 0.2 + 11.8 * Math.pow(t, 2.35);
  }

  function getKickCooldownMax() {
    return Math.max(0.26, 0.7 * (1 - save.upgrades.cooldown * 0.12));
  }

  function resetRun() {
    const veh = getVehicle();
    game.playerLane = 1;
    game.playerX = 0.52;
    game.leanAngle = 0;
    game.speed = Math.max(26, veh.maxSpeed * 0.58);
    game.kickAnim = 0;
    game.kickMaxMultFX = 1.0;
    game.kickCooldown = 0;
    game.kickUsedThisSwing = false;
    game.invulnTimer = 0;
    game.hitstop = 0;
    game.shake = 0;
    game.shakeTime = 0;
    game.punchZoom = 0;
    game.flashAlpha = 0;
    game.blackFlash = null;
    game.adrenaline = 0;
    game.camZoom = 1.0;
    game.nitroEnergy = 1.0;
    game.nitroActive = false;
    game.ln2Time = 0;
    game.ln2MaxTime = 8.0;
    game.runEarned = 0;
    game.runKicks = 0;
    game.combo = 0;
    game.spawnTimer = 1.2;
    game.trucks = [];
    game.flyingTrucks = [];
    game.runKickedTrucks = [];
    game.shockwaves = [];
    game.particles = [];
    game.popups = [];
    game.crashAnim = null;
    updateHUD();
  }

  function startRun() {
    sfx.ensure();
    resetRun();
    startOverlay.classList.add('hidden');
    crashOverlay.classList.add('hidden');
    garageOverlay.classList.add('hidden');
    if (btnSkipCrash) btnSkipCrash.classList.add('hidden');
    mode = 'playing';
  }

  /** 消耗 1 瓶超低温液氮（¥100,000/瓶），彻底打破车子限速并可连续叠加无限加速！ */
  function triggerLiquidNitrogen() {
    if (mode !== 'playing') return;
    if ((save.liquidNitrogen || 0) <= 0) {
      addPopup('❄️ 没有液氮瓶！去车库【能力道具】购买（¥100,000/瓶）', W * 0.5, H * 0.42, '#67e8f9', 22);
      return;
    }
    save.liquidNitrogen -= 1;
    persistSave();
    game.ln2Time += 8.0;
    game.ln2MaxTime = Math.max(8.0, game.ln2Time);
    game.shake = Math.max(game.shake, 18);
    game.punchZoom = Math.max(game.punchZoom, 0.11);
    game.flashAlpha = Math.max(game.flashAlpha, 0.3);
    sfx.ensure();
    sfx.playLN2Ignite();
    triggerHaptic([30, 15, 65]);

    const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240);
    const py = H * 0.80;
    game.shockwaves.push({
      x: px,
      y: py,
      r: 18,
      maxR: 260,
      color: '#67e8f9',
      innerColor: '#ffffff',
      life: 0.45,
      maxLife: 0.45,
    });
    spawnBurst(px, py, 32, ['#ffffff', '#e0f2fe', '#67e8f9', '#0ea5e9'], 140, 520, 4, 11);
    addPopup(`❄️ 液氮注入！限速已彻底解除！(${game.ln2Time.toFixed(0)}s)`, W * 0.5, H * 0.36, '#67e8f9', 32);
    updateHUD();
  }

  // =========================================================================
  // 6. 黑闪闪电生成、超远飞天大货车物理 & 撞击判定
  // =========================================================================
  function spawnBlackFlash(cx, cy, isSuper) {
    const boltCount = isSuper ? 12 : 8;
    const bolts = [];
    for (let i = 0; i < boltCount; i++) {
      const baseAngle = (i / boltCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const segs = 6 + Math.floor(Math.random() * 4);
      const maxLen = (isSuper ? 260 : 180) + Math.random() * (isSuper ? 240 : 130);
      const pts = [{ x: cx, y: cy }];
      for (let s = 1; s <= segs; s++) {
        const frac = s / segs;
        const r = frac * maxLen;
        const jitter = (Math.random() - 0.5) * (isSuper ? 68 : 44) * Math.sin(frac * Math.PI);
        const perp = baseAngle + Math.PI / 2;
        pts.push({
          x: cx + Math.cos(baseAngle) * r + Math.cos(perp) * jitter,
          y: cy + Math.sin(baseAngle) * r + Math.sin(perp) * jitter,
        });
      }
      bolts.push({ pts, width: (isSuper ? 11 : 7) + Math.random() * 5 });
    }

    game.blackFlash = {
      t: 0,
      duration: isSuper ? 0.58 : 0.40,
      x: cx,
      y: cy,
      bolts,
      isSuper,
    };
  }

  function spawnTruck() {
    const vehIdx = save.equippedVehicle;
    const maxTier = Math.min(TRUCK_TYPES.length - 1, 1 + Math.floor(vehIdx / 2) + (game.runKicks >= 4 ? 1 : 0));
    const tDef = TRUCK_TYPES[Math.floor(Math.random() * (maxTier + 1))];
    const spd = tDef.minSpd + Math.random() * (tDef.maxSpd - tDef.minSpd);

    // 左右两道全程逆行都会来车！同时防“双车并排封死墙”，保证总能横跳闪避或连环踹飞
    let lane = Math.random() < 0.5 ? -1 : 1;
    const otherBlocked = game.trucks.some((t) => (t.lane || -1) === -lane && t.z > 650);
    const sameBlocked = game.trucks.some((t) => (t.lane || -1) === lane && t.z > 700);
    if (otherBlocked && !sameBlocked) {
      // 另一道刚刷了近车，把这辆错开放到另一道后方或同道，绝不形成并排必死墙
      // （若同道也没车，放同道保持错位安全缝隙）
    } else if (sameBlocked && !otherBlocked) {
      lane = -lane;
    }
    const spawnZ = game.trucks.some((t) => (t.lane || -1) !== lane && Math.abs(t.z - 980) < 260) ? 1160 : 980;
    game.trucks.push({ ...tDef, lane, z: spawnZ, speed: spd, honked: false, kicked: false });
  }

  function addPopup(text, x, y, color, size = 34) {
    game.popups.push({ text, x, y, color, size, life: 1.25, vy: -84 });
  }

  function spawnBurst(x, y, count, colors, sMin = 120, sMax = 480, szMin = 4, szMax = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = sMin + Math.random() * (sMax - sMin);
      game.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 110,
        size: szMin + Math.random() * (szMax - szMin),
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0.55 + Math.random() * 0.55,
        maxLife: 1.1,
        gravity: 540,
      });
    }
  }

  function formatAltitude(m) {
    if (m >= 9.46e15) return `${(m / 9.4607e15).toFixed(2)} 光年`;
    if (m >= 1e11) return `${(m / 1e11).toFixed(2)} 亿 km`;
    if (m >= 1000000) return `${(m / 1000).toLocaleString('zh-CN', { maximumFractionDigits: 0 })} km`;
    if (m >= 10000) return `${(m / 1000).toFixed(1)} km`;
    if (m >= 1000) return `${(m / 1000).toFixed(2)} km`;
    return `${Math.round(m).toLocaleString('zh-CN')} m`;
  }

  function computeCrashPhysics(mySpd, truckSpd) {
    const rel = mySpd + truckSpd;
    let altM;
    if (rel < 250) altM = 0.0044 * rel * rel + 0.14 * rel;
    else if (rel < 500) altM = 290 + Math.pow((rel - 240) / 14, 2.6) * 28;
    else if (rel < 740) altM = 12500 + Math.pow(rel - 480, 2.35) * 440;
    else if (rel < 1400) altM = 384400000 * (0.85 + Math.pow((rel - 740) / 300, 1.45));
    else altM = 1450000000 + Math.pow(rel - 1350, 2.75) * 180000;

    const distM = altM * (2.65 + Math.random() * 0.75);
    const tier = CRASH_TIERS.find((t) => rel < t.maxRel) || CRASH_TIERS[CRASH_TIERS.length - 1];
    const place = tier.places[Math.floor(Math.random() * tier.places.length)];
    return {
      mySpd: Math.round(mySpd),
      truckSpd: Math.round(truckSpd),
      relSpd: Math.round(rel),
      altM,
      distM,
      tierTag: tier.tag,
      theme: tier.theme,
      placeName: place.name,
      comment: place.comment,
    };
  }

  function triggerKick() {
    if (mode !== 'playing' || game.kickCooldown > 0) return;
    sfx.ensure();
    sfx.playKickSwing();
    game.kickAnim = 0.36;
    game.kickMaxMultFX = 1.0;
    game.kickCooldown = getKickCooldownMax();
    game.kickUsedThisSwing = false;
    checkKickHit();
  }

  function checkKickHit() {
    if (game.kickUsedThisSwing || game.kickAnim <= 0.1) return;

    const { collisionZ, kickMaxZ } = getKickProfile();
    let targetIdx = -1;
    let minZ = Infinity;
    for (let i = 0; i < game.trucks.length; i++) {
      const tr = game.trucks[i];
      const lane = tr.lane || -1;
      const inSameLane = (lane < 0 && game.playerX < 0.14) || (lane > 0 && game.playerX > -0.14);
      if (inSameLane && !tr.kicked && tr.z >= collisionZ && tr.z <= kickMaxZ && tr.z < minZ) {
        minZ = tr.z;
        targetIdx = i;
      }
    }
    if (targetIdx === -1) return;

    const tr = game.trucks[targetIdx];
    const trLane = tr.lane || -1;
    game.kickUsedThisSwing = true;
    game.trucks.splice(targetIdx, 1);

    const veh = getVehicle();
    const gStats = getEquippedGearStats();

    // 1. 越靠近（z越小）倍率越高（太远几乎不给钱，贴脸最高 12×！）
    const greedMult = calcGreedMultiplier(tr.z);
    const isTooFar = greedMult < 0.15;
    game.kickMaxMultFX = greedMult;

    // 2. 速度越快 + 靠越近 + 载具/锁鞋踢力越高 => 大货车被踹飞得越高越远！
    const relSpeed = game.speed + tr.speed;
    const totalPower = veh.kickPower * (1 + gStats.kickBonus);
    const truckPeakAltM = isTooFar
      ? Math.round(6 + Math.random() * 10)
      : Math.round((22 + Math.pow(relSpeed / 18, 1.75) * 6.5) * Math.pow(greedMult, 1.15) * totalPower);
    const truckFlyDistM = isTooFar
      ? Math.round(14 + Math.random() * 16)
      : Math.round(truckPeakAltM * (2.8 + Math.random() * 0.6));
    if (truckFlyDistM > save.bestTruckDist) save.bestTruckDist = truckFlyDistM;

    // 3. 判定是否触发「⚡ 黑闪 BLACK FLASH」！（靠近重踹必触发，穿雷电黑闪战靴门槛更低！）
    const bfThreshold = Math.max(1.8, 3.2 - gStats.blackFlashEase);
    const isBlackFlash = !isTooFar && greedMult >= bfThreshold;
    const isSuperBF = !isTooFar && greedMult >= 5.5;

    if (isTooFar) {
      game.combo = 0; // 太早瞎踢断连击！
    } else {
      game.combo += 1;
      if (game.combo > save.bestCombo) save.bestCombo = game.combo;
    }
    game.runKicks += 1;
    save.totalKicks += 1;

    // 4. 金币奖励：太远踢到几乎不给钱（¥1~¥5）；贴脸踢才享受速度×距离×连击×黑闪叠乘暴富！
    let earned;
    if (isTooFar) {
      earned = Math.max(1, Math.min(5, Math.round(tr.reward * greedMult)));
    } else {
      const speedMult = 1 + Math.pow(Math.max(0, relSpeed - 70) / 110, 1.25);
      const distBonusMult = 1 + Math.min(3.5, Math.log10(Math.max(10, truckFlyDistM)) * 0.32);
      const comboMult = 1 + Math.min(2.4, (game.combo - 1) * 0.22);
      const upgradeMult = 1 + save.upgrades.bounty * 0.4 + gStats.bountyBonus;
      const bfMult = isBlackFlash ? 1.35 : 1.0;
      earned = Math.round(tr.reward * greedMult * speedMult * distBonusMult * comboMult * upgradeMult * bfMult);
    }

    const KICKED_TRUCK_QUOTES = [
      '卧槽你也上来了？！',
      '刚才那脚好痛啊哥！',
      '救命，回不去地球了！',
      '别挤，这片天我先来的！',
      '交警！这里有人踹车上天！',
      '顺路捎我回高速呗？',
      '我的货全洒大气层了！',
      '哥们你咋也飞过来了hhh',
    ];
    const kickedRecord = {
      cabTop: tr.cabTop,
      cabBot: tr.cabBot,
      trim: tr.trim,
      cargo: tr.cargo,
      plate: tr.plate,
      name: tr.name,
      widthScale: tr.widthScale || 1.0,
      altM: Math.max(25, truckPeakAltM),
      distM: Math.max(40, truckFlyDistM),
      quote: KICKED_TRUCK_QUOTES[Math.floor(Math.random() * KICKED_TRUCK_QUOTES.length)],
    };
    game.runKickedTrucks.push(kickedRecord);
    if (game.runKickedTrucks.length > 14) game.runKickedTrucks.shift();
    if (!Array.isArray(save.spaceTrucks)) save.spaceTrucks = [];
    save.spaceTrucks.push(kickedRecord);
    if (save.spaceTrucks.length > 14) save.spaceTrucks.shift();

    save.money += earned;
    game.runEarned += earned;
    persistSave();

    // 5. 拳拳到肉的强烈振动感 + 黑闪特效！（精准锁定左/右车道货车当前屏幕撞击点）
    const pHit = projectRoad(Math.max(2, tr.z), H * 0.38);
    const impactX = pHit.cx + trLane * pHit.roadHalfW * 0.5;
    const impactY = pHit.y;
    const initScale = Math.max(0.45, Math.min(1.25, pHit.k * 1.62 * tr.widthScale));
    const fxX = impactX;
    const fxY = Math.max(H * 0.25, impactY - 88 * initScale);

    if (isTooFar) {
      game.hitstop = 0;
      game.shake = 5;
      game.punchZoom = 0.01;
      game.flashAlpha = 0.06;
    } else if (isBlackFlash) {
      game.hitstop = isSuperBF ? 0.22 : 0.16;
      game.shake = isSuperBF ? 44 : 32;
      game.punchZoom = isSuperBF ? 0.16 : 0.11;
      game.flashAlpha = 0.35;
      spawnBlackFlash(fxX, fxY, isSuperBF);
      triggerHaptic(isSuperBF ? [55, 25, 120, 30, 60] : [40, 20, 90]);
    } else {
      game.hitstop = greedMult >= 1.8 ? 0.09 : 0.05;
      game.shake = greedMult >= 1.8 ? 22 : 13;
      game.punchZoom = 0.06;
      game.flashAlpha = 0.25;
      triggerHaptic([30, 15, 40]);
    }

    sfx.playTruckKickHit(greedMult, isBlackFlash);
    if (!isTooFar && save.upgrades.nitro > 0) game.nitroEnergy = Math.min(1, game.nitroEnergy + 0.38);

    // 双层冲击波环（黑闪时为猩红+漆黑震荡环！）
    game.shockwaves.push({
      x: fxX,
      y: fxY,
      r: 20,
      maxR: isBlackFlash ? 340 : 190,
      color: isBlackFlash ? '#ef4444' : '#fde047',
      innerColor: isBlackFlash ? '#090d16' : null,
      life: isBlackFlash ? 0.55 : 0.4,
      maxLife: isBlackFlash ? 0.55 : 0.4,
    });

    // 6. 大货车超长抛物线飞天追踪（清晰看见它拖着白烟火星一路飞到天边变星星！）
    const targetSkyX = W * (0.14 + Math.random() * 0.68);
    const targetSkyY = H * Math.max(0.08, 0.34 - Math.min(0.24, Math.log10(Math.max(10, truckPeakAltM)) * 0.06));
    const apexY = Math.max(H * 0.04, targetSkyY - H * (0.16 + Math.min(0.22, greedMult * 0.024)));
    game.flyingTrucks.push({
      ...tr,
      t: 0,
      duration: Math.min(3.8, 2.2 + Math.log10(Math.max(10, truckFlyDistM)) * 0.45),
      startX: impactX,
      startY: impactY,
      endX: targetSkyX,
      endY: targetSkyY,
      apexY,
      x: impactX,
      y: impactY,
      rot: 0,
      vrot: (Math.random() > 0.5 ? 1 : -1) * (11 + greedMult * 1.4),
      initScale,
      scale: initScale,
      peakAltM: truckPeakAltM,
      flyDistM: truckFlyDistM,
      trail: [],
      twinkled: false,
      isBlackFlash,
    });

    const burstColors = isBlackFlash
      ? ['#090d16', '#ef4444', '#dc2626', '#fde047', '#ffffff']
      : ['#fde047', '#f97316', '#ffffff', '#38bdf8'];
    spawnBurst(fxX, fxY, isBlackFlash ? 54 : 26, burstColors, 180, 680, 4, 14);

    if (isTooFar) {
      addPopup(`💨 踢太远了！几乎没钱 +¥${earned}（忍住等贴脸！）`, W * 0.5, H * 0.42, '#cbd5e1', 26);
    } else if (isSuperBF) {
      addPopup(`⚡ 黑闪 · BLACK FLASH ${greedMult.toFixed(1)}×!!`, W * 0.5, H * 0.35, '#ef4444', 44);
      addPopup(`🚚 踹飞 ${formatAltitude(truckFlyDistM)} (高 ${formatAltitude(truckPeakAltM)})  +¥${earned.toLocaleString('zh-CN')}`, W * 0.5, H * 0.43, '#fde047', 30);
    } else if (isBlackFlash) {
      addPopup(`⚡ 黑闪爆踹 ${greedMult.toFixed(1)}×!  +¥${earned.toLocaleString('zh-CN')}`, W * 0.5, H * 0.38, '#ff4d4f', 38);
      addPopup(`🚚 货车飞出 ${formatAltitude(truckFlyDistM)} · 高度 ${formatAltitude(truckPeakAltM)}`, W * 0.5, H * 0.45, '#fde047', 24);
    } else {
      addPopup(`🦵 踹飞 ${formatAltitude(truckFlyDistM)} (${greedMult.toFixed(1)}×)  +¥${earned.toLocaleString('zh-CN')}`, W * 0.5, H * 0.42, '#4ade80', 30);
    }
    updateHUD();
  }

  function triggerPlayerCrash(truck) {
    const trLane = truck.lane || -1;
    if (save.airbags > 0) {
      save.airbags -= 1;
      persistSave();
      game.invulnTimer = 1.6;
      game.playerLane = -trLane;
      game.shake = 22;
      game.flashAlpha = 0.45;
      sfx.playAirbagBounce();
      triggerHaptic([35, 25, 35]);
      const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240);
      spawnBurst(px, H * 0.72, 26, ['#e0f2fe', '#7dd3fc', '#ffffff'], 150, 460, 6, 14);
      addPopup('🛡️ 气囊弹飞保命！瞬间变道躲避', W * 0.5, H * 0.44, '#7dd3fc', 30);
      updateHUD();
      return;
    }

    const data = computeCrashPhysics(game.speed, truck.speed);
    if (data.altM > save.bestAltitude) {
      save.bestAltitude = data.altM;
      persistSave();
    }

    sfx.playCrashLaunch();
    triggerHaptic([80, 40, 150]);
    game.shake = 36;
    game.flashAlpha = 0.85;
    mode = 'crashing';
    elTimingHud.classList.add('hidden');
    if (btnSkipCrash) btnSkipCrash.classList.add('hidden');

    // 飞得越远，飞得越久！低空 ~3.4s，大气层/空间站 ~7.5s，飞出地球/月球/火星/深空长达 10~12.5s！
    const logAlt = Math.log10(Math.max(10, data.altM));
    const duration = Math.max(3.2, Math.min(12.5, 2.0 + logAlt * 1.05));
    const isSpaceFlight = data.altM >= 150000; // >= 150 km：直接冲出大气层、飞离地球！

    const horizonY = H * 0.38;
    const playerStartX = W * 0.5 + game.playerX * Math.min(W * 0.34, 240);
    const playerStartY = H * 0.86;
    const feathers = Array.from({ length: 34 }, () => ({
      x: playerStartX,
      y: playerStartY - 60,
      vx: (Math.random() - 0.5) * 340,
      vy: -140 - Math.random() * 360,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 12,
    }));

    // 收集你刚刚踹上天（以及历史滞留在空中/太空）的大货车，创飞路上直接重逢！！
    const pool = [...game.runKickedTrucks];
    const hist = Array.isArray(save.spaceTrucks) ? save.spaceTrucks : [];
    for (let i = hist.length - 1; i >= 0 && pool.length < 10; i--) {
      if (!pool.includes(hist[i])) pool.push(hist[i]);
    }
    const maxFlightLog = Math.log10(Math.max(20, data.altM + 1));
    // 把你踹飞的卡车按它们真实被踹飞的海拔（以及略微错开的左右位置）排布在你的升空航线上！
    const encounteredTrucks = pool.slice(-9).map((kt, idx) => {
      const rawLog = Math.log10(Math.max(25, kt.altM || 60));
      // 如果卡车海拔远超本次创飞高度，就把最靠前的几辆贴近航线分布，保证你总能看见自己踹飞的车！
      let placedLog = rawLog;
      if (rawLog > maxFlightLog + 0.35) {
        placedLog = Math.max(1.3, maxFlightLog * (0.35 + ((idx % 4) * 0.17)));
      } else if (isSpaceFlight && rawLog < 2.2 && idx >= pool.length - 3) {
        // 太空长途飞行时，顺手把其中几辆最新踹飞的车漂流到平流层/近地轨道/月球附近，一路偶遇更爆笑！
        placedLog = Math.min(maxFlightLog * 0.88, 3.2 + (idx % 4) * ((maxFlightLog - 3.0) / 4.2));
      }
      const onRight = idx % 2 === 0;
      return {
        ...kt,
        logAlt: placedLog,
        xFrac: onRight ? 0.68 + (idx % 3) * 0.065 : 0.17 + (idx % 3) * 0.065,
        spinDir: onRight ? 1 : -1,
        spinSpd: 1.4 + (idx % 4) * 0.65,
        seed: idx * 2.17 + 0.5,
      };
    });

    game.crashAnim = {
      t: 0,
      duration,
      isSpaceFlight,
      starScroll: 0,
      landedPlayed: false,
      data,
      feathers,
      vehicle: getVehicle(),
      killerTruck: { ...truck, lane: trLane, z: 18 },
      encounteredTrucks,
      startX: playerStartX,
      startY: playerStartY,
      baseHorizonY: horizonY,
      impactDust: [],
    };
  }

  function showCrashModal(data) {
    mode = 'crashed';
    if (btnSkipCrash) btnSkipCrash.classList.add('hidden');
    document.getElementById('crash-tier-tag').textContent = data.tierTag;
    document.getElementById('crash-headline').textContent =
      data.relSpd >= 1600
        ? '液氮拉爆直接超光速！地球早已缩成一粒蓝尘！'
        : data.relSpd >= 500
          ? '贪黑闪贪过头！你连人带两轮直接创出地球！'
          : '贪晚了半拍！你被百吨王一头创飞了！';
    document.getElementById('crash-location').textContent = data.placeName;
    document.getElementById('crash-comment').textContent = data.comment;
    document.getElementById('crash-rel-speed').textContent = `${data.relSpd.toLocaleString('zh-CN')} km/h`;
    document.getElementById('crash-speed-detail').textContent = `你 ${data.mySpd.toLocaleString('zh-CN')} + 货车 ${data.truckSpd}`;
    document.getElementById('crash-altitude').textContent = formatAltitude(data.altM);
    document.getElementById('crash-best-alt').textContent = `历史最高 ${formatAltitude(save.bestAltitude)}`;
    document.getElementById('crash-distance').textContent = formatAltitude(data.distM);
    document.getElementById('crash-earned').textContent = `+¥ ${game.runEarned.toLocaleString('zh-CN')}`;
    document.getElementById('crash-kicks-run').textContent = `本局踢飞 ${game.runKicks} 辆大货车`;
    crashOverlay.classList.remove('hidden');
  }

  // =========================================================================
  // 7. HUD & 4 标签改装车库（座驾 / 皮肤 / 围巾帽子衣服锁鞋 / 道具与液氮）
  // =========================================================================
  function updateHUD() {
    const veh = getVehicle();
    const gStats = getEquippedGearStats();
    const effectiveMaxSpeed = veh.maxSpeed * (1 + gStats.speedBonus);

    elMoney.textContent = save.money.toLocaleString('zh-CN');
    elKicks.textContent = game.runKicks;
    elAirbag.textContent = save.airbags;
    elAirbagWrap.classList.toggle('hidden', save.airbags <= 0 && mode === 'playing');

    const ln2Count = save.liquidNitrogen || 0;
    if (elLn2) elLn2.textContent = ln2Count;

    elSpeed.textContent = Math.round(game.speed).toLocaleString('zh-CN');
    if (elSpeedUnit) {
      elSpeedUnit.textContent = game.speed >= 1225 ? `km/h · Mach ${(game.speed / 1225).toFixed(1)}` : 'km/h';
    }
    if (elSpeedBox) {
      elSpeedBox.classList.toggle('ln2-overdrive', game.ln2Time > 0 || game.speed > effectiveMaxSpeed * 1.18);
    }
    elVehicle.textContent = game.ln2Time > 0 ? `${veh.name} · ❄️限速已解除` : veh.name;

    // 全程双向逆行提示！
    elLane.classList.add('danger');
    if (game.playerLane < 0) {
      elLane.textContent = '⚠️ 全程逆行 · 左道迎战百吨王！左右都来车！';
      btnLeft.classList.add('selected');
      btnRight.classList.remove('selected');
    } else {
      elLane.textContent = '⚠️ 全程逆行 · 右道迎战百吨王！左右横跳连踹！';
      btnRight.classList.add('selected');
      btnLeft.classList.remove('selected');
    }

    if (game.combo >= 2 && mode === 'playing') {
      elComboBadge.classList.remove('hidden');
      elComboNum.textContent = `x${game.combo}`;
    } else {
      elComboBadge.classList.add('hidden');
    }

    const hasNitro = save.upgrades.nitro > 0;
    elNitroWidget.classList.toggle('hidden', !hasNitro);
    btnNitro.classList.toggle('hidden', !hasNitro);
    elNitroFill.style.width = `${Math.round(game.nitroEnergy * 100)}%`;

    if (elLn2Widget) {
      const burning = game.ln2Time > 0 && mode === 'playing';
      elLn2Widget.classList.toggle('hidden', !burning);
      if (burning) {
        if (elLn2Remain) elLn2Remain.textContent = `${game.ln2Time.toFixed(1)}s`;
        if (elLn2Fill) elLn2Fill.style.width = `${Math.min(100, Math.round((game.ln2Time / Math.max(8, game.ln2MaxTime)) * 100))}%`;
      }
    }
    if (btnLn2) {
      btnLn2.classList.toggle('empty', ln2Count <= 0 && game.ln2Time <= 0);
      btnLn2.classList.toggle('burning', game.ln2Time > 0);
      if (btnLn2Sub) {
        btnLn2Sub.textContent = game.ln2Time > 0
          ? `加速中 ${game.ln2Time.toFixed(1)}s · 剩${ln2Count}`
          : (ln2Count > 0 ? `E · 剩 ${ln2Count} 瓶` : '¥10万/瓶(车库)');
      }
    }

    btnKick.classList.toggle('cooldown', game.kickCooldown > 0.05);
  }

  function renderGarage() {
    elGarageMoney.textContent = save.money.toLocaleString('zh-CN');
    garageList.innerHTML = '';

    if (activeGarageTab === 'vehicles') {
      VEHICLES.forEach((v) => {
        const owned = save.ownedVehicles.includes(v.id);
        const equipped = save.equippedVehicle === v.id;
        const card = document.createElement('div');
        card.className = `shop-card${equipped ? ' equipped' : ''}`;
        const btnHtml = equipped
          ? `<button class="shop-btn active-tag" disabled>已装备</button>`
          : owned
            ? `<button class="shop-btn equip" data-equip-veh="${v.id}">换乘这辆</button>`
            : `<button class="shop-btn buy" data-buy-veh="${v.id}" ${save.money >= v.price ? '' : 'disabled'}>💰 ${v.price}</button>`;
        card.innerHTML = `
          <div class="shop-info">
            <div class="shop-emoji">${v.emoji}</div>
            <div><div class="shop-title">${v.name}</div><div class="shop-meta">${v.desc}</div></div>
          </div>
          ${btnHtml}
        `;
        garageList.appendChild(card);
      });
    } else if (activeGarageTab === 'skins') {
      SKINS.forEach((s) => {
        const owned = save.ownedSkins.includes(s.id);
        const equipped = save.equippedSkin === s.id;
        const card = document.createElement('div');
        card.className = `shop-card${equipped ? ' equipped' : ''}`;
        const btnHtml = equipped
          ? `<button class="shop-btn active-tag" disabled>穿戴中</button>`
          : owned
            ? `<button class="shop-btn equip" data-equip-skin="${s.id}">换上皮肤</button>`
            : `<button class="shop-btn buy" data-buy-skin="${s.id}" ${save.money >= s.price ? '' : 'disabled'}>💰 ${s.price}</button>`;
        const swatchStyle = s.rainbow
          ? 'background: linear-gradient(135deg, #f43f5e, #f59e0b, #22c55e, #3b82f6, #a855f7);'
          : s.isPerlica
            ? 'background: linear-gradient(135deg, #f7f8f3 0%, #e2e8f0 45%, #38bdf8 75%, #ef4444 100%);'
            : `background: linear-gradient(135deg, ${s.bodyLight}, ${s.bodyDark});`;
        card.innerHTML = `
          <div class="shop-info">
            <div class="shop-emoji" style="${swatchStyle}">${s.emoji}</div>
            <div><div class="shop-title">${s.name}</div><div class="shop-meta">${s.desc}</div></div>
          </div>
          ${btnHtml}
        `;
        garageList.appendChild(card);
      });
    } else if (activeGarageTab === 'gear') {
      GEAR_SLOTS.forEach(({ slot, title }) => {
        const heading = document.createElement('div');
        heading.className = 'gear-group-title';
        heading.textContent = title;
        garageList.appendChild(heading);

        GEARS.filter((g) => g.slot === slot).forEach((g) => {
          const owned = save.ownedGear.includes(g.id);
          const equipped = save.equippedGear[slot] === g.id;
          const card = document.createElement('div');
          card.className = `shop-card${equipped ? ' equipped' : ''}`;
          const btnHtml = equipped
            ? `<button class="shop-btn active-tag" disabled>穿戴中</button>`
            : owned
              ? `<button class="shop-btn equip" data-equip-gear="${g.id}">穿戴装备</button>`
              : `<button class="shop-btn buy" data-buy-gear="${g.id}" ${save.money >= g.price ? '' : 'disabled'}>💰 ${g.price}</button>`;
          card.innerHTML = `
            <div class="shop-info">
              <div class="shop-emoji">${g.emoji}</div>
              <div><div class="shop-title">${g.name}</div><div class="shop-meta">${g.desc}</div></div>
            </div>
            ${btnHtml}
          `;
          garageList.appendChild(card);
        });
      });
    } else {
      UPGRADE_DEFS.forEach((u) => {
        const card = document.createElement('div');
        card.className = 'shop-card';
        if (u.consumable) {
          const field = u.consumableKey || 'airbags';
          const cnt = save[field] || 0;
          const isMax = cnt >= u.maxStock;
          const stockText = u.maxStock >= 999 ? `持有 ${cnt} 瓶` : `${cnt}/${u.maxStock}`;
          card.innerHTML = `
            <div class="shop-info">
              <div class="shop-emoji">${u.emoji}</div>
              <div><div class="shop-title">${u.name} (${stockText})</div><div class="shop-meta">${u.desc(cnt)}</div></div>
            </div>
            ${isMax ? `<button class="shop-btn active-tag" disabled>已装满</button>` : `<button class="shop-btn buy" data-buy-consumable="${field}" ${save.money >= u.price ? '' : 'disabled'}>💰 ${u.price.toLocaleString('zh-CN')}</button>`}
          `;
        } else {
          const lv = save.upgrades[u.key] || 0;
          const isMax = lv >= u.maxLevel;
          const cost = Math.round(u.basePrice * Math.pow(u.priceMult, lv));
          card.innerHTML = `
            <div class="shop-info">
              <div class="shop-emoji">${u.emoji}</div>
              <div><div class="shop-title">${u.name} · Lv.${lv}/${u.maxLevel}</div><div class="shop-meta">${u.desc(lv)}</div></div>
            </div>
            ${isMax ? `<button class="shop-btn active-tag" disabled>已满级</button>` : `<button class="shop-btn buy" data-buy-up="${u.key}" ${save.money >= cost ? '' : 'disabled'}>💰 ${cost.toLocaleString('zh-CN')}</button>`}
          `;
        }
        garageList.appendChild(card);
      });
    }
  }

  garageList.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;

    if (btn.dataset.equipVeh !== undefined) {
      save.equippedVehicle = Number(btn.dataset.equipVeh);
      persistSave(); sfx.playBuy(); renderGarage(); updateHUD(); return;
    }
    if (btn.dataset.buyVeh !== undefined) {
      const id = Number(btn.dataset.buyVeh);
      const v = VEHICLES[id];
      if (v && save.money >= v.price && !save.ownedVehicles.includes(id)) {
        save.money -= v.price; save.ownedVehicles.push(id); save.equippedVehicle = id;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
      return;
    }
    if (btn.dataset.equipSkin) {
      save.equippedSkin = btn.dataset.equipSkin;
      persistSave(); sfx.playBuy(); renderGarage(); updateHUD(); return;
    }
    if (btn.dataset.buySkin) {
      const s = SKINS.find((x) => x.id === btn.dataset.buySkin);
      if (s && save.money >= s.price && !save.ownedSkins.includes(s.id)) {
        save.money -= s.price; save.ownedSkins.push(s.id); save.equippedSkin = s.id;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
      return;
    }
    if (btn.dataset.equipGear) {
      const g = GEARS.find((x) => x.id === btn.dataset.equipGear);
      if (g) {
        save.equippedGear[g.slot] = g.id;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
      return;
    }
    if (btn.dataset.buyGear) {
      const g = GEARS.find((x) => x.id === btn.dataset.buyGear);
      if (g && save.money >= g.price && !save.ownedGear.includes(g.id)) {
        save.money -= g.price; save.ownedGear.push(g.id); save.equippedGear[g.slot] = g.id;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
      return;
    }
    if (btn.dataset.buyUp) {
      const u = UPGRADE_DEFS.find((x) => x.key === btn.dataset.buyUp);
      if (!u) return;
      const lv = save.upgrades[u.key] || 0;
      const cost = Math.round(u.basePrice * Math.pow(u.priceMult, lv));
      if (lv < u.maxLevel && save.money >= cost) {
        save.money -= cost; save.upgrades[u.key] = lv + 1;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
      return;
    }
    if (btn.dataset.buyConsumable) {
      const field = btn.dataset.buyConsumable;
      const u = UPGRADE_DEFS.find((x) => x.consumable && x.consumableKey === field);
      if (u && (save[field] || 0) < u.maxStock && save.money >= u.price) {
        save.money -= u.price;
        save[field] = (save[field] || 0) + 1;
        persistSave(); sfx.playBuy(); renderGarage(); updateHUD();
      }
    }
  });

  function openGarage() {
    if (mode !== 'garage') prevModeBeforeGarage = mode;
    mode = 'garage';
    startOverlay.classList.add('hidden');
    crashOverlay.classList.add('hidden');
    elTimingHud.classList.add('hidden');
    renderGarage();
    garageOverlay.classList.remove('hidden');
  }

  function closeGarage(resumePlay = false) {
    garageOverlay.classList.add('hidden');
    if (resumePlay || prevModeBeforeGarage === 'crashed') startRun();
    else if (prevModeBeforeGarage === 'menu') { mode = 'menu'; startOverlay.classList.remove('hidden'); }
    else mode = 'playing';
  }

  // =========================================================================
  // 8. 输入监听
  // =========================================================================
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { keys.left = true; if (mode === 'playing') game.playerLane = -1; }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') { keys.right = true; if (mode === 'playing') game.playerLane = 1; }
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = true;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.nitro = true;
    if (e.code === 'KeyE') {
      if (mode === 'playing') triggerLiquidNitrogen();
    }
    if (e.code === 'Space' || e.code === 'KeyJ') {
      e.preventDefault();
      if (e.repeat) return; // 禁止按住空格自动连踢无敌！必须手动把握贴脸时机出脚！
      if (mode === 'playing') triggerKick();
      else if (mode === 'menu' || mode === 'crashed') startRun();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.nitro = false;
  });

  let touchStartX = null;
  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'playing') return;
    touchStartX = e.clientX;
    if (e.pointerType === 'mouse') triggerKick();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (mode !== 'playing' || touchStartX === null) return;
    const dx = e.clientX - touchStartX;
    if (dx < -35) { game.playerLane = -1; touchStartX = e.clientX; }
    else if (dx > 35) { game.playerLane = 1; touchStartX = e.clientX; }
  });
  canvas.addEventListener('pointerup', () => { touchStartX = null; });

  btnLeft.addEventListener('pointerdown', (e) => { e.stopPropagation(); game.playerLane = -1; });
  btnRight.addEventListener('pointerdown', (e) => { e.stopPropagation(); game.playerLane = 1; });
  btnKick.addEventListener('pointerdown', (e) => { e.stopPropagation(); triggerKick(); });
  if (btnLn2) btnLn2.addEventListener('pointerdown', (e) => { e.stopPropagation(); triggerLiquidNitrogen(); });
  if (btnSkipCrash) {
    btnSkipCrash.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mode === 'crashing' && game.crashAnim) showCrashModal(game.crashAnim.data);
    });
  }
  btnNitro.addEventListener('pointerdown', (e) => { e.stopPropagation(); keys.nitro = true; });
  btnNitro.addEventListener('pointerup', () => { keys.nitro = false; });
  btnNitro.addEventListener('pointerleave', () => { keys.nitro = false; });

  document.getElementById('btn-start').addEventListener('click', startRun);
  document.getElementById('btn-retry').addEventListener('click', startRun);
  document.getElementById('btn-open-garage-start').addEventListener('click', openGarage);
  document.getElementById('btn-crash-garage').addEventListener('click', openGarage);
  btnGarage.addEventListener('click', openGarage);
  document.getElementById('btn-close-garage').addEventListener('click', () => closeGarage(false));
  document.getElementById('btn-garage-go').addEventListener('click', () => closeGarage(true));

  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeGarageTab = b.dataset.tab;
      renderGarage();
    });
  });

  document.getElementById('btn-reset-save').addEventListener('click', () => {
    if (confirm('确定要清空所有金币、载具、皮肤和装备重新开始吗？')) {
      save = defaultSave();
      persistSave();
      renderGarage();
      updateHUD();
    }
  });

  btnSound.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    btnSound.textContent = sfx.enabled ? '🔊' : '🔇';
  });

  // =========================================================================
  // 9. 主循环更新
  // =========================================================================
  function update(rawDt) {
    game.time += rawDt;
    game.shakeTime += rawDt;
    if (game.flashAlpha > 0) game.flashAlpha = Math.max(0, game.flashAlpha - rawDt * 2.2);
    if (game.shake > 0) game.shake = Math.max(0, game.shake - rawDt * 68);
    if (game.punchZoom > 0) game.punchZoom = Math.max(0, game.punchZoom - rawDt * 0.72);

    // 更新黑闪演出计时（即便在 hitstop 顿帧期间也要推进黑闪闪电！）
    if (game.blackFlash) {
      game.blackFlash.t += rawDt;
      if (game.blackFlash.t >= game.blackFlash.duration) game.blackFlash = null;
    }

    if (mode === 'crashing' && game.crashAnim) {
      const ca = game.crashAnim;
      ca.t += rawDt;
      const landU = ca.isSpaceFlight ? 0.87 : 0.84;
      const u = Math.min(1, ca.t / ca.duration);
      const airK = Math.min(1, u / landU);
      // 飞超过 1.2 秒后显示“跳过飞行”按钮，想慢慢欣赏飞出地球就不用点
      if (btnSkipCrash && ca.t > 1.2 && u < 0.96) btnSkipCrash.classList.remove('hidden');

      // 马路和肇事大货车继续真实运动，绝不冻结割裂！
      game.roadDist += Math.max(18, Math.min(280, game.speed * 0.65)) * rawDt;
      if (ca.killerTruck) ca.killerTruck.z -= 110 * rawDt;
      // 星空随上升/下降高速流逝（太空上升越快，星海向下刷得越猛！）
      const starDir = ca.isSpaceFlight ? 1 : (airK < 0.5 ? 1 : -1);
      ca.starScroll += starDir * (140 + Math.min(520, Math.log10(Math.max(10, ca.data.altM)) * 55)) * rawDt;

      ca.feathers.forEach((f) => {
        f.x += f.vx * rawDt;
        f.y += f.vy * rawDt;
        f.vy += (ca.isSpaceFlight && airK > 0.35 ? 60 : 420) * rawDt;
        f.rot += f.vr * rawDt;
      });
      if (ca.t >= ca.duration * landU && !ca.landedPlayed) {
        ca.landedPlayed = true;
        game.shake = 28;
        sfx.playLandSplat();
        triggerHaptic([60, 20, 80]);
        const landX = W * 0.52;
        const landY = H * 0.76;
        for (let i = 0; i < 32; i++) {
          const a = Math.PI + (Math.random() - 0.5) * Math.PI;
          const sp = 90 + Math.random() * 300;
          ca.impactDust.push({
            x: landX + (Math.random() - 0.5) * 44,
            y: landY,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 60,
            r: 8 + Math.random() * 18,
            life: 0.95,
            maxLife: 0.95,
          });
        }
      }
      ca.impactDust.forEach((d) => {
        d.life -= rawDt;
        d.x += d.vx * rawDt;
        d.y += d.vy * rawDt;
        d.vy += 240 * rawDt;
        d.r += rawDt * 24;
      });
      if (ca.t >= ca.duration) showCrashModal(ca.data);
      return;
    }

    if (mode === 'menu' || mode === 'garage' || mode === 'crashed') {
      game.roadDist += 45 * rawDt;
      game.wheelAngle += 4.2 * rawDt;
      game.curvePhase += rawDt * 0.35;
      return;
    }

    if (game.hitstop > 0) {
      game.hitstop -= rawDt;
      return;
    }

    // 贴脸子弹时间（左右两道全程逆行：检测当前所在车道的最近迎面大货车！）
    const { collisionZ, kickMaxZ, extremeZ } = getKickProfile();
    let closestThreatZ = Infinity;
    for (const tr of game.trucks) {
      const lane = tr.lane || -1;
      const inSameLane = (lane < 0 && game.playerX < 0.16) || (lane > 0 && game.playerX > -0.16);
      if (inSameLane && tr.z >= collisionZ && tr.z < closestThreatZ) closestThreatZ = tr.z;
    }
    const targetAdrenaline =
      closestThreatZ < 155 ? Math.max(0, Math.min(1, (155 - closestThreatZ) / (155 - collisionZ))) : 0;
    game.adrenaline += (targetAdrenaline - game.adrenaline) * Math.min(1, rawDt * 12);
    game.camZoom += (1.0 + game.adrenaline * 0.11 - game.camZoom) * Math.min(1, rawDt * 10);

    const timeScale = 1.0 - game.adrenaline * 0.42;
    const dt = rawDt * timeScale;

    const veh = getVehicle();
    const gStats = getEquippedGearStats();
    const effectiveMaxSpeed = veh.maxSpeed * (1 + gStats.speedBonus);
    const nitroLv = save.upgrades.nitro || 0;
    const canNitro = nitroLv > 0 && keys.nitro && game.nitroEnergy > 0.04;
    game.nitroActive = canNitro;

    if (canNitro) game.nitroEnergy = Math.max(0, game.nitroEnergy - (1 / (1.8 + nitroLv * 0.45)) * rawDt);
    else if (nitroLv > 0) game.nitroEnergy = Math.min(1, game.nitroEnergy + 0.14 * rawDt);

    const nitroBoostMult = canNitro ? 1.35 + nitroLv * 0.18 : 1.0;
    const targetSpeed = keys.down
      ? Math.max(18, effectiveMaxSpeed * 0.35)
      : (keys.up ? effectiveMaxSpeed : effectiveMaxSpeed * 0.88) * nitroBoostMult;

    // ❄️ 液氮加速：彻底打破一切车辆限速！只要在燃烧液氮就一直无限飙升！
    if (game.ln2Time > 0) {
      game.ln2Time = Math.max(0, game.ln2Time - rawDt);
      if (keys.down) {
        game.speed = Math.max(18, game.speed - Math.max(veh.accel * 2.4, game.speed * 0.85) * dt);
      } else {
        const extraShift = canNitro ? 1.32 : 1.0;
        const ln2Accel = (Math.max(165, veh.accel * 2.8) + game.speed * 0.46) * extraShift;
        game.speed += ln2Accel * dt;
      }
    } else if (game.speed < targetSpeed) {
      game.speed = Math.min(targetSpeed, game.speed + veh.accel * (canNitro ? 2.4 : 1.0) * dt);
    } else if (keys.down) {
      game.speed = Math.max(targetSpeed, game.speed - Math.max(veh.accel * 2.0, game.speed * 0.65) * dt);
    } else if (game.speed > effectiveMaxSpeed * 1.06) {
      // 液氮烧完后保留超高惯性，缓慢滑行回落，让你带着超高极速去踹车或冲出地球！
      const excess = game.speed - targetSpeed;
      game.speed -= Math.min(excess, Math.max(veh.accel * 0.48, excess * 0.15) * dt);
    } else {
      game.speed = Math.max(targetSpeed, game.speed - veh.accel * 1.15 * dt);
    }

    // 超音速时对视觉路面滚动做平滑对数缩放，防止几万 km/h 画面频闪
    const visualRoadSpeed = game.speed <= 900 ? game.speed : 900 + Math.log2(1 + (game.speed - 900) / 200) * 280;
    game.roadDist += visualRoadSpeed * 2.15 * dt;
    game.wheelAngle += (visualRoadSpeed * 0.22) * dt;
    game.curvePhase += dt * (0.28 + Math.min(1.4, visualRoadSpeed * 0.0012));

    const targetX = game.playerLane * 0.52;
    const prevX = game.playerX;
    game.playerX += (targetX - game.playerX) * Math.min(1, rawDt * 11.5);
    const vx = (game.playerX - prevX) / Math.max(rawDt, 0.001);
    game.leanAngle += (Math.max(-0.24, Math.min(0.24, vx * 0.06)) - game.leanAngle) * Math.min(1, rawDt * 14);

    if (game.kickAnim > 0) {
      game.kickAnim = Math.max(0, game.kickAnim - rawDt);
      checkKickHit();
    }
    if (game.kickCooldown > 0) game.kickCooldown = Math.max(0, game.kickCooldown - rawDt);
    if (game.invulnTimer > 0) game.invulnTimer = Math.max(0, game.invulnTimer - rawDt);

    // 炫彩皮肤 / 佩丽卡皮肤 / 喷气载具 / 氮气 / ❄️ 液氮冰晶尾焰特效
    const skin = getSkin();
    if (skin.rainbow || skin.isPerlica || skin.id === 'sakura' || skin.id === 'gold24k') {
      if (Math.random() < 0.45) {
        const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240);
        const py = H * 0.78;
        const col = skin.rainbow
          ? `hsl(${(game.time * 240 + Math.random() * 90) % 360}, 95%, 65%)`
          : skin.isPerlica
            ? (Math.random() < 0.5 ? '#f1f5f9' : '#38bdf8')
            : skin.id === 'sakura' ? '#fbcfe8' : '#fde047';
        game.particles.push({
          x: px + (Math.random() - 0.5) * 46,
          y: py + (Math.random() - 0.5) * 52,
          vx: -60 - Math.random() * 60,
          vy: 20 + Math.random() * 50,
          size: 3 + Math.random() * 3.5,
          color: col,
          life: 0.45,
          maxLife: 0.45,
          gravity: 30,
        });
      }
    }
    if (game.ln2Time > 0 || game.speed > effectiveMaxSpeed * 1.2) {
      const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240) - 34;
      const py = H * 0.87;
      const cryoCols = ['#ffffff', '#e0f2fe', '#67e8f9', '#38bdf8', '#0284c7'];
      for (let i = 0; i < (game.ln2Time > 0 ? 4 : 2); i++) {
        game.particles.push({
          x: px + (Math.random() - 0.5) * 26,
          y: py + (Math.random() - 0.5) * 16,
          vx: -140 - Math.random() * 140,
          vy: 150 + Math.random() * 160,
          size: 4 + Math.random() * 7,
          color: cryoCols[Math.floor(Math.random() * cryoCols.length)],
          life: 0.24 + Math.random() * 0.16,
          maxLife: 0.4,
          gravity: 0,
        });
      }
    } else if (veh.id >= 4 || game.nitroActive) {
      const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240) - 34;
      const py = H * 0.87;
      const flameCols = veh.id === 5 || game.nitroActive ? ['#67e8f9', '#818cf8', '#f472b6', '#ffffff'] : ['#fde047', '#f97316', '#ef4444'];
      for (let i = 0; i < 2; i++) {
        game.particles.push({
          x: px + (Math.random() - 0.5) * 14,
          y: py + (Math.random() - 0.5) * 8,
          vx: -95 - Math.random() * 60,
          vy: 120 + Math.random() * 110,
          size: 4 + Math.random() * 6,
          color: flameCols[Math.floor(Math.random() * flameCols.length)],
          life: 0.22 + Math.random() * 0.14,
          maxLife: 0.36,
          gravity: 0,
        });
      }
    }

    // 生成大货车（左右双道全程逆行源源不断来车！）
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnTruck();
      const baseGap = Math.max(1.15, 2.55 - save.equippedVehicle * 0.18 - Math.min(0.55, game.runKicks * 0.035));
      game.spawnTimer = baseGap + Math.random() * 0.75;
    }

    let nearestThreat = null;
    for (let i = game.trucks.length - 1; i >= 0; i--) {
      const tr = game.trucks[i];
      const trLane = tr.lane || -1;
      const relSpd = game.speed + tr.speed;
      // 液氮超音速时对迎面逼近速度做平滑对数缩放，既爽快刺激又保证你能看清并踹飞（不穿模！）
      const zSpeed = relSpd <= 750
        ? 122 + relSpd * 1.48
        : 1232 + Math.log2(1 + (relSpd - 750) / 280) * 280;
      const prevZ = tr.z;
      tr.z -= zSpeed * dt;

      const inSameLane = (trLane < 0 && game.playerX < 0.18) || (trLane > 0 && game.playerX > -0.18);
      if (!tr.honked && tr.z < 290 && inSameLane) {
        tr.honked = true;
        sfx.playHorn();
      }
      if (inSameLane && tr.z > 0 && (!nearestThreat || tr.z < nearestThreat.z)) nearestThreat = tr;

      // 连续碰撞检测（prevZ >= -35 && tr.z <= collisionZ），哪怕 100 万 km/h 也绝不穿车！
      const hitSameLane = (trLane < 0 && game.playerX < 0.08) || (trLane > 0 && game.playerX > -0.08);
      if (prevZ >= -35 && tr.z <= collisionZ) {
        if (hitSameLane && game.invulnTimer <= 0) {
          game.trucks.splice(i, 1);
          triggerPlayerCrash(tr);
          return;
        }
      }
      if (tr.z < -60) {
        game.trucks.splice(i, 1);
      }
    }

    // 更新顶部贪婪倍率条（左右任意一道迎面来车都能实时锁定！）
    if (nearestThreat && nearestThreat.z < 440) {
      const maxBarZ = 400;
      const toPct = (z) => Math.max(0, Math.min(97, (1 - (z - collisionZ) / (maxBarZ - collisionZ)) * 96));
      const safeStart = toPct(kickMaxZ);
      const extremeStart = toPct(extremeZ);
      const curPct = toPct(nearestThreat.z);
      const liveMult = calcGreedMultiplier(nearestThreat.z);

      elTimingHud.classList.remove('hidden');
      elZoneGood.style.left = `${safeStart}%`;
      elZoneGood.style.width = `${Math.max(3, 96 - safeStart)}%`;
      elZonePerfect.style.left = `${extremeStart}%`;
      elZonePerfect.style.width = `${Math.max(3, 96 - extremeStart)}%`;
      elTimingCursor.style.left = `${curPct}%`;

      const bfThresh = Math.max(1.8, 3.2 - gStats.blackFlashEase);
      if (liveMult > 0) {
        if (liveMult < 0.15) {
          elTimingMult.textContent = '几乎没钱';
          elTimingMult.classList.remove('hot');
          elTimingTitle.textContent = '⚠️ 太远了！现在踢几乎不给钱，忍住等货车贴脸！';
          elTimingTitle.style.color = '#cbd5e1';
        } else {
          elTimingMult.textContent = liveMult >= bfThresh ? `⚡ ×${liveMult.toFixed(1)}` : `×${liveMult.toFixed(1)}`;
          elTimingMult.classList.toggle('hot', liveMult >= bfThresh);
          if (liveMult >= 5.5) {
            elTimingTitle.textContent = '⚡ 死神黑闪区！！现在踹直接飞出大气层！！';
            elTimingTitle.style.color = '#fde047';
          } else if (liveMult >= bfThresh) {
            elTimingTitle.textContent = '🔥 已进入黑闪暴击区！越贴脸飞越远钱越多！';
            elTimingTitle.style.color = '#fb923c';
          } else {
            elTimingTitle.textContent = '🟢 进入有效赏金区 · 再贴近点触发黑闪！';
            elTimingTitle.style.color = '#4ade80';
          }
        }
      } else {
        elTimingMult.textContent = '蓄力中';
        elTimingMult.classList.remove('hot');
        elTimingTitle.textContent = `🚚 ${nearestThreat.name} (${Math.round(nearestThreat.speed)} km/h) 逼近中…`;
        elTimingTitle.style.color = '#fca5a5';
      }
    } else {
      elTimingHud.classList.add('hidden');
    }

    // 更新超远抛物线飞天大货车（长尾烟 + 实时高度距离飙升 + 天际星星闪烁！）
    for (let i = game.flyingTrucks.length - 1; i >= 0; i--) {
      const ft = game.flyingTrucks[i];
      ft.t += rawDt;
      const u = Math.min(1, ft.t / ft.duration);
      // 缓出曲线：刚踢出去初速度炸裂，越往天边越显遥远深邃！
      const easeU = 1 - Math.pow(1 - u, 1.85);
      const cx = ft.startX + (ft.endX - ft.startX) * easeU;
      const cy =
        (1 - easeU) * (1 - easeU) * ft.startY +
        2 * (1 - easeU) * easeU * ft.apexY +
        easeU * easeU * ft.endY;

      ft.x = cx;
      ft.y = cy;
      ft.rot += ft.vrot * rawDt;
      // 透视渐小到极远天边 (initScale -> 0.035)
      ft.scale = Math.max(0.035, (ft.initScale || 0.96) * Math.pow(1 - easeU, 1.65));

      // 记录长长尾烟火星轨迹
      if (u < 0.88) {
        ft.trail.push({ x: cx, y: cy, r: Math.max(2, 16 * ft.scale), alpha: 0.72, hot: ft.isBlackFlash && u < 0.35 });
        if (ft.trail.length > 42) ft.trail.shift();
      }
      ft.trail.forEach((pt) => { pt.alpha = Math.max(0, pt.alpha - rawDt * 0.42); pt.r += rawDt * 5; });

      // 到达遥远天际线末端炸出一颗超大漫画十字星 ✨！
      if (u >= 0.88 && !ft.twinkled) {
        ft.twinkled = true;
        spawnBurst(cx, cy, 18, ['#ffffff', '#fde047', '#ef4444'], 45, 220, 3, 8);
      }
      if (u >= 1) game.flyingTrucks.splice(i, 1);
    }

    for (let i = game.shockwaves.length - 1; i >= 0; i--) {
      const sw = game.shockwaves[i];
      sw.life -= rawDt;
      sw.r = sw.maxR * (1 - Math.pow(Math.max(0, sw.life / sw.maxLife), 2));
      if (sw.life <= 0) game.shockwaves.splice(i, 1);
    }
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.life -= rawDt;
      p.x += p.vx * rawDt;
      p.y += p.vy * rawDt;
      p.vy += p.gravity * rawDt;
      if (p.life <= 0) game.particles.splice(i, 1);
    }
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pop = game.popups[i];
      pop.life -= rawDt * 0.85;
      pop.y += pop.vy * rawDt;
      pop.vy *= 0.94;
      if (pop.life <= 0) game.popups.splice(i, 1);
    }

    updateHUD();
  }

  // =========================================================================
  // 10. 渲染系统（含黑闪锯齿红黑闪电、大货车超远飞天轨距标牌、全皮肤&装备实绘！）
  // =========================================================================
  function projectRoad(z, horizonY) {
    const k = 95 / (z + 95);
    const y = horizonY + (H - horizonY) * k;
    const roadHalfW = (W * 0.44) * k + 14;
    const curveShift = Math.sin(game.curvePhase) * 140 * Math.pow(1 - k, 1.85);
    const cx = W * 0.5 + curveShift;
    return { k, y, roadHalfW, cx };
  }

  function drawRoadScene() {
    const horizonY = H * 0.38;

    // 1. 晴空 & 远山 & 云朵
    const skyG = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyG.addColorStop(0, '#1d75d8');
    skyG.addColorStop(0.52, '#73bef7');
    skyG.addColorStop(0.86, '#d6f0ff');
    skyG.addColorStop(1, '#fff6dc');
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, W, horizonY + 4);

    const sunX = W * 0.78;
    const sunY = horizonY * 0.36;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 130);
    sunGlow.addColorStop(0, 'rgba(255, 254, 232, 0.95)');
    sunGlow.addColorStop(0.32, 'rgba(255, 240, 178, 0.42)');
    sunGlow.addColorStop(1, 'rgba(255, 240, 178, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fffef0';
    ctx.beginPath(); ctx.arc(sunX, sunY, 32, 0, Math.PI * 2); ctx.fill();

    for (let i = 0; i < 5; i++) {
      const cx = ((i * 330 + game.time * (9 + i * 2)) % (W + 300)) - 150;
      const cy = 54 + (i % 3) * 34;
      ctx.fillStyle = 'rgba(186, 224, 250, 0.72)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 9, 68, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.ellipse(cx - 28, cy + 2, 34, 18, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 8, cy - 6, 44, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 42, cy + 3, 30, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(112, 168, 206, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = 0; x <= W + 40; x += 40) {
      ctx.lineTo(x, horizonY - 24 - Math.sin(x * 0.006 + 0.5) * 26 - Math.cos(x * 0.015) * 12);
    }
    ctx.lineTo(W, horizonY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#3f7344';
    ctx.fillRect(0, horizonY - 14, W, 18);
    for (let x = 0; x < W + 36; x += 26) {
      const h = Math.max(9, 17 + Math.sin(x * 0.07) * 6 + Math.cos(x * 0.16) * 4);
      ctx.fillStyle = x % 52 === 0 ? '#4d8a4b' : '#3a6e42';
      ctx.beginPath(); ctx.arc(x, horizonY - 10, h, 0, Math.PI * 2); ctx.fill();
    }

    // 2. 草地底色与透视柏油大道
    ctx.fillStyle = '#5fa346';
    ctx.fillRect(0, horizonY - 2, W, H - horizonY + 4);

    const slices = 62;
    for (let i = slices - 1; i >= 0; i--) {
      const zFar = Math.pow((i + 1) / slices, 1.55) * 2600;
      const zNear = Math.pow(i / slices, 1.55) * 2600;
      const pFar = projectRoad(zFar, horizonY);
      const pNear = projectRoad(zNear, horizonY);
      const band = Math.floor((zNear + game.roadDist) / 48) % 2;

      ctx.fillStyle = band === 0 ? '#77bd57' : '#66ab49';
      ctx.fillRect(0, pFar.y, W, pNear.y - pFar.y + 1);

      ctx.fillStyle = band === 0 ? '#f1f5f9' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(pFar.cx - pFar.roadHalfW * 1.07, pFar.y);
      ctx.lineTo(pFar.cx + pFar.roadHalfW * 1.07, pFar.y);
      ctx.lineTo(pNear.cx + pNear.roadHalfW * 1.07, pNear.y + 1);
      ctx.lineTo(pNear.cx - pNear.roadHalfW * 1.07, pNear.y + 1);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = band === 0 ? '#4d5664' : '#454e5b';
      ctx.beginPath();
      ctx.moveTo(pFar.cx - pFar.roadHalfW, pFar.y);
      ctx.lineTo(pFar.cx + pFar.roadHalfW, pFar.y);
      ctx.lineTo(pNear.cx + pNear.roadHalfW, pNear.y + 1);
      ctx.lineTo(pNear.cx - pNear.roadHalfW, pNear.y + 1);
      ctx.closePath(); ctx.fill();

      // 全程双向逆行红警车道微光（当前所在逆行车道红警更强，另一侧也有淡红预警！）
      const leftActive = game.playerX < 0;
      const aL = (band === 0 ? 0.09 : 0.05) + (leftActive ? 0.05 + game.adrenaline * 0.12 : 0);
      const aR = (band === 0 ? 0.09 : 0.05) + (!leftActive ? 0.05 + game.adrenaline * 0.12 : 0);
      ctx.fillStyle = `rgba(239, 68, 68, ${aL})`;
      ctx.beginPath();
      ctx.moveTo(pFar.cx - pFar.roadHalfW, pFar.y);
      ctx.lineTo(pFar.cx, pFar.y);
      ctx.lineTo(pNear.cx, pNear.y + 1);
      ctx.lineTo(pNear.cx - pNear.roadHalfW, pNear.y + 1);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = `rgba(239, 68, 68, ${aR})`;
      ctx.beginPath();
      ctx.moveTo(pFar.cx, pFar.y);
      ctx.lineTo(pFar.cx + pFar.roadHalfW, pFar.y);
      ctx.lineTo(pNear.cx + pNear.roadHalfW, pNear.y + 1);
      ctx.lineTo(pNear.cx, pNear.y + 1);
      ctx.closePath(); ctx.fill();

      if (band === 0) {
        const wFar = Math.max(1.5, pFar.roadHalfW * 0.03);
        const wNear = Math.max(2, pNear.roadHalfW * 0.03);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(pFar.cx - wFar, pFar.y);
        ctx.lineTo(pFar.cx + wFar, pFar.y);
        ctx.lineTo(pNear.cx + wNear, pNear.y + 1);
        ctx.lineTo(pNear.cx - wNear, pNear.y + 1);
        ctx.closePath(); ctx.fill();
      }
    }

    // 3. 行道树 & 白色电线杆
    const propSpacing = 115;
    const baseIdx = Math.floor(game.roadDist / propSpacing);
    for (let k = 10; k >= 0; k--) {
      const idx = baseIdx + k;
      const z = idx * propSpacing - game.roadDist;
      if (z < 6 || z > 1200) continue;
      const p = projectRoad(z, horizonY);
      const treeH = 200 * p.k;

      const rx = p.cx + p.roadHalfW * 1.24;
      ctx.fillStyle = 'rgba(20, 50, 26, 0.22)';
      ctx.beginPath(); ctx.ellipse(rx - 32 * p.k, p.y + 2 * p.k, 38 * p.k, 8 * p.k, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#735036';
      ctx.fillRect(rx - 4.5 * p.k, p.y - treeH * 0.44, 9 * p.k, treeH * 0.44);
      ctx.fillStyle = '#2a6f3d';
      ctx.beginPath(); ctx.ellipse(rx, p.y - treeH * 0.68, 32 * p.k, treeH * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#48a156';
      ctx.beginPath(); ctx.ellipse(rx + 6 * p.k, p.y - treeH * 0.74, 22 * p.k, treeH * 0.3, 0, 0, Math.PI * 2); ctx.fill();

      const lx = p.cx - p.roadHalfW * 1.25;
      if (idx % 3 === 0) {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = Math.max(1.5, 5 * p.k);
        ctx.beginPath();
        ctx.moveTo(lx, p.y); ctx.lineTo(lx, p.y - treeH * 1.3);
        ctx.moveTo(lx - 28 * p.k, p.y - treeH * 1.1); ctx.lineTo(lx + 28 * p.k, p.y - treeH * 1.1);
        ctx.moveTo(lx - 20 * p.k, p.y - treeH * 0.92); ctx.lineTo(lx + 20 * p.k, p.y - treeH * 0.92);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#735036';
        ctx.fillRect(lx - 4 * p.k, p.y - treeH * 0.4, 8 * p.k, treeH * 0.4);
        ctx.fillStyle = '#2f7a44';
        ctx.beginPath(); ctx.ellipse(lx, p.y - treeH * 0.64, 28 * p.k, treeH * 0.38, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#52ad5f';
        ctx.beginPath(); ctx.ellipse(lx + 5 * p.k, p.y - treeH * 0.7, 18 * p.k, treeH * 0.25, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 4. 左右双道全程逆行迎面大货车！
    const sortedTrucks = [...game.trucks].sort((a, b) => b.z - a.z);
    sortedTrucks.forEach((tr) => {
      if (tr.z > 1200 || tr.z < -30) return;
      const p = projectRoad(Math.max(2, tr.z), horizonY);
      const trLane = tr.lane || -1;
      drawTruckFront(p.cx + trLane * p.roadHalfW * 0.5, p.y, p.k * 1.62 * tr.widthScale, tr, tr.z);
    });

    // 5. 被踹飞超远的大货车（长尾烟弧线 + 空中翻滚 + 实时高度/距离标牌 + 天边闪星！）
    game.flyingTrucks.forEach((ft) => {
      const u = Math.min(1, ft.t / ft.duration);
      // 抛物线浓白烟 & 黑闪红黑尾迹
      ft.trail.forEach((pt) => {
        if (pt.alpha <= 0.02) return;
        ctx.save();
        ctx.globalAlpha = pt.alpha * 0.75;
        ctx.fillStyle = pt.hot ? '#ef4444' : '#f8fafc';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1, pt.r), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      const ftScale = Number.isFinite(ft.scale) ? ft.scale : (ft.initScale || 0.96);
      if (u < 0.88) {
        ctx.save();
        ctx.translate(ft.x, ft.y);
        ctx.rotate(ft.rot);
        drawTruckFront(0, 0, ftScale, ft, 300);
        ctx.restore();
      } else {
        // 飞到天边变成一颗巨大的漫画闪星 “叮——✨！”
        const sp = (u - 0.88) / 0.12;
        const starR = Math.sin(sp * Math.PI) * (ft.isBlackFlash ? 44 : 28);
        if (starR > 1) {
          ctx.save();
          ctx.translate(ft.x, ft.y);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = ft.isBlackFlash ? '#ef4444' : '#fde047';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, -starR); ctx.lineTo(starR * 0.22, -starR * 0.22);
          ctx.lineTo(starR, 0); ctx.lineTo(starR * 0.22, starR * 0.22);
          ctx.lineTo(0, starR); ctx.lineTo(-starR * 0.22, starR * 0.22);
          ctx.lineTo(-starR, 0); ctx.lineTo(-starR * 0.22, -starR * 0.22);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }

      // 跟随货车的实时飞行高度 & 飞出距离遥测标牌！
      const curDist = Math.round(ft.flyDistM * Math.min(1, u / 0.88));
      const curAlt = Math.round(ft.peakAltM * Math.sin(Math.min(1, u / 0.88) * Math.PI * 0.65));
      const labelX = Math.max(96, Math.min(W - 96, ft.x));
      const labelY = Math.max(125, ft.y - 36 - ftScale * 42);
      ctx.save();
      ctx.globalAlpha = u > 0.9 ? Math.max(0, (1 - u) * 10) : 0.94;
      ctx.font = '800 13px system-ui, "PingFang SC", sans-serif';
      const txt = `🚚 飞出 ${formatAltitude(curDist)} · ↑${formatAltitude(curAlt)}`;
      const tw = ctx.measureText(txt).width + 18;
      ctx.fillStyle = ft.isBlackFlash ? 'rgba(20, 10, 18, 0.86)' : 'rgba(15, 23, 42, 0.8)';
      roundRect(ctx, labelX - tw / 2, labelY - 14, tw, 24, 12);
      ctx.fill();
      ctx.strokeStyle = ft.isBlackFlash ? '#ef4444' : '#fde047';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.fillText(txt, labelX, labelY + 3);
      ctx.restore();
    });

    // 6. 极速径向速度线
    if ((game.speed > 125 || game.adrenaline > 0.2) && mode === 'playing') {
      const intensity = Math.min(1, Math.max((game.speed - 125) / 260, game.adrenaline * 0.75));
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.12 + intensity * 0.28})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * Math.PI * 2 + game.time * 0.35;
        const r1 = Math.min(W, H) * (0.37 + ((game.time * 4.5 + i * 0.17) % 0.24));
        const r2 = r1 + 95 * intensity;
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + Math.cos(ang) * r1, H * 0.5 + Math.sin(ang) * r1);
        ctx.lineTo(W * 0.5 + Math.cos(ang) * r2, H * 0.5 + Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 7. 爆炸冲击波环（黑闪双层黑红波）
    game.shockwaves.forEach((sw) => {
      const alpha = Math.max(0, sw.life / sw.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 13 * alpha;
      ctx.beginPath(); ctx.arc(sw.x, sw.y, Math.max(1, sw.r), 0, Math.PI * 2); ctx.stroke();
      if (sw.innerColor) {
        ctx.strokeStyle = sw.innerColor;
        ctx.lineWidth = 6 * alpha;
        ctx.beginPath(); ctx.arc(sw.x, sw.y, Math.max(1, sw.r * 0.92), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    // 8. 精美斜 3/4 两轮战车 + 穿戴皮肤与全套装备的大鹈鹕！
    drawDetailedPelicanTwoWheeler();

    // 9. ⚡ 黑闪（BLACK FLASH）暗黑反相闪烁 + 狂暴黑芯红边锯齿闪电！
    if (game.blackFlash) {
      drawBlackFlashEffect(game.blackFlash);
    }

    // 10. 贴脸心跳红边
    if (game.adrenaline > 0.12 && mode === 'playing') {
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.55, Math.min(W, H) * 0.28, W * 0.5, H * 0.55, Math.max(W, H) * 0.72);
      vig.addColorStop(0, 'rgba(239, 68, 68, 0)');
      vig.addColorStop(1, `rgba(220, 38, 38, ${game.adrenaline * 0.36})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    // 11. 粒子与暴击文字
    game.particles.forEach((p) => {
      if (p.size <= 0.1) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    game.popups.forEach((pop) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life * 1.4));
      ctx.font = `900 ${pop.size}px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#090d16';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });
  }

  /** ⚡ 咒术级「黑闪 · BLACK FLASH」视觉特效：瞬间黑红压暗 + 放射黑芯红边锯齿闪电！ */
  function drawBlackFlashEffect(bf) {
    const p = bf.t / bf.duration; // 0 -> 1
    ctx.save();

    // 前 0.14 秒剧烈暗黑猩红压场闪烁（高频交替黑/红闪，极致震撼！）
    if (p < 0.34) {
      const flicker = Math.floor(bf.t * 45) % 2 === 0;
      ctx.fillStyle = flicker
        ? `rgba(8, 4, 14, ${(1 - p / 0.34) * 0.62})`
        : `rgba(185, 28, 28, ${(1 - p / 0.34) * 0.34})`;
      ctx.fillRect(0, 0, W, H);
    }

    // 核心空间撕裂黑球 + 猩红光晕
    const coreAlpha = Math.max(0, 1 - p * 1.35);
    if (coreAlpha > 0) {
      const cg = ctx.createRadialGradient(bf.x, bf.y, 8, bf.x, bf.y, bf.isSuper ? 210 : 140);
      cg.addColorStop(0, `rgba(5, 5, 10, ${coreAlpha * 0.95})`);
      cg.addColorStop(0.32, `rgba(239, 68, 68, ${coreAlpha * 0.9})`);
      cg.addColorStop(0.7, `rgba(185, 28, 28, ${coreAlpha * 0.35})`);
      cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(bf.x, bf.y, bf.isSuper ? 210 : 140, 0, Math.PI * 2);
      ctx.fill();
    }

    // 锯齿状「黑芯猩红发光闪电」（经典黑闪灵魂：外层耀眼红晕 + 内层纯黑锯齿主干！）
    const boltAlpha = Math.max(0, 1 - Math.pow(p, 1.4));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'miter';
    bf.bolts.forEach((b) => {
      const jitterX = (Math.random() - 0.5) * 6;
      const jitterY = (Math.random() - 0.5) * 6;

      // 1) 外层猩红电弧光晕
      ctx.save();
      ctx.globalAlpha = boltAlpha;
      ctx.strokeStyle = '#ff2a3c';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 22;
      ctx.lineWidth = b.width * 1.75;
      ctx.beginPath();
      b.pts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x + jitterX, pt.y + jitterY);
      });
      ctx.stroke();

      // 2) 次层亮白红边缘火花
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = b.width * 1.05;
      ctx.stroke();

      // 3) 核心漆黑闪电主干（BLACK FLASH！）
      ctx.strokeStyle = '#05050a';
      ctx.lineWidth = b.width * 0.72;
      ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  }

  function drawTruckFront(cx, groundY, scale, tr, z) {
    if (!Number.isFinite(cx) || !Number.isFinite(groundY) || !Number.isFinite(scale) || scale <= 0) return;
    const w = 212 * scale;
    const h = 236 * scale;
    if (w < 4) return;

    ctx.save();
    ctx.translate(cx, groundY);

    ctx.fillStyle = 'rgba(10, 18, 30, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, 3 * scale, w * 0.64, 17 * scale, 0, 0, Math.PI * 2); ctx.fill();

    const boxG = ctx.createLinearGradient(-w * 0.52, -h * 1.12, w * 0.52, -h * 0.55);
    boxG.addColorStop(0, '#f8fafc'); boxG.addColorStop(1, tr.cargo);
    ctx.fillStyle = boxG;
    roundRect(ctx, -w * 0.53, -h * 1.1, w * 1.06, h * 0.55, 6 * scale);
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,23,42,0.28)'; ctx.lineWidth = Math.max(1, 2 * scale); ctx.stroke();

    ctx.fillStyle = '#0f172a';
    roundRect(ctx, -w * 0.48, -h * 0.17, w * 0.2, h * 0.18, 4 * scale); ctx.fill();
    roundRect(ctx, w * 0.28, -h * 0.17, w * 0.2, h * 0.18, 4 * scale); ctx.fill();

    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = Math.max(1.2, 4 * scale);
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, -h * 0.70); ctx.lineTo(-w * 0.62, -h * 0.70); ctx.lineTo(-w * 0.62, -h * 0.46);
    ctx.moveTo(w * 0.48, -h * 0.70); ctx.lineTo(w * 0.62, -h * 0.70); ctx.lineTo(w * 0.62, -h * 0.46);
    ctx.stroke();
    ctx.fillStyle = '#1e293b';
    roundRect(ctx, -w * 0.66, -h * 0.68, w * 0.09, h * 0.22, 3 * scale); ctx.fill();
    roundRect(ctx, w * 0.57, -h * 0.68, w * 0.09, h * 0.22, 3 * scale); ctx.fill();

    const cabG = ctx.createLinearGradient(0, -h * 0.88, 0, -h * 0.1);
    cabG.addColorStop(0, tr.cabTop); cabG.addColorStop(1, tr.cabBot);
    ctx.fillStyle = cabG;
    roundRect(ctx, -w * 0.49, -h * 0.88, w * 0.98, h * 0.77, 16 * scale);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = Math.max(1, 2.5 * scale); ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    roundRect(ctx, -w * 0.42, -h * 0.86, w * 0.84, h * 0.06, 4 * scale); ctx.fill();
    ctx.fillStyle = '#fde047';
    [-0.32, 0, 0.32].forEach((ox) => { ctx.beginPath(); ctx.arc(w * ox, -h * 0.83, Math.max(1, 4.5 * scale), 0, Math.PI * 2); ctx.fill(); });

    const winG = ctx.createLinearGradient(-w * 0.4, -h * 0.78, w * 0.4, -h * 0.5);
    winG.addColorStop(0, '#0f172a'); winG.addColorStop(0.5, '#1e293b'); winG.addColorStop(1, '#334155');
    ctx.fillStyle = winG;
    roundRect(ctx, -w * 0.42, -h * 0.78, w * 0.84, h * 0.27, 8 * scale); ctx.fill();
    if (scale > 0.32) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.beginPath(); ctx.arc(-w * 0.2, -h * 0.61, 12 * scale, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-w * 0.2, -h * 0.52, 18 * scale, 10 * scale, 0, Math.PI, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -h * 0.77); ctx.lineTo(-w * 0.04, -h * 0.77);
    ctx.lineTo(-w * 0.24, -h * 0.52); ctx.lineTo(-w * 0.40, -h * 0.52);
    ctx.closePath(); ctx.fill();

    const badgeG = ctx.createLinearGradient(0, -h * 0.49, 0, -h * 0.41);
    badgeG.addColorStop(0, '#ffffff'); badgeG.addColorStop(0.5, '#cbd5e1'); badgeG.addColorStop(1, '#64748b');
    ctx.fillStyle = badgeG;
    ctx.beginPath(); ctx.ellipse(0, -h * 0.45, Math.max(1, w * 0.145), Math.max(1, h * 0.046), 0, 0, Math.PI * 2);
    ctx.fill(); ctx.strokeStyle = '#334155'; ctx.lineWidth = Math.max(1, 1.8 * scale); ctx.stroke();

    ctx.fillStyle = '#111827';
    roundRect(ctx, -w * 0.36, -h * 0.38, w * 0.72, h * 0.14, 5 * scale); ctx.fill();
    ctx.strokeStyle = tr.trim; ctx.lineWidth = Math.max(1, 2.2 * scale);
    for (let g = 1; g <= 3; g++) {
      const gy = -h * 0.38 + (h * 0.14 * g) / 4;
      ctx.beginPath(); ctx.moveTo(-w * 0.32, gy); ctx.lineTo(w * 0.32, gy); ctx.stroke();
    }

    ctx.fillStyle = '#1f2937';
    roundRect(ctx, -w * 0.5, -h * 0.22, w * 1.0, h * 0.13, 6 * scale); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-w * 0.18, -h * 0.20, w * 0.36, h * 0.09);
    if (scale > 0.34) {
      ctx.fillStyle = '#111827';
      ctx.font = `900 ${Math.max(8, Math.round(13 * scale))}px monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(tr.plate, 0, -h * 0.135);
    }

    [-0.36, 0.36].forEach((ox) => {
      ctx.fillStyle = '#fefce8';
      roundRect(ctx, w * ox - w * 0.09, -h * 0.21, w * 0.18, h * 0.09, 4 * scale); ctx.fill();
      if (z < 400 && scale > 0.18) {
        const glow = ctx.createRadialGradient(w * ox, -h * 0.16, 2 * scale, w * ox, -h * 0.16, 58 * scale);
        glow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
        glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(w * ox, -h * 0.16, 58 * scale, 0, Math.PI * 2); ctx.fill();
      }
    });

    const liveMult = calcGreedMultiplier(z);
    const trLane = tr.lane || -1;
    const alignedWithPlayer = (trLane < 0 && game.playerX < 0.22) || (trLane > 0 && game.playerX > -0.22);
    if (liveMult > 0 && alignedWithPlayer) {
      const bfThresh = Math.max(1.8, 3.2 - getEquippedGearStats().blackFlashEase);
      const isTooFarRing = liveMult < 0.15;
      const isBF = !isTooFarRing && liveMult >= bfThresh;
      const ringCol = isTooFarRing ? '#94a3b8' : isBF ? '#ef4444' : liveMult >= 1.5 ? '#facc15' : '#4ade80';
      const pulse = 1 + Math.sin(game.time * (isBF ? 44 : 22)) * 0.1;
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = Math.max(2.5, (isBF ? 7 : isTooFarRing ? 3 : 5) * scale);
      ctx.beginPath(); ctx.arc(0, -h * 0.16, 38 * scale * pulse, 0, Math.PI * 2); ctx.stroke();

      if (scale > 0.42) {
        const badgeY = -h * 1.18;
        ctx.font = `900 ${Math.round(Math.min(36, isTooFarRing ? 17 : 18 + liveMult * 1.7))}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#090d16';
        const txt = isTooFarRing ? '太远 · 几乎没钱' : isBF ? `⚡ 黑闪 ×${liveMult.toFixed(1)}!!` : `×${liveMult.toFixed(1)}`;
        ctx.strokeText(txt, 0, badgeY);
        ctx.fillStyle = isBF ? '#fde047' : ringCol;
        ctx.fillText(txt, 0, badgeY);
      }
    }

    ctx.restore();
  }

  /**
   * 精绘斜 3/4 两轮战车 + 穿戴所选皮肤与全套装备（围巾/帽子/衣服/锁鞋）的高颜值大鹈鹕！
   */
  function drawDetailedPelicanTwoWheeler() {
    const veh = getVehicle();
    const skin = getSkin();
    const gear = save.equippedGear;

    const px = W * 0.5 + game.playerX * Math.min(W * 0.34, 240);
    const bob = Math.sin(game.time * (10 + game.speed * 0.08)) * 3.0;
    const py = H * 0.86 + bob;
    const kickP = game.kickAnim > 0 ? Math.sin((game.kickAnim / 0.36) * Math.PI) : 0;

    const rearW = { x: -34, y: 12 };
    const frontW = { x: 34, y: -44 };
    const bb = { x: -6, y: -14 };
    const seat = { x: -16, y: -62 };
    const headTop = { x: 24, y: -88 };

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(game.leanAngle * 0.9);
    if (game.invulnTimer > 0 && Math.floor(game.time * 18) % 2 === 0) ctx.globalAlpha = 0.55;

    // 地面投影
    ctx.fillStyle = 'rgba(12, 20, 34, 0.42)';
    ctx.beginPath(); ctx.ellipse(2, 10, 62, 18, -0.45, 0, Math.PI * 2); ctx.fill();

    // 霓虹底盘 / 音爆光环
    if (veh.id === 2) {
      const hue = (game.time * 190) % 360;
      const g = ctx.createRadialGradient(0, -10, 8, 0, -10, 78);
      g.addColorStop(0, `hsla(${hue}, 96%, 60%, 0.62)`); g.addColorStop(1, `hsla(${hue}, 96%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(0, -6, 78, 28, -0.4, 0, Math.PI * 2); ctx.fill();
    }
    if (veh.id === 5 || game.nitroActive || game.ln2Time > 0) {
      ctx.strokeStyle = game.ln2Time > 0 ? 'rgba(165, 243, 252, 0.85)' : 'rgba(103, 232, 249, 0.52)';
      ctx.lineWidth = game.ln2Time > 0 ? 5.5 : 3.5;
      ctx.beginPath(); ctx.ellipse(-6, -42, 88 + Math.sin(game.time * 34) * 8, 30, -0.25, 0, Math.PI * 2); ctx.stroke();
      if (game.ln2Time > 0) {
        // 液氮超音速马赫激波冰锥！
        const coneG = ctx.createRadialGradient(12, -58, 12, 0, -40, 125);
        coneG.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
        coneG.addColorStop(0.55, 'rgba(56, 189, 248, 0.22)');
        coneG.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = coneG;
        ctx.beginPath(); ctx.ellipse(0, -44, 118 + Math.sin(game.time * 52) * 10, 52, -0.28, 0, Math.PI * 2); ctx.fill();
      }
    }

    const drawObliqueWheel = (wx, wy, rx, ry, rimColor, isThick) => {
      ctx.save();
      ctx.translate(wx, wy); ctx.rotate(-0.12);
      ctx.fillStyle = '#18181b';
      ctx.beginPath(); ctx.ellipse(isThick ? -4 : -2, 0, rx + (isThick ? 4 : 2), ry + 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#27272a';
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = veh.id === 0 ? '#f8f0dc' : rimColor;
      ctx.lineWidth = isThick ? 3.5 : 2.5;
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.78, ry * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.70, ry * 0.70, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = isThick ? 2.6 : 1.5;
      const spokeN = isThick ? 5 : 8;
      for (let s = 0; s < spokeN; s++) {
        const a = game.wheelAngle + (s * Math.PI * 2) / spokeN;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * rx * 0.72, Math.sin(a) * ry * 0.72); ctx.stroke();
      }
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.18, ry * 0.18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };

    const isMotoTire = veh.id >= 2;
    const wheelRim = veh.id === 0 ? '#fbbf24' : veh.accentColor;
    drawObliqueWheel(frontW.x, frontW.y, isMotoTire ? 18 : 15, isMotoTire ? 26 : 25, wheelRim, isMotoTire);

    if (veh.id === 0) {
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(rearW.x, rearW.y - 6); ctx.lineTo(bb.x, bb.y - 8); ctx.moveTo(rearW.x, rearW.y + 5); ctx.lineTo(bb.x, bb.y + 8); ctx.stroke();
    }

    drawObliqueWheel(rearW.x, rearW.y, isMotoTire ? 24 : 18, isMotoTire ? 34 : 30, wheelRim, isMotoTire);

    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (veh.id === 0) {
      const fg = ctx.createLinearGradient(rearW.x, rearW.y, headTop.x, headTop.y);
      fg.addColorStop(0, '#d97706'); fg.addColorStop(0.5, '#fde047'); fg.addColorStop(1, '#f59e0b');
      ctx.strokeStyle = fg; ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(rearW.x, rearW.y); ctx.lineTo(bb.x, bb.y); ctx.lineTo(headTop.x, headTop.y + 10);
      ctx.moveTo(rearW.x, rearW.y); ctx.lineTo(seat.x, seat.y + 8); ctx.lineTo(headTop.x, headTop.y + 2);
      ctx.moveTo(bb.x, bb.y); ctx.lineTo(seat.x, seat.y);
      ctx.moveTo(headTop.x, headTop.y); ctx.lineTo(frontW.x, frontW.y);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(bb.x, bb.y, 9, 12, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (veh.id === 1) {
      const bg = ctx.createLinearGradient(-40, -60, 40, 0);
      bg.addColorStop(0, '#38bdf8'); bg.addColorStop(1, '#0284c7');
      ctx.fillStyle = bg; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rearW.x - 10, rearW.y - 24); ctx.quadraticCurveTo(-24, -64, seat.x + 8, seat.y);
      ctx.lineTo(bb.x + 12, bb.y + 8); ctx.lineTo(headTop.x + 4, headTop.y + 14);
      ctx.lineTo(frontW.x + 4, frontW.y + 6); ctx.lineTo(bb.x + 8, bb.y + 22); ctx.lineTo(rearW.x + 8, rearW.y - 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d97706'; roundRect(ctx, headTop.x + 6, headTop.y - 2, 22, 20, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444'; roundRect(ctx, rearW.x - 14, rearW.y - 38, 12, 8, 3); ctx.fill();
    } else {
      const bodyG = ctx.createLinearGradient(rearW.x, rearW.y - 50, headTop.x + 20, headTop.y);
      bodyG.addColorStop(0, veh.bodyDark); bodyG.addColorStop(0.55, veh.bodyColor); bodyG.addColorStop(1, veh.accentColor);
      ctx.fillStyle = bodyG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(rearW.x - 18, rearW.y - 32); ctx.lineTo(seat.x - 6, seat.y - 4);
      ctx.lineTo(headTop.x + 18, headTop.y + 4); ctx.lineTo(frontW.x + 16, frontW.y - 8);
      ctx.lineTo(bb.x + 18, bb.y + 10); ctx.lineTo(rearW.x + 10, rearW.y - 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = veh.accentColor; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(rearW.x - 6, rearW.y - 26); ctx.lineTo(headTop.x + 6, headTop.y + 10); ctx.stroke();

      if (veh.id === 2 || veh.id === 3) {
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(bb.x - 2, bb.y + 4); ctx.lineTo(rearW.x - 22, rearW.y - 8); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(rearW.x - 23, rearW.y - 8, 4, 6, 0.2, 0, Math.PI * 2); ctx.fill();
      }
      if (veh.id >= 4) {
        const turbines = veh.id === 5 ? [{ x: rearW.x - 26, y: rearW.y - 34 }, { x: rearW.x - 10, y: rearW.y - 48 }] : [{ x: rearW.x - 22, y: rearW.y - 36 }];
        turbines.forEach((tb) => {
          ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.ellipse(tb.x + 12, tb.y - 6, 22, 11, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(tb.x - 4, tb.y + 3, 7, 10, -0.3, 0, Math.PI * 2); ctx.fill();
          const flLen = 34 + Math.random() * 28 + (game.nitroActive ? 28 : 0);
          const fg = ctx.createLinearGradient(tb.x - 4, tb.y + 3, tb.x - flLen, tb.y + flLen * 0.55);
          fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.3, veh.id === 5 ? '#67e8f9' : '#fde047');
          fg.addColorStop(0.7, veh.id === 5 ? '#6366f1' : '#f97316'); fg.addColorStop(1, 'rgba(239,68,68,0)');
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.moveTo(tb.x - 2, tb.y - 5); ctx.lineTo(tb.x - flLen, tb.y + flLen * 0.52); ctx.lineTo(tb.x - 8, tb.y + 11); ctx.closePath(); ctx.fill();
        });
      }
    }

    // 车把 & 车座
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(headTop.x - 28, headTop.y - 8); ctx.lineTo(headTop.x + 28, headTop.y - 20); ctx.stroke();
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(headTop.x - 32, headTop.y - 7); ctx.lineTo(headTop.x - 18, headTop.y - 10);
    ctx.moveTo(headTop.x + 18, headTop.y - 18); ctx.lineTo(headTop.x + 32, headTop.y - 21);
    ctx.stroke();

    ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(seat.x, seat.y, 18, 7, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // =========================================================================
    // 5. 高颜值鹈鹕（完整应用所选皮肤 + 围巾 + 帽子 + 衣服 + 锁鞋！）
    // =========================================================================
    ctx.save();
    ctx.translate(seat.x + 2, seat.y - 10 + kickP * 10);
    ctx.rotate(-kickP * 0.24);

    // 动态计算皮肤配色（支持实时流光炫彩彩虹皮肤！）
    let bodyFill, neckFill, neckShade, strokeCol, beakTop, beakBot, pouchCol, tailDarkCol;
    if (skin.rainbow) {
      const h0 = (game.time * 135) % 360;
      const rg = ctx.createLinearGradient(-34, -54, 34, 10);
      rg.addColorStop(0, `hsl(${h0}, 95%, 72%)`);
      rg.addColorStop(0.35, `hsl(${(h0 + 90) % 360}, 95%, 68%)`);
      rg.addColorStop(0.7, `hsl(${(h0 + 180) % 360}, 95%, 68%)`);
      rg.addColorStop(1, `hsl(${(h0 + 270) % 360}, 95%, 70%)`);
      bodyFill = rg;
      neckFill = `hsl(${(h0 + 50) % 360}, 95%, 76%)`;
      neckShade = `hsl(${(h0 + 110) % 360}, 85%, 56%)`;
      strokeCol = '#ffffff';
      beakTop = `hsl(${(h0 + 160) % 360}, 95%, 72%)`;
      beakBot = `hsl(${(h0 + 220) % 360}, 92%, 55%)`;
      pouchCol = `hsl(${(h0 + 300) % 360}, 90%, 72%)`;
      tailDarkCol = `hsl(${(h0 + 200) % 360}, 90%, 45%)`;
    } else {
      const bg = ctx.createRadialGradient(8, -36, 8, -4, -22, 48);
      bg.addColorStop(0, skin.bodyLight);
      bg.addColorStop(0.62, skin.bodyMid);
      bg.addColorStop(1, skin.bodyDark);
      bodyFill = bg;
      neckFill = skin.bodyMid;
      neckShade = skin.bodyDark;
      strokeCol = skin.stroke;
      beakTop = skin.beakTop;
      beakBot = skin.beakBot;
      pouchCol = skin.pouch;
      tailDarkCol = skin.tailDark;
    }

    if (skin.glow || skin.rainbow) {
      ctx.shadowColor = skin.rainbow ? `hsl(${(game.time * 180) % 360}, 95%, 62%)` : skin.glow;
      ctx.shadowBlur = 16;
    }

    // 5.1 远侧翅膀
    ctx.fillStyle = neckShade;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, -46); ctx.quadraticCurveTo(34, -42, 54, -48); ctx.quadraticCurveTo(34, -28, 12, -26);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // 5.2 平时踩在踏板上的腿与【可视化锁鞋】！
    if (kickP < 0.08) {
      const pedalR = veh.id === 0 ? 12 : 4;
      const pAng = veh.id === 0 ? game.wheelAngle * 1.4 : 0.4;
      const fx = 14 + Math.cos(pAng) * pedalR;
      const fy = 42 + Math.sin(pAng) * pedalR;
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(2, 4); ctx.lineTo(fx + 10, 22); ctx.lineTo(fx, fy); ctx.stroke();
      drawShoeFoot(fx + 5, fy + 2, 0.72, gear.shoes, false);
    }

    // 5.3 尾羽
    const tailWag = Math.sin(game.time * 16) * 0.08;
    ctx.save();
    ctx.translate(-34, -10); ctx.rotate(tailWag);
    ctx.fillStyle = tailDarkCol;
    ctx.beginPath(); ctx.moveTo(4, -4); ctx.lineTo(-28, -10); ctx.lineTo(-20, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = neckFill; ctx.strokeStyle = strokeCol; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(-24, -18); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 5.4 圆润立体躯干
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(-2, -24, 34, 30, -0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 5.5 【可视化衣服穿戴层】！（佩丽卡限定制服 / 环法黄衫 / 机车皮夹克 / 赛博星际战甲）
    ctx.shadowBlur = 0;
    if (skin.isPerlica && gear.clothes === 'clothes_none') {
      // 🕊️ 终末地佩丽卡限定战术制服：白穿孔无袖上衣 + 红蓝双条胸带 + 炭黑绗缝披肩外套 + 青蓝腰带！
      ctx.save();
      ctx.beginPath(); ctx.ellipse(-2, -24, 34, 30, -0.32, 0, Math.PI * 2); ctx.clip();
      // 白色穿孔科技无袖衣身
      ctx.fillStyle = '#f4f6f8';
      ctx.fillRect(-38, -54, 78, 54);
      // 细腻浅灰菱形网格点
      ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
      for (let gx = -24; gx <= 26; gx += 7) {
        for (let gy = -46; gy <= -12; gy += 7) {
          ctx.fillRect(gx + (gy % 14 === 0 ? 3 : 0), gy, 2, 2);
        }
      }
      // 红蓝双色垂坠战术胸带（标志性配色！）
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(-1, -46, 6, 20);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(7, -46, 7, 25);
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(10.5, -21, 4, 0, Math.PI); ctx.fill();
      // 两侧炭灰菱格绗缝垂肩外套 + 青蓝内衬镶边
      ctx.fillStyle = '#334155';
      ctx.fillRect(-38, -24, 24, 30);
      ctx.fillRect(18, -22, 22, 28);
      ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(-14, 8); ctx.moveTo(18, -22); ctx.lineTo(18, 8); ctx.stroke();
      // 底部青蓝战术腰带 + 银色金属扣
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(-36, -6, 74, 8);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-8, -7, 18, 10);
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.2;
      ctx.strokeRect(-6, -6, 14, 8);
      ctx.restore();
    } else if (gear.clothes === 'clothes_jersey') {
      // 环法亮黄专业骑行服 + 黑白竞技条纹
      ctx.save();
      ctx.beginPath(); ctx.ellipse(-2, -24, 34, 30, -0.32, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-38, -50, 76, 40);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-38, -28, 76, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-38, -22, 76, 4);
      ctx.restore();
    } else if (gear.clothes === 'clothes_jacket') {
      // 酷炫机车黑皮夹克 + 暗红竞速斜条 + 银色铆钉
      ctx.save();
      ctx.beginPath(); ctx.ellipse(-2, -24, 34, 30, -0.32, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-38, -52, 76, 46);
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-26, -48); ctx.lineTo(28, -14); ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      [-14, -4, 6].forEach((rx) => { ctx.beginPath(); ctx.arc(rx, -42, 2.2, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    } else if (gear.clothes === 'clothes_mech') {
      // 赛博星际战甲 + 发光蓝色方舟反应炉核心！
      ctx.save();
      ctx.beginPath(); ctx.ellipse(-2, -24, 34, 30, -0.32, 0, Math.PI * 2); ctx.clip();
      const mg = ctx.createLinearGradient(-34, -52, 34, 0);
      mg.addColorStop(0, '#312e81'); mg.addColorStop(0.5, '#1e293b'); mg.addColorStop(1, '#0f172a');
      ctx.fillStyle = mg;
      ctx.fillRect(-38, -54, 78, 50);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(4, -34); ctx.lineTo(18, -20); ctx.stroke();
      // 胸口发光能量核心
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath(); ctx.arc(10, -28, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(10, -28, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 5.6 优雅长脖颈（佩丽卡皮肤追加随风飘逸的银白及腰长发！）
    if (skin.isPerlica) {
      const wfH = 10 + Math.min(28, game.speed * 0.045);
      const waH = 7 + Math.min(14, game.speed * 0.04);
      ctx.save();
      ctx.fillStyle = '#dde1d4';
      ctx.strokeStyle = '#7c8578';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(12, -96);
      ctx.bezierCurveTo(-18, -86, -42, -62 + Math.sin(game.time * wfH) * waH, -74, -44 + Math.sin(game.time * wfH - 1.6) * waH * 1.2);
      ctx.lineTo(-56, -24 + Math.sin(game.time * wfH - 2.1) * waH);
      ctx.bezierCurveTo(-26, -38, -6, -54, 16, -74);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // 银白高光发丝线条
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(2, -88);
      ctx.quadraticCurveTo(-28, -66 + Math.sin(game.time * wfH) * waH * 0.6, -62, -40 + Math.sin(game.time * wfH - 1.5) * waH);
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = neckFill; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.moveTo(10, -44); ctx.bezierCurveTo(-2, -68, 4, -84, 18, -94); ctx.stroke();
    ctx.strokeStyle = neckShade; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(2, -46); ctx.bezierCurveTo(-8, -68, -2, -84, 10, -94); ctx.stroke();

    // 5.7 【可视化围巾穿戴层】！（经典红丝巾 / 烈焰金红长围巾 / 炫彩流光飘带；佩丽卡默认佩戴黑红立领 + 银扳手胸针！）
    const wf = 11 + Math.min(35, game.speed * 0.05);
    const wa = 8 + Math.min(15, game.speed * 0.045);
    if (skin.isPerlica && gear.scarf === 'scarf_red') {
      // 黑色战术立领 + 正中亮红立条 + 银色扳手圆扣！
      ctx.save();
      ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-6, -62); ctx.lineTo(22, -60); ctx.lineTo(20, -47); ctx.lineTo(-4, -49);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(6, -61, 6, 13);
      // 银色扳手圆环胸针
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(9, -50); ctx.lineTo(-3, -38); ctx.stroke();
      ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(9, -50, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(9, -50, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      const scarfLen = gear.scarf === 'scarf_red' ? 82 : 108;
      let scarfGrad, scarfRingCol, scarfSubCol;
      if (gear.scarf === 'scarf_rainbow') {
        const sh = (game.time * 220) % 360;
        scarfGrad = ctx.createLinearGradient(12, -56, -scarfLen, -44);
        scarfGrad.addColorStop(0, `hsl(${sh}, 95%, 60%)`);
        scarfGrad.addColorStop(0.5, `hsl(${(sh + 120) % 360}, 95%, 60%)`);
        scarfGrad.addColorStop(1, `hsl(${(sh + 240) % 360}, 95%, 60%)`);
        scarfRingCol = `hsl(${sh}, 95%, 56%)`;
        scarfSubCol = `hsl(${(sh + 180) % 360}, 90%, 50%)`;
      } else if (gear.scarf === 'scarf_flame') {
        scarfGrad = ctx.createLinearGradient(12, -56, -scarfLen, -44);
        scarfGrad.addColorStop(0, '#dc2626');
        scarfGrad.addColorStop(0.55, '#f97316');
        scarfGrad.addColorStop(1, '#fde047');
        scarfRingCol = '#ea580c';
        scarfSubCol = '#f59e0b';
      } else {
        scarfGrad = '#ef4444';
        scarfRingCol = '#ef4444';
        scarfSubCol = '#b91c1c';
      }
      ctx.strokeStyle = scarfSubCol; ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(6, -52);
      ctx.quadraticCurveTo(-30, -45 + Math.sin(game.time * wf - 0.8) * wa, -scarfLen * 0.78, -35 + Math.sin(game.time * wf - 2.2) * wa);
      ctx.stroke();
      ctx.strokeStyle = scarfGrad; ctx.lineWidth = gear.scarf === 'scarf_red' ? 13 : 15;
      ctx.beginPath();
      ctx.moveTo(10, -56);
      ctx.bezierCurveTo(
        -24, -64 + Math.sin(game.time * wf) * wa,
        -scarfLen * 0.58, -56 + Math.sin(game.time * wf - 1.4) * wa * 1.25,
        -scarfLen, -50 + Math.sin(game.time * wf - 2.8) * wa * 1.45
      );
      ctx.stroke();
      ctx.fillStyle = scarfRingCol; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(8, -55, 15, 6.5, -0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // 5.8 头部、大喙、喉囊、墨镜/佩丽卡羽耳蓝瞳 + 【可视化帽子穿戴层】！
    ctx.save();
    ctx.translate(20, -96);
    ctx.rotate(-0.08 + Math.sin(game.time * 4.5) * 0.04);

    // 🕊️ 佩丽卡皮肤专属：远侧蓬松银白大羽耳（在脑袋后面先画一只，立体双耳！）
    if (skin.isPerlica) {
      ctx.fillStyle = '#dde1d4'; ctx.strokeStyle = '#7c8578'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(6, -16);
      ctx.lineTo(34, -34); ctx.lineTo(25, -21);
      ctx.lineTo(36, -22); ctx.lineTo(22, -13);
      ctx.lineTo(30, -11); ctx.lineTo(12, -6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gear.hat === 'hat_none') {
      ctx.fillStyle = neckFill; ctx.strokeStyle = strokeCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(-24, -30, -32, -22); ctx.quadraticCurveTo(-20, -12, -8, -8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, -17); ctx.quadraticCurveTo(-12, -36, -22, -32); ctx.quadraticCurveTo(-12, -18, -2, -12); ctx.fill(); ctx.stroke();
    }

    // 喉囊
    ctx.fillStyle = pouchCol; ctx.strokeStyle = '#b83b3b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.bezierCurveTo(22, 26 + Math.sin(game.time * 9) * 2.5, 58, 28, 82, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 232, 224, 0.65)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(22, 10); ctx.quadraticCurveTo(44, 18, 66, 7); ctx.stroke();

    // 超长渐变上喙
    const beakG = ctx.createLinearGradient(10, -10, 88, 2);
    beakG.addColorStop(0, beakTop); beakG.addColorStop(1, beakBot);
    ctx.fillStyle = beakG; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, -10); ctx.quadraticCurveTo(50, -12, 88, -1); ctx.quadraticCurveTo(91, 4, 85, 6);
    ctx.quadraticCurveTo(80, 2, 74, 2); ctx.lineTo(8, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 251, 220, 0.78)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(14, -6); ctx.quadraticCurveTo(48, -8, 78, -1); ctx.stroke();

    // 脑袋
    ctx.fillStyle = bodyFill; ctx.strokeStyle = strokeCol; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -4, 20, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (skin.isPerlica) {
      // 🕊️ 佩丽卡标志性【半睁嫌弃宝石蓝瞳】+【银白齐刘海】+【近侧大羽耳 & 小鸟发卡】！
      // 1) 标志性半睁蓝眼睛（精准还原图里的面无表情嫌弃眼神！！）
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(10, -5, 7.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.clip();
      // 深海蓝 -> 冰晶天蓝渐变虹膜
      const eyeG = ctx.createRadialGradient(11, -6, 1, 11, -5, 6);
      eyeG.addColorStop(0, '#1e3a8a');
      eyeG.addColorStop(0.5, '#2563eb');
      eyeG.addColorStop(0.85, '#38bdf8');
      eyeG.addColorStop(1, '#bae6fd');
      ctx.fillStyle = eyeG;
      ctx.beginPath(); ctx.arc(11.5, -4.5, 4.8, 0, Math.PI * 2); ctx.fill();
      // 瞳孔金绿星点高光
      ctx.fillStyle = '#bef264';
      ctx.beginPath(); ctx.arc(11.5, -5, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(13.5, -6.5, 1.2, 0, Math.PI * 2); ctx.fill();
      // 灵魂所在：平直压低的上眼睑（半睁冷漠监督官盯！）
      ctx.fillStyle = '#e8ebe1';
      ctx.fillRect(1, -13, 19, 6.2);
      ctx.restore();
      // 深棕色粗直上睫毛线 + 微微压低的冷静眉毛
      ctx.strokeStyle = '#3f2e24'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(2.5, -6.8); ctx.lineTo(18, -6.4); ctx.stroke();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(3, -10.5); ctx.lineTo(16.5, -10.2); ctx.stroke();

      // 2) 银白齐刘海 + 垂落鬓角 + 头顶微翘小呆毛
      ctx.fillStyle = '#f2f4ec'; ctx.strokeStyle = '#7c8578'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-18, -10);
      ctx.quadraticCurveTo(-4, -27, 17, -18);
      ctx.lineTo(19, -9);
      ctx.lineTo(13, -12); ctx.lineTo(11, -8); ctx.lineTo(5, -12); ctx.lineTo(2, -7);
      ctx.lineTo(-4, -12); ctx.lineTo(-8, 12); ctx.lineTo(-16, 8);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // 头顶优雅弧形小呆毛
      if (gear.hat === 'hat_none') {
        ctx.strokeStyle = '#7c8578'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-2, -21); ctx.quadraticCurveTo(4, -33, 13, -27); ctx.stroke();
      }

      // 3) 近侧蓬松大白羽耳（多层羽尖！）
      ctx.fillStyle = '#f7f8f3'; ctx.strokeStyle = '#7c8578'; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-10, -14);
      ctx.lineTo(-42, -32); ctx.lineTo(-31, -18);
      ctx.lineTo(-45, -19); ctx.lineTo(-30, -10);
      ctx.lineTo(-39, -6); ctx.lineTo(-16, -2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // 羽耳内部淡淡灰绿阴影层次
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-14, -11); ctx.lineTo(-34, -23); ctx.moveTo(-16, -8); ctx.lineTo(-35, -14); ctx.stroke();

      // 4) 羽耳上的标志性【白色小鸟发卡】（黑弧底 + 白色几何小鸟 + 迷你珍珠点！）
      ctx.save();
      ctx.translate(-22, -13);
      ctx.rotate(-0.18);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(0, 2, 7.5, 0.1, Math.PI - 0.1); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-8, -4); ctx.lineTo(-1, -1); ctx.lineTo(1, -9); ctx.lineTo(5, -2);
      ctx.quadraticCurveTo(6, 5, -1, 5); ctx.quadraticCurveTo(-7, 4, -8, -4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(2.2, -1.5, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      [-3, 0, 3].forEach((dx) => { ctx.beginPath(); ctx.arc(dx, 6.2, 0.9, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    } else {
      // 金框飞行员墨镜
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(6, -10); ctx.stroke();
      const shadeG = ctx.createLinearGradient(4, -18, 24, 2);
      shadeG.addColorStop(0, '#1e3a5f'); shadeG.addColorStop(0.5, '#091121'); shadeG.addColorStop(1, '#38bdf8');
      ctx.fillStyle = shadeG;
      ctx.beginPath();
      ctx.moveTo(5, -15); ctx.quadraticCurveTo(23, -16, 24, -7);
      ctx.bezierCurveTo(24, 2, 14, 5, 7, 2); ctx.bezierCurveTo(2, 0, 1, -11, 5, -15);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(10, -13); ctx.lineTo(7, -3); ctx.moveTo(16, -13); ctx.lineTo(14, -7); ctx.stroke();
    }

    // 【可视化帽子绘制】：街头鸭舌帽 / 气动破风头盔 / 黄金皇冠！
    if (gear.hat === 'hat_cap') {
      ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -14, 19, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      // 反戴向后的帅气帽檐！
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-36, -10); ctx.lineTo(-34, -17); ctx.lineTo(-12, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gear.hat === 'hat_aero') {
      // 专业尖尾气动破风骑行头盔！
      const hg = ctx.createLinearGradient(-32, -32, 22, -10);
      hg.addColorStop(0, '#ef4444'); hg.addColorStop(0.55, '#ffffff'); hg.addColorStop(1, '#38bdf8');
      ctx.fillStyle = hg; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(22, -14); ctx.quadraticCurveTo(10, -34, -14, -30); ctx.lineTo(-38, -22); ctx.lineTo(-16, -12);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-2, -24); ctx.lineTo(10, -22); ctx.stroke();
    } else if (gear.hat === 'hat_crown') {
      // 24K 纯金红宝石百吨王皇冠！
      const crg = ctx.createLinearGradient(-16, -42, 16, -16);
      crg.addColorStop(0, '#fef08a'); crg.addColorStop(0.5, '#facc15'); crg.addColorStop(1, '#ca8a04');
      ctx.fillStyle = crg; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-15, -18); ctx.lineTo(-19, -37); ctx.lineTo(-7, -27); ctx.lineTo(0, -42);
      ctx.lineTo(8, -27); ctx.lineTo(19, -37); ctx.lineTo(15, -18);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // 皇冠宝石
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -24, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(-10, -24, 2.5, 0, Math.PI * 2); ctx.arc(10, -24, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // 5.9 近侧主翼（如果穿了机甲/皮衣会顺手加上帅气护肩！）
    ctx.fillStyle = neckFill; ctx.strokeStyle = strokeCol; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -36); ctx.quadraticCurveTo(-8, -14, 18, -14); ctx.quadraticCurveTo(22, -26, 8, -38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = tailDarkCol;
    ctx.beginPath(); ctx.ellipse(16, -18, 10, 6.5, -0.2, 0, Math.PI * 2); ctx.fill();

    // 5.10 霸气双脚飞踹大特写（穿什么【锁鞋】直接一清二楚！！）
    if (kickP > 0.04) {
      const reach = kickP * 150;
      const superFX = game.kickMaxMultFX >= 3.2;

      ctx.strokeStyle = superFX ? `rgba(239, 68, 68, ${kickP * 0.95})` : `rgba(255, 255, 255, ${kickP * 0.88})`;
      ctx.lineWidth = superFX ? 8 : 5;
      ctx.beginPath();
      ctx.arc(16, -24 - reach * 0.68, 32 + kickP * 46, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();

      [-1, 1].forEach((side) => {
        const fx = 16 + side * (22 + kickP * 12);
        const fy = -8 - reach;
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 17;
        ctx.beginPath(); ctx.moveTo(side * 12, 10); ctx.lineTo(fx, fy + 16); ctx.stroke();
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(side * 18, 8); ctx.lineTo(fx + side * 6, fy + 18); ctx.stroke();

        // 脚部绘制用户实际穿戴的锁鞋/战靴！
        drawShoeFoot(fx, fy, 1.08, gear.shoes, true, side);
      });
    }

    ctx.restore();
    ctx.restore();
  }

  /** 精细绘制 4 种【锁鞋 / 战靴】（平时踩踏板和飞踹出脚都 100% 清晰可见！） */
  function drawShoeFoot(x, y, sc, shoeId, isKickCloseUp, side = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    ctx.rotate(isKickCloseUp ? side * 0.14 : 0.1);

    if (shoeId === 'shoes_carbon') {
      // 碳纤维白红专业公路锁鞋 + 旋钮 + 底部亮银金属锁片
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 0, 17, 23, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.ellipse(0, -10, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
      // 金属锁片（鞋底核心特征！）
      ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-8, 8); ctx.lineTo(8, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (shoeId === 'shoes_blackflash') {
      // ⚡ 雷电黑闪战靴（漆黑重甲 + 猩红电弧发光纹！）
      ctx.fillStyle = '#090d16'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ff4d4f'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-8, -14); ctx.lineTo(3, -3); ctx.lineTo(-4, 4); ctx.lineTo(8, 15); ctx.stroke();
      if (isKickCloseUp) {
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (shoeId === 'shoes_rocket') {
      // 🚀 喷气推进锁鞋（金属科幻战靴 + 鞋跟实时喷射蓝紫加力火焰！）
      if (isKickCloseUp) {
        const fl = 22 + Math.random() * 18;
        const fg = ctx.createLinearGradient(0, 16, 0, 16 + fl);
        fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.4, '#38bdf8'); fg.addColorStop(1, 'rgba(99,102,241,0)');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(-10, 16); ctx.lineTo(0, 18 + fl); ctx.lineTo(10, 16); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.ellipse(0, -6, 10, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-10, 14, 20, 6);
    } else {
      // 原生态大橙三趾鸭蹼
      ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 0, 17, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, 10); ctx.lineTo(-9, -12);
      ctx.moveTo(0, 10); ctx.lineTo(0, -15);
      ctx.moveTo(0, 10); ctx.lineTo(9, -12);
      ctx.stroke();
    }

    ctx.restore();
  }

  // =========================================================================
  // 11. 史诗级一镜到底「地面缩小远离 -> 冲破云层 -> 飞出地球变蓝珠 -> 飞越月球/火星深空」演出！
  // =========================================================================
  function getFlightStageLabel(curAlt, isSpaceFlight, landed, placeName, airK) {
    if (landed) return `啪叽！着陆：${placeName}`;
    if (!isSpaceFlight && airK > 0.55) return '⬇️ 重力拉回 · 自由落体坠落中！';
    if (curAlt < 80) return '🛣️ 马路与肇事货车正在脚下缩小！';
    if (curAlt < 600) return '🏘️ 农田村庄远离 · 高空俯瞰中！';
    if (curAlt < 10000) return '☁️ 冲破万米云层 · 甩开民航客机！';
    if (curAlt < 100000) return '✨ 穿越平流层 · 逼近卡门线！';
    if (curAlt < 1500000) return '🛰️ 飞出大气层 · 地球开始变圆变小！';
    if (curAlt < 250000000) return '🌍 脱离地球引力 · 地球缩成蓝色弹珠！';
    if (curAlt < 500000000) return '🌕 正在飞越月球轨道 (384,400 km)！';
    if (curAlt < 30000000000) return '🔴 越过月球 · 地球已成暗淡蓝点！';
    return '🌌 冲出太阳系 · 光速漫游星海！';
  }

  function drawCrashFlightAnimation() {
    const ca = game.crashAnim;
    const u = Math.min(1, ca.t / ca.duration);
    const { data, feathers, vehicle, killerTruck, impactDust, isSpaceFlight } = ca;

    const landU = isSpaceFlight ? 0.87 : 0.84;
    const airK = Math.min(1, u / landU);
    const landed = u >= landU;

    // 计算当前实时海拔 curAlt 与对数海拔 logAltNow（太空飞行全程对数攀升，逐层展现马路->云层->地球变小->月球->深空！）
    let curAlt = 0;
    let curDist = 0;
    let logAltNow = 0;
    if (isSpaceFlight) {
      const maxLog = Math.log10(Math.max(10, data.altM + 1));
      logAltNow = maxLog * Math.pow(airK, 0.9);
      curAlt = landed ? data.altM : Math.max(0, Math.pow(10, logAltNow) - 1);
      curDist = data.distM * Math.pow(airK, 1.25);
    } else {
      const hNorm = landed ? 0 : Math.pow(Math.sin(airK * Math.PI), 1.15);
      curAlt = data.altM * hNorm;
      logAltNow = Math.log10(Math.max(1, curAlt + 1));
      curDist = data.distM * airK;
    }

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const spaceMix = clamp01((logAltNow - 3.15) / 1.85); // 1.4 km -> 100 km 平滑进入漆黑深空！

    // 1. 天空 -> 平流层深蓝 -> 漆黑宇宙渐变
    const skyG = ctx.createLinearGradient(0, 0, 0, H);
    skyG.addColorStop(0, lerpColor('#1d75d8', '#02040d', spaceMix));
    skyG.addColorStop(0.55, lerpColor('#73bef7', '#060c1f', spaceMix));
    skyG.addColorStop(1, lerpColor('#e0f2fe', '#0f1c3f', spaceMix));
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, W, H);

    // 1.5 深空星云 & 高速向下刷过的视差星海（体感飞速升空！）
    if (spaceMix > 0.12) {
      const sa = clamp01((spaceMix - 0.12) * 1.35);
      // 超过 3,000 km 后显现瑰丽宇宙星云
      if (logAltNow > 6.2) {
        const nebA = clamp01((logAltNow - 6.2) / 2.2) * 0.42;
        const nebY = ((ca.starScroll * 0.14) % (H * 1.6)) - H * 0.3;
        const ng1 = ctx.createRadialGradient(W * 0.25, nebY + H * 0.3, 20, W * 0.25, nebY + H * 0.3, W * 0.42);
        ng1.addColorStop(0, `rgba(139, 92, 246, ${nebA})`);
        ng1.addColorStop(0.5, `rgba(56, 189, 248, ${nebA * 0.45})`);
        ng1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng1;
        ctx.fillRect(0, 0, W, H);

        const ng2 = ctx.createRadialGradient(W * 0.78, nebY + H * 0.7, 20, W * 0.78, nebY + H * 0.7, W * 0.36);
        ng2.addColorStop(0, `rgba(236, 72, 153, ${nebA * 0.75})`);
        ng2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng2;
        ctx.fillRect(0, 0, W, H);
      }

      // 两层高速向下流动的繁星（星点略带竖向速度拉丝！）
      for (let i = 0; i < 110; i++) {
        const layer = i % 3;
        const spdMul = layer === 0 ? 0.25 : layer === 1 ? 0.65 : 1.25;
        const sx = (i * 197 + 43) % W;
        const rawY = ((i * 131 + 29) + ca.starScroll * spdMul) % H;
        const sy = rawY < 0 ? rawY + H : rawY;
        const sz = layer === 2 ? 2.6 : layer === 1 ? 1.9 : 1.3;
        ctx.fillStyle = i % 11 === 0 ? `rgba(165, 243, 252, ${sa})` : i % 13 === 0 ? `rgba(254, 240, 138, ${sa})` : `rgba(255, 255, 255, ${sa * (0.55 + layer * 0.2)})`;
        const streakH = isSpaceFlight && !landed && layer === 2 ? Math.min(18, 4 + logAltNow * 1.4) : sz;
        ctx.fillRect(sx, sy, sz, streakH);
      }
    }

    // 太阳（大气层内暖黄，太空中更锐利耀眼）
    const sunX = W * 0.82;
    const sunY = Math.max(68, H * 0.16 + clamp01(logAltNow / 5) * 26);
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 88);
    sunGlow.addColorStop(0, 'rgba(255, 255, 245, 0.96)');
    sunGlow.addColorStop(0.35, 'rgba(254, 240, 138, 0.42)');
    sunGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 88, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(sunX, sunY, 22, 0, Math.PI * 2); ctx.fill();

    // 2. 【第 1~2 阶段：地面物体真实缩小远离！】（0 m -> 16 km：马路变细、货车变蚂蚁、农田村庄网格显现并不断下沉缩小！）
    const fallingEarth = !isSpaceFlight && airK > 0.55;
    if (logAltNow < 4.35 && (!isSpaceFlight || airK < 0.78)) {
      const groundAlpha = clamp01((4.35 - logAltNow) / 0.75);
      const shrinkK = Math.pow(10, -Math.max(0, logAltNow - 0.65) * 0.46); // 1.0 -> 0.02 丝滑缩小！
      const dynHorizonY = ca.baseHorizonY + clamp01(logAltNow / 3.5) * (H * 0.56);

      if (dynHorizonY < H + 30 && groundAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = groundAlpha;

        if (!fallingEarth || data.theme === 'field' || data.theme === 'palm' || data.theme === 'airport') {
          const groundSpan = Math.max(16, H - dynHorizonY);

          // 1) 柔和起伏的远山与连绵丘陵（取代生硬直线小圆点，真航拍感！）
          ctx.fillStyle = 'rgba(120, 178, 214, 0.52)';
          ctx.beginPath();
          ctx.moveTo(0, dynHorizonY);
          for (let x = 0; x <= W + 40; x += 40) {
            const mh = (18 + Math.sin(x * 0.0055 + 0.7) * 18 + Math.cos(x * 0.013) * 9) * Math.max(0.25, shrinkK);
            ctx.lineTo(x, dynHorizonY - mh);
          }
          ctx.lineTo(W, dynHorizonY); ctx.closePath(); ctx.fill();

          ctx.fillStyle = '#3f7344';
          ctx.beginPath();
          ctx.moveTo(0, dynHorizonY + 2);
          for (let x = 0; x <= W + 32; x += 32) {
            const hh = (10 + Math.sin(x * 0.011 + 1.4) * 7 + Math.cos(x * 0.027) * 4) * Math.max(0.28, shrinkK);
            ctx.lineTo(x, dynHorizonY - hh);
          }
          ctx.lineTo(W, dynHorizonY + 2); ctx.closePath(); ctx.fill();

          // 2) 自然透视乡村草地底色（远浅近深，层次分明！）
          const meadowG = ctx.createLinearGradient(0, dynHorizonY, 0, H);
          if (fallingEarth && data.theme === 'airport') {
            meadowG.addColorStop(0, '#64748b'); meadowG.addColorStop(1, '#334155');
          } else {
            meadowG.addColorStop(0, '#6eb653'); meadowG.addColorStop(0.55, '#5ca345'); meadowG.addColorStop(1, '#4c8e39');
          }
          ctx.fillStyle = meadowG;
          ctx.fillRect(0, dynHorizonY - 1, W, groundSpan + 40);

          // 3) 真·透视航拍梯形农田 & 蜿蜒蓝色小河 & 迷你红顶农舍树丛（所有地物按灭点透视缩小远去！）
          if (!fallingEarth || data.theme === 'field' || data.theme === 'palm') {
            const roadScaleW = Math.max(0.04, shrinkK);
            // 透视水平草带与错落自然梯形麦田/稻田（绝不是竖条纹！）
            const fieldBands = [
              { f0: 0.06, f1: 0.24, side: -1, u0: 1.25, u1: 3.1, col: '#84c356' },
              { f0: 0.24, f1: 0.56, side: -1, u0: 1.18, u1: 2.8, col: '#a4bf54' },
              { f0: 0.56, f1: 0.96, side: -1, u0: 1.15, u1: 3.4, col: '#69b04c' },
              { f0: 0.08, f1: 0.30, side: 1, u0: 1.22, u1: 2.9, col: '#95bd52' },
              { f0: 0.30, f1: 0.65, side: 1, u0: 1.20, u1: 3.3, col: '#78be55' },
              { f0: 0.65, f1: 0.98, side: 1, u0: 1.18, u1: 3.0, col: '#5b9c43' },
            ];
            fieldBands.forEach((fb) => {
              const y0 = dynHorizonY + groundSpan * fb.f0;
              const y1 = dynHorizonY + groundSpan * fb.f1;
              const baseW0 = (W * 0.44 * fb.f0 + 8) * roadScaleW;
              const baseW1 = (W * 0.44 * fb.f1 + 8) * roadScaleW;
              ctx.fillStyle = fb.col;
              ctx.beginPath();
              ctx.moveTo(W * 0.5 + fb.side * baseW0 * fb.u0, y0);
              ctx.lineTo(W * 0.5 + fb.side * baseW0 * fb.u1, y0);
              ctx.lineTo(W * 0.5 + fb.side * baseW1 * fb.u1, y1);
              ctx.lineTo(W * 0.5 + fb.side * baseW1 * fb.u0, y1);
              ctx.closePath();
              ctx.fill();
            });

            // 蜿蜒闪烁的乡间蓝色小河（从右侧远方地平线流向右下角）
            if (shrinkK < 0.88) {
              const revA = clamp01((0.88 - shrinkK) / 0.35);
              ctx.save();
              ctx.globalAlpha = groundAlpha * revA * 0.88;
              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = Math.max(3, 28 * shrinkK);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(W * 0.62, dynHorizonY + groundSpan * 0.04);
              ctx.bezierCurveTo(
                W * 0.72, dynHorizonY + groundSpan * 0.28,
                W * 0.64, dynHorizonY + groundSpan * 0.55,
                W * 0.92, dynHorizonY + groundSpan * 0.96
              );
              ctx.stroke();
              ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
              ctx.lineWidth = Math.max(1, 8 * shrinkK);
              ctx.stroke();
              ctx.restore();
            }

            // 散落在公路两旁的迷你乡村红顶小屋 + 小树丛（高度越高，小屋越像积木般缩小远离！）
            if (shrinkK > 0.1) {
              const cottages = [
                { side: -1, dist: 1.55, depth: 0.32 },
                { side: -1, dist: 2.05, depth: 0.44 },
                { side: 1, dist: 1.58, depth: 0.38 },
                { side: -1, dist: 1.75, depth: 0.66 },
                { side: 1, dist: 1.85, depth: 0.62 },
              ];
              cottages.forEach((ct) => {
                const cy = dynHorizonY + groundSpan * ct.depth;
                const roadW = (W * 0.44 * ct.depth + 8) * roadScaleW;
                const cx = W * 0.5 + ct.side * roadW * ct.dist;
                const hs = Math.max(2.5, 22 * ct.depth * shrinkK);
                if (cx < -30 || cx > W + 30 || hs < 2.6) return;
                // 屋身 + 温馨斜屋顶 + 身旁两棵圆圆小树
                ctx.fillStyle = '#fef9c3';
                ctx.fillRect(cx - hs * 0.6, cy - hs * 0.7, hs * 1.2, hs * 0.75);
                ctx.fillStyle = '#dc2626';
                ctx.beginPath();
                ctx.moveTo(cx - hs * 0.8, cy - hs * 0.68);
                ctx.lineTo(cx, cy - hs * 1.32);
                ctx.lineTo(cx + hs * 0.8, cy - hs * 0.68);
                ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#2f7a44';
                ctx.beginPath();
                ctx.arc(cx + hs * 0.95, cy - hs * 0.35, hs * 0.42, 0, Math.PI * 2);
                ctx.arc(cx - hs * 0.9, cy - hs * 0.3, hs * 0.35, 0, Math.PI * 2);
                ctx.fill();
              });
            }
          }

          // 4) 脚下那条柏油公路随着海拔飙升越来越窄、越来越细，彻底远离你！
          const roadScaleW = Math.max(0.04, shrinkK);
          const slices = 24;
          for (let i = slices - 1; i >= 0; i--) {
            const zFar = Math.pow((i + 1) / slices, 1.5) * 1800;
            const zNear = Math.pow(i / slices, 1.5) * 1800;
            const kF = 95 / (zFar + 95);
            const kN = 95 / (zNear + 95);
            const yF = dynHorizonY + groundSpan * kF;
            const yN = dynHorizonY + groundSpan * kN;
            const wF = (W * 0.44 * kF + 8) * roadScaleW;
            const wN = (W * 0.44 * kN + 8) * roadScaleW;
            const band = Math.floor((zNear + game.roadDist) / 48) % 2;

            ctx.fillStyle = band === 0 ? '#4d5664' : '#454e5b';
            ctx.beginPath();
            ctx.moveTo(W * 0.5 - wF, yF); ctx.lineTo(W * 0.5 + wF, yF);
            ctx.lineTo(W * 0.5 + wN, yN + 1); ctx.lineTo(W * 0.5 - wN, yN + 1);
            ctx.closePath(); ctx.fill();

            if (band === 0 && wN > 3) {
              ctx.fillStyle = fallingEarth && data.theme === 'airport' ? '#f8fafc' : '#facc15';
              ctx.beginPath();
              ctx.moveTo(W * 0.5 - Math.max(1, wF * 0.04), yF); ctx.lineTo(W * 0.5 + Math.max(1, wF * 0.04), yF);
              ctx.lineTo(W * 0.5 + Math.max(1.2, wN * 0.04), yN + 1); ctx.lineTo(W * 0.5 - Math.max(1.2, wN * 0.04), yN + 1);
              ctx.closePath(); ctx.fill();
            }
          }

          // 肇事大货车继续在缩小远去的公路上狂奔，从巨大车头缩成小积木！
          if (!fallingEarth && killerTruck && shrinkK > 0.09) {
            const kTruck = Math.max(0.08, shrinkK * 1.12);
            const laneSign = killerTruck.lane || -1;
            const ty = dynHorizonY + groundSpan * Math.min(0.98, 0.78 + (1 - shrinkK) * 0.16);
            drawTruckFront(W * 0.5 + laneSign * W * 0.2 * shrinkK, ty, kTruck, killerTruck, 200);
          }

          // 落地椰林迎接
          if (fallingEarth && data.theme === 'palm') {
            [0.24, 0.72, 0.82].forEach((rx) => {
              const tx = W * rx;
              const ty = dynHorizonY + groundSpan * 0.78;
              ctx.strokeStyle = '#784e2d'; ctx.lineWidth = 10;
              ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + 12, ty - 70, tx + 24, ty - 125); ctx.stroke();
              ctx.fillStyle = '#22c55e';
              [-2.4, -1.5, -0.6, 0.4, 1.2].forEach((a) => {
                ctx.beginPath(); ctx.ellipse(tx + 24 + Math.cos(a) * 32, ty - 125 + Math.sin(a) * 16, 36, 9, a, 0, Math.PI * 2); ctx.fill();
              });
            });
          }
        } else {
          drawLandingBiome(data.theme, dynHorizonY);
        }

        ctx.restore();
      }
    }

    // 3. 【第 2~3 阶段：厚重云海与万米民航客机从身旁高速向下掠过！】(30 m -> 40 km)
    if (logAltNow > 1.3 && logAltNow < 4.7) {
      const cloudA = Math.min(1, (logAltNow - 1.3) * 1.4) * Math.min(1, (4.7 - logAltNow) * 1.1);
      const cloudScale = Math.max(0.32, 1.25 - (logAltNow - 1.5) * 0.24);
      ctx.save();
      ctx.fillStyle = `rgba(255, 255, 255, ${cloudA * 0.86})`;
      for (let i = 0; i < 10; i++) {
        const cx = ((i * 220 + ca.t * (38 + (i % 3) * 18)) % (W + 300)) - 150;
        const rawCy = ((i * 135) + ca.starScroll * (0.9 + (i % 3) * 0.35)) % (H + 220);
        const cy = (rawCy < 0 ? rawCy + H + 220 : rawCy) - 110;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 84 * cloudScale, 26 * cloudScale, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 36 * cloudScale, cy - 10 * cloudScale, 52 * cloudScale, 20 * cloudScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // 1 km ~ 15 km 时画一架被你超车的迷你民航客机 + 白色尾迹！
      if (logAltNow > 2.8 && logAltNow < 4.25) {
        const pProg = clamp01((logAltNow - 2.8) / 1.45);
        const px = W * (0.12 + pProg * 0.76);
        const py = H * (0.36 + pProg * 0.44);
        ctx.strokeStyle = `rgba(255, 255, 255, ${cloudA * 0.65})`;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px - 120, py - 4); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.ellipse(px, py, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px - 2, py); ctx.lineTo(px - 10, py - 12); ctx.lineTo(px + 4, py); ctx.fill();
      }
      ctx.restore();
    }

    // 4. 【第 4~5 阶段：地平线弯曲成发光蓝色星球 -> 整个地球在脚下彻底缩小成蓝珠/暗淡蓝点！！】(>= 10 km!)
    if (logAltNow >= 3.95) {
      const earthFade = clamp01((logAltNow - 3.95) / 0.55);
      // 真实对数透视半径：10 km(2080px弯曲弧线) -> 100 km(580px轨道弧) -> 1,000 km(163px整颗地球!) -> 10,000 km(46px蓝珠) -> 576,600 km(6px暗淡蓝点!)
      const earthR = Math.max(6, H * 2.6 * Math.pow(0.28, Math.max(0, logAltNow - 4.0)));
      const earthX = W * 0.5;
      // 半径大时地球顶部贴在下方 H*0.72；缩成完整球体后优雅悬浮在下三分之一深空里越退越远！
      const earthY = earthR > H * 0.28 ? H * 0.72 + earthR : H * 0.75 + earthR * 0.45;

      ctx.save();
      ctx.globalAlpha = earthFade;

      // 外层蔚蓝大气辉光圈
      const atmoR = earthR + Math.max(8, Math.min(54, earthR * 0.26));
      const atmoG = ctx.createRadialGradient(earthX, earthY, Math.max(1, earthR * 0.85), earthX, earthY, atmoR);
      atmoG.addColorStop(0, 'rgba(56, 189, 248, 0.85)');
      atmoG.addColorStop(0.55, 'rgba(14, 165, 233, 0.32)');
      atmoG.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = atmoG;
      ctx.beginPath(); ctx.arc(earthX, earthY, atmoR, 0, Math.PI * 2); ctx.fill();

      // 裁切地球球体：深海蓝 + 缓缓自转的翠绿/金黄大陆 + 白色旋涡云带 + 晨昏线暗影！
      ctx.save();
      ctx.beginPath(); ctx.arc(earthX, earthY, earthR, 0, Math.PI * 2); ctx.clip();

      const oceanG = ctx.createRadialGradient(
        earthX + earthR * 0.28, earthY - earthR * 0.3, Math.max(1, earthR * 0.08),
        earthX, earthY, earthR * 1.15
      );
      oceanG.addColorStop(0, '#38bdf8');
      oceanG.addColorStop(0.48, '#0284c7');
      oceanG.addColorStop(0.85, '#1e3a8a');
      oceanG.addColorStop(1, '#091124');
      ctx.fillStyle = oceanG;
      ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);

      // 大陆板块（随时间微微自转！）
      const spinX = ((ca.t * 14) % 100) / 100;
      ctx.fillStyle = '#22c55e';
      [
        { dx: -0.32 + spinX * 0.4, dy: -0.22, rx: 0.32, ry: 0.18, rot: -0.2 },
        { dx: 0.18 + spinX * 0.4, dy: -0.14, rx: 0.38, ry: 0.22, rot: 0.15 },
        { dx: -0.08 + spinX * 0.4, dy: 0.26, rx: 0.24, ry: 0.2, rot: 0.3 },
        { dx: -0.82 + spinX * 0.4, dy: -0.1, rx: 0.3, ry: 0.2, rot: -0.1 },
      ].forEach((c) => {
        ctx.beginPath();
        ctx.ellipse(earthX + c.dx * earthR, earthY + c.dy * earthR, Math.max(1, c.rx * earthR), Math.max(1, c.ry * earthR), c.rot, 0, Math.PI * 2);
        ctx.fill();
      });

      // 沙漠暖黄微色 + 极地白冰盖
      ctx.fillStyle = 'rgba(250, 204, 21, 0.38)';
      ctx.beginPath();
      ctx.ellipse(earthX + (0.1 + spinX * 0.35) * earthR, earthY - 0.16 * earthR, Math.max(1, 0.18 * earthR), Math.max(1, 0.09 * earthR), 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
      ctx.beginPath();
      ctx.ellipse(earthX, earthY - earthR * 0.9, Math.max(1, earthR * 0.45), Math.max(1, earthR * 0.14), 0, 0, Math.PI * 2);
      ctx.fill();

      // 白色气象旋涡云带
      ctx.fillStyle = 'rgba(255, 255, 255, 0.46)';
      [-0.42, -0.08, 0.24, 0.52].forEach((oy, idx) => {
        const cx = earthX + (((ca.t * (12 + idx * 5)) % 80) - 40) * (earthR / 180);
        ctx.beginPath();
        ctx.ellipse(cx, earthY + oy * earthR, Math.max(1, earthR * (0.55 - idx * 0.06)), Math.max(1, earthR * 0.075), 0.08 * (idx % 2 ? 1 : -1), 0, Math.PI * 2);
        ctx.fill();
      });

      // 地球左侧晨昏线阴影（立体星球质感！）
      const shadG = ctx.createLinearGradient(earthX - earthR, earthY, earthX + earthR * 0.4, earthY - earthR * 0.3);
      shadG.addColorStop(0, 'rgba(2, 6, 23, 0.78)');
      shadG.addColorStop(0.55, 'rgba(2, 6, 23, 0.15)');
      shadG.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = shadG;
      ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);

      ctx.restore(); // end earth clip

      // 当地球已经完整缩进太空（>= 400 km）时，用科幻虚线箭头标出“🌍 地球 · 距你 XXX km”！
      if (logAltNow >= 5.6 && earthY - earthR < H - 24) {
        const tagX = Math.min(W - 145, earthX + Math.max(earthR + 28, 56));
        const tagY = Math.max(120, Math.min(H - 60, earthY));
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(earthX + earthR + 6, earthY);
        ctx.lineTo(tagX - 6, tagY);
        ctx.stroke();

        // 暗淡蓝点聚焦准星圆圈
        if (earthR < 22) {
          ctx.beginPath(); ctx.arc(earthX, earthY, earthR + 8, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
        const label = `🌍 地球 · 距你 ${formatAltitude(curAlt)}`;
        ctx.font = '800 13px system-ui, "PingFang SC", sans-serif';
        const lw = ctx.measureText(label).width + 18;
        roundRect(ctx, tagX - 6, tagY - 13, lw, 26, 13);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#67e8f9';
        ctx.textAlign = 'left';
        ctx.fillText(label, tagX + 3, tagY + 4);
      }

      ctx.restore();
    }

    // 5. 【深空里程碑地标擦肩掠过】：空间站(400km) -> 月球(384,400km) -> 火星(5500万km) -> 土星光环！
    // 5.1 空间站掠过 (150 km ~ 2,500 km)
    if (logAltNow > 5.1 && logAltNow < 6.45) {
      const p = clamp01((logAltNow - 5.1) / 1.35);
      const sx = W * (0.76 - p * 0.45);
      const sy = H * (-0.08 + p * 1.18);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.22);
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-38, -7, 76, 14);
      ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1.5;
      ctx.fillRect(-68, -26, 26, 52); ctx.strokeRect(-68, -26, 26, 52);
      ctx.fillRect(42, -26, 26, 52); ctx.strokeRect(42, -26, 26, 52);
      ctx.fillStyle = '#fde047'; ctx.font = '800 12px system-ui, sans-serif';
      ctx.fillText('🛰️ 空间站 400 km', -50, -34);
      ctx.restore();
    }
    // 5.2 月球擦肩掠过（384,400 km 级飞越，当你飞到 576,600 km 时亲眼看见自己越过月球！！）
    if (logAltNow > 7.95 && logAltNow < 9.2 && data.altM >= 250000000) {
      const p = clamp01((logAltNow - 7.95) / 1.25);
      const mx = W * (0.84 - p * 0.14);
      const my = H * (-0.12 + p * 1.25);
      const mr = 58;
      ctx.save();
      ctx.translate(mx, my);
      const mg = ctx.createRadialGradient(-16, -16, 8, 0, 0, mr);
      mg.addColorStop(0, '#f8fafc'); mg.addColorStop(0.65, '#cbd5e1'); mg.addColorStop(1, '#64748b');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(100, 116, 139, 0.45)';
      [[-18, -14, 12], [16, -6, 15], [-6, 20, 10], [20, 22, 8]].forEach(([cx, cy, r]) => {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#fde047'; ctx.font = '800 13px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(curAlt > 384400000 ? '🌕 月球 (384,400 km) · 已越过!' : '🌕 月球轨道 384,400 km', 0, -mr - 12);
      ctx.restore();
    }
    // 5.3 火星 & 土星深空飞越（喝液氮飞出几千万公里专属奇观！）
    if (logAltNow > 9.15 && data.altM >= 1500000000) {
      const p = clamp01((logAltNow - 9.15) / 1.5);
      const rx = W * (0.2 + p * 0.18);
      const ry = H * (-0.1 + p * 1.22);
      const rr = 46;
      ctx.save();
      ctx.translate(rx, ry);
      const rg = ctx.createRadialGradient(-12, -12, 6, 0, 0, rr);
      rg.addColorStop(0, '#fb923c'); rg.addColorStop(0.6, '#ea580c'); rg.addColorStop(1, '#7c2d12');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde68a'; ctx.font = '800 13px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🔴 火星深空', 0, -rr - 12);
      ctx.restore();
    }

    // 5.5 🚚 爆笑彩蛋：半空/太空偶遇之前被你一脚踹上天的大货车！！
    if (Array.isArray(ca.encounteredTrucks) && ca.encounteredTrucks.length > 0 && !landed) {
      ca.encounteredTrucks.forEach((kt) => {
        const dLog = kt.logAlt - logAltNow;
        if (Math.abs(dLog) > 0.88) return;
        const visA = clamp01(1 - Math.abs(dLog) / 0.88);
        const tx = W * kt.xFrac + Math.sin(ca.t * 1.6 + kt.seed) * 20;
        const ty = H * 0.46 - dLog * (H * 0.68);
        const tScale = 0.28 + visA * 0.16;

        ctx.save();
        ctx.globalAlpha = Math.min(0.96, visA * 1.25);

        // 漂浮翻滚的被踹飞大货车本体（连同车牌、车头颜色一起保留！）
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(ca.t * kt.spinDir * kt.spinSpd + kt.seed);
        drawTruckFront(0, 42 * tScale, tScale, kt, 320);
        ctx.restore();

        // 吐槽气泡 + 被你踹飞的高度标签！
        const bY = Math.max(95, ty - 48 - tScale * 75);
        const bX = Math.max(125, Math.min(W - 125, tx));
        const line1 = `🚚 ${kt.plate} · 你踹上来的 (↑${formatAltitude(kt.altM)})`;
        const line2 = `「${kt.quote}」`;
        ctx.font = '800 12px system-ui, "PingFang SC", sans-serif';
        const w1 = ctx.measureText(line1).width;
        ctx.font = '900 13.5px system-ui, "PingFang SC", sans-serif';
        const w2 = ctx.measureText(line2).width;
        const bw = Math.max(w1, w2) + 22;
        const bh = 44;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
        roundRect(ctx, bX - bw / 2, bY - bh / 2, bw, bh, 12);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        ctx.font = '800 11.5px system-ui, "PingFang SC", sans-serif';
        ctx.fillText(line1, bX, bY - 4);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 13.5px system-ui, "PingFang SC", sans-serif';
        ctx.fillText(line2, bX, bY + 14);
        ctx.restore();
      });
    }

    // 6. 太空飞行末段：目的地地表（月球表面 / 火星火山 / 空间站甲板 / 星际平台）从下方升起接住鹈鹕！
    let surfaceY = H + 80;
    if (isSpaceFlight && airK > 0.78) {
      const arrK = clamp01((airK - 0.78) / 0.22);
      surfaceY = H + 40 - arrK * (H * 0.28 + 40);
      drawLandingBiome(data.theme, surfaceY);
    }

    // 7. 主角鹈鹕 & 散架两轮 & 漫天羽毛（从马路撞击点冲向高空翻滚，最终啪叽落地！）
    const landX = W * 0.52;
    const landY = H * 0.76;
    let curX, curY, airScale;
    if (isSpaceFlight) {
      curX = ca.startX + (landX - ca.startX) * Math.min(1, airK * 1.2);
      if (landed) {
        curY = landY;
        airScale = 0.92;
      } else if (airK < 0.16) {
        const k = airK / 0.16;
        curY = ca.startY + (H * 0.42 - ca.startY) * Math.sin(k * Math.PI * 0.5);
        airScale = 1.0 + k * 0.14;
      } else if (airK < 0.80) {
        // 太空飘飞翻滚段：在视野中上方失重悬浮微晃，俯瞰脚下越缩越小的地球！
        curY = H * 0.42 + Math.sin(ca.t * 4.5) * 14;
        airScale = 1.12;
      } else {
        const k = (airK - 0.80) / 0.20;
        curY = H * 0.42 + (landY - H * 0.42) * (k * k);
        airScale = 1.12 - k * 0.2;
      }
    } else {
      curX = ca.startX + (landX - ca.startX) * airK;
      curY = landed ? landY : ca.startY * (1 - airK) + landY * airK - Math.sin(airK * Math.PI) * (H * 0.46);
      airScale = landed ? 0.92 : 1.0 + Math.sin(airK * Math.PI) * 0.26;
    }

    // 散架甩飞的两个真实车轮
    [-1, 1].forEach((side, idx) => {
      const spread = Math.min(1, airK * 1.4) * (idx === 0 ? 115 : 88);
      const wx = curX + side * spread;
      const wy = landed ? landY + 8 : curY + side * 26 + Math.sin(ca.t * 9 + idx) * 16;
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(landed ? 0.4 : ca.t * (idx === 0 ? 16 : -14));
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = vehicle.bodyColor; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.moveTo(0, -16); ctx.lineTo(0, 16); ctx.stroke();
      ctx.restore();
    });

    // 皮肤同色漫天羽毛
    const skin = getSkin();
    feathers.forEach((f) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.fillStyle = skin.rainbow ? `hsl(${(ca.t * 260 + f.x) % 360}, 92%, 68%)` : skin.bodyMid;
      ctx.beginPath(); ctx.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    // 落地阴影
    if (landed || (!isSpaceFlight && airK > 0.65) || (isSpaceFlight && surfaceY < H)) {
      const distToGround = Math.max(0, landY - curY);
      const kSh = clamp01(1 - distToGround / (H * 0.4));
      if (kSh > 0.05) {
        ctx.fillStyle = `rgba(10, 18, 30, ${kSh * 0.45})`;
        ctx.beginPath(); ctx.ellipse(curX, landY + 14, 16 + kSh * 42, (16 + kSh * 42) * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 主角大鹈鹕本体（保留皮肤 & 穿戴装备）
    ctx.save();
    ctx.translate(curX, curY);
    ctx.scale(airScale, airScale);
    ctx.rotate(landed ? Math.PI * 0.58 : ca.t * (isSpaceFlight ? 12.5 : 15.5));

    const bodyCol = skin.rainbow ? `hsl(${(ca.t * 240) % 360}, 92%, 70%)` : skin.bodyMid;
    ctx.fillStyle = bodyCol;
    ctx.strokeStyle = skin.stroke || '#cbd5e1';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 0, 28, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (save.equippedGear.clothes !== 'clothes_none') {
      ctx.fillStyle = save.equippedGear.clothes === 'clothes_jersey' ? '#facc15' : save.equippedGear.clothes === 'clothes_jacket' ? '#18181b' : '#312e81';
      ctx.beginPath(); ctx.ellipse(0, 4, 24, 16, 0, 0, Math.PI * 2); ctx.fill();
    } else if (skin.isPerlica) {
      // 创飞空中也保留佩丽卡黑红领结 + 红蓝胸带 + 蓬松双白羽耳 + 嫌弃蓝瞳！
      ctx.fillStyle = '#18181b'; ctx.fillRect(-14, -16, 28, 8);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(0, -16, 6, 18);
      ctx.fillStyle = '#3b82f6'; ctx.fillRect(-7, -10, 5, 14);
      ctx.fillStyle = '#f7f8f3'; ctx.strokeStyle = '#7c8578'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-18, -22); ctx.lineTo(-42, -36); ctx.lineTo(-28, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -24); ctx.lineTo(36, -38); ctx.lineTo(24, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // 连接躯干与双脚锁鞋的黑色运动裤腿（翻跟头时不会像两颗漂浮大眼睛！）
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 18); ctx.lineTo(-14, 34);
    ctx.moveTo(8, 18); ctx.lineTo(14, 34);
    ctx.stroke();
    drawShoeFoot(-14, 34, 0.72, save.equippedGear.shoes, false);
    drawShoeFoot(14, 34, 0.72, save.equippedGear.shoes, false);

    ctx.fillStyle = skin.pouch || '#fda4af';
    ctx.beginPath(); ctx.moveTo(16, -6); ctx.quadraticCurveTo(44, 14, 62, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = skin.beakBot || '#f97316';
    ctx.beginPath(); ctx.moveTo(16, -18); ctx.lineTo(66, -14); ctx.lineTo(18, -4); ctx.closePath(); ctx.fill();
    if (skin.isPerlica) {
      ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(9, -18, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8ebe1'; ctx.fillRect(3, -23, 12, 4.5);
      ctx.strokeStyle = '#3f2e24'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(3, -18.5); ctx.lineTo(15, -18.5); ctx.stroke();
    } else {
      ctx.fillStyle = '#0f172a'; ctx.font = '900 18px sans-serif'; ctx.fillText('×', 6, -16);
    }
    ctx.restore();

    // 落地烟尘与晕眩星星
    impactDust.forEach((d) => {
      if (d.life <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, (d.life / d.maxLife) * 0.78);
      ctx.fillStyle = data.theme === 'mars' ? '#fb923c' : data.theme === 'field' ? '#a16207' : data.theme === 'galaxy' ? '#a78bfa' : '#e2e8f0';
      ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(1, d.r), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    if (landed) {
      ctx.font = '26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💫  ⭐  💫', curX, curY - 46);
    }

    // 8. 错开顶部 HUD 的太空级实时创飞遥测面板（含阶段播报 & 航程进度条！）
    ctx.save();
    const boxW = Math.min(440, W - 40);
    ctx.fillStyle = 'rgba(10, 18, 36, 0.86)';
    roundRect(ctx, 20, 74, boxW, 142, 18); ctx.fill();
    ctx.strokeStyle = isSpaceFlight ? 'rgba(103, 232, 249, 0.45)' : 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.6; ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fca5a5'; ctx.font = '800 13.5px system-ui, sans-serif';
    ctx.fillText(`💥 创飞直播 · 撞击相对速度 ${data.relSpd.toLocaleString('zh-CN')} km/h · 预计飞行 ${ca.duration.toFixed(1)}s`, 36, 100);

    ctx.fillStyle = '#fde047'; ctx.font = '900 27px system-ui, sans-serif';
    ctx.fillText(`ALT: ${formatAltitude(curAlt)}`, 36, 136);

    ctx.fillStyle = '#7dd3fc'; ctx.font = '700 14px system-ui, sans-serif';
    ctx.fillText(`距离: ${formatAltitude(curDist)}  ·  ${getFlightStageLabel(curAlt, isSpaceFlight, landed, data.placeName, airK)}`, 36, 165);

    // 飞行进度条
    const barX = 36, barY = 184, barW = boxW - 32, barH = 10;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    roundRect(ctx, barX, barY, barW, barH, 5); ctx.fill();
    const progG = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    progG.addColorStop(0, '#38bdf8'); progG.addColorStop(0.55, '#fde047'); progG.addColorStop(1, '#ef4444');
    ctx.fillStyle = progG;
    roundRect(ctx, barX, barY, Math.max(8, barW * u), barH, 5); ctx.fill();
    ctx.restore();
  }

  function drawLandingBiome(theme, gy) {
    const h = Math.max(20, H - gy + 40);
    if (theme === 'moon') {
      const mg = ctx.createLinearGradient(0, gy, 0, H);
      mg.addColorStop(0, '#e2e8f0'); mg.addColorStop(1, '#94a3b8');
      ctx.fillStyle = mg; ctx.fillRect(0, gy, W, h);
      ctx.fillStyle = '#64748b';
      [[0.25, 42, 48, 14], [0.72, 36, 68, 18], [0.5, 82, 36, 10]].forEach(([rx, dy, a, b]) => {
        ctx.beginPath(); ctx.ellipse(W * rx, gy + dy, a, b, 0, 0, Math.PI * 2); ctx.fill();
      });
    } else if (theme === 'mars') {
      const mg = ctx.createLinearGradient(0, gy, 0, H);
      mg.addColorStop(0, '#ea580c'); mg.addColorStop(1, '#7c2d12');
      ctx.fillStyle = mg; ctx.fillRect(0, gy, W, h);
      ctx.fillStyle = '#9a3412';
      ctx.beginPath(); ctx.moveTo(0, gy + 20); ctx.lineTo(W * 0.28, gy - 45); ctx.lineTo(W * 0.56, gy + 15); ctx.lineTo(W * 0.82, gy - 32); ctx.lineTo(W, gy + 18); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    } else if (theme === 'galaxy') {
      const gg = ctx.createLinearGradient(0, gy, 0, H);
      gg.addColorStop(0, '#4c1d95'); gg.addColorStop(1, '#090d16');
      ctx.fillStyle = gg; ctx.fillRect(0, gy, W, h);
      ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    } else if (theme === 'orbit') {
      ctx.fillStyle = '#1e293b'; ctx.fillRect(W * 0.5 - 120, gy - 12, 240, 56);
      ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
      ctx.fillRect(W * 0.5 - 245, gy, 115, 34); ctx.strokeRect(W * 0.5 - 245, gy, 115, 34);
      ctx.fillRect(W * 0.5 + 130, gy, 115, 34); ctx.strokeRect(W * 0.5 + 130, gy, 115, 34);
    } else if (theme === 'everest') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(W * 0.2, H); ctx.lineTo(W * 0.56, gy - 38); ctx.lineTo(W * 1.05, H); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = theme === 'airport' ? '#64748b' : '#4ade80'; ctx.fillRect(0, gy, W, h);
    }
  }

  function roundRect(c, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function lerpColor(hex1, hex2, t) {
    const a = parseInt(hex1.slice(1), 16);
    const b = parseInt(hex2.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return `rgb(${r},${g},${bl})`;
  }

  // =========================================================================
  // 12. 主渲染循环（含高频打击振动感 + 冲击弹冲 Zoom！）
  // =========================================================================
  let lastT = performance.now();
  function frameLoop(now) {
    requestAnimationFrame(frameLoop);
    const rawDt = Math.min(0.05, Math.max(0, (now - lastT) / 1000));
    lastT = now;

    update(rawDt);

    // 每帧开始强制重置画布矩阵与状态，彻底杜绝任何变换栈泄漏！
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    ctx.save();
    try {
      // 强力高频阻尼震屏 + 轻微旋转抖动（打击振动感直接拉满！）
      if (game.shake > 0.5) {
        const sx = (Math.sin(game.shakeTime * 95) * 0.6 + (Math.random() - 0.5)) * game.shake;
        const sy = (Math.cos(game.shakeTime * 110) * 0.6 + (Math.random() - 0.5)) * game.shake;
        const sRot = ((Math.random() - 0.5) * game.shake) * 0.0008;
        ctx.translate(W * 0.5 + sx, H * 0.5 + sy);
        ctx.rotate(sRot);
        ctx.translate(-W * 0.5, -H * 0.5);
      }

      if (mode === 'crashing' || (mode === 'crashed' && game.crashAnim)) {
        drawCrashFlightAnimation();
      } else {
        const totalZoom = game.camZoom + game.punchZoom;
        if (totalZoom > 1.002) {
          ctx.translate(W * 0.5, H * 0.55);
          ctx.scale(totalZoom, totalZoom);
          ctx.translate(-W * 0.5, -H * 0.55);
        }
        drawRoadScene();
      }

      if (game.flashAlpha > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${game.flashAlpha})`;
        ctx.fillRect(-50, -50, W + 100, H + 100);
      }
    } finally {
      ctx.restore();
    }
  }

  updateHUD();
  requestAnimationFrame(frameLoop);
})();
