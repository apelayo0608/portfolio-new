// Scene lengths in frames (30fps). Kept free of browser-only imports so the Node render script can use it.
export const TIMING = { title: 120, problem: 120, feature: 180, arch: 150, outro: 150 };

export const totalFrames = (features: number) =>
  TIMING.title + TIMING.problem + features * TIMING.feature + TIMING.arch + TIMING.outro;
