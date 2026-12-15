/**
 * Detention storage screening — TR-55 Chapter 6 (Storage Volume for
 * Detention Basins). Estimates the storage required to reduce a developed
 * peak (qi) down to an allowable outflow (qo), here the pre-development peak.
 *
 *   Vs/Vr = C0 + C1*r + C2*r^2 + C3*r^3,   r = qo/qi
 *
 * This is a planning-level estimate of *required storage volume*, NOT a routed
 * pond design (no stage-storage-discharge, no outlet structure). It answers
 * "roughly how much structural control would it take to match pre-development?"
 */
window.TR55 = window.TR55 || {};
TR55.Detention = {};

/**
 * Required detention storage to bring qi down to qo.
 * @param {number} qiCfs   developed (scenario) peak discharge, cfs
 * @param {number} qoCfs   allowable outflow = pre-development peak, cfs
 * @param {number} vrCubicFeet  developed runoff volume, cubic feet
 * @param {string} stormType    'I' | 'IA' | 'II' | 'III'
 * @returns {Object} { needed, ratioQ, vsVr, storageCubicFeet, storageAcreFeet }
 */
/** Tree credit (cf) subtracted from detention storage for storm rp: none above CONFIG.treeCreditDetentionMaxYr. */
TR55.Detention.treeCreditFor = function (rp, treeCf) {
  var max = TR55.CONFIG.treeCreditDetentionMaxYr;
  return max > 0 && parseInt(rp, 10) > max ? 0 : (treeCf || 0);
};

/** Practice retention (cf) subtracted from detention storage for storm rp: none above CONFIG.practiceCreditDetentionMaxYr. */
TR55.Detention.practiceCreditFor = function (rp, cf) {
  var max = TR55.CONFIG.practiceCreditDetentionMaxYr;
  return max > 0 && parseInt(rp, 10) <= max ? (cf || 0) : 0;
};

TR55.Detention.requiredStorage = function (qiCfs, qoCfs, vrCubicFeet, stormType) {
  var none = {
    needed: false, ratioQ: null, vsVr: 0,
    storageCubicFeet: 0, storageAcreFeet: 0
  };

  // No control needed if the scenario already meets the target.
  if (!(qiCfs > 0) || !(qoCfs >= 0) || qoCfs >= qiCfs) return none;
  if (!(vrCubicFeet > 0)) return none;

  var c = TR55.CONFIG.detentionStorageCoeff[stormType] ||
          TR55.CONFIG.detentionStorageCoeff['II'];

  // r = qo/qi, valid roughly within [0, 0.9]; clamp to keep the fit well-behaved.
  var r = qoCfs / qiCfs;
  if (r < 0) r = 0;
  if (r > 0.9) r = 0.9;

  var vsVr = c.C0 + c.C1 * r + c.C2 * r * r + c.C3 * r * r * r;
  if (vsVr < 0) vsVr = 0;

  var storageCf = vsVr * vrCubicFeet;

  return {
    needed: storageCf > 0,
    ratioQ: r,
    vsVr: vsVr,
    storageCubicFeet: storageCf,
    storageAcreFeet: storageCf / 43560
  };
};
