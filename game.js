// =========================================================
// 1. 코스 정의 (출발지 → 체크포인트 → 목적지 3D 스플라인)
// =========================================================
const COURSES = [
  {
    id: 'coastal',
    stage: 1,
    reqLevel: 1,
    reqPrev: null,
    baseXp: 100,
    firstClearXp: 25,
    baseCoins: 100,
    firstClearCoins: 50,
    name: '해안 드라이브',
    tag: '낮 · 초급',
    tagBg: 'rgba(14, 165, 233, 0.22)',
    tagColor: '#38bdf8',
    desc: '시원한 바다와 완만한 해안 커브를 따라 등대 목적지까지 달리는 쾌적한 입문 코스입니다.',
    initialTime: 48,
    checkpointBonus: 18,
    checkpointFractions: [0.28, 0.56, 0.80],
    trafficCount: 16,
    roadWidth: 18,
    theme: {
      sky: 0x38bdf8,
      fogColor: 0x7dd3fc,
      fogNear: 120,
      fogFar: 460,
      hemiSky: 0xe0f2fe,
      hemiGround: 0x14532d,
      hemiIntensity: 0.95,
      sunColor: 0xfffbeb,
      sunIntensity: 1.2,
      groundColor: 0x0284c7,
      shoulderColor: 0x15803d,
      propType: 'coastal',
      night: false
    },
    // 제어점: 완만한 S-커브와 낮은 언덕 (약 2.4 km)
    controlPoints: [
      [0, 0, 0],
      [0, 0, -180],
      [75, 2, -370],
      [190, 5, -540],
      [220, 4, -740],
      [110, 1, -940],
      [-50, 0, -1120],
      [-180, 4, -1310],
      [-160, 7, -1520],
      [-20, 4, -1720],
      [110, 1, -1900],
      [90, 0, -2100]
    ]
  },
  {
    id: 'mountain',
    stage: 2,
    reqLevel: 2,
    reqPrev: 'coastal',
    baseXp: 145,
    firstClearXp: 35,
    baseCoins: 160,
    firstClearCoins: 75,
    name: '단풍 산악로',
    tag: '노을 · 중급',
    tagBg: 'rgba(245, 158, 11, 0.22)',
    tagColor: '#fbbf24',
    desc: '노을 지는 산악 와인딩 구간! 연속 커브와 언덕 경사에서 정교한 감속과 조향이 필요합니다.',
    initialTime: 45,
    checkpointBonus: 17,
    checkpointFractions: [0.25, 0.50, 0.75],
    trafficCount: 20,
    roadWidth: 16.5,
    theme: {
      sky: 0x7c2d12,
      fogColor: 0xc2410c,
      fogNear: 100,
      fogFar: 410,
      hemiSky: 0xfed7aa,
      hemiGround: 0x292524,
      hemiIntensity: 0.85,
      sunColor: 0xfb923c,
      sunIntensity: 1.25,
      groundColor: 0x1c1917,
      shoulderColor: 0x3f6212,
      propType: 'mountain',
      night: false
    },
    // 제어점: 고저차와 연속 와인딩 커브 (약 3.1 km)
    controlPoints: [
      [0, 0, 0],
      [0, 1, -170],
      [-110, 6, -340],
      [-230, 11, -510],
      [-140, 14, -700],
      [40, 10, -860],
      [210, 6, -1030],
      [240, 11, -1230],
      [90, 15, -1410],
      [-90, 12, -1580],
      [-240, 8, -1760],
      [-180, 4, -1960],
      [-10, 7, -2140],
      [120, 4, -2340],
      [70, 0, -2540]
    ]
  },
  {
    id: 'night',
    stage: 3,
    reqLevel: 3,
    reqPrev: 'mountain',
    baseXp: 195,
    firstClearXp: 45,
    baseCoins: 230,
    firstClearCoins: 100,
    name: '네온 야간 고속도로',
    tag: '야간 · 상급',
    tagBg: 'rgba(168, 85, 247, 0.24)',
    tagColor: '#c084fc',
    desc: '도시의 네온 불빛과 마주 오는 헤드라이트를 뚫고 고속으로 도심 목적지까지 질주하는 장거리 코스입니다.',
    initialTime: 46,
    checkpointBonus: 16,
    checkpointFractions: [0.22, 0.44, 0.66, 0.84],
    trafficCount: 28,
    roadWidth: 18,
    theme: {
      sky: 0x050816,
      fogColor: 0x0b1120,
      fogNear: 80,
      fogFar: 350,
      hemiSky: 0x38bdf8,
      hemiGround: 0x0f172a,
      hemiIntensity: 0.48,
      sunColor: 0x93c5fd,
      sunIntensity: 0.55,
      groundColor: 0x090d16,
      shoulderColor: 0x1e293b,
      propType: 'city',
      night: true
    },
    // 제어점: 고속 롱 커브 & 도심 장거리 (약 3.9 km)
    controlPoints: [
      [0, 0, 0],
      [0, 0, -210],
      [130, 3, -430],
      [280, 6, -660],
      [250, 4, -920],
      [80, 1, -1160],
      [-130, 0, -1380],
      [-290, 5, -1620],
      [-240, 8, -1890],
      [-40, 5, -2130],
      [180, 2, -2360],
      [310, 6, -2610],
      [210, 4, -2880],
      [20, 1, -3120],
      [-60, 0, -3350]
    ]
  },
  {
    id: 'alpine',
    stage: 4,
    reqLevel: 4,
    reqPrev: 'night',
    baseXp: 260,
    firstClearXp: 60,
    baseCoins: 320,
    firstClearCoins: 150,
    name: '설산 알프스 패스',
    tag: '설원 · 마스터',
    tagBg: 'rgba(103, 232, 249, 0.24)',
    tagColor: '#67e8f9',
    desc: '하얀 설산 고갯길의 최종 챌린지! 높은 고저차와 연속 헤어핀 커브를 정복해 마스터 드라이버를 증명하세요.',
    initialTime: 44,
    checkpointBonus: 16,
    checkpointFractions: [0.20, 0.40, 0.60, 0.80],
    trafficCount: 30,
    roadWidth: 16,
    theme: {
      sky: 0x7dd3fc,
      fogColor: 0xe0f2fe,
      fogNear: 95,
      fogFar: 390,
      hemiSky: 0xf8fafc,
      hemiGround: 0x475569,
      hemiIntensity: 1.05,
      sunColor: 0xffffff,
      sunIntensity: 1.15,
      groundColor: 0xe2e8f0,
      shoulderColor: 0xcbd5e1,
      propType: 'alpine',
      night: false
    },
    // 제어점: 고산 지대 연속 와인딩 & 장거리 (약 4.2 km)
    controlPoints: [
      [0, 0, 0],
      [0, 2, -190],
      [-135, 8, -380],
      [-260, 14, -580],
      [-150, 18, -790],
      [70, 13, -980],
      [250, 8, -1180],
      [270, 14, -1410],
      [90, 19, -1620],
      [-140, 15, -1830],
      [-280, 10, -2060],
      [-170, 6, -2290],
      [60, 12, -2510],
      [240, 16, -2740],
      [190, 10, -2980],
      [-10, 5, -3200],
      [-110, 2, -3420],
      [-30, 0, -3650]
    ]
  }
];

const PHYSICS = {
  maxSpeed: 64,         // m/s (~230 km/h)
  maxReverse: -16,      // m/s (~58 km/h)
  baseAccel: 26,
  brakeForce: 48,
  handbrakeForce: 30,
  rollingDrag: 4.2,
  aeroDrag: 0.0052,
  offroadDrag: 13.0,
  steerRise: 6.5,
  steerReturn: 9.0,
  baseTurnRate: 1.65,
  sampleSpacing: 4.0    // 스플라인 샘플 간격 (m)
};

const STATE = {
  TITLE: 'TITLE',
  COURSES: 'COURSES',
  SHOP: 'SHOP',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
  FINISHED: 'FINISHED'
};

const CAMERA_MODES = [
  { id: 'chase', label: '시점: 3인칭' },
  { id: 'hood',  label: '시점: 운전석' },
  { id: 'far',   label: '시점: 원거리' }
];

// =========================================================
// 2. Web Audio API 리얼 자동차 모터·엔진 사운드 엔진
// =========================================================
function computeGearAndRpm(speedMps) {
  const kmh = Math.abs(speedMps) * 3.6;
  if (speedMps < -0.5) {
    return { gear: 'R', gearNum: -1, rpmNorm: Math.min(0.95, 0.16 + (kmh / 58) * 0.78) };
  }
  if (kmh < 2) {
    return { gear: 'N', gearNum: 0, rpmNorm: 0.08 };
  }
  const thresholds = [0, 38, 76, 116, 158, 198, 265];
  let g = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (kmh >= thresholds[i - 1]) g = i;
  }
  const low = thresholds[g - 1];
  const high = thresholds[g];
  const rpmNorm = Math.min(1, 0.26 + ((kmh - low) / (high - low)) * 0.74);
  return { gear: String(g), gearNum: g, rpmNorm };
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
    this.noiseBuffer = null;
    this.lastGearNum = 0;
    this.shiftDipUntil = 0;
  }

  createNoiseBuffer(ctx) {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    // 부드러운 브라운/핑크 노이즈 근사 (고주파 치찰음 완화)
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.06 * white) / 1.06;
      data[i] = lastOut * 2.6;
    }
    return buf;
  }

  createWarmCurve() {
    const samples = 256;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(x * 1.85);
    }
    return curve;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    this.ctx = ctx;
    this.noiseBuffer = this.createNoiseBuffer(ctx);

    // 전체 주행 사운드 마스터 게인 (부담스럽지 않게 볼륨 하향 조정)
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
    this.engineMaster = master;

    // 엔진/모터 믹스 버스 (소프트 새추레이션 + 캐빈 로우패스 필터)
    const engineBus = ctx.createGain();
    engineBus.gain.value = 1.0;

    const shaper = ctx.createWaveShaper();
    shaper.curve = this.createWarmCurve();
    shaper.oversample = '2x';

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 180;
    lowpass.Q.value = 1.6;

    // 실제 엔진 배기/실내 공명 느낌의 미드 바디 필터
    const bodyPeak = ctx.createBiquadFilter();
    bodyPeak.type = 'peaking';
    bodyPeak.frequency.value = 135;
    bodyPeak.Q.value = 1.4;
    bodyPeak.gain.value = 4.5;

    engineBus.connect(shaper);
    shaper.connect(lowpass);
    lowpass.connect(bodyPeak);
    bodyPeak.connect(master);

    // 레이어 1: 서브 저역 실린더/모터 기본음 (부드러운 삼각파)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'triangle';
    subOsc.frequency.value = 34;
    subGain.gain.value = 0.55;
    subOsc.connect(subGain);
    subGain.connect(engineBus);
    subOsc.start();

    // 레이어 2: 주 모터/실린더 점화 배음 (낮은 볼륨 톱니파)
    const mainOsc = ctx.createOscillator();
    const mainGain = ctx.createGain();
    mainOsc.type = 'sawtooth';
    mainOsc.frequency.value = 34;
    mainGain.gain.value = 0.24;
    mainOsc.connect(mainGain);
    mainGain.connect(engineBus);
    mainOsc.start();

    // 레이어 3: 2차 배음 (부드러운 삼각파, 약간의 디튠으로 입체감)
    const harmOsc = ctx.createOscillator();
    const harmGain = ctx.createGain();
    harmOsc.type = 'triangle';
    harmOsc.frequency.value = 68;
    harmGain.gain.value = 0.22;
    harmOsc.connect(harmGain);
    harmGain.connect(engineBus);
    harmOsc.start();

    // 레이어 4: 고속 모터/터보 흡기 하모닉 (매우 은은한 사인파)
    const motorOsc = ctx.createOscillator();
    const motorGain = ctx.createGain();
    motorOsc.type = 'sine';
    motorOsc.frequency.value = 160;
    motorGain.gain.value = 0.0;
    motorOsc.connect(motorGain);
    motorGain.connect(master);
    motorOsc.start();

    // 아이들링 미세 진동 LFO (정차 중 실제 엔진 떨림 재현)
    const idleLfo = ctx.createOscillator();
    const idleLfoGain = ctx.createGain();
    idleLfo.type = 'sine';
    idleLfo.frequency.value = 8.5;
    idleLfoGain.gain.value = 1.6;
    idleLfo.connect(idleLfoGain);
    idleLfoGain.connect(subOsc.frequency);
    idleLfoGain.connect(mainOsc.frequency);
    idleLfo.start();

    // 레이어 5: 노면 타이어·풍절음 (저역 필터링된 부드러운 노이즈)
    const roadNoise = ctx.createBufferSource();
    roadNoise.buffer = this.noiseBuffer;
    roadNoise.loop = true;
    const roadFilter = ctx.createBiquadFilter();
    roadFilter.type = 'bandpass';
    roadFilter.frequency.value = 260;
    roadFilter.Q.value = 0.65;
    const roadGain = ctx.createGain();
    roadGain.gain.value = 0.0;
    roadNoise.connect(roadFilter);
    roadFilter.connect(roadGain);
    roadGain.connect(master);
    roadNoise.start();

    // 레이어 6: 핸드브레이크/드리프트 시 은은한 타이어 슬립음
    const skidNoise = ctx.createBufferSource();
    skidNoise.buffer = this.noiseBuffer;
    skidNoise.loop = true;
    const skidFilter = ctx.createBiquadFilter();
    skidFilter.type = 'bandpass';
    skidFilter.frequency.value = 1280;
    skidFilter.Q.value = 5.5;
    const skidGain = ctx.createGain();
    skidGain.gain.value = 0.0;
    skidNoise.connect(skidFilter);
    skidFilter.connect(skidGain);
    skidGain.connect(master);
    skidNoise.start();

    this.subOsc = subOsc;
    this.mainOsc = mainOsc;
    this.harmOsc = harmOsc;
    this.motorOsc = motorOsc;
    this.motorGain = motorGain;
    this.idleLfoGain = idleLfoGain;
    this.engineFilter = lowpass;
    this.bodyPeak = bodyPeak;
    this.roadFilter = roadFilter;
    this.roadGain = roadGain;
    this.skidGain = skidGain;
    this.initialized = true;
  }

  updateEngine(telemetry, active) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.muted || !active || !telemetry) {
      this.engineMaster.gain.setTargetAtTime(0, now, 0.09);
      return;
    }

    const { speedRatio, rpmNorm, gearNum, throttle, handbrake, offroad } = telemetry;

    // 기어 업시프트 시 짧은 변속 숨고르기 효과
    if (gearNum > this.lastGearNum && this.lastGearNum > 0) {
      this.shiftDipUntil = now + 0.11;
    }
    this.lastGearNum = gearNum;
    const isShifting = now < this.shiftDipUntil;

    // 실제 4기통/전동하이브리드 스포츠 모터 주파수 매핑 (기어 RPM 연동)
    const baseFreq = 29 + rpmNorm * 62 + speedRatio * 14;
    const load = throttle && !isShifting ? 1.0 : 0.0;

    this.subOsc.frequency.setTargetAtTime(baseFreq, now, 0.045);
    this.mainOsc.frequency.setTargetAtTime(baseFreq * 1.004, now, 0.045);
    this.harmOsc.frequency.setTargetAtTime(baseFreq * 2.01, now, 0.045);

    // 모터/흡기 고조파: 가속 페달을 밟을 때 은은하게 살아남
    const motorFreq = 130 + speedRatio * 340 + rpmNorm * 140;
    const motorVol = (0.012 + speedRatio * 0.032) * (0.45 + load * 0.55);
    this.motorOsc.frequency.setTargetAtTime(motorFreq, now, 0.05);
    this.motorGain.gain.setTargetAtTime(motorVol, now, 0.06);

    // 정차 아이들링 시에만 미세 진동 활성화
    this.idleLfoGain.gain.setTargetAtTime(speedRatio < 0.05 ? 1.5 : 0.25, now, 0.1);

    // 가속 시 필터가 부드럽게 열리고, 페달을 떼면 차분하게 닫힘
    const cutoff = 135 + rpmNorm * 260 + load * 155 + speedRatio * 95;
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.055);
    this.bodyPeak.frequency.setTargetAtTime(110 + rpmNorm * 90, now, 0.06);

    // 노면·풍절음 (속도에 비례, 갓길 주행 시 약간 더 거친 저역)
    const roadVol = Math.min(0.24, speedRatio * 0.16 + (offroad && speedRatio > 0.06 ? 0.08 : 0));
    this.roadFilter.frequency.setTargetAtTime(offroad ? 190 : (220 + speedRatio * 280), now, 0.08);
    this.roadGain.gain.setTargetAtTime(roadVol, now, 0.08);

    // 핸드브레이크 슬립음
    const skidVol = handbrake && speedRatio > 0.16 ? 0.09 * speedRatio : 0;
    this.skidGain.gain.setTargetAtTime(skidVol, now, 0.05);

    // 전체 주행 마스터 볼륨 (기존 대비 한결 차분하고 편안한 크기)
    const shiftMult = isShifting ? 0.72 : 1.0;
    const masterVol = (0.022 + rpmNorm * 0.02 + speedRatio * 0.012 + load * 0.008) * shiftMult;
    this.engineMaster.gain.setTargetAtTime(masterVol, now, 0.06);
  }

  playTone(freqs, duration = 0.16, type = 'triangle', volume = 0.1) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(volume, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + duration + 0.02);
    });
  }

  playCheckpoint() { this.playTone([587.3, 880, 1174.6], 0.2, 'triangle', 0.085); }
  playFinish() { this.playTone([523.25, 659.25, 783.99, 1046.5], 0.34, 'triangle', 0.11); }
  playLevelUp() { this.playTone([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.3, 'sine', 0.11); }
  playBuy() { this.playTone([783.99, 1046.5, 1318.5], 0.16, 'triangle', 0.09); }

  // 실제 차량 충돌 느낌의 저역 충격음 + 필터 노이즈
  playCrash() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.24);
    oGain.gain.setValueAtTime(0.16, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(oGain);
    oGain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);

    if (this.noiseBuffer) {
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(420, now);
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.14, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      nSrc.connect(flt);
      flt.connect(nGain);
      nGain.connect(this.ctx.destination);
      nSrc.start(now);
      nSrc.stop(now + 0.24);
    }
  }

  // 가드레일 마찰음 (부드러운 금속성 브러시 노이즈)
  playScrape() {
    if (!this.initialized || this.muted || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const nSrc = this.ctx.createBufferSource();
    nSrc.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(720, now);
    flt.Q.setValueAtTime(2.2, now);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.055, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    nSrc.connect(flt);
    flt.connect(nGain);
    nGain.connect(this.ctx.destination);
    nSrc.start(now);
    nSrc.stop(now + 0.13);
  }
}
const sound = new SoundEngine();

// =========================================================
// 3. 드라이버 레벨업 & 단계별 코스 잠금해제 시스템 (localStorage)
// =========================================================
const PROFILE_KEY = 'dest_drive_profile_v1';
const LEVEL_THRESHOLDS = [0, 100, 260, 480, 760, 1100, 1500];
const DRIVER_TITLES = [
  '신입 드라이버',
  '도로 주행자',
  '와인딩 마스터',
  '하이웨이 에이스',
  '설원 정복자',
  '전설의 드라이버'
];
const GRADE_XP = { S: 55, A: 38, B: 22, C: 12 };
const GRADE_COINS = { S: 90, A: 60, B: 35, C: 15 };
const GRADE_ORDER = { C: 1, B: 2, A: 3, S: 4 };

// 상점 업그레이드 & 외형 카탈로그
const UPGRADE_SPECS = {
  speed: {
    maxLevel: 5,
    costs: [120, 220, 360, 540, 780],
    speedBonusPerLv: 0.05,   // 레벨당 최고속도 +5%
    accelBonusPerLv: 0.06    // 레벨당 가속력 +6%
  },
  durability: {
    maxLevel: 5,
    costs: [100, 190, 320, 480, 700],
    maxHpByLv: [100, 125, 150, 175, 200, 230],
    dmgReductionPerLv: 0.06  // 레벨당 충돌 피해 -6%
  }
};

const CAR_PAINTS = [
  { id: 'sky',      name: '스카이 블루', hex: 0x0ea5e9, css: '#0ea5e9', price: 0 },
  { id: 'red',      name: '레이싱 레드', hex: 0xe11d48, css: '#e11d48', price: 80 },
  { id: 'gold',     name: '선셋 골드',   hex: 0xf59e0b, css: '#f59e0b', price: 120 },
  { id: 'emerald',  name: '에메랄드',    hex: 0x10b981, css: '#10b981', price: 140 },
  { id: 'purple',   name: '팬텀 퍼플',   hex: 0x8b5cf6, css: '#8b5cf6', price: 180 },
  { id: 'pearl',    name: '펄 화이트',   hex: 0xf1f5f9, css: '#f1f5f9', price: 200 },
  { id: 'obsidian', name: '매트 블랙',   hex: 0x1e293b, css: '#1e293b', price: 260 }
];

const CAR_BODIES = [
  {
    id: 'coupe',
    name: '스포츠 쿠페 (기본)',
    desc: '균형 잡힌 에어로 쿠페와 기본 리어 스포일러 구성입니다.',
    price: 0
  },
  {
    id: 'gt',
    name: 'GT 레이서 에어로 킷',
    desc: '대형 하이-마운트 GT 리어 윙, 프론트 스플리터, 보닛 듀얼 레이싱 스트라이프를 장착합니다.',
    price: 240
  },
  {
    id: 'cyber',
    name: '사이버 네온 에디션',
    desc: '차체 하부 시안 언더글로우, 사이드 네온 라인, 루프 인테이크 & LED 리어 라이트바를 장착합니다.',
    price: 360
  },
  {
    id: 'muscle',
    name: '헤비 머슬 SUV',
    desc: '와이드 오버펜더 차체, 강화 프론트 불바(범퍼), 루프 랙, 대형 오프로드 휠로 외형을 변신합니다.',
    price: 450
  }
];

function createDefaultProfile() {
  return {
    totalXp: 0,
    coins: 0,
    cleared: {},           // { [courseId]: { bestTime, bestGrade, clears } }
    seenUnlocked: ['coastal'],
    upgrades: { speed: 0, durability: 0 },
    ownedPaints: ['sky'],
    equippedPaint: 'sky',
    ownedBodies: ['coupe'],
    equippedBody: 'coupe'
  };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const def = createDefaultProfile();
      return {
        totalXp: Number(p.totalXp) || 0,
        coins: Number(p.coins) || 0,
        cleared: p.cleared && typeof p.cleared === 'object' ? p.cleared : {},
        seenUnlocked: Array.isArray(p.seenUnlocked) ? p.seenUnlocked : def.seenUnlocked,
        upgrades: {
          speed: Math.min(UPGRADE_SPECS.speed.maxLevel, Math.max(0, Number(p.upgrades?.speed) || 0)),
          durability: Math.min(UPGRADE_SPECS.durability.maxLevel, Math.max(0, Number(p.upgrades?.durability) || 0))
        },
        ownedPaints: Array.isArray(p.ownedPaints) && p.ownedPaints.length ? p.ownedPaints : def.ownedPaints,
        equippedPaint: p.equippedPaint || def.equippedPaint,
        ownedBodies: Array.isArray(p.ownedBodies) && p.ownedBodies.length ? p.ownedBodies : def.ownedBodies,
        equippedBody: p.equippedBody || def.equippedBody
      };
    }
  } catch {}
  return createDefaultProfile();
}

let profile = loadProfile();

function saveProfile() {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch {}
}

function getLevelInfo(xp = profile.totalXp) {
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
    else break;
  }
  let curFloor, nextCeil;
  if (level < LEVEL_THRESHOLDS.length) {
    curFloor = LEVEL_THRESHOLDS[level - 1];
    nextCeil = LEVEL_THRESHOLDS[level];
  } else {
    const lastBase = LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
    const extraLevels = Math.floor((xp - lastBase) / 420);
    level = LEVEL_THRESHOLDS.length + extraLevels;
    curFloor = lastBase + extraLevels * 420;
    nextCeil = curFloor + 420;
  }
  const inLevel = xp - curFloor;
  const needed = nextCeil - curFloor;
  const pct = Math.max(0, Math.min(100, (inLevel / needed) * 100));
  const title = DRIVER_TITLES[Math.min(DRIVER_TITLES.length - 1, level - 1)];
  return { level, title, xp, inLevel, needed, pct };
}

function getDriverTuning() {
  const { level } = getLevelInfo();
  const bonusSteps = Math.min(5, level - 1); // 레벨당 +2.5% (최대 +12.5%)
  const spdLv = profile.upgrades.speed;
  const durLv = profile.upgrades.durability;

  const speedMult = 1 + bonusSteps * 0.025 + spdLv * UPGRADE_SPECS.speed.speedBonusPerLv;
  const accelMult = 1 + bonusSteps * 0.03 + spdLv * UPGRADE_SPECS.speed.accelBonusPerLv;
  const maxHp = UPGRADE_SPECS.durability.maxHpByLv[durLv] || 100;
  const damageMult = Math.max(0.65, 1 - durLv * UPGRADE_SPECS.durability.dmgReductionPerLv);

  return {
    speedMult,
    accelMult,
    maxHp,
    damageMult,
    topSpeedKmh: Math.round(PHYSICS.maxSpeed * speedMult * 3.6),
    bonusPct: Math.round((speedMult - 1) * 100)
  };
}

function getEquippedPaintObj() {
  return CAR_PAINTS.find(p => p.id === profile.equippedPaint) || CAR_PAINTS[0];
}

function getEquippedBodyObj() {
  return CAR_BODIES.find(b => b.id === profile.equippedBody) || CAR_BODIES[0];
}

function isCourseUnlocked(course, prof = profile) {
  const { level } = getLevelInfo(prof.totalXp);
  const levelOk = level >= course.reqLevel;
  const prevOk = !course.reqPrev || Boolean(prof.cleared[course.reqPrev]);
  return levelOk && prevOk;
}

function getCourseUnlockReason(course) {
  const { level } = getLevelInfo();
  const prevCourse = course.reqPrev ? COURSES.find(c => c.id === course.reqPrev) : null;
  const parts = [];
  if (level < course.reqLevel) parts.push(`Lv.${course.reqLevel} 달성`);
  if (prevCourse && !profile.cleared[prevCourse.id]) parts.push(`STAGE ${prevCourse.stage} 완주`);
  return parts.join(' + ') + ' 시 해금';
}

function getBestTime(courseId) {
  const rec = profile.cleared[courseId];
  return rec && typeof rec.bestTime === 'number' ? rec.bestTime : null;
}

function getBestGrade(courseId) {
  const rec = profile.cleared[courseId];
  return rec ? rec.bestGrade : null;
}

function grantCourseResult(course, completed, details) {
  const prevLevel = getLevelInfo().level;
  const prevUnlockedIds = COURSES.filter(c => isCourseUnlocked(c)).map(c => c.id);

  let gainedXp = 0;
  let gainedCoins = 0;
  const breakdown = [];
  const coinBreakdown = [];
  let isNewBest = false;

  if (completed) {
    const isFirstClear = !profile.cleared[course.id];
    const gradeBonus = GRADE_XP[details.grade] || 12;
    const gradeCoins = GRADE_COINS[details.grade] || 15;
    gainedXp = course.baseXp + gradeBonus + (isFirstClear ? course.firstClearXp : 0);
    gainedCoins = course.baseCoins + gradeCoins + (isFirstClear ? course.firstClearCoins : 0);

    breakdown.push(`완주 +${course.baseXp}`);
    breakdown.push(`${details.grade}등급 +${gradeBonus}`);
    if (isFirstClear) breakdown.push(`첫 완주 +${course.firstClearXp}`);

    coinBreakdown.push(`완주 +${course.baseCoins}C`);
    coinBreakdown.push(`${details.grade}등급 +${gradeCoins}C`);
    if (isFirstClear) coinBreakdown.push(`첫 완주 +${course.firstClearCoins}C`);

    const prevRec = profile.cleared[course.id];
    if (!prevRec || details.elapsed < prevRec.bestTime) {
      isNewBest = true;
    }
    profile.cleared[course.id] = {
      bestTime: prevRec ? Math.min(prevRec.bestTime, details.elapsed) : details.elapsed,
      bestGrade: prevRec && GRADE_ORDER[prevRec.bestGrade] > GRADE_ORDER[details.grade]
        ? prevRec.bestGrade
        : details.grade,
      clears: (prevRec ? prevRec.clears : 0) + 1
    };
  } else {
    // 미완주라도 진행률 비례 연습 경험치 & 소량 코인 지급
    const pct = Math.max(0, Math.min(0.95, details.progress || 0));
    gainedXp = Math.max(10, Math.round(course.baseXp * 0.4 * pct));
    gainedCoins = Math.max(10, Math.round(course.baseCoins * 0.25 * pct));
    breakdown.push(`주행 경험치 (${Math.round(pct * 100)}%) +${gainedXp}`);
    coinBreakdown.push(`주행 보상 +${gainedCoins}C`);
  }

  profile.totalXp += gainedXp;
  profile.coins += gainedCoins;
  const newInfo = getLevelInfo();
  const leveledUp = newInfo.level > prevLevel;
  const newlyUnlocked = COURSES.filter(
    c => isCourseUnlocked(c) && !prevUnlockedIds.includes(c.id)
  );

  saveProfile();
  return {
    gainedXp,
    gainedCoins,
    breakdown: breakdown.join(' · '),
    coinBreakdown: coinBreakdown.join(' · '),
    prevLevel,
    newInfo,
    leveledUp,
    newlyUnlocked,
    isNewBest
  };
}

function resetProgress() {
  profile = createDefaultProfile();
  saveProfile();
  activeCourseIndex = 0;
  rebuildPlayerCarMesh();
  buildWorld(COURSES[0]);
  resetPlayerToStart();
  showHomeModal();
}

function formatTime(sec) {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const rem = clamped - mins * 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

// =========================================================
// 4. Three.js 씬 / 렌더러 / 조명 / 공용 텍스처
// =========================================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.2, 650);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
dirLight.position.set(40, 80, 40);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 10;
dirLight.shadow.camera.far = 260;
const dShadow = 75;
dirLight.shadow.camera.left = -dShadow;
dirLight.shadow.camera.right = dShadow;
dirLight.shadow.camera.top = dShadow;
dirLight.shadow.camera.bottom = -dShadow;
scene.add(dirLight);
scene.add(dirLight.target);

// 월드 그룹 (코스 전환 시 깔끔하게 재생성)
const worldGroup = new THREE.Group();
scene.add(worldGroup);

// 프로시저럴 아스팔트 4차선 텍스처
function createRoadTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // 아스팔트 베이스
  ctx.fillStyle = '#252f3f';
  ctx.fillRect(0, 0, 512, 512);

  // 노면 미세 노이즈
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 30 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v + 5},${v + 14})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // 양쪽 빨간/흰색 연석 갓길 라인
  for (let y = 0; y < 512; y += 64) {
    ctx.fillStyle = (y / 64) % 2 === 0 ? '#dc2626' : '#f8fafc';
    ctx.fillRect(0, y, 14, 64);
    ctx.fillRect(498, y, 14, 64);
  }

  // 외곽 흰색 실선
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(22, 0, 8, 512);
  ctx.fillRect(482, 0, 8, 512);

  // 중앙 황색 복선 (왕복 4차선 중앙선)
  ctx.fillStyle = '#facc15';
  ctx.fillRect(248, 0, 6, 512);
  ctx.fillRect(258, 0, 6, 512);

  // 좌/우 차선 흰색 점선
  ctx.fillStyle = '#f1f5f9';
  for (let y = 24; y < 512; y += 128) {
    ctx.fillRect(136, y, 7, 68);
    ctx.fillRect(369, y, 7, 68);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

function createCheckeredTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const sq = 32;
  for (let y = 0; y < 128; y += sq) {
    for (let x = 0; x < 512; x += sq) {
      ctx.fillStyle = ((x / sq + y / sq) % 2 === 0) ? '#ffffff' : '#0f172a';
      ctx.fillRect(x, y, sq, sq);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createBannerTexture(title, subtitle, bgHex, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 52);

  ctx.fillStyle = accentHex;
  ctx.font = '700 24px sans-serif';
  ctx.fillText(subtitle, 256, 94);

  return new THREE.CanvasTexture(c);
}

const roadTexture = createRoadTexture();
const checkeredTexture = createCheckeredTexture();

// =========================================================
// 5. 차량 3D 메쉬 빌더 (플레이어 외형 커스터마이징 & AI 트래픽 공용)
// =========================================================
function createCarMesh(colorHex, isPlayer = false, bodyStyle = 'coupe') {
  const car = new THREE.Group();
  const isMuscle = isPlayer && bodyStyle === 'muscle';
  const isGT = isPlayer && bodyStyle === 'gt';
  const isCyber = isPlayer && bodyStyle === 'cyber';

  const bodyW = isMuscle ? 2.28 : 2.05;
  const bodyH = isMuscle ? 0.86 : 0.68;
  const bodyL = isMuscle ? 4.65 : 4.45;
  const bodyY = isMuscle ? 0.82 : 0.66;

  // 메인 차체
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: isCyber ? 0.72 : 0.55,
    roughness: isCyber ? 0.2 : 0.28
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyL), bodyMat);
  body.position.y = bodyY;
  body.castShadow = true;
  body.receiveShadow = true;
  car.add(body);

  // 보닛/전면 경사 디테일
  const hood = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.16, 0.2, 1.45), bodyMat);
  hood.position.set(0, bodyY + bodyH * 0.44, -1.25);
  hood.rotation.x = isMuscle ? 0.03 : 0.08;
  car.add(hood);

  // 캐빈 (유리창 영역)
  const cabinMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.85,
    roughness: 0.14
  });
  const cabinH = isMuscle ? 0.68 : 0.56;
  const cabinL = isMuscle ? 2.55 : 2.15;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.32, cabinH, cabinL), cabinMat);
  cabin.position.set(0, bodyY + bodyH * 0.5 + cabinH * 0.46, isMuscle ? 0.25 : 0.18);
  cabin.castShadow = true;
  car.add(cabin);

  // 플레이어 외형 스타일별 커스텀 파츠
  if (isPlayer) {
    if (bodyStyle === 'coupe') {
      // 기본 스포츠 쿠페 리어 스포일러
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.09, 0.34), bodyMat);
      spoiler.position.set(0, 1.15, 2.02);
      car.add(spoiler);
      const legGeo = new THREE.BoxGeometry(0.1, 0.22, 0.16);
      const legL = new THREE.Mesh(legGeo, cabinMat);
      legL.position.set(-0.65, 1.03, 2.02);
      const legR = legL.clone();
      legR.position.x = 0.65;
      car.add(legL, legR);
    } else if (isGT) {
      // GT 레이서: 하이-마운트 카본 대형 윙 + 프론트 스플리터 + 듀얼 레이싱 스트라이프 + 사이드 스커트
      const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.65, roughness: 0.3 });
      const gtWing = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.09, 0.48), carbonMat);
      gtWing.position.set(0, 1.56, 2.08);
      gtWing.rotation.x = 0.12;
      car.add(gtWing);

      const plateGeo = new THREE.BoxGeometry(0.07, 0.34, 0.54);
      const plateL = new THREE.Mesh(plateGeo, bodyMat);
      plateL.position.set(-1.19, 1.55, 2.08);
      const plateR = plateL.clone();
      plateR.position.x = 1.19;
      car.add(plateL, plateR);

      const strutGeo = new THREE.BoxGeometry(0.08, 0.58, 0.18);
      const strutL = new THREE.Mesh(strutGeo, carbonMat);
      strutL.position.set(-0.68, 1.26, 2.05);
      const strutR = strutL.clone();
      strutR.position.x = 0.68;
      car.add(strutL, strutR);

      // 프론트 스플리터 & 사이드 스커트
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.09, 0.55), carbonMat);
      splitter.position.set(0, 0.34, -2.28);
      car.add(splitter);

      const skirtGeo = new THREE.BoxGeometry(0.12, 0.14, 3.2);
      const skL = new THREE.Mesh(skirtGeo, carbonMat);
      skL.position.set(-1.07, 0.38, 0);
      const skR = skL.clone();
      skR.position.x = 1.07;
      car.add(skL, skR);

      // 보닛 & 루프 듀얼 레이싱 스트라이프
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      [-0.22, 0.22].forEach(sx => {
        const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 1.5), stripeMat);
        hoodStripe.position.set(sx, 1.08, -1.25);
        hoodStripe.rotation.x = 0.08;
        const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 2.1), stripeMat);
        roofStripe.position.set(sx, 1.535, 0.18);
        car.add(hoodStripe, roofStripe);
      });
    } else if (isCyber) {
      // 사이버 네온: 하부 언더글로우 + 사이드 네온 스트립 + 미래형 루프 스쿱 + LED 리어 라이트바
      const neonMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      const accentMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

      const underL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 3.9), neonMat);
      underL.position.set(-1.04, 0.3, 0);
      const underR = underL.clone();
      underR.position.x = 1.04;
      const underF = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.08, 0.1), neonMat);
      underF.position.set(0, 0.3, -2.22);
      const underB = underF.clone();
      underB.position.z = 2.22;
      car.add(underL, underR, underF, underB);

      // 측면 사이버 엣지 라인
      const sideGlowL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 4.1), accentMat);
      sideGlowL.position.set(-1.04, 0.78, 0);
      const sideGlowR = sideGlowL.clone();
      sideGlowR.position.x = 1.04;
      car.add(sideGlowL, sideGlowR);

      // 루프 스쿱 & LED 리어 블레이드 윙
      const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 1.2), bodyMat);
      scoop.position.set(0, 1.58, 0.28);
      const bladeWing = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.08, 0.28), neonMat);
      bladeWing.position.set(0, 1.24, 2.12);
      car.add(scoop, bladeWing);
    } else if (isMuscle) {
      // 헤비 머슬 SUV: 강화 프론트 불바 + 루프 랙 + 서치라이트 + 리어 범퍼
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35 });
      const bullbar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.48, 0.22), steelMat);
      bullbar.position.set(0, 0.68, -2.44);
      const rearBar = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.3, 0.22), steelMat);
      rearBar.position.set(0, 0.56, 2.38);
      car.add(bullbar, rearBar);

      // 루프 랙 & LED 라이트바
      const rackL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 2.3), steelMat);
      rackL.position.set(-0.76, 1.98, 0.25);
      const rackR = rackL.clone();
      rackR.position.x = 0.76;
      const roofLed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      roofLed.position.set(0, 1.98, -0.82);
      car.add(rackL, rackR, roofLed);
    }
  }

  // 바퀴 4개 (앞바퀴는 피벗 그룹에 넣어 조향 회전 구현)
  const wheelRadius = isMuscle ? 0.5 : 0.39;
  const wheelWidth = isMuscle ? 0.36 : 0.28;
  const wheelGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.9 });
  const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.55, wheelRadius * 0.55, wheelWidth + 0.02, 10);
  rimGeo.rotateZ(Math.PI / 2);
  const rimColor = isCyber ? 0x22d3ee : isGT ? 0xfacc15 : 0xcbd5e1;
  const rimMat = new THREE.MeshStandardMaterial({ color: rimColor, metalness: 0.82, roughness: 0.22 });

  car.userData.wheels = [];
  car.userData.frontPivots = [];
  const wx = isMuscle ? 1.18 : 1.04;
  const wz = isMuscle ? 1.48 : 1.36;
  const wheelSpecs = [
    [-wx, wheelRadius, -wz, true],
    [ wx, wheelRadius, -wz, true],
    [-wx, wheelRadius,  wz, false],
    [ wx, wheelRadius,  wz, false]
  ];
  wheelSpecs.forEach(([x, y, z, isFront]) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);

    const spinGroup = new THREE.Group();
    const tire = new THREE.Mesh(wheelGeo, wheelMat);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    spinGroup.add(tire, rim);
    pivot.add(spinGroup);
    car.add(pivot);

    car.userData.wheels.push(spinGroup);
    if (isFront) car.userData.frontPivots.push(pivot);
  });

  // 헤드라이트 (전면 -Z 방향)
  const headGeo = new THREE.BoxGeometry(0.42, 0.18, 0.08);
  const headMat = new THREE.MeshBasicMaterial({ color: isCyber ? 0x67e8f9 : 0xfef9c3 });
  const hL = new THREE.Mesh(headGeo, headMat);
  hL.position.set(-bodyW * 0.33, bodyY + 0.08, -bodyL / 2 - 0.01);
  const hR = hL.clone();
  hR.position.x = bodyW * 0.33;
  car.add(hL, hR);

  // 후미등 / 브레이크등 (후면 +Z 방향)
  const tailGeo = new THREE.BoxGeometry(isCyber ? 1.7 : 0.48, 0.17, 0.08);
  const tailMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
  if (isCyber) {
    const tBar = new THREE.Mesh(tailGeo, tailMat);
    tBar.position.set(0, bodyY + 0.12, bodyL / 2 + 0.01);
    car.add(tBar);
  } else {
    const tL = new THREE.Mesh(tailGeo, tailMat);
    tL.position.set(-bodyW * 0.33, bodyY + 0.1, bodyL / 2 + 0.01);
    const tR = tL.clone();
    tR.position.x = bodyW * 0.33;
    car.add(tL, tR);
  }
  car.userData.tailMat = tailMat;

  // 플레이어 헤드라이트 스포트 조명 (야간 코스 가시성 확보)
  if (isPlayer) {
    const beamL = new THREE.SpotLight(0xfef9c3, 0, 85, Math.PI / 4.2, 0.45, 1.2);
    beamL.position.set(-0.65, 0.85, -2.1);
    const targetL = new THREE.Object3D();
    targetL.position.set(-0.8, 0.2, -32);
    car.add(beamL, targetL);
    beamL.target = targetL;

    const beamR = new THREE.SpotLight(0xfef9c3, 0, 85, Math.PI / 4.2, 0.45, 1.2);
    beamR.position.set(0.65, 0.85, -2.1);
    const targetR = new THREE.Object3D();
    targetR.position.set(0.8, 0.2, -32);
    car.add(beamR, targetR);
    beamR.target = targetR;

    car.userData.headlights = [beamL, beamR];
  }

  return car;
}

// CSS 변수(--env-*, --car-paint-*)를 읽어 3D 환경/차량 색상에 반영하는 브릿지 헬퍼
function readCssColorHex(varName, fallbackHex) {
  try {
    const val = getComputedStyle(document.body).getPropertyValue(varName).trim();
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      return parseInt(val.slice(1), 16);
    }
  } catch {}
  return fallbackHex;
}

let activeCourseIndex = 0;
let route = null;          // { samples, totalLength, ds, roadWidth, bounds, checkpoints }
let trafficCars = [];
let confettiParticles = null;
let finishBeacon = null;

let playerCar = null;
function rebuildPlayerCarMesh() {
  const prevPos = playerCar ? playerCar.position.clone() : new THREE.Vector3(0, 0, 0);
  const prevRot = playerCar ? playerCar.rotation.clone() : new THREE.Euler(0, 0, 0, 'YXZ');
  if (playerCar) scene.remove(playerCar);

  const paintObj = getEquippedPaintObj();
  const bodyObj = getEquippedBodyObj();
  const paintHex = readCssColorHex(`--car-paint-${paintObj.id}`, paintObj.hex);
  playerCar = createCarMesh(paintHex, true, bodyObj.id);
  playerCar.position.copy(prevPos);
  playerCar.rotation.copy(prevRot);
  scene.add(playerCar);

  if (route && route.course) {
    playerCar.userData.headlights.forEach(spot => {
      spot.intensity = route.course.theme.night ? 3.8 : 0.0;
    });
  }
}
rebuildPlayerCarMesh();

// =========================================================
// 6. 코스 스플라인 & 3D 월드 빌더
// =========================================================
const UP = new THREE.Vector3(0, 1, 0);

function buildCourseRoute(course) {
  const pts = course.controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
  const totalLength = curve.getLength();
  const ds = PHYSICS.sampleSpacing;
  const count = Math.ceil(totalLength / ds);
  const samples = [];

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;

  for (let i = 0; i <= count; i++) {
    const s = Math.min(totalLength, i * ds);
    const u = s / totalLength;
    const pos = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, UP).normalize();
    const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
    const heading = Math.atan2(-tangent.x, -tangent.z);
    const pitch = Math.asin(Math.max(-0.5, Math.min(0.5, tangent.y)));

    samples.push({ s, pos, tangent, right, up, heading, pitch });
    if (pos.x < minX) minX = pos.x;
    if (pos.x > maxX) maxX = pos.x;
    if (pos.z < minZ) minZ = pos.z;
    if (pos.z > maxZ) maxZ = pos.z;
  }

  // 각 샘플의 곡률(전방 회전 방향/강도) 계산
  for (let i = 0; i < samples.length; i++) {
    const nextIdx = Math.min(samples.length - 1, i + 10);
    const dh = normalizeAngle(samples[nextIdx].heading - samples[i].heading);
    samples[i].curvature = dh; // +면 좌커브, -면 우커브
  }

  const checkpoints = course.checkpointFractions.map((frac, idx) => ({
    index: idx + 1,
    s: totalLength * frac,
    frac,
    passed: false,
    lightMeshes: []
  }));

  return {
    course,
    samples,
    totalLength,
    ds,
    roadWidth: course.roadWidth,
    halfWidth: course.roadWidth / 2,
    bounds: { minX, maxX, minZ, maxZ },
    checkpoints
  };
}

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function sampleRouteAtS(s) {
  const clamped = Math.max(0, Math.min(route.totalLength, s));
  const fIdx = clamped / route.ds;
  const i0 = Math.min(route.samples.length - 2, Math.floor(fIdx));
  const t = Math.max(0, Math.min(1, fIdx - i0));
  const a = route.samples[i0];
  const b = route.samples[i0 + 1];

  const pos = new THREE.Vector3().lerpVectors(a.pos, b.pos, t);
  const tangent = new THREE.Vector3().lerpVectors(a.tangent, b.tangent, t).normalize();
  const right = new THREE.Vector3().crossVectors(tangent, UP).normalize();
  const heading = Math.atan2(-tangent.x, -tangent.z);
  const pitch = a.pitch + (b.pitch - a.pitch) * t;
  return { s: clamped, pos, tangent, right, heading, pitch };
}

function buildRibbonMesh(samples, leftOff, rightOff, yOffLeft, yOffRight, material, uvTileMeters, groundClamp = false) {
  const n = samples.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices = [];

  for (let i = 0; i < n; i++) {
    const smp = samples[i];
    const lx = smp.pos.x + smp.right.x * leftOff;
    const ly = groundClamp && yOffLeft < -1 ? yOffLeft : smp.pos.y + yOffLeft;
    const lz = smp.pos.z + smp.right.z * leftOff;

    const rx = smp.pos.x + smp.right.x * rightOff;
    const ry = groundClamp && yOffRight < -1 ? yOffRight : smp.pos.y + yOffRight;
    const rz = smp.pos.z + smp.right.z * rightOff;

    const vIdx = i * 6;
    positions[vIdx]     = lx; positions[vIdx + 1] = ly; positions[vIdx + 2] = lz;
    positions[vIdx + 3] = rx; positions[vIdx + 4] = ry; positions[vIdx + 5] = rz;

    const uvIdx = i * 4;
    const vCoord = smp.s / uvTileMeters;
    uvs[uvIdx]     = 0; uvs[uvIdx + 1] = vCoord;
    uvs[uvIdx + 2] = 1; uvs[uvIdx + 3] = vCoord;

    if (i < n - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  return mesh;
}

function clearWorld() {
  while (worldGroup.children.length > 0) {
    const obj = worldGroup.children[0];
    worldGroup.remove(obj);
  }
  trafficCars = [];
  confettiParticles = null;
  finishBeacon = null;
}

function buildWorld(course) {
  clearWorld();
  // CSS 주변 환경 테마 활성화 (style.css의 data-theme 토큰 & 날씨/대기 레이어 적용)
  document.body.dataset.theme = course.id;

  route = buildCourseRoute(course);
  const { samples, halfWidth, totalLength } = route;
  const theme = course.theme;

  // CSS 변수에서 주변 환경 색상 토큰 읽기
  const skyHex = readCssColorHex('--env-sky', theme.sky);
  const fogHex = readCssColorHex('--env-fog', theme.fogColor);
  const hemiSkyHex = readCssColorHex('--env-hemi-sky', theme.hemiSky);
  const hemiGroundHex = readCssColorHex('--env-hemi-ground', theme.hemiGround);
  const sunHex = readCssColorHex('--env-sun', theme.sunColor);
  const groundHex = readCssColorHex('--env-ground', theme.groundColor);
  const shoulderHex = readCssColorHex('--env-shoulder', theme.shoulderColor);

  // 하늘 & 안개 & 조명 설정
  scene.background = new THREE.Color(skyHex);
  scene.fog = new THREE.Fog(fogHex, theme.fogNear, theme.fogFar);
  hemiLight.color.setHex(hemiSkyHex);
  hemiLight.groundColor.setHex(hemiGroundHex);
  hemiLight.intensity = theme.hemiIntensity;
  dirLight.color.setHex(sunHex);
  dirLight.intensity = theme.sunIntensity;

  // 플레이어 헤드라이트 야간 강도 조절
  playerCar.userData.headlights.forEach(spot => {
    spot.intensity = theme.night ? 3.8 : 0.0;
  });

  // 1) 거대 지면 (바다 / 산지 / 야간 도시 바닥 / 설원)
  const cx = (route.bounds.minX + route.bounds.maxX) / 2;
  const cz = (route.bounds.minZ + route.bounds.maxZ) / 2;
  const span = Math.max(route.bounds.maxX - route.bounds.minX, route.bounds.maxZ - route.bounds.minZ) + 1800;
  const groundMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(span, span),
    new THREE.MeshStandardMaterial({
      color: groundHex,
      roughness: theme.propType === 'coastal' ? 0.35 : 0.95,
      metalness: theme.propType === 'coastal' ? 0.25 : 0.0
    })
  );
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set(cx, -1.6, cz);
  groundMesh.receiveShadow = true;
  worldGroup.add(groundMesh);

  // 2) 아스팔트 주행 도로 메쉬
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTexture,
    roughness: 0.85,
    metalness: 0.05
  });
  const roadMesh = buildRibbonMesh(samples, -halfWidth, halfWidth, 0.01, 0.01, roadMat, 18);
  worldGroup.add(roadMesh);

  // 3) 양옆 갓길 & 경사 둑(Embankment) 메쉬 (언덕 구간에서도 자연스럽게 지면과 연결)
  const shoulderMat = new THREE.MeshStandardMaterial({ color: shoulderHex, roughness: 0.95 });
  const leftFlat = buildRibbonMesh(samples, -(halfWidth + 2.6), -halfWidth, -0.02, -0.02, shoulderMat, 20);
  const rightFlat = buildRibbonMesh(samples, halfWidth, halfWidth + 2.6, -0.02, -0.02, shoulderMat, 20);
  const leftSlope = buildRibbonMesh(samples, -(halfWidth + 16), -(halfWidth + 2.6), -1.6, -0.02, shoulderMat, 20, true);
  const rightSlope = buildRibbonMesh(samples, halfWidth + 2.6, halfWidth + 16, -0.02, -1.6, shoulderMat, 20, true);
  worldGroup.add(leftFlat, rightFlat, leftSlope, rightSlope);

  // 4) 양옆 연속 가드레일 (금속 레일 리본 + 기둥 인스턴싱)
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.35 });
  const railOffset = halfWidth + 1.9;
  const leftRail = buildRibbonMesh(samples, -(railOffset + 0.12), -(railOffset - 0.12), 0.72, 0.72, railMat, 10);
  const rightRail = buildRibbonMesh(samples, railOffset - 0.12, railOffset + 0.12, 0.72, 0.72, railMat, 10);
  worldGroup.add(leftRail, rightRail);

  // 가드레일 기둥 (InstancedMesh)
  const postStep = 3; // 12m 간격
  const postCount = Math.floor(samples.length / postStep) * 2;
  const postGeo = new THREE.BoxGeometry(0.18, 0.82, 0.18);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.5 });
  const postInst = new THREE.InstancedMesh(postGeo, postMat, postCount);
  const dummy = new THREE.Object3D();
  let pIdx = 0;
  for (let i = 0; i < samples.length && pIdx + 1 < postCount; i += postStep) {
    const smp = samples[i];
    [-1, 1].forEach(side => {
      dummy.position.set(
        smp.pos.x + smp.right.x * railOffset * side,
        smp.pos.y + 0.4,
        smp.pos.z + smp.right.z * railOffset * side
      );
      dummy.rotation.set(0, smp.heading, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postInst.setMatrixAt(pIdx++, dummy.matrix);
    });
  }
  worldGroup.add(postInst);

  // 5) 커브 경고 쉐브론 표지판 (급커브 바깥쪽)
  const chevronMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const chevronGeo = new THREE.BoxGeometry(0.9, 0.9, 0.14);
  const chevrons = [];
  for (let i = 10; i < samples.length - 15; i += 4) {
    const curv = samples[i].curvature;
    if (Math.abs(curv) > 0.24) {
      const outerSide = curv > 0 ? 1 : -1; // 좌커브(+)면 오른쪽(+1)이 바깥쪽
      chevrons.push({ smp: samples[i], side: outerSide });
    }
  }
  if (chevrons.length > 0) {
    const chevInst = new THREE.InstancedMesh(chevronGeo, chevronMat, chevrons.length);
    chevrons.forEach((item, idx) => {
      const off = halfWidth + 2.5;
      dummy.position.set(
        item.smp.pos.x + item.smp.right.x * off * item.side,
        item.smp.pos.y + 1.45,
        item.smp.pos.z + item.smp.right.z * off * item.side
      );
      dummy.rotation.set(0, item.smp.heading, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      chevInst.setMatrixAt(idx, dummy.matrix);
    });
    worldGroup.add(chevInst);
  }

  // 6) 테마별 도로변 풍경 오브젝트 (나무 / 야간 가로등 & 빌딩)
  buildSceneryProps(samples, halfWidth, theme);

  // 7) 출발선 & 체크포인트 게이트 & 목적지(FINISH) 게이트
  buildStartAndGates(route, theme);

  // 8) 트래픽 차량 생성
  spawnInitialTraffic(course.trafficCount);
}

function buildSceneryProps(samples, halfWidth, theme) {
  const dummy = new THREE.Object3D();

  if (theme.propType === 'city') {
    // 야간 고속도로: 가로등 + 네온 빌딩 스카이라인
    const lampIndices = [];
    for (let i = 4; i < samples.length - 6; i += 9) lampIndices.push(i);

    const poleGeo = new THREE.CylinderGeometry(0.12, 0.16, 7.2, 6);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 });
    const bulbGeo = new THREE.BoxGeometry(1.4, 0.22, 0.35);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampIndices.length * 2);
    const bulbInst = new THREE.InstancedMesh(bulbGeo, bulbMat, lampIndices.length * 2);

    let idx = 0;
    lampIndices.forEach(i => {
      const smp = samples[i];
      [-1, 1].forEach(side => {
        const off = halfWidth + 2.8;
        dummy.position.set(
          smp.pos.x + smp.right.x * off * side,
          smp.pos.y + 3.6,
          smp.pos.z + smp.right.z * off * side
        );
        dummy.rotation.set(0, smp.heading, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poleInst.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(
          smp.pos.x + smp.right.x * (off - 0.9) * side,
          smp.pos.y + 7.1,
          smp.pos.z + smp.right.z * (off - 0.9) * side
        );
        dummy.updateMatrix();
        bulbInst.setMatrixAt(idx, dummy.matrix);
        idx++;
      });
    });
    worldGroup.add(poleInst, bulbInst);

    // 원경 고층 빌딩들
    const bCount = Math.floor(samples.length / 6) * 2;
    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    const bMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5, metalness: 0.3 });
    const bInst = new THREE.InstancedMesh(bGeo, bMat, bCount);

    const winGeo = new THREE.BoxGeometry(1.02, 0.14, 1.02);
    const winMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const winInst = new THREE.InstancedMesh(winGeo, winMat, bCount);

    let bIdx = 0;
    for (let i = 4; i < samples.length - 4 && bIdx + 1 < bCount; i += 6) {
      const smp = samples[i];
      [-1, 1].forEach(side => {
        const dist = halfWidth + 22 + ((i * 17 + (side > 0 ? 7 : 3)) % 24);
        const h = 16 + ((i * 23 + (side > 0 ? 11 : 5)) % 42);
        const w = 8 + ((i * 13) % 10);
        const bx = smp.pos.x + smp.right.x * dist * side;
        const bz = smp.pos.z + smp.right.z * dist * side;
        dummy.position.set(bx, h / 2 - 1.6, bz);
        dummy.rotation.set(0, smp.heading, 0);
        dummy.scale.set(w, h, w);
        dummy.updateMatrix();
        bInst.setMatrixAt(bIdx, dummy.matrix);

        // 건물 상단 네온 띠
        dummy.position.set(bx, h - 2.6, bz);
        dummy.scale.set(w, 1, w);
        dummy.updateMatrix();
        winInst.setMatrixAt(bIdx, dummy.matrix);
        bIdx++;
      });
    }
    worldGroup.add(bInst, winInst);
  } else {
    // 해안(야자/상록수) 또는 산악(단풍/소나무) 나무 인스턴싱
    const treeCoords = [];
    for (let i = 4; i < samples.length - 8; i += 4) {
      const smp = samples[i];
      [-1, 1].forEach(side => {
        // 해안 코스는 오른쪽 바다 시야를 일부 트이게 함
        if (theme.propType === 'coastal' && side === 1 && i % 12 !== 0) return;
        const off = halfWidth + 5.5 + ((i * 7 + (side > 0 ? 3 : 1)) % 7);
        const bx = smp.pos.x + smp.right.x * off * side;
        const bz = smp.pos.z + smp.right.z * off * side;
        const by = Math.max(-1.6, smp.pos.y - (off - halfWidth - 2.6) * 0.14);
        const sc = 0.85 + ((i * 11) % 6) * 0.12;
        treeCoords.push({ x: bx, y: by, z: bz, sc });
      });
    }

    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.6, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.95 });
    const crownGeo = theme.propType === 'coastal'
      ? new THREE.DodecahedronGeometry(2.2, 0)
      : new THREE.ConeGeometry(2.3, 5.2, 7);
    const crownMat = new THREE.MeshStandardMaterial({
      color: theme.propType === 'mountain'
        ? 0xea580c
        : theme.propType === 'alpine'
          ? 0x0f766e
          : 0x16a34a,
      roughness: 0.85
    });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treeCoords.length);
    const snowCapInst = theme.propType === 'alpine'
      ? new THREE.InstancedMesh(
          new THREE.ConeGeometry(1.45, 2.2, 7),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
          treeCoords.length
        )
      : null;

    treeCoords.forEach((t, idx) => {
      dummy.position.set(t.x, t.y + 1.8 * t.sc, t.z);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.scale.set(t.sc, t.sc, t.sc);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.x, t.y + (theme.propType === 'coastal' ? 4.3 : 5.0) * t.sc, t.z);
      dummy.updateMatrix();
      crownInst.setMatrixAt(idx, dummy.matrix);

      if (snowCapInst) {
        dummy.position.set(t.x, t.y + 6.45 * t.sc, t.z);
        dummy.updateMatrix();
        snowCapInst.setMatrixAt(idx, dummy.matrix);
      }
    });
    worldGroup.add(trunkInst, crownInst);
    if (snowCapInst) worldGroup.add(snowCapInst);
  }
}

function createArchGate(sample, roadWidth, bannerTex, pillarColor, lightColor, isFinish = false) {
  const gate = new THREE.Group();
  gate.position.copy(sample.pos);
  gate.rotation.y = sample.heading;

  const span = roadWidth + 3.2;
  const height = isFinish ? 9.2 : 7.6;

  const pillarMat = new THREE.MeshStandardMaterial({ color: pillarColor, metalness: 0.5, roughness: 0.4 });
  const pillarGeo = new THREE.BoxGeometry(0.95, height, 0.95);
  const pL = new THREE.Mesh(pillarGeo, pillarMat);
  pL.position.set(-span / 2, height / 2, 0);
  const pR = pL.clone();
  pR.position.x = span / 2;
  gate.add(pL, pR);

  // 상단 배너
  const bannerGeo = new THREE.BoxGeometry(span + 1.2, isFinish ? 2.6 : 1.9, 0.65);
  const sideMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
  const frontMat = new THREE.MeshBasicMaterial({ map: bannerTex });
  const banner = new THREE.Mesh(bannerGeo, [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
  banner.position.set(0, height - 0.4, 0);
  gate.add(banner);

  // 발광 라이트 바
  const lightMat = new THREE.MeshBasicMaterial({ color: lightColor });
  const lightBar = new THREE.Mesh(new THREE.BoxGeometry(span, 0.25, 0.75), lightMat);
  lightBar.position.set(0, height - (isFinish ? 1.85 : 1.45), 0);
  gate.add(lightBar);

  // 노면 라인 (피니시 라인은 체크무늬)
  if (isFinish) {
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(roadWidth, 4.2),
      new THREE.MeshBasicMaterial({ map: checkeredTexture })
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 0.05, 0);
    gate.add(strip);

    // 멀리서도 보이는 목적지 빛기둥 (Beacon)
    const beaconGeo = new THREE.CylinderGeometry(1.1, 2.2, 130, 16, 1, true);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, 65, 0);
    gate.add(beacon);
    finishBeacon = beacon;
  }

  worldGroup.add(gate);
  return { gate, lightMat };
}

function buildStartAndGates(routeObj) {
  // 출발 아치 (START)
  const startSample = sampleRouteAtS(10);
  const startTex = createBannerTexture('START', '목적지를 향해 출발!', '#0f172a', '#38bdf8');
  createArchGate(startSample, routeObj.roadWidth, startTex, 0x334155, 0x38bdf8, false);

  // 체크포인트 게이트들
  routeObj.checkpoints.forEach(cp => {
    const smp = sampleRouteAtS(cp.s);
    const cpTex = createBannerTexture(
      `CHECKPOINT ${cp.index}`,
      `+${routeObj.course.checkpointBonus}초 보너스`,
      '#0f172a',
      '#facc15'
    );
    const { lightMat } = createArchGate(smp, routeObj.roadWidth, cpTex, 0x475569, 0xfacc15, false);
    cp.lightMat = lightMat;
  });

  // 목적지 피니시 게이트 (FINISH)
  const finishSample = sampleRouteAtS(routeObj.totalLength - 8);
  const finishTex = createBannerTexture('🏁 FINISH 🏁', '목적지 도착!', '#020617', '#22c55e');
  createArchGate(finishSample, routeObj.roadWidth, finishTex, 0xe2e8f0, 0x22c55e, true);
}

// =========================================================
// 7. AI 트래픽 차량 관리 (스플라인 차선 주행)
// =========================================================
const TRAFFIC_COLORS = [0xf43f5e, 0xf59e0b, 0x8b5cf6, 0x10b981, 0xe2e8f0, 0xfb7185, 0x60a5fa];

function getLaneOffsets() {
  const lw = route.roadWidth / 4;
  return {
    forward: [lw * 0.5, lw * 1.5],     // 우측 2개 차선 (같은 방향)
    oncoming: [-lw * 0.5, -lw * 1.5]   // 좌측 2개 차선 (반대 방향)
  };
}

function placeTrafficOnRoute(carObj, s) {
  const lanes = getLaneOffsets();
  const isForward = Math.random() < 0.62;
  const list = isForward ? lanes.forward : lanes.oncoming;
  carObj.direction = isForward ? 1 : -1;
  carObj.laneOffset = list[Math.floor(Math.random() * list.length)];
  carObj.speed = isForward ? (16 + Math.random() * 11) : (18 + Math.random() * 10);
  carObj.s = Math.max(45, Math.min(route.totalLength - 45, s));
  syncTrafficMesh(carObj);
}

function syncTrafficMesh(carObj) {
  const smp = sampleRouteAtS(carObj.s);
  carObj.x = smp.pos.x + smp.right.x * carObj.laneOffset;
  carObj.y = smp.pos.y;
  carObj.z = smp.pos.z + smp.right.z * carObj.laneOffset;
  carObj.heading = carObj.direction === 1 ? smp.heading : normalizeAngle(smp.heading + Math.PI);

  carObj.mesh.position.set(carObj.x, carObj.y, carObj.z);
  carObj.mesh.rotation.order = 'YXZ';
  carObj.mesh.rotation.y = carObj.heading;
  carObj.mesh.rotation.x = carObj.direction === 1 ? smp.pitch : -smp.pitch;
}

function spawnInitialTraffic(count) {
  trafficCars = [];
  const usableLen = route.totalLength - 180;
  for (let i = 0; i < count; i++) {
    const color = TRAFFIC_COLORS[i % TRAFFIC_COLORS.length];
    const mesh = createCarMesh(color, false);
    worldGroup.add(mesh);

    const s = 110 + (usableLen / count) * i + (Math.random() * 35 - 17);
    const obj = { mesh, s, laneOffset: 2.25, speed: 20, direction: 1, x: 0, y: 0, z: 0, heading: 0 };
    placeTrafficOnRoute(obj, s);
    trafficCars.push(obj);
  }
}

// 완주 축하 컨페티 3D 파티클
function spawnFinishConfetti(originPos) {
  const count = 240;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const vels = [];
  const palette = [0x38bdf8, 0xfacc15, 0x22c55e, 0xf43f5e, 0xa855f7, 0xffffff];

  for (let i = 0; i < count; i++) {
    positions[i * 3]     = originPos.x + (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = originPos.y + 2 + Math.random() * 7;
    positions[i * 3 + 2] = originPos.z + (Math.random() - 0.5) * 14;

    const c = new THREE.Color(palette[i % palette.length]);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    vels.push({
      vx: (Math.random() - 0.5) * 10,
      vy: 6 + Math.random() * 10,
      vz: (Math.random() - 0.5) * 10
    });
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.65, vertexColors: true });
  const points = new THREE.Points(geo, mat);
  points.userData.vels = vels;
  worldGroup.add(points);
  confettiParticles = points;
}

// =========================================================
// 8. 게임 상태 및 입력 처리
// =========================================================
let currentState = STATE.TITLE;
let cameraModeIdx = 0;

const player = {
  x: 0, y: 0, z: 0,
  heading: 0,
  pitch: 0,
  speed: 0,
  steer: 0,
  lateralSlip: 0,
  s: 0,
  sampleIdx: 0,
  lateralOffset: 0,
  hp: 100,
  maxHp: 100,
  damageCooldown: 0,
  scrapeCooldown: 0,
  shakeTimer: 0,
  wrongWay: false,
  offroad: false,
  // 기록 통계
  timeLeft: 60,
  elapsed: 0,
  maxSpeedKmh: 0,
  speedSum: 0,
  speedTicks: 0,
  crashes: 0,
  victoryOrbit: 0,
  shopOrbit: 0
};

const input = { forward: false, backward: false, left: false, right: false, handbrake: false };

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.code === 'KeyW' || e.code === 'ArrowUp') input.forward = true;
  if (e.code === 'KeyS' || e.code === 'ArrowDown') input.backward = true;
  if (e.code === 'KeyA' || e.code === 'ArrowLeft') input.left = true;
  if (e.code === 'KeyD' || e.code === 'ArrowRight') input.right = true;
  if (e.code === 'Space') input.handbrake = true;

  if (e.code === 'KeyC') cycleCamera();
  if (e.code === 'KeyM') toggleMute();
  if (e.code === 'KeyP' && (currentState === STATE.PLAYING || currentState === STATE.PAUSED)) {
    setState(currentState === STATE.PLAYING ? STATE.PAUSED : STATE.PLAYING);
  }
  if (e.code === 'KeyR' && [STATE.PLAYING, STATE.PAUSED, STATE.GAME_OVER, STATE.FINISHED].includes(currentState)) {
    startCourse(activeCourseIndex);
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'KeyW' || e.code === 'ArrowUp') input.forward = false;
  if (e.code === 'KeyS' || e.code === 'ArrowDown') input.backward = false;
  if (e.code === 'KeyA' || e.code === 'ArrowLeft') input.left = false;
  if (e.code === 'KeyD' || e.code === 'ArrowRight') input.right = false;
  if (e.code === 'Space') input.handbrake = false;
});

// 모바일 터치 바인딩
function bindTouch(id, key) {
  const el = document.getElementById(id);
  if (!el) return;
  const on = (e) => { e.preventDefault(); input[key] = true; };
  const off = (e) => { e.preventDefault(); input[key] = false; };
  el.addEventListener('touchstart', on, { passive: false });
  el.addEventListener('touchend', off, { passive: false });
  el.addEventListener('touchcancel', off, { passive: false });
  el.addEventListener('mousedown', on);
  el.addEventListener('mouseup', off);
  el.addEventListener('mouseleave', off);
}
bindTouch('t-left', 'left');
bindTouch('t-right', 'right');
bindTouch('t-gas', 'forward');
bindTouch('t-brake', 'backward');

// =========================================================
// 9. UI 요소 & 모달 / 코스 선택 관리
// =========================================================
const ui = {
  timeLeft: document.getElementById('time-left'),
  elapsed: document.getElementById('elapsed-time'),
  hpText: document.getElementById('hp-text'),
  hpFill: document.getElementById('hp-fill'),
  courseName: document.getElementById('hud-course-name'),
  hudDriverLv: document.getElementById('hud-driver-lv'),
  remainingDist: document.getElementById('remaining-dist'),
  progressFill: document.getElementById('progress-fill'),
  progressPins: document.getElementById('progress-pins'),
  progressCar: document.getElementById('progress-car'),
  navArrow: document.getElementById('nav-arrow'),
  navText: document.getElementById('nav-text'),
  speed: document.getElementById('speed'),
  gear: document.getElementById('gear'),
  rpmFill: document.getElementById('rpm-fill'),
  camBtn: document.getElementById('cam-btn'),
  muteBtn: document.getElementById('mute-btn'),
  checkpointToast: document.getElementById('checkpoint-toast'),
  wrongWayWarn: document.getElementById('wrong-way-warn'),
  offroadWarn: document.getElementById('offroad-warn'),
  damageFlash: document.getElementById('damage-flash'),
  overlay: document.getElementById('overlay'),
  screenHeader: document.getElementById('screen-header'),
  modalBadge: document.getElementById('modal-badge'),
  modalTitle: document.getElementById('modal-title'),
  modalDesc: document.getElementById('modal-desc'),
  driverProfile: document.getElementById('driver-profile'),
  carShowcase: document.getElementById('car-showcase'),
  cssCarModel: document.getElementById('css-car-model'),
  showcaseCarTitle: document.getElementById('showcase-car-title'),
  showcaseCarSub: document.getElementById('showcase-car-sub'),
  showcaseEnvBadge: document.getElementById('showcase-env-badge'),
  homeSummary: document.getElementById('home-summary'),
  courseGrid: document.getElementById('course-grid'),
  lockHintMsg: document.getElementById('lock-hint-msg'),
  shopContainer: document.getElementById('shop-container'),
  resultBox: document.getElementById('result-box'),
  modalButtons: document.getElementById('modal-buttons'),
  minimap: document.getElementById('minimap')
};
const minimapCtx = ui.minimap.getContext('2d');
let toastTimer = null;

function cycleCamera() {
  cameraModeIdx = (cameraModeIdx + 1) % CAMERA_MODES.length;
  ui.camBtn.textContent = CAMERA_MODES[cameraModeIdx].label;
}
function toggleMute() {
  sound.muted = !sound.muted;
  ui.muteBtn.textContent = sound.muted ? '🔇' : '🔊';
}
ui.camBtn.addEventListener('click', cycleCamera);
ui.muteBtn.addEventListener('click', toggleMute);

function showCheckpointToast(msg) {
  ui.checkpointToast.textContent = msg;
  ui.checkpointToast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.checkpointToast.classList.remove('show'), 2200);
}

function triggerDamageFlash() {
  ui.damageFlash.style.opacity = '1';
  setTimeout(() => { ui.damageFlash.style.opacity = '0'; }, 160);
}

let activeShopTab = 'upgrade';
let shopNoticeText = '';

// CSS 자동차 디자인 프리뷰(#car-showcase) 동기화
function syncCssCarShowcase() {
  const paint = getEquippedPaintObj();
  const body = getEquippedBodyObj();
  const tuning = getDriverTuning();
  const curCourse = COURSES[activeCourseIndex] || COURSES[0];

  document.documentElement.style.setProperty('--car-paint', `var(--car-paint-${paint.id})`);
  if (ui.cssCarModel) {
    ui.cssCarModel.className = `css-car body-${body.id}`;
  }
  if (ui.showcaseCarTitle) {
    ui.showcaseCarTitle.textContent = body.name;
  }
  if (ui.showcaseCarSub) {
    ui.showcaseCarSub.textContent = `도색: ${paint.name} · 최고 ${tuning.topSpeedKmh} km/h · 내구도 ${tuning.maxHp} HP`;
  }
  if (ui.showcaseEnvBadge) {
    ui.showcaseEnvBadge.textContent = `환경: ${curCourse.name}`;
  }
}

function renderDriverProfile() {
  const info = getLevelInfo();
  const tuning = getDriverTuning();
  const unlockedCount = COURSES.filter(c => isCourseUnlocked(c)).length;

  ui.driverProfile.innerHTML = `
    <div class="driver-lv-wrap">
      <div class="driver-lv-badge">
        <small>LEVEL</small>
        <span>${info.level}</span>
      </div>
      <div>
        <div class="driver-rank-name">${info.title}</div>
        <div class="driver-perk">개방 ${unlockedCount}/${COURSES.length} · 🪙 ${profile.coins.toLocaleString()} C · 최고 ${tuning.topSpeedKmh} km/h</div>
      </div>
    </div>
    <div class="driver-xp-wrap">
      <div class="driver-xp-row">
        <span>다음 레벨까지 경험치</span>
        <span><strong>${info.inLevel}</strong> / ${info.needed} XP (누적 ${info.xp} XP)</span>
      </div>
      <div class="xp-track">
        <div class="xp-fill" style="width:${info.pct.toFixed(1)}%;"></div>
      </div>
    </div>
    <button class="reset-link-btn" id="btn-reset-progress" title="레벨, 코인, 업그레이드, 잠금해제 기록을 초기화합니다">진행 초기화</button>
  `;

  document.getElementById('btn-reset-progress').onclick = () => {
    if (confirm('드라이버 레벨, 코인, 상점 구매 내역 및 코스 잠금해제 기록을 모두 초기화할까요?')) {
      resetProgress();
    }
  };
}

function updateStartButtonLabel() {
  const btn = document.getElementById('btn-start-drive');
  if (!btn) return;
  const sel = COURSES[activeCourseIndex];
  btn.textContent = `▶ STAGE ${sel.stage} · ${sel.name} 주행 시작`;
}

function renderCourseCards() {
  if (!isCourseUnlocked(COURSES[activeCourseIndex])) {
    activeCourseIndex = 0;
  }

  ui.courseGrid.innerHTML = '';
  ui.lockHintMsg.textContent = '';

  COURSES.forEach((c, idx) => {
    const tempCurve = new THREE.CatmullRomCurve3(c.controlPoints.map(p => new THREE.Vector3(...p)));
    const km = (tempCurve.getLength() / 1000).toFixed(2);
    const unlocked = isCourseUnlocked(c);
    const best = getBestTime(c.id);
    const bestGrade = getBestGrade(c.id);
    const isFreshUnlock = unlocked && !profile.seenUnlocked.includes(c.id);

    const card = document.createElement('div');
    card.className = 'course-card'
      + (unlocked && idx === activeCourseIndex ? ' selected' : '')
      + (!unlocked ? ' locked' : '');

    const footerHtml = unlocked
      ? `<div class="course-best">
           <span>${best !== null ? '🏆 ' + formatTime(best) + ' (' + bestGrade + '등급)' : '도전 가능 · 미완주'}</span>
           <span class="course-xp-chip">+${c.baseXp} XP · 🪙${c.baseCoins}C</span>
         </div>`
      : `<div class="lock-banner">🔒 ${getCourseUnlockReason(c)}</div>`;

    card.innerHTML = `
      <div class="course-card-top">
        <span class="stage-pill">STAGE ${c.stage}</span>
        <span class="course-tag" style="background:${c.tagBg};color:${c.tagColor};">${c.tag}</span>
      </div>
      <div class="course-name">
        ${unlocked ? '' : '🔒 '}${c.name}
        ${isFreshUnlock ? '<span class="new-unlock-tag">NEW!</span>' : ''}
      </div>
      <div class="course-meta">거리 ${km} km · 체크포인트 ${c.checkpointFractions.length}개<br/>${c.desc}</div>
      ${footerHtml}
    `;

    card.addEventListener('click', () => {
      if (!unlocked) {
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        ui.lockHintMsg.textContent = `🔒 STAGE ${c.stage} (${c.name})은(는) ${getCourseUnlockReason(c)}됩니다.`;
        sound.playScrape();
        return;
      }
      if (!profile.seenUnlocked.includes(c.id)) {
        profile.seenUnlocked.push(c.id);
        saveProfile();
      }
      activeCourseIndex = idx;
      ui.lockHintMsg.textContent = '';
      renderCourseCards();
      updateStartButtonLabel();
      buildWorld(COURSES[activeCourseIndex]);
      resetPlayerToStart();
    });
    ui.courseGrid.appendChild(card);
  });
}

// ---------------------------------------------------------
// 화면 1: 메인 홈 로비
// ---------------------------------------------------------
function showHomeModal() {
  currentState = STATE.TITLE;
  ui.overlay.classList.remove('hidden', 'shop-mode');
  ui.screenHeader.style.display = 'none';
  ui.modalBadge.style.display = 'inline-block';
  ui.modalTitle.style.display = 'block';
  ui.modalDesc.style.display = 'block';
  ui.driverProfile.style.display = 'flex';
  ui.carShowcase.style.display = 'block';
  ui.homeSummary.style.display = 'grid';
  ui.courseGrid.style.display = 'none';
  ui.lockHintMsg.style.display = 'none';
  ui.shopContainer.style.display = 'none';
  ui.resultBox.style.display = 'none';

  ui.modalBadge.textContent = 'POINT-TO-POINT CAREER DRIVING';
  ui.modalTitle.textContent = 'DESTINATION DRIVE 3D';
  ui.modalDesc.textContent = '스테이지를 완주해 경험치와 코인을 획득하고, 상점에서 차량 속도·내구성·외형을 업그레이드해 다음 코스에 도전하세요!';

  if (!isCourseUnlocked(COURSES[activeCourseIndex])) activeCourseIndex = 0;
  const curCourse = COURSES[activeCourseIndex];
  const tuning = getDriverTuning();
  const paint = getEquippedPaintObj();
  const body = getEquippedBodyObj();

  renderDriverProfile();
  syncCssCarShowcase();
  ui.homeSummary.innerHTML = `
    <div class="summary-card">
      <span class="summary-label">보유 코인</span>
      <span class="summary-val" style="color:#fde047;">🪙 ${profile.coins.toLocaleString()} C</span>
      <span class="summary-sub">상점에서 업그레이드 및 외형 구매</span>
    </div>
    <div class="summary-card">
      <span class="summary-label">현재 차량 성능</span>
      <span class="summary-val">${tuning.topSpeedKmh} km/h · ${tuning.maxHp} HP</span>
      <span class="summary-sub">속도 Lv.${profile.upgrades.speed} · 내구성 Lv.${profile.upgrades.durability}</span>
    </div>
    <div class="summary-card">
      <span class="summary-label">장착 외형</span>
      <span class="summary-val" style="font-size:16px;">${body.name}</span>
      <span class="summary-sub">도색: ${paint.name}</span>
    </div>
  `;

  ui.modalButtons.innerHTML = `
    <button class="btn" id="btn-open-courses">🗺️ 코스 선택</button>
    <button class="btn btn-secondary" id="btn-open-shop" style="border-color:rgba(250,204,21,0.55);color:#fde047;">🏪 차량 상점</button>
    <button class="btn btn-secondary" id="btn-quick-start">▶ 바로 주행 (STAGE ${curCourse.stage})</button>
  `;
  document.getElementById('btn-open-courses').onclick = () => { sound.init(); showCourseSelectModal(); };
  document.getElementById('btn-open-shop').onclick = () => { sound.init(); showShopModal('upgrade'); };
  document.getElementById('btn-quick-start').onclick = () => { sound.init(); startCourse(activeCourseIndex); };
}

// ---------------------------------------------------------
// 화면 2: 코스 선택 전용 창
// ---------------------------------------------------------
function showCourseSelectModal() {
  currentState = STATE.COURSES;
  ui.overlay.classList.remove('hidden', 'shop-mode');
  ui.screenHeader.style.display = 'flex';
  ui.modalBadge.style.display = 'none';
  ui.modalTitle.style.display = 'block';
  ui.modalDesc.style.display = 'block';
  ui.driverProfile.style.display = 'flex';
  ui.carShowcase.style.display = 'none';
  ui.homeSummary.style.display = 'none';
  ui.courseGrid.style.display = 'grid';
  ui.lockHintMsg.style.display = 'block';
  ui.shopContainer.style.display = 'none';
  ui.resultBox.style.display = 'none';

  ui.screenHeader.innerHTML = `
    <div class="screen-nav-left">
      <button class="nav-chip-btn" id="btn-back-home">← 홈으로</button>
      <button class="nav-chip-btn" id="btn-goto-shop" style="border-color:rgba(250,204,21,0.5);color:#fde047;">🏪 차량 상점</button>
    </div>
    <div class="screen-nav-right">
      <span class="coin-pill">🪙 ${profile.coins.toLocaleString()} C</span>
    </div>
  `;
  document.getElementById('btn-back-home').onclick = () => showHomeModal();
  document.getElementById('btn-goto-shop').onclick = () => showShopModal('upgrade');

  ui.modalTitle.textContent = '🗺️ 코스 선택';
  ui.modalDesc.textContent = '스테이지를 완주해 레벨업하면 다음 코스가 단계별로 잠금 해제됩니다. 코스를 선택하고 출발하세요!';

  renderDriverProfile();
  renderCourseCards();

  ui.modalButtons.innerHTML = `<button class="btn" id="btn-start-drive"></button>`;
  updateStartButtonLabel();
  document.getElementById('btn-start-drive').onclick = () => {
    sound.init();
    startCourse(activeCourseIndex);
  };
}

// ---------------------------------------------------------
// 화면 3: 차량 상점 & 커스터마이징 전용 창 (실시간 3D 프리뷰)
// ---------------------------------------------------------
function renderShopContent() {
  syncCssCarShowcase();
  const tuning = getDriverTuning();
  const spdLv = profile.upgrades.speed;
  const durLv = profile.upgrades.durability;
  const spdMax = UPGRADE_SPECS.speed.maxLevel;
  const durMax = UPGRADE_SPECS.durability.maxLevel;
  const spdCost = spdLv < spdMax ? UPGRADE_SPECS.speed.costs[spdLv] : null;
  const durCost = durLv < durMax ? UPGRADE_SPECS.durability.costs[durLv] : null;

  // 상단 헤더 코인 갱신
  ui.screenHeader.innerHTML = `
    <div class="screen-nav-left">
      <button class="nav-chip-btn" id="shop-back-home">← 홈으로</button>
      <button class="nav-chip-btn" id="shop-goto-courses">🗺️ 코스 선택</button>
    </div>
    <div class="screen-nav-right">
      <span class="coin-pill">🪙 ${profile.coins.toLocaleString()} C</span>
    </div>
  `;
  document.getElementById('shop-back-home').onclick = () => showHomeModal();
  document.getElementById('shop-goto-courses').onclick = () => showCourseSelectModal();

  const nextTopKmh = spdLv < spdMax
    ? Math.round(PHYSICS.maxSpeed * (tuning.speedMult + UPGRADE_SPECS.speed.speedBonusPerLv) * 3.6)
    : tuning.topSpeedKmh;
  const nextMaxHp = durLv < durMax
    ? UPGRADE_SPECS.durability.maxHpByLv[durLv + 1]
    : tuning.maxHp;

  const makePips = (lv, max, cls = '') =>
    Array.from({ length: max }, (_, i) => `<div class="pip ${i < lv ? 'filled ' + cls : ''}"></div>`).join('');

  let bodyHtml = '';
  if (activeShopTab === 'upgrade') {
    bodyHtml = `
      <div class="upgrade-grid">
        <div class="upgrade-card">
          <div class="upgrade-head">
            <span class="upgrade-title">⚡ 엔진 & 속도 튜닝</span>
            <span class="upgrade-lv">Lv.${spdLv} / ${spdMax}</span>
          </div>
          <div class="upgrade-desc">엔진 출력과 최고속도(+5%), 가속력(+6%)을 영구적으로 강화합니다.</div>
          <div class="pip-row">${makePips(spdLv, spdMax)}</div>
          <div class="upgrade-stat-preview">
            최고속도: ${tuning.topSpeedKmh} km/h ${spdLv < spdMax ? '→ <strong style="color:#38bdf8;">' + nextTopKmh + ' km/h</strong>' : '(MAX)'}
          </div>
          <button class="shop-buy-btn" id="btn-buy-speed" ${spdCost === null || profile.coins < spdCost ? 'disabled' : ''}>
            ${spdCost === null ? '✓ 최대 레벨 달성 (MAX)' : `🪙 ${spdCost} C 로 업그레이드`}
          </button>
        </div>

        <div class="upgrade-card">
          <div class="upgrade-head">
            <span class="upgrade-title">🛡️ 차체 & 내구성 강화</span>
            <span class="upgrade-lv" style="color:#4ade80;background:rgba(34,197,94,0.16);">Lv.${durLv} / ${durMax}</span>
          </div>
          <div class="upgrade-desc">최대 차량 내구도(HP)를 늘리고 충돌 시 받는 피해를 레벨당 6% 줄입니다.</div>
          <div class="pip-row">${makePips(durLv, durMax, 'dur')}</div>
          <div class="upgrade-stat-preview">
            최대 내구도: ${tuning.maxHp} HP ${durLv < durMax ? '→ <strong style="color:#4ade80;">' + nextMaxHp + ' HP</strong>' : '(MAX)'}
          </div>
          <button class="shop-buy-btn" id="btn-buy-dur" ${durCost === null || profile.coins < durCost ? 'disabled' : ''}>
            ${durCost === null ? '✓ 최대 레벨 달성 (MAX)' : `🪙 ${durCost} C 로 업그레이드`}
          </button>
        </div>
      </div>
    `;
  } else {
    const paintCards = CAR_PAINTS.map(p => {
      const owned = profile.ownedPaints.includes(p.id);
      const active = profile.equippedPaint === p.id;
      return `
        <div class="paint-card ${active ? 'active' : ''}" data-paint="${p.id}">
          <div class="paint-swatch" style="background:${p.css};"></div>
          <div class="paint-name">${p.name}</div>
          <div class="paint-price ${owned ? 'owned' : ''}">
            ${active ? '✓ 장착중' : owned ? '보유 (적용)' : '🪙 ' + p.price + ' C'}
          </div>
        </div>
      `;
    }).join('');

    const bodyCards = CAR_BODIES.map(b => {
      const owned = profile.ownedBodies.includes(b.id);
      const active = profile.equippedBody === b.id;
      let btnCls = 'shop-buy-btn';
      let btnTxt = `🪙 ${b.price} C 구매`;
      let disabled = !owned && profile.coins < b.price;
      if (active) { btnCls += ' equipped'; btnTxt = '✓ 현재 장착중'; disabled = true; }
      else if (owned) { btnCls += ' equip-ready'; btnTxt = '외형 장착하기'; disabled = false; }

      return `
        <div class="body-card ${active ? 'active' : ''}">
          <div class="body-top">
            <span class="body-name">${b.name}</span>
          </div>
          <div class="body-desc">${b.desc}</div>
          <button class="${btnCls}" data-body="${b.id}" ${disabled ? 'disabled' : ''}>${btnTxt}</button>
        </div>
      `;
    }).join('');

    bodyHtml = `
      <div class="shop-section-title">차체 도색 컬러 (클릭 시 3D 차량에 즉시 반영)</div>
      <div class="paint-grid">${paintCards}</div>
      <div class="shop-section-title">외형 바디 킷 & 에어로 스타일</div>
      <div class="body-grid">${bodyCards}</div>
    `;
  }

  ui.shopContainer.innerHTML = `
    <div class="shop-tabs">
      <button class="shop-tab ${activeShopTab === 'upgrade' ? 'active' : ''}" id="tab-upgrade">⚡ 속도 · 내구성 업그레이드</button>
      <button class="shop-tab ${activeShopTab === 'exterior' ? 'active' : ''}" id="tab-exterior">🎨 외형 · 도색 커스터마이징</button>
    </div>
    ${bodyHtml}
    <div class="shop-msg" id="shop-msg">${shopNoticeText}</div>
  `;

  document.getElementById('tab-upgrade').onclick = () => { activeShopTab = 'upgrade'; shopNoticeText = ''; renderShopContent(); };
  document.getElementById('tab-exterior').onclick = () => { activeShopTab = 'exterior'; shopNoticeText = ''; renderShopContent(); };

  if (activeShopTab === 'upgrade') {
    const btnSpd = document.getElementById('btn-buy-speed');
    if (btnSpd) {
      btnSpd.onclick = () => {
        if (spdCost !== null && profile.coins >= spdCost) {
          profile.coins -= spdCost;
          profile.upgrades.speed++;
          saveProfile();
          sound.playBuy();
          shopNoticeText = `⚡ 엔진 & 속도 Lv.${profile.upgrades.speed} 업그레이드 완료!`;
          renderShopContent();
        }
      };
    }
    const btnDur = document.getElementById('btn-buy-dur');
    if (btnDur) {
      btnDur.onclick = () => {
        if (durCost !== null && profile.coins >= durCost) {
          profile.coins -= durCost;
          profile.upgrades.durability++;
          saveProfile();
          sound.playBuy();
          shopNoticeText = `🛡️ 차체 내구성 Lv.${profile.upgrades.durability} 강화 완료!`;
          renderShopContent();
        }
      };
    }
  } else {
    ui.shopContainer.querySelectorAll('[data-paint]').forEach(el => {
      el.onclick = () => {
        const paint = CAR_PAINTS.find(p => p.id === el.dataset.paint);
        if (!paint) return;
        const owned = profile.ownedPaints.includes(paint.id);
        if (!owned) {
          if (profile.coins < paint.price) {
            shopNoticeText = `🪙 코인이 부족합니다! (필요: ${paint.price} C / 보유: ${profile.coins} C)`;
            sound.playScrape();
            renderShopContent();
            return;
          }
          profile.coins -= paint.price;
          profile.ownedPaints.push(paint.id);
          sound.playBuy();
          shopNoticeText = `🎨 '${paint.name}' 도색을 구매하고 적용했습니다!`;
        } else {
          shopNoticeText = `🎨 '${paint.name}' 도색으로 변경했습니다.`;
        }
        profile.equippedPaint = paint.id;
        saveProfile();
        rebuildPlayerCarMesh();
        renderShopContent();
      };
    });

    ui.shopContainer.querySelectorAll('[data-body]').forEach(el => {
      el.onclick = () => {
        const body = CAR_BODIES.find(b => b.id === el.dataset.body);
        if (!body) return;
        const owned = profile.ownedBodies.includes(body.id);
        if (!owned) {
          if (profile.coins < body.price) {
            shopNoticeText = `🪙 코인이 부족합니다! (필요: ${body.price} C)`;
            sound.playScrape();
            renderShopContent();
            return;
          }
          profile.coins -= body.price;
          profile.ownedBodies.push(body.id);
          sound.playBuy();
          shopNoticeText = `🚗 '${body.name}' 외형을 구매하고 장착했습니다!`;
        } else {
          shopNoticeText = `🚗 '${body.name}' 외형으로 변경했습니다.`;
        }
        profile.equippedBody = body.id;
        saveProfile();
        rebuildPlayerCarMesh();
        renderShopContent();
      };
    });
  }
}

function showShopModal(tab = 'upgrade') {
  currentState = STATE.SHOP;
  activeShopTab = tab;
  shopNoticeText = '';
  player.shopOrbit = 0.55;
  resetPlayerToStart();

  ui.overlay.classList.remove('hidden');
  ui.overlay.classList.add('shop-mode');
  ui.screenHeader.style.display = 'flex';
  ui.modalBadge.style.display = 'none';
  ui.modalTitle.style.display = 'none';
  ui.modalDesc.style.display = 'none';
  ui.driverProfile.style.display = 'none';
  ui.carShowcase.style.display = 'block';
  ui.homeSummary.style.display = 'none';
  ui.courseGrid.style.display = 'none';
  ui.lockHintMsg.style.display = 'none';
  ui.shopContainer.style.display = 'flex';
  ui.resultBox.style.display = 'none';
  ui.modalButtons.innerHTML = '';

  renderShopContent();
}

function rebuildProgressPins() {
  ui.progressPins.innerHTML = '';
  route.checkpoints.forEach(cp => {
    const pin = document.createElement('div');
    pin.className = 'progress-pin';
    pin.style.left = `${(cp.frac * 100).toFixed(1)}%`;
    cp.pinEl = pin;
    ui.progressPins.appendChild(pin);
  });
}

function buildXpRewardHtml(xpRes) {
  const unlockHtml = xpRes.newlyUnlocked.map(c =>
    `<div class="unlock-banner">🔓 NEW COURSE UNLOCKED! STAGE ${c.stage} · ${c.name} 해금!</div>`
  ).join('');
  const lvUpHtml = xpRes.leveledUp
    ? `<div class="levelup-banner">⭐ LEVEL UP! Lv.${xpRes.prevLevel} → Lv.${xpRes.newInfo.level} (${xpRes.newInfo.title}) · 최고속도 ${getDriverTuning().topSpeedKmh} km/h</div>`
    : '';
  return `
    ${lvUpHtml}
    ${unlockHtml}
    <div class="xp-reward-panel">
      <div class="xp-reward-top">
        <span class="coin-reward-pill">🪙 +${xpRes.gainedCoins} C 획득 (보유 ${profile.coins.toLocaleString()} C)</span>
        <span class="xp-breakdown">${xpRes.coinBreakdown}</span>
      </div>
      <div class="xp-reward-top">
        <span class="xp-gain-total">+${xpRes.gainedXp} XP 획득!</span>
        <span class="xp-breakdown">${xpRes.breakdown}</span>
      </div>
      <div class="driver-xp-row">
        <span>Lv.${xpRes.newInfo.level} ${xpRes.newInfo.title}</span>
        <span>${xpRes.newInfo.inLevel} / ${xpRes.newInfo.needed} XP</span>
      </div>
      <div class="xp-track">
        <div class="xp-fill" id="result-xp-fill" style="width:0%;"></div>
      </div>
    </div>
  `;
}

function animateResultXpBar(targetPct) {
  requestAnimationFrame(() => {
    const el = document.getElementById('result-xp-fill');
    if (el) el.style.width = `${targetPct.toFixed(1)}%`;
  });
}

function setState(next, reason = '') {
  currentState = next;
  ui.overlay.classList.remove('shop-mode');
  if (next === STATE.PLAYING) {
    ui.overlay.classList.add('hidden');
    return;
  }

  ui.overlay.classList.remove('hidden');
  ui.screenHeader.style.display = 'none';
  ui.modalBadge.style.display = 'inline-block';
  ui.modalTitle.style.display = 'block';
  ui.modalDesc.style.display = 'block';
  ui.driverProfile.style.display = 'none';
  ui.carShowcase.style.display = 'none';
  ui.homeSummary.style.display = 'none';
  ui.courseGrid.style.display = 'none';
  ui.lockHintMsg.style.display = 'none';
  ui.shopContainer.style.display = 'none';

  if (next === STATE.PAUSED) {
    ui.modalBadge.textContent = 'PAUSED';
    ui.modalTitle.textContent = '일시정지';
    ui.modalDesc.textContent = 'P 키를 누르거나 아래 버튼을 눌러 주행을 계속하세요.';
    ui.resultBox.style.display = 'none';
    ui.modalButtons.innerHTML = `
      <button class="btn" id="btn-resume">계속 주행</button>
      <button class="btn btn-secondary" id="btn-restart">처음부터 다시</button>
      <button class="btn btn-secondary" id="btn-courses">🗺️ 코스 선택</button>
      <button class="btn btn-secondary" id="btn-shop">🏪 상점</button>
    `;
    document.getElementById('btn-resume').onclick = () => setState(STATE.PLAYING);
    document.getElementById('btn-restart').onclick = () => startCourse(activeCourseIndex);
    document.getElementById('btn-courses').onclick = () => showCourseSelectModal();
    document.getElementById('btn-shop').onclick = () => showShopModal('upgrade');
  } else if (next === STATE.GAME_OVER) {
    const progress = Math.max(0, Math.min(0.99, player.s / route.totalLength));
    const pct = Math.min(99, Math.floor(progress * 100));
    const remKm = Math.max(0, (route.totalLength - player.s) / 1000).toFixed(2);
    const xpRes = grantCourseResult(route.course, false, { progress });
    if (xpRes.leveledUp) sound.playLevelUp();

    ui.modalBadge.textContent = 'DRIVE FAILED';
    ui.modalTitle.textContent = reason === 'time' ? '제한 시간 초과!' : '차량 파손!';
    ui.modalDesc.textContent = reason === 'time'
      ? '목적지에 도착하기 전에 시간이 모두 소진되었습니다. 상점에서 속도를 업그레이드해 보세요!'
      : '연속 충돌로 차량 내구도가 바닥났습니다. 상점에서 내구성을 강화해 보세요!';

    ui.resultBox.style.display = 'flex';
    ui.resultBox.innerHTML = `
      <div class="stats-grid">
        <div class="result-stat"><div class="result-stat-label">코스 진행률</div><div class="result-stat-val">${pct}%</div></div>
        <div class="result-stat"><div class="result-stat-label">남은 거리</div><div class="result-stat-val">${remKm} km</div></div>
        <div class="result-stat"><div class="result-stat-label">주행 시간</div><div class="result-stat-val">${formatTime(player.elapsed)}</div></div>
        <div class="result-stat"><div class="result-stat-label">최고 속도</div><div class="result-stat-val">${Math.round(player.maxSpeedKmh)} km/h</div></div>
      </div>
      ${buildXpRewardHtml(xpRes)}
    `;
    animateResultXpBar(xpRes.newInfo.pct);

    ui.modalButtons.innerHTML = `
      <button class="btn" id="btn-retry">다시 도전 (R)</button>
      <button class="btn btn-secondary" id="btn-shop" style="border-color:rgba(250,204,21,0.55);color:#fde047;">🏪 상점 가기</button>
      <button class="btn btn-secondary" id="btn-courses">🗺️ 코스 선택</button>
    `;
    document.getElementById('btn-retry').onclick = () => startCourse(activeCourseIndex);
    document.getElementById('btn-shop').onclick = () => showShopModal('upgrade');
    document.getElementById('btn-courses').onclick = () => showCourseSelectModal();
  } else if (next === STATE.FINISHED) {
    const avgKmh = player.speedTicks > 0 ? Math.round(player.speedSum / player.speedTicks) : 0;
    const hpRatioPct = (player.hp / player.maxHp) * 100;
    // 등급 산정: 남은 시간 + 내구도 비율 + 무충돌 보너스
    const scoreVal = hpRatioPct * 0.6 + player.timeLeft * 1.4 - player.crashes * 8;
    let grade = 'C', gradeBg = 'linear-gradient(135deg, #64748b, #94a3b8)';
    if (scoreVal >= 86) { grade = 'S'; gradeBg = 'linear-gradient(135deg, #f59e0b, #fde047)'; }
    else if (scoreVal >= 66) { grade = 'A'; gradeBg = 'linear-gradient(135deg, #0ea5e9, #38bdf8)'; }
    else if (scoreVal >= 46) { grade = 'B'; gradeBg = 'linear-gradient(135deg, #10b981, #4ade80)'; }

    const xpRes = grantCourseResult(route.course, true, { elapsed: player.elapsed, grade });
    if (xpRes.leveledUp) {
      setTimeout(() => sound.playLevelUp(), 420);
    }

    ui.modalBadge.textContent = `STAGE ${route.course.stage} COMPLETE!`;
    ui.modalTitle.textContent = `🏁 ${route.course.name} 완주!`;
    ui.modalDesc.textContent = `목적지에 성공적으로 도착해 🪙 ${xpRes.gainedCoins} 코인을 획득했습니다!`;

    ui.resultBox.style.display = 'flex';
    ui.resultBox.innerHTML = `
      <div class="grade-circle" style="background:${gradeBg};">${grade}</div>
      ${xpRes.isNewBest ? '<div class="new-record-pill">🏆 NEW BEST RECORD!</div>' : ''}
      <div class="stats-grid">
        <div class="result-stat"><div class="result-stat-label">완주 시간</div><div class="result-stat-val">${formatTime(player.elapsed)}</div></div>
        <div class="result-stat"><div class="result-stat-label">평균 속도</div><div class="result-stat-val">${avgKmh} km/h</div></div>
        <div class="result-stat"><div class="result-stat-label">최고 속도</div><div class="result-stat-val">${Math.round(player.maxSpeedKmh)} km/h</div></div>
        <div class="result-stat"><div class="result-stat-label">남은 내구도</div><div class="result-stat-val">${Math.round(player.hp)}/${player.maxHp} (${player.crashes}충돌)</div></div>
      </div>
      ${buildXpRewardHtml(xpRes)}
    `;
    animateResultXpBar(xpRes.newInfo.pct);

    const nextIdx = activeCourseIndex + 1;
    const canPlayNext = nextIdx < COURSES.length && isCourseUnlocked(COURSES[nextIdx]);
    const nextLabel = canPlayNext
      ? `🔓 다음 스테이지 (STAGE ${COURSES[nextIdx].stage}) →`
      : '';
    ui.modalButtons.innerHTML = `
      ${canPlayNext ? `<button class="btn" id="btn-next-course">${nextLabel}</button>` : ''}
      <button class="btn btn-secondary" id="btn-shop" style="border-color:rgba(250,204,21,0.55);color:#fde047;">🏪 상점 이용하기</button>
      <button class="btn btn-secondary" id="btn-courses">🗺️ 코스 선택</button>
      <button class="btn btn-secondary" id="btn-replay">다시 주행 (R)</button>
    `;
    if (canPlayNext) {
      document.getElementById('btn-next-course').onclick = () => {
        activeCourseIndex = nextIdx;
        if (!profile.seenUnlocked.includes(COURSES[nextIdx].id)) {
          profile.seenUnlocked.push(COURSES[nextIdx].id);
          saveProfile();
        }
        startCourse(activeCourseIndex);
      };
    }
    document.getElementById('btn-shop').onclick = () => showShopModal('upgrade');
    document.getElementById('btn-courses').onclick = () => showCourseSelectModal();
    document.getElementById('btn-replay').onclick = () => startCourse(activeCourseIndex);
  }
}

function resetPlayerToStart() {
  const startSmp = sampleRouteAtS(22);
  const startLaneOffset = route.roadWidth * 0.14; // 우측 1차선 출발
  player.x = startSmp.pos.x + startSmp.right.x * startLaneOffset;
  player.y = startSmp.pos.y;
  player.z = startSmp.pos.z + startSmp.right.z * startLaneOffset;
  player.heading = startSmp.heading;
  player.pitch = startSmp.pitch;
  player.speed = 0;
  player.steer = 0;
  player.lateralSlip = 0;
  player.s = 22;
  player.sampleIdx = Math.floor(22 / route.ds);
  player.lateralOffset = startLaneOffset;
  const tuning = getDriverTuning();
  player.maxHp = tuning.maxHp;
  player.hp = tuning.maxHp;
  player.damageCooldown = 0;
  player.scrapeCooldown = 0;
  player.shakeTimer = 0;
  player.wrongWay = false;
  player.offroad = false;
  player.timeLeft = route.course.initialTime;
  player.elapsed = 0;
  player.maxSpeedKmh = 0;
  player.speedSum = 0;
  player.speedTicks = 0;
  player.crashes = 0;
  player.victoryOrbit = 0;

  playerCar.position.set(player.x, player.y, player.z);
  playerCar.rotation.order = 'YXZ';
  playerCar.rotation.set(player.pitch, player.heading, 0);

  // 카메라 즉시 스냅
  const backX = Math.sin(player.heading) * 9.5;
  const backZ = Math.cos(player.heading) * 9.5;
  camera.position.set(player.x + backX, player.y + 4.0, player.z + backZ);
  camera.lookAt(player.x - Math.sin(player.heading) * 16, player.y + 1.4, player.z - Math.cos(player.heading) * 16);

  ui.courseName.textContent = `STAGE ${route.course.stage} · ${route.course.name}`;
  ui.hudDriverLv.textContent = `Lv.${getLevelInfo().level}`;
  ui.wrongWayWarn.classList.remove('visible');
  ui.offroadWarn.classList.remove('visible');
  rebuildProgressPins();
  updateHUD();
}

function startCourse(index) {
  if (!isCourseUnlocked(COURSES[index])) {
    showCourseSelectModal();
    return;
  }
  activeCourseIndex = index;
  if (!profile.seenUnlocked.includes(COURSES[index].id)) {
    profile.seenUnlocked.push(COURSES[index].id);
    saveProfile();
  }
  rebuildPlayerCarMesh();
  buildWorld(COURSES[activeCourseIndex]);
  resetPlayerToStart();
  setState(STATE.PLAYING);
  showCheckpointToast(`🏁 STAGE ${route.course.stage} · ${route.course.name} 출발!`);
}

// =========================================================
// 10. 플레이어 위치 → 스플라인 투영 (진행도/노면 높이/이탈 판정)
// =========================================================
function projectPlayerOntoRoute() {
  const samples = route.samples;
  const n = samples.length;

  // 로컬 윈도우 탐색 (성능 최적화 + 역주행/후진 대응)
  let startI = Math.max(0, player.sampleIdx - 18);
  let endI = Math.min(n - 2, player.sampleIdx + 28);

  let bestDistSq = Infinity;
  let bestI = player.sampleIdx;
  let bestT = 0;

  const scanRange = (from, to) => {
    for (let i = from; i <= to; i++) {
      const a = samples[i].pos;
      const b = samples[i + 1].pos;
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const lenSq = abx * abx + abz * abz || 1;
      let t = ((player.x - a.x) * abx + (player.z - a.z) * abz) / lenSq;
      t = Math.max(0, Math.min(1, t));
      const px = a.x + abx * t;
      const pz = a.z + abz * t;
      const dx = player.x - px;
      const dz = player.z - pz;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestI = i;
        bestT = t;
      }
    }
  };

  scanRange(startI, endI);
  // 혹시 크게 벗어났다면 전체 스캔 폴백
  if (bestDistSq > 900) scanRange(0, n - 2);

  player.sampleIdx = bestI;
  const a = samples[bestI];
  const b = samples[bestI + 1];
  const roadPosX = a.pos.x + (b.pos.x - a.pos.x) * bestT;
  const roadPosY = a.pos.y + (b.pos.y - a.pos.y) * bestT;
  const roadPosZ = a.pos.z + (b.pos.z - a.pos.z) * bestT;
  const rightX = a.right.x + (b.right.x - a.right.x) * bestT;
  const rightZ = a.right.z + (b.right.z - a.right.z) * bestT;
  const rLen = Math.hypot(rightX, rightZ) || 1;
  const rx = rightX / rLen;
  const rz = rightZ / rLen;

  const tangX = a.tangent.x + (b.tangent.x - a.tangent.x) * bestT;
  const tangZ = a.tangent.z + (b.tangent.z - a.tangent.z) * bestT;
  const tLen = Math.hypot(tangX, tangZ) || 1;
  const tx = tangX / tLen;
  const tz = tangZ / tLen;

  const relX = player.x - roadPosX;
  const relZ = player.z - roadPosZ;
  const lateralOffset = relX * rx + relZ * rz;
  const s = (bestI + bestT) * route.ds;
  const pitch = a.pitch + (b.pitch - a.pitch) * bestT;
  const roadHeading = Math.atan2(-tx, -tz);

  return { roadPosX, roadPosY, roadPosZ, rx, rz, tx, tz, lateralOffset, s, pitch, roadHeading };
}

// =========================================================
// 11. 메인 물리/게임 업데이트 루프
// =========================================================
function update(dt) {
  // 빛기둥 회전 애니메이션
  if (finishBeacon) finishBeacon.rotation.y += dt * 0.8;

  // 완주 축하 모드: 카메라 궤도 & 컨페티 애니메이션
  if (currentState === STATE.FINISHED) {
    sound.updateEngine(0, false);
    player.victoryOrbit += dt * 0.55;
    const r = 11.5;
    camera.position.set(
      player.x + Math.sin(player.victoryOrbit) * r,
      player.y + 4.4,
      player.z + Math.cos(player.victoryOrbit) * r
    );
    camera.lookAt(player.x, player.y + 1.2, player.z);

    if (confettiParticles) {
      const posAttr = confettiParticles.geometry.attributes.position;
      const vels = confettiParticles.userData.vels;
      for (let i = 0; i < vels.length; i++) {
        vels[i].vy -= 9.5 * dt;
        posAttr.array[i * 3]     += vels[i].vx * dt;
        posAttr.array[i * 3 + 1] += vels[i].vy * dt;
        posAttr.array[i * 3 + 2] += vels[i].vz * dt;
        if (posAttr.array[i * 3 + 1] < player.y) {
          posAttr.array[i * 3 + 1] = player.y;
          vels[i].vy *= -0.3;
          vels[i].vx *= 0.8;
          vels[i].vz *= 0.8;
        }
      }
      posAttr.needsUpdate = true;
    }
    return;
  }

  // 상점 쇼케이스 모드: 플레이어 차량을 중심으로 카메라 천천히 공전
  if (currentState === STATE.SHOP) {
    sound.updateEngine(0, false);
    player.shopOrbit += dt * 0.42;
    const r = 7.4;
    camera.position.set(
      player.x + Math.sin(player.shopOrbit) * r,
      player.y + 2.35,
      player.z + Math.cos(player.shopOrbit) * r
    );
    camera.lookAt(player.x, player.y + 0.6, player.z);
    camera.fov += (52 - camera.fov) * Math.min(1, 5 * dt);
    camera.updateProjectionMatrix();
    return;
  }

  if (currentState !== STATE.PLAYING) {
    sound.updateEngine(0, false);
    document.documentElement.style.setProperty('--speed-lines-opacity', '0');
    return;
  }

  // 타이머 갱신
  player.elapsed += dt;
  player.timeLeft -= dt;
  if (player.timeLeft <= 0) {
    player.timeLeft = 0;
    updateHUD();
    setState(STATE.GAME_OVER, 'time');
    return;
  }

  if (player.damageCooldown > 0) player.damageCooldown -= dt;
  if (player.scrapeCooldown > 0) player.scrapeCooldown -= dt;
  if (player.shakeTimer > 0) player.shakeTimer -= dt;

  // 1) 가속 / 제동 / 언덕 경사 / 오프로드 저항 (드라이버 레벨 튜닝 보너스 반영)
  const tuning = getDriverTuning();
  const effectiveMaxSpeed = PHYSICS.maxSpeed * tuning.speedMult;
  const effectiveBaseAccel = PHYSICS.baseAccel * tuning.accelMult;
  const speedRatio = Math.min(1, Math.abs(player.speed) / effectiveMaxSpeed);
  const accelCurve = effectiveBaseAccel * (1.0 - speedRatio * 0.55);

  if (input.handbrake) {
    const hb = PHYSICS.handbrakeForce * dt;
    if (player.speed > 0) player.speed = Math.max(0, player.speed - hb);
    else if (player.speed < 0) player.speed = Math.min(0, player.speed + hb);
  } else if (input.forward) {
    if (player.speed < 0) player.speed += PHYSICS.brakeForce * dt;
    else player.speed += accelCurve * dt;
  } else if (input.backward) {
    if (player.speed > 0.5) player.speed -= PHYSICS.brakeForce * dt;
    else player.speed -= effectiveBaseAccel * 0.55 * dt;
  } else {
    const drag = (PHYSICS.rollingDrag + PHYSICS.aeroDrag * player.speed * Math.abs(player.speed)) * dt;
    if (player.speed > 0) player.speed = Math.max(0, player.speed - drag);
    else if (player.speed < 0) player.speed = Math.min(0, player.speed + drag);
  }

  // 언덕 중력 효과 (오르막 약간 감속, 내리막 약간 가속)
  player.speed -= Math.sin(player.pitch) * 5.2 * dt;

  // 갓길/오프로드 저항
  if (player.offroad && Math.abs(player.speed) > 12) {
    player.speed -= Math.sign(player.speed) * PHYSICS.offroadDrag * dt;
  }

  player.speed = Math.max(PHYSICS.maxReverse, Math.min(effectiveMaxSpeed, player.speed));

  // 브레이크등 발광
  playerCar.userData.tailMat.color.setHex(
    (input.backward && player.speed > 0.5) || input.handbrake ? 0xff2222 : 0x991b1b
  );

  // 2) 조향 (속도 감응형 + 핸드브레이크 코너링)
  const rawSteer = (input.left ? 1 : 0) - (input.right ? 1 : 0);
  const steerRate = rawSteer !== 0 ? PHYSICS.steerRise : PHYSICS.steerReturn;
  player.steer += (rawSteer - player.steer) * Math.min(1, steerRate * dt);

  const absSpd = Math.abs(player.speed);
  if (absSpd > 0.15) {
    const lowSpeedScale = Math.min(1, absSpd / 7.5);
    const highSpeedDamp = 1 / (1 + absSpd * 0.023);
    const hbBoost = input.handbrake && absSpd > 10 ? 1.38 : 1.0;
    const turnDir = player.speed >= 0 ? 1 : -1;
    const yawRate = player.steer * PHYSICS.baseTurnRate * lowSpeedScale * highSpeedDamp * hbBoost * turnDir;
    player.heading = normalizeAngle(player.heading + yawRate * dt);

    // 부드러운 드리프트/횡미끄럼 시각 & 물리감
    const targetSlip = input.handbrake ? player.steer * 0.28 : player.steer * 0.05;
    player.lateralSlip += (targetSlip - player.lateralSlip) * Math.min(1, 6 * dt);
  } else {
    player.lateralSlip *= 0.85;
  }

  // 3) 3D 월드 이동
  const moveHeading = player.heading - player.lateralSlip * 0.4;
  const fwdX = -Math.sin(moveHeading);
  const fwdZ = -Math.cos(moveHeading);
  player.x += fwdX * player.speed * dt;
  player.z += fwdZ * player.speed * dt;

  // 4) 스플라인 투영 & 가드레일 경계 판정
  const proj = projectPlayerOntoRoute();
  player.s = proj.s;
  player.lateralOffset = proj.lateralOffset;
  player.y = proj.roadPosY;

  const alignDot = (-Math.sin(player.heading) * proj.tx) + (-Math.cos(player.heading) * proj.tz);
  player.pitch = proj.pitch * alignDot;

  // 도로 갓길 & 가드레일 충돌 처리
  const railLimit = route.halfWidth + 0.9;
  player.offroad = Math.abs(player.lateralOffset) > route.halfWidth - 0.6;
  if (Math.abs(player.lateralOffset) > railLimit) {
    const side = Math.sign(player.lateralOffset);
    player.x = proj.roadPosX + proj.rx * railLimit * side;
    player.z = proj.roadPosZ + proj.rz * railLimit * side;
    player.lateralOffset = railLimit * side;
    player.speed *= 0.92;
    // 가드레일 방향으로 살짝 정렬해 끼임 방지
    const dh = normalizeAngle(proj.roadHeading - player.heading);
    if (Math.abs(dh) < Math.PI * 0.65) {
      player.heading = normalizeAngle(player.heading + dh * Math.min(1, 7 * dt));
    }
    if (player.scrapeCooldown <= 0 && absSpd > 8) {
      sound.playScrape();
      player.scrapeCooldown = 0.22;
    }
  }

  // 출발선 뒤로 나가지 않도록 제한
  if (player.s < 6) {
    const sClamp = sampleRouteAtS(6);
    player.x = sClamp.pos.x + sClamp.right.x * player.lateralOffset;
    player.z = sClamp.pos.z + sClamp.right.z * player.lateralOffset;
    if (player.speed < 0) player.speed = 0;
  }

  // 역주행 판정
  player.wrongWay = alignDot < -0.35 && player.speed > 4;

  // 5) 체크포인트 통과 판정
  route.checkpoints.forEach(cp => {
    if (!cp.passed && player.s >= cp.s) {
      cp.passed = true;
      player.timeLeft += route.course.checkpointBonus;
      if (cp.lightMat) cp.lightMat.color.setHex(0x22c55e);
      if (cp.pinEl) cp.pinEl.classList.add('passed');
      sound.playCheckpoint();
      showCheckpointToast(`CHECKPOINT ${cp.index} 통과!  +${route.course.checkpointBonus}초`);
    }
  });

  // 6) 목적지 완주 판정!
  if (player.s >= route.totalLength - 8) {
    sound.playFinish();
    spawnFinishConfetti(new THREE.Vector3(player.x, player.y, player.z));
    updateHUD();
    setState(STATE.FINISHED);
    return;
  }

  // 7) AI 트래픽 업데이트 & 원형 충돌 판정 (회전 커브 완벽 대응)
  const pFwdX = -Math.sin(player.heading);
  const pFwdZ = -Math.cos(player.heading);
  const pFrontX = player.x + pFwdX * 1.15, pFrontZ = player.z + pFwdZ * 1.15;
  const pRearX  = player.x - pFwdX * 1.15, pRearZ  = player.z - pFwdZ * 1.15;

  for (let i = 0; i < trafficCars.length; i++) {
    const tc = trafficCars[i];
    tc.s += tc.direction * tc.speed * dt;

    // 플레이어 뒤로 멀어지거나 코스 끝에 닿으면 플레이어 전방에 재배치
    const distAhead = tc.s - player.s;
    if (distAhead < -90 || tc.s < 25 || tc.s > route.totalLength - 35) {
      const respawnS = player.s + 150 + Math.random() * 190;
      if (respawnS < route.totalLength - 45) {
        placeTrafficOnRoute(tc, respawnS);
      } else {
        // 목적지 부근이면 뒤쪽으로 잠시 이동
        placeTrafficOnRoute(tc, Math.max(40, player.s - 120 - Math.random() * 100));
      }
    } else {
      syncTrafficMesh(tc);
    }

    // 바퀴 회전
    tc.mesh.userData.wheels.forEach(w => { w.rotation.x -= tc.speed * dt * 2.4; });

    // 빠른 거리 컷
    const cdx = tc.x - player.x;
    const cdz = tc.z - player.z;
    if (cdx * cdx + cdz * cdz < 28) {
      const tFwdX = -Math.sin(tc.heading);
      const tFwdZ = -Math.cos(tc.heading);
      const tPts = [
        [tc.x + tFwdX * 1.15, tc.z + tFwdZ * 1.15],
        [tc.x - tFwdX * 1.15, tc.z - tFwdZ * 1.15]
      ];
      const pPts = [[pFrontX, pFrontZ], [pRearX, pRearZ]];
      let hit = false;
      for (const [ax, az] of pPts) {
        for (const [bx, bz] of tPts) {
          const d2 = (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
          if (d2 < 3.65) { hit = true; break; } // 반경 ~0.95m 두 원의 합
        }
        if (hit) break;
      }

      if (hit) {
        // 튕겨냄 + 속도 감소
        const pushLen = Math.hypot(cdx, cdz) || 1;
        player.x -= (cdx / pushLen) * 1.1;
        player.z -= (cdz / pushLen) * 1.1;

        const relSpeed = Math.abs(player.speed - tc.speed * tc.direction);
        player.speed *= 0.42;
        player.shakeTimer = 0.32;

        if (player.damageCooldown <= 0) {
          const rawDmg = Math.max(10, Math.min(28, relSpeed * 0.45));
          const dmg = rawDmg * getDriverTuning().damageMult;
          player.hp = Math.max(0, player.hp - dmg);
          player.crashes++;
          player.damageCooldown = 0.9;
          sound.playCrash();
          triggerDamageFlash();

          if (player.hp <= 0) {
            updateHUD();
            setState(STATE.GAME_OVER, 'wrecked');
            return;
          }
        }
      }
    }
  }

  // 8) 플레이어 차량 메쉬 갱신 (롤, 요, 앞바퀴 조향, 바퀴 회전)
  playerCar.position.set(player.x, player.y, player.z);
  playerCar.rotation.order = 'YXZ';
  playerCar.rotation.y = player.heading;
  playerCar.rotation.x = player.pitch;
  playerCar.rotation.z = player.steer * Math.min(1, absSpd / 30) * 0.055;

  playerCar.userData.frontPivots.forEach(p => { p.rotation.y = player.steer * 0.42; });
  playerCar.userData.wheels.forEach(w => { w.rotation.x -= player.speed * dt * 2.5; });

  // 태양 그림자 카메라 플레이어 추적
  dirLight.position.set(player.x + 35, player.y + 70, player.z + 35);
  dirLight.target.position.set(player.x, player.y, player.z);

  // 9) 카메라 추적 (3가지 시점)
  updateCamera(dt, speedRatio);

  // 10) 통계 & 엔진 사운드 & HUD
  const kmh = absSpd * 3.6;
  if (kmh > player.maxSpeedKmh) player.maxSpeedKmh = kmh;
  player.speedSum += kmh;
  player.speedTicks++;

  const gearInfo = computeGearAndRpm(player.speed);
  sound.updateEngine({
    speedRatio,
    rpmNorm: gearInfo.rpmNorm,
    gearNum: gearInfo.gearNum,
    throttle: input.forward || (input.backward && player.speed <= 0),
    handbrake: input.handbrake,
    offroad: player.offroad
  }, true);
  updateHUD();
}

function updateCamera(dt, speedRatio) {
  const mode = CAMERA_MODES[cameraModeIdx].id;
  const sinH = Math.sin(player.heading);
  const cosH = Math.cos(player.heading);

  let shakeX = 0, shakeY = 0;
  if (player.shakeTimer > 0) {
    const amp = player.shakeTimer * 0.85;
    shakeX = (Math.random() - 0.5) * amp;
    shakeY = (Math.random() - 0.5) * amp;
  }

  if (mode === 'hood') {
    // 1인칭 보닛/운전석 시점
    camera.position.set(
      player.x - sinH * 0.35 + shakeX * 0.4,
      player.y + 1.55 + shakeY * 0.4,
      player.z - cosH * 0.35
    );
    camera.lookAt(
      player.x - sinH * 42,
      player.y + 1.2 + Math.sin(player.pitch) * 42,
      player.z - cosH * 42
    );
    const targetFov = 68 + speedRatio * 14;
    camera.fov += (targetFov - camera.fov) * Math.min(1, 5 * dt);
  } else {
    const distBack = mode === 'far' ? 13.5 : 9.2;
    const heightUp = mode === 'far' ? 5.6 : 3.7;
    const desiredPos = new THREE.Vector3(
      player.x + sinH * distBack + shakeX,
      player.y + heightUp + shakeY,
      player.z + cosH * distBack
    );
    camera.position.lerp(desiredPos, Math.min(1, 8.5 * dt));

    const lookDist = 18;
    const steerLead = -player.steer * 2.2;
    camera.lookAt(
      player.x - sinH * lookDist + cosH * steerLead,
      player.y + 1.45 + Math.sin(player.pitch) * lookDist * 0.5,
      player.z - cosH * lookDist - sinH * steerLead
    );
    const targetFov = (mode === 'far' ? 60 : 63) + speedRatio * 17;
    camera.fov += (targetFov - camera.fov) * Math.min(1, 4.5 * dt);
  }
  camera.updateProjectionMatrix();
}

// =========================================================
// 12. HUD & 내비게이션 & 2D 미니맵 렌더링
// =========================================================
function updateNavigationGuidance() {
  const remM = Math.max(0, route.totalLength - player.s);
  if (remM < 260) {
    ui.navArrow.textContent = '🏁';
    ui.navText.textContent = `목적지 ${Math.round(remM)}m 전방!`;
    return;
  }

  // 전방 약 70m~140m 지점의 누적 커브 각도 확인
  const lookIdx = Math.min(route.samples.length - 1, player.sampleIdx + 18);
  const lookAhead = Math.min(route.samples.length - 1, lookIdx + 14);
  const turn = normalizeAngle(route.samples[lookAhead].heading - route.samples[lookIdx].heading);

  if (turn > 0.34) {
    ui.navArrow.textContent = '⬅️';
    ui.navText.textContent = '전방 좌측 급커브 · 감속 주의';
  } else if (turn > 0.14) {
    ui.navArrow.textContent = '↖️';
    ui.navText.textContent = '전방 좌회전 커브';
  } else if (turn < -0.34) {
    ui.navArrow.textContent = '➡️';
    ui.navText.textContent = '전방 우측 급커브 · 감속 주의';
  } else if (turn < -0.14) {
    ui.navArrow.textContent = '↗️';
    ui.navText.textContent = '전방 우회전 커브';
  } else {
    ui.navArrow.textContent = '⬆️';
    ui.navText.textContent = '직진 구간 · 가속하세요';
  }
}

function updateHUD() {
  // 시간
  ui.timeLeft.textContent = formatTime(player.timeLeft);
  ui.timeLeft.className = 'stat-value' + (player.timeLeft < 8 ? ' time-danger' : player.timeLeft < 15 ? ' time-warn' : '');
  ui.elapsed.textContent = formatTime(player.elapsed);

  // 내구도 (상점 강화 최대 HP 반영)
  const curHp = Math.max(0, Math.round(player.hp));
  const hpPct = Math.max(0, Math.min(100, Math.round((player.hp / (player.maxHp || 100)) * 100)));
  ui.hpText.textContent = `${curHp} / ${player.maxHp} HP`;
  ui.hpFill.style.width = `${hpPct}%`;
  ui.hpFill.style.background = hpPct > 55
    ? 'linear-gradient(90deg, #22c55e, #4ade80)'
    : hpPct > 28
      ? 'linear-gradient(90deg, #f59e0b, #facc15)'
      : 'linear-gradient(90deg, #dc2626, #f87171)';

  // 목적지 진행률 & 남은 거리
  const progress = Math.max(0, Math.min(1, player.s / route.totalLength));
  const remKm = Math.max(0, (route.totalLength - player.s) / 1000);
  ui.remainingDist.textContent = remKm >= 1 ? `${remKm.toFixed(2)} km` : `${Math.round(remKm * 1000)} m`;
  ui.progressFill.style.width = `${(progress * 100).toFixed(1)}%`;
  ui.progressCar.style.left = `${(progress * 100).toFixed(1)}%`;

  // 속도, 기어, RPM 및 CSS 고속 속도선 강도 갱신
  const kmh = Math.round(Math.abs(player.speed) * 3.6);
  ui.speed.textContent = kmh;
  const { gear, rpmNorm } = computeGearAndRpm(player.speed);
  ui.gear.textContent = gear;
  ui.rpmFill.style.width = `${(rpmNorm * 100).toFixed(0)}%`;
  const speedLinesAlpha = currentState === STATE.PLAYING ? Math.max(0, Math.min(0.85, (kmh - 135) / 115)) : 0;
  document.documentElement.style.setProperty('--speed-lines-opacity', speedLinesAlpha.toFixed(2));

  // 경고 표시
  ui.wrongWayWarn.classList.toggle('visible', player.wrongWay);
  ui.offroadWarn.classList.toggle('visible', player.offroad && !player.wrongWay);

  updateNavigationGuidance();
  drawMinimap();
}

function drawMinimap() {
  if (!route) return;
  const w = ui.minimap.width;
  const h = ui.minimap.height;
  const ctx = minimapCtx;
  ctx.clearRect(0, 0, w, h);

  const { minX, maxX, minZ, maxZ } = route.bounds;
  const pad = 16;
  const rawSpanX = maxX - minX;
  const rawSpanZ = maxZ - minZ;
  const scale = Math.min(
    (w - pad * 2) / Math.max(120, rawSpanX),
    (h - pad * 2) / Math.max(120, rawSpanZ)
  );
  const offX = (w - rawSpanX * scale) / 2;
  const offY = (h - rawSpanZ * scale) / 2;

  const toMap = (wx, wz) => [
    offX + (wx - minX) * scale,
    offY + (wz - minZ) * scale
  ];

  // 전체 코스 경로
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < route.samples.length; i += 3) {
    const [mx, my] = toMap(route.samples[i].pos.x, route.samples[i].pos.z);
    if (i === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();

  // 주행 완료 구간 (시안 하이라이트)
  ctx.beginPath();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  for (let i = 0; i <= player.sampleIdx; i += 3) {
    const [mx, my] = toMap(route.samples[i].pos.x, route.samples[i].pos.z);
    if (i === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();

  // 체크포인트 핀
  route.checkpoints.forEach(cp => {
    const smp = sampleRouteAtS(cp.s);
    const [cx, cy] = toMap(smp.pos.x, smp.pos.z);
    ctx.beginPath();
    ctx.fillStyle = cp.passed ? '#22c55e' : '#facc15';
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 목적지 마커
  const endPos = route.samples[route.samples.length - 1].pos;
  const [fx, fy] = toMap(endPos.x, endPos.z);
  ctx.beginPath();
  ctx.fillStyle = '#22c55e';
  ctx.arc(fx, fy, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 주변 트래픽 점
  ctx.fillStyle = 'rgba(248, 113, 113, 0.75)';
  for (let i = 0; i < trafficCars.length; i++) {
    const tc = trafficCars[i];
    if (Math.abs(tc.s - player.s) < 350) {
      const [tx, ty] = toMap(tc.x, tc.z);
      ctx.fillRect(tx - 1.5, ty - 1.5, 3, 3);
    }
  }

  // 플레이어 방향 화살표
  const [px, py] = toMap(player.x, player.z);
  ctx.save();
  ctx.translate(px, py);
  // 캔버스에서 위쪽(-Y)이 월드 -Z 방향이므로 회전은 -player.heading
  ctx.rotate(-player.heading);
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(5, 5);
  ctx.lineTo(0, 2.5);
  ctx.lineTo(-5, 5);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#0ea5e9';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

// =========================================================
// 13. 초기화 & 메인 렌더 루프
// =========================================================
buildWorld(COURSES[activeCourseIndex]);
resetPlayerToStart();
showHomeModal();

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
