const x = [2.0, 1.0, 0.5, 0.25, 0.125, 0.0625];
const y = [1/0.140, 1/0.220, 1/0.320, 1/0.430, 1/0.500, 1/0.550];

const N = x.length;
const sum_x = x.reduce((a, b) => a + b, 0);
const sum_y = y.reduce((a, b) => a + b, 0);
const mean_x = sum_x / N;
const mean_y = sum_y / N;

const sum_x2 = x.reduce((a, b) => a + b * b, 0);
const sum_y2 = y.reduce((a, b) => a + b * b, 0);
const sum_xy = x.reduce((a, b, i) => a + b * y[i], 0);

const m = (N * sum_xy - sum_x * sum_y) / (N * sum_x2 - sum_x * sum_x);
const c = mean_y - m * mean_x;

const ss_tot = y.reduce((a, b) => a + Math.pow(b - mean_y, 2), 0);
const ss_res = y.reduce((a, b, i) => a + Math.pow(b - (m * x[i] + c), 2), 0);
const r2 = 1 - (ss_res / ss_tot);

const Vmax = 1 / c;
const Km = m * Vmax;

console.log('N:', N);
console.log('sum_x:', sum_x.toFixed(4));
console.log('mean_x:', mean_x.toFixed(4));
console.log('sum_y:', sum_y.toFixed(4));
console.log('mean_y:', mean_y.toFixed(4));
console.log('sum_x2:', sum_x2.toFixed(4));
console.log('sum_xy:', sum_xy.toFixed(4));
console.log('m (slope):', m.toFixed(4));
console.log('c (intercept):', c.toFixed(4));
console.log('R^2:', r2.toFixed(4));
console.log('Vmax:', Vmax.toFixed(4));
console.log('Km:', Km.toFixed(4));
