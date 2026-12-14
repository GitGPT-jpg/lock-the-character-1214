import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PART_ONE = `1 LOCK: Reference sheet (front/side/back, 6 expressions, poses). Freeze anchors: face, eyes, hair silhouette+color, outfit, palette hex, proportions (heads tall), signature prop. LoRA/IP-Adapter + same seed; paste anchor block verbatim every shot; never redesign wardrobe/props.
2 SHOT: "[ANCHOR BLOCK], [action+emotion], [set+palette], [camera lens+move], [lighting], [style]; same seed/reference, match prior pose+light. Negative: morphing face, outfit change, extra fingers, flicker, text."`;

const PART_TWO = `3 SOUND: One licensed/cloned voice, fixed pitch/pace/accent. Record dialogue first, 0.3s pauses, lip-sync to waveform; ambience under, music ducked -12dB, SFX on action beats only.
4 FINISH: Re-roll drift by seed, deflicker, inpaint hands/face; interpolate 24fps, upscale 2x, export H.264 1080p, -14 LUFS. Troubleshoot: drift->raise adapter weight; flicker->deflicker; hands->inpaint/cutaway. Checklist: face, outfit, palette, voice, sync?`;

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) throw new Error(`entry must be 1-1000 chars, got ${chars}`);
  for (const k of ["Reference sheet", "ANCHOR BLOCK", "Negative", "lip-sync", "upscale", "Checklist"]) {
    if (!text.includes(k)) throw new Error(`missing ${k}`);
  }
  return text;
}

const entry = validate(`${PART_ONE}\n${PART_TWO}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
