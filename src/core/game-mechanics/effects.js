export const Effects = {
  /**
   * @param effectSources
   * @return {Number}
   */
  sum() {
    let result = 0;
    for (let i = 0; i < arguments.length; i++) {
      const src = arguments[i];
      if (src !== null && src !== undefined && src.canBeApplied) result += src.effectValue;
    }
    return result;
  },
  /**
   * @param effectSources
   * @return {Number}
   */
  product() {
    let result = 1;
    for (let i = 0; i < arguments.length; i++) {
      const src = arguments[i];
      if (src !== null && src !== undefined && src.canBeApplied) result *= src.effectValue;
    }
    return result;
  },
  /**
   * @param {Number} defaultValue
   * @param effectSources
   * @return {Number}
   */
  last(defaultValue, ...effectSources) {
    let result = defaultValue;
    let foundLast = false;
    const reversedSources = effectSources
      .filter(s => s !== null && s !== undefined)
      .reverse();
    const reducer = v => {
      result = v;
      foundLast = true;
    };
    for (const effectSource of reversedSources) {
      effectSource.applyEffect(reducer);
      if (foundLast) break;
    }
    return result;
  },
  /**
   * @param {Number} defaultValue
   * @param effectSources
   * @return {Number}
   */
  max(defaultValue) {
    let result = defaultValue;
    for (let i = 1; i < arguments.length; i++) {
      const src = arguments[i];
      if (src !== null && src !== undefined && src.canBeApplied) {
        const v = src.effectValue;
        if (v > result) result = v;
      }
    }
    return result;
  },
  /**
   * @param {Number} defaultValue
   * @param effectSources
   * @return {Number}
   */
  min(defaultValue) {
    let result = defaultValue;
    for (let i = 1; i < arguments.length; i++) {
      const src = arguments[i];
      if (src !== null && src !== undefined && src.canBeApplied) {
        const v = src.effectValue;
        if (v < result) result = v;
      }
    }
    return result;
  },
  decimalProduct(...effectSources) {
    let num = 1;
    let dec = null;
    for (let i = 0; i < effectSources.length; i++) {
      const src = effectSources[i];
      if (src !== null && src !== undefined && src.canBeApplied) {
        const v = src.effectValue;
        if (typeof v === "number") {
          num *= v;
        } else {
          dec = dec === null ? new Decimal(v) : dec.times(v);
        }
      }
    }
    return dec === null ? num : (num === 1 ? dec : dec.times(num));
  },
  mulFactor(acc, val) {
    if (val === 1) return acc;
    if (typeof acc === "number" && typeof val === "number") return acc * val;
    return Decimal.times(acc, val);
  },
  applyPow(mult, exp) {
    if (typeof exp === "number") return exp === 1 ? mult : mult.pow(exp);
    return exp.eq(1) ? mult : mult.pow(exp);
  }
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.plusEffectOf = function(effectSource) {
  if (effectSource && effectSource.canBeApplied) return this.plus(effectSource.effectValue);
  return this;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.plusEffectsOf = function() {
  // eslint-disable-next-line consistent-this
  let result = this;
  for (let i = 0; i < arguments.length; i++) {
    const src = arguments[i];
    if (src !== null && src !== undefined && src.canBeApplied) result = result.plus(src.effectValue);
  }
  return result;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.minusEffectOf = function(effectSource) {
  if (effectSource && effectSource.canBeApplied) return this.minus(effectSource.effectValue);
  return this;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.minusEffectsOf = function() {
  // eslint-disable-next-line consistent-this
  let result = this;
  for (let i = 0; i < arguments.length; i++) {
    const src = arguments[i];
    if (src !== null && src !== undefined && src.canBeApplied) result = result.minus(src.effectValue);
  }
  return result;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.timesEffectOf = function(effectSource) {
  if (effectSource && effectSource.canBeApplied) return this.times(effectSource.effectValue);
  return this;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.timesEffectsOf = function() {
  // eslint-disable-next-line consistent-this
  let result = this;
  for (let i = 0; i < arguments.length; i++) {
    const src = arguments[i];
    if (src !== null && src !== undefined && src.canBeApplied) result = result.times(src.effectValue);
  }
  return result;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.dividedByEffectOf = function(effectSource) {
  if (effectSource && effectSource.canBeApplied) return this.dividedBy(effectSource.effectValue);
  return this;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.dividedByEffectsOf = function() {
  // eslint-disable-next-line consistent-this
  let result = this;
  for (let i = 0; i < arguments.length; i++) {
    const src = arguments[i];
    if (src !== null && src !== undefined && src.canBeApplied) result = result.dividedBy(src.effectValue);
  }
  return result;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.powEffectOf = function(effectSource) {
  if (effectSource && effectSource.canBeApplied) return this.pow(effectSource.effectValue);
  return this;
};

/**
 * @returns {Decimal}
 */
Decimal.prototype.powEffectsOf = function() {
  // eslint-disable-next-line consistent-this
  let result = this;
  for (let i = 0; i < arguments.length; i++) {
    const src = arguments[i];
    if (src !== null && src !== undefined && src.canBeApplied) result = result.pow(src.effectValue);
  }
  return result;
};

function applyEffectsOf(effectSources, applyFn) {
  for (const effectSource of effectSources) {
    if (effectSource !== null && effectSource !== undefined) effectSource.applyEffect(applyFn);
  }
}
