import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const bundledFfmpegPath = require("ffmpeg-static");
const bundledFfprobePath = require("@ffprobe-installer/ffprobe").path;

export const ffmpegPath = bundledFfmpegPath || "ffmpeg";
export const ffprobePath = bundledFfprobePath || "ffprobe";
