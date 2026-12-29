import errors from "../../data/pages/errors.json";

// Kept apart from site.ts, because the error page runs in the browser and would
// bring everything else in that file along.

export const { notFound, snooping, crashed } = errors;

export type Snooping = typeof snooping;
