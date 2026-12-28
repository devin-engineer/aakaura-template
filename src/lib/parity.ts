/**
 * Dev-only hook naming the KSHM component an element mirrors (the names come from the reference
 * dump in docs/ref/dump). `npm run parity` pairs template and reference elements on it and diffs
 * their boxes and computed styles. Production markup carries no hook.
 */
export const k = (name: string) => (process.env.NODE_ENV === "production" ? undefined : { "data-k": name });
