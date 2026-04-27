const DEFAULT_SETTINGS = {
  pair: 'EUR/USD',
  biasTimeframe: '1h',
  setupTimeframe: '15min',
  triggerTimeframe: '5min',
  monitorTimeframe: '1min',
  activeSessions: [
    { start: '08:00', end: '11:00' },
    { start: '13:00', end: '16:30' },
  ],
  activeScanIntervalMin: 5,
  monitorEnabled: true,
  monitorStart: '16:30',
  monitorEnd: '22:00',
  monitorScanIntervalMin: 120,
  weekendScanning: false,
  biasEmaFast: 20,
  biasEmaSlow: 50,
  flatMarketFilter: true,
  minH1EmaSeparationPips: 4,
  biasSlopeLookback: 3,
  minBiasSlopePips: 1.0,
  valueEmaLength: 20,
  useVwap: true,
  atrLength: 14,
  h1StructureLookback: 3,
  m15ImpulseLookback: 8,
  m15ImpulseMinAtrMultiple: 0.65,
  m15PullbackMinRetracePct: 0.2,
  m15PullbackMaxRetracePct: 0.65,
  valueZoneTolerancePips: 4,
  triggerSweepLookback: 6,
  triggerCloseThroughZone: false,
  triggerBodyPctMin: 0.35,
  triggerWickPctMin: 0.15,
  entryBufferPips: 0.2,
  stopBufferPips: 0.2,
  stopAtrSanityMultiple: 0.8,
  ideaValidityMinutes: 15,
  cooldownMinutes: 30,
  maxIdeasPerSession: 2,
  blockRepeatDirectionPerSession: true,
  closedM15Only: true,
  closedM5Only: true,
  targetMode: 'single',
  singleRR: 2.0,
  tp1RR: 1.5,
  tp2RR: 2.5,
  buildingThresholdPct: 60,
};

function mergeSettings(stored = {}) {
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    activeSessions: Array.isArray(stored.activeSessions) && stored.activeSessions.length
      ? stored.activeSessions.map((s, idx) => ({
          start: s?.start || DEFAULT_SETTINGS.activeSessions[idx]?.start || '08:00',
          end: s?.end || DEFAULT_SETTINGS.activeSessions[idx]?.end || '11:00',
        }))
      : DEFAULT_SETTINGS.activeSessions,
  };
}

module.exports = {
  DEFAULT_SETTINGS,
  mergeSettings,
};
