class Lazy {
  constructor(getValue) {
    this._getValue = getValue;
    Lazy.registerLazy(this);
  }

  static get registrar() {
    if (Lazy._registrar === undefined) {
      Lazy._registrar = [];
    }
    return Lazy._registrar;
  }

  static get tickRegistrar() {
    if (Lazy._tickRegistrar === undefined) {
      Lazy._tickRegistrar = [];
    }
    return Lazy._tickRegistrar;
  }

  static registerLazy(object) {
    Lazy.registrar.push(object);
  }

  static invalidateAll() {
    for (const obj of Lazy.registrar) {
      obj.invalidate();
    }
  }

  static invalidateTick() {
    Lazy._tickCounter++;
    const list = Lazy._tickRegistrar;
    if (list === undefined) return;
    for (let i = 0; i < list.length; i++) {
      list[i].invalidate();
    }
  }

  get value() {
    if (this._value === undefined) {
      this._value = this._getValue();
    }
    return this._value;
  }

  invalidate() {
    this._value = undefined;
  }

  /**
   * @return {Lazy}
   */
  invalidateEveryTick() {
    Lazy.tickRegistrar.push(this);
    return this;
  }

  /**
   * @return {Lazy}
   */
  invalidateOn(...events) {
    for (const event of events) {
      EventHub.logic.on(event, () => this.invalidate());
    }
    return this;
  }
}
Lazy._tickCounter = 0;
window.Lazy = Lazy;

function highestInArray(array, isNum = false) {
  let i = 0;
  let highestVal = isNum ? 0 : new Decimal(0);
  while (array[i] !== undefined) {
    highestVal = isNum ? Math.max(highestVal, array[i]) : Decimal.max(highestVal, array[i]);
    i++;
  }
  return highestVal;
}

export const GameCache = {
  worstChallengeTime: new Lazy(() => highestInArray(player.challenge.normal.bestTimes)),

  bestRunIPPM: new Lazy(() =>
    player.records.recentInfinities
      .map(run => ratePerMinute(run[2], run[0]))
      .reduce(Decimal.maxReducer)
  ),

  bestRunCIPPM: new Lazy(() =>
    player.records.recentCelestialInfinities
      .map(run => ratePerMinute(run[2], run[1]))
      .reduce(Decimal.maxReducer)
  ),

  bestRunVSPM: new Lazy(() =>
    player.records.recentCondenses
      .map(run => ratePerMinute(run[2], run[1]))
      .reduce(Decimal.maxReducer)
  ),

  averageRealTimePerEternity: new Lazy(() => player.records.recentEternities
    .map(run => run[1])
    .reduce(Number.sumReducer) / (1000 * player.records.recentEternities.length)),

  tickSpeedMultDecrease: new Lazy(() => (SlabdrillUnlocks.breakInfinity.isUnlocked ? 25 :
    (Alpha.isRunning ? AlphaUnlocks.breakInfinity.effects.nerfB.effectOrDefault(10) : 10)) - Effects.sum(
    BreakInfinityUpgrade.tickspeedCostMult,
    EternityChallenge(11).reward) - (player.disablePostReality ? 0 : Effects.sum(
    AlphaUnlocks.breakInfinity.effects.buffA,
    AlphaUnlocks.breakUpgrades.effects.buffA,
    AlphaUnlocks.eternityChallenge11.effects.buff,
    AlphaUnlocks.ec11Bulk.effects.buff
  ))),

  dimensionMultDecrease: new Lazy(() => (SlabdrillUnlocks.breakInfinity.isUnlocked ? 25 :
    (Alpha.isRunning ? AlphaUnlocks.breakInfinity.effects.nerfB.effectOrDefault(10) : 10)) - Effects.sum(
    BreakInfinityUpgrade.dimCostMult,
    EternityChallenge(6).reward) - (player.disablePostReality ? 0 : Effects.sum(
    AlphaUnlocks.breakInfinity.effects.buffB,
    AlphaUnlocks.breakUpgrades.effects.buffB
  ))),

  celestialTickSpeedMultDecrease: new Lazy(() => 10 - Effects.sum(
    CelestialBreakInfinityUpgrade.celTickspeedCostMult
  ) - CelestialEternityUpgrade.celTickReduction.effectOrDefault(0) -
  CelestialEternityPlusUpgrade.megaCelTickspeedReduction.effectOrDefault(0)),

  celestialDimensionMultDecrease: new Lazy(() => 10 - Effects.sum(
    CelestialBreakInfinityUpgrade.celDimCostMult
  ) - CelestialEternityUpgrade.celDimReduction.effectOrDefault(0) -
  CelestialEternityPlusUpgrade.megaCelDimReduction.effectOrDefault(0)),

  divineDimensionMultDecrease: new Lazy(() => 10 - Effects.sum(
    DivinityUpgrade.divineL3U1
  )),

  timeStudies: new Lazy(() => NormalTimeStudyState.studies
    .map(s => player.timestudy.studies.includes(s.id))),

  currentStudyTree: new Lazy(() => new TimeStudyTree(TimeStudyTree.currentStudies)),

  endgameMasteries: new Lazy(() => EndgameMasteryState.masteries
    .map(s => player.endgameMasteries.masteries.includes(s.id))),

  currentMasteryTree: new Lazy(() => new EndgameMasteryTree(EndgameMasteryTree.currentMasteries)),

  achievementPeriod: new Lazy(() => TimeSpan.fromMinutes(new Decimal(30).sub(Effects.sum(
    Perk.achievementGroup1,
    Perk.achievementGroup2,
    Perk.achievementGroup3,
    Perk.achievementGroup4
  ))).totalMilliseconds.toNumber()),

  buyablePerks: new Lazy(() => Perks.all.filter(p => p.canBeBought)),

  // Cached because it needs to be checked upon any change to antimatter, but that's a hot path and we want to keep
  // unnecessary repetitive calculations and accessing to a minimum
  cheapestAntimatterAutobuyer: new Lazy(() => Autobuyer.antimatterDimension.zeroIndexed.concat(Autobuyer.tickspeed)
    .filter(ab => !(ab.isBought || ab.isUnlocked))
    .map(ab => ab.antimatterCost.toNumber())
    .min()
  ),

  // The effect is defined in antimatter_dimensions.js because that's where the non-cached
  // code originally lived.
  antimatterDimensionCommonMultiplier: new Lazy(() => antimatterDimensionCommonMultiplier()),

  // 0 will cause a crash if invoked; this way the tier can be used as an index
  antimatterDimensionFinalMultipliers: Array.range(0, 10)
    .map(tier => new Lazy(() => getDimensionFinalMultiplierUncached(tier))),

  infinityDimensionCommonMultiplier: new Lazy(() => infinityDimensionCommonMultiplier()),

  timeDimensionCommonMultiplier: new Lazy(() => timeDimensionCommonMultiplier()),

  celestialDimensionCommonMultiplier: new Lazy(() => celestialDimensionCommonMultiplier()),

  divineDimensionCommonMultiplier: new Lazy(() => divineDimensionCommonMultiplier()),

  glyphInventorySpace: new Lazy(() => Glyphs.freeInventorySpace),

  glyphEffects: new Lazy(() => orderedEffectList.mapToObject(k => k, k => getAdjustedGlyphEffectUncached(k))),

  staticGlyphWeights: new Lazy(() => staticGlyphWeights()),

  logTotalGlyphSacrifice: new Lazy(() => GlyphSacrificeHandler.logTotalSacrifice),

  totalIPMult: new Lazy(() => totalIPMult()),

  totalCIPMult: new Lazy(() => totalCIPMult()),

  challengeTimeSum: new Lazy(() => player.challenge.normal.bestTimes.reduce(Decimal.sumReducer)),

  infinityChallengeTimeSum: new Lazy(() => player.challenge.infinity.bestTimes.reduce(Decimal.sumReducer)),
};

EventHub.logic.on(GAME_EVENT.GLYPHS_CHANGED, () => {
  GameCache.glyphInventorySpace.invalidate();
  GameCache.glyphEffects.invalidate();
  GameCache.staticGlyphWeights.invalidate();
}, GameCache.glyphEffects);

GameCache.antimatterDimensionFinalMultipliers.invalidate = function() {
  for (const x of this) x.invalidate();
};
