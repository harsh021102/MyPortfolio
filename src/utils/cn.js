/** Joins class name fragments, filtering out falsy values. Lightweight `clsx` alternative. */
export const cn = (...classes) => classes.filter(Boolean).join(' ');

export default cn;
