// Guest limits (A7). Taken from `stay.sleeps` in source/products.json at build (vite.config.js define), never typed in.
// Dubai-only pickers use Dubai's limit; a picker that takes any city uses the highest; a city-less picker 2.
// No typed-in backup: if the define is missing the build stops instead of showing an old limit.
// eslint-disable-next-line no-undef
const L = __GUEST_LIMITS__;
export const GUEST_LIMITS = L;
export const MAX_GUESTS_DUBAI = L.Dubai;
export const MAX_GUESTS_ANY = Math.max(...Object.values(L));
export const MAX_GUESTS_NONE = 2;
