<script>
import { isDecimal, isFunction, isNumber } from "@/utility";

/* eslint-disable no-empty-function */
export default {
  name: "EffectDisplay",
  props: {
    config: {
      type: Object,
      required: false,
      default: undefined
    },
    br: {
      type: Boolean,
      required: false
    },
    label: {
      type: String,
      default: "Currently",
      required: false
    },
    ignoreCapped: {
      type: Boolean,
      required: false,
      default: false
    },
  },
  data() {
    return {
      isVisible: false,
      effectValue: 0,
      // Number.MAX_VALUE doesn't really matter here, but we need it because
      // undefined values are not allowed for data properties
      cap: Number.MAX_VALUE,
      hasCap: false
    };
  },
  computed: {
    reachedCap() {
      return this.hasCap && this.reachedCapFunction();
    },
    labelDisplay() {
      if (this.config.noLabel) {
        return "";
      }
      return `${this.reachedCap && !this.ignoreCapped ? "Capped" : this.label}: `;
    },
    effectDisplay() {
      return this.formatEffect(this.reachedCap ? this.cap : this.effectValue);
    }
  },
  watch: {
    config: {
      immediate: true,
      handler(config) {
        EventHub.ui.offAll(this);
        if (this._initConfig(config)) {
          this.on$(GAME_EVENT.UPDATE, () => {
            if (this._defaultUpdateGate()) this._updateDynamic();
          });
        }
      }
    },
  },
  beforeCreate() {
    this.updateEffect = () => { };
    this.updateCap = () => { };
  },
  methods: {
    _updateDynamic() {
      this.updateEffect();
      this.updateCap();
    },
    _initConfig(config) {
      this.updateEffect = () => { };
      this.updateCap = () => { };
      this.hasCap = false;
      const effect = config?.effect;
      const formatEffect = config?.formatEffect;
      this.isVisible = effect !== undefined && formatEffect !== undefined;
      if (!this.isVisible) return false;
      this.formatEffect = formatEffect;

      if (isNumber(effect)) {
        this.effectValue = effect;
        return false;
      }

      if (isDecimal(effect)) {
        this.effectValue = Decimal.fromDecimal(effect);
        return false;
      }

      if (!isFunction(effect)) {
        throw new Error(`EffectDisplay config.effect has ` +
          ` unsupported type "${typeof effect}"`);
      }

      const value = effect();
      let dynamic = true;

      if (isNumber(value)) {
        this.effectValue = value;
        this.updateEffect = () => this.effectValue = effect();
      } else if (isDecimal(value)) {
        this.effectValue = Decimal.fromDecimal(value);
        this.updateEffect = () => this.effectValue.copyFrom(effect());
      } else {
        throw new Error(`EffectDisplay config.effect is a function which returns` +
          ` unsupported type "${typeof effect}"`);
      }

      let cap = config.cap;
      if (config.reachedCap !== undefined) {
        cap = () => this.effectValue;
        this.reachedCapFunction = config.reachedCap;
      }

      if (cap !== undefined) {
        if (config.reachedCap === undefined) {
          this.reachedCapFunction = isNumber(value)
            ? () => this.effectValue >= this.cap
            : () => this.effectValue.gte(this.cap);
        }

        if (isNumber(cap)) {
          this.cap = cap;
          this.hasCap = true;
        } else if (isDecimal(cap)) {
          this.cap = Decimal.fromDecimal(cap);
          this.hasCap = true;
        } else if (isFunction(cap)) {
          this.updateCap = () => {
            this.cap = cap();
            this.hasCap = this.cap !== undefined;
          };
          this.updateCap();
        } else {
          throw new Error(`EffectDisplay config.cap is a function which returns` +
            ` unsupported type "${typeof effect}"`);
        }
      }
      return dynamic;
    }
  }
};
</script>

<template>
  <span v-if="isVisible && effectDisplay !== undefined">
    <br v-if="br">
    {{ labelDisplay }}{{ effectDisplay }}
  </span>
</template>
