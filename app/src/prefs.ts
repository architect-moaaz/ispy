import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Small on-device preferences that are the operative's own, not the bureau's: which operative walks
 * the 3D street. Kept here rather than on the server so a change shows the moment it is made.
 *
 * Ten operatives, five of each build. Each is a Meshy-generated, rigged body under
 * `assets/art/operatives/<id>.glb`; the build is what the Quaternius fallback and the idle stances
 * key on when a rigged body cannot be loaded.
 */
export type Build = "m" | "f";
export type OperativeId = "m1" | "m2" | "m3" | "m4" | "m5" | "f1" | "f2" | "f3" | "f4" | "f5";
export const OPERATIVE_IDS: OperativeId[] = ["f1", "f2", "f3", "f4", "f5", "m1", "m2", "m3", "m4", "m5"];
/**
 * The wardrobe: each operative has their agency gear and, for some, an off-duty look (same person,
 * different clothes). Two off-duty sets exist: the Heat night-out looks under `h<id>.glb`, which win
 * when present, and the older Vice City streetwear under `v<id>.glb`. A look is what the street loads.
 * The stored outfit value stays "vice" for the off-duty slot so earlier installs keep their choice.
 */
export type Outfit = "gear" | "vice";
export type ViceId = "vm1" | "vm2" | "vm4" | "vm5" | "vf1" | "vf2" | "vf4";
export type HeatId = "hf1";
export type LookId = OperativeId | ViceId | HeatId;
export const VICE_IDS: ViceId[] = ["vf1", "vf2", "vf4", "vm1", "vm2", "vm4", "vm5"];
export const HEAT_IDS: HeatId[] = ["hf1"];
/** The off-duty look for an operative, Heat before Vice, or null when neither has been made yet. */
export const offDutyLook = (id: OperativeId): ViceId | HeatId | null =>
  (HEAT_IDS as string[]).includes(`h${id}`) ? (`h${id}` as HeatId) : (VICE_IDS as string[]).includes(`v${id}`) ? (`v${id}` as ViceId) : null;
export const hasVice = (id: OperativeId) => offDutyLook(id) !== null;
export const lookFor = (id: OperativeId, outfit: Outfit): LookId => (outfit === "vice" ? offDutyLook(id) ?? id : id);
export const baseOf = (look: LookId): OperativeId => look.replace(/^[vh]/, "") as OperativeId;
export function buildOf(id: LookId): Build { return baseOf(id)[0] as Build; }
export function isOperativeId(v: unknown): v is OperativeId { return typeof v === "string" && (OPERATIVE_IDS as string[]).includes(v); }

const KEY = "ispy.operative";
const LEGACY_BUILD_KEY = "ispy.build"; // before 2026-11: "m" | "f"
let operative: OperativeId = "m1";
let loaded = false;
const listeners = new Set<(id: OperativeId) => void>();

export async function loadOperative(): Promise<OperativeId> {
  if (loaded) return operative;
  try {
    const v = await AsyncStorage.getItem(KEY);
    if (isOperativeId(v)) operative = v;
    else { const b = await AsyncStorage.getItem(LEGACY_BUILD_KEY); if (b === "f") operative = "f1"; }
  } catch { /* default */ }
  loaded = true;
  return operative;
}
export function getOperative(): OperativeId { return operative; }
export async function setOperative(id: OperativeId) {
  operative = id; loaded = true;
  listeners.forEach((l) => l(id));
  try { await AsyncStorage.setItem(KEY, id); } catch { /* memory only */ }
}
export function onOperative(l: (id: OperativeId) => void) { listeners.add(l); return () => { listeners.delete(l); }; }

const OUTFIT_KEY = "ispy.outfit";
let outfit: Outfit = "gear";
let outfitLoaded = false;
const outfitListeners = new Set<(o: Outfit) => void>();
export async function loadOutfit(): Promise<Outfit> {
  if (outfitLoaded) return outfit;
  try { const v = await AsyncStorage.getItem(OUTFIT_KEY); if (v === "vice" || v === "gear") outfit = v; } catch { /* default */ }
  outfitLoaded = true;
  return outfit;
}
export function getOutfit(): Outfit { return outfit; }
export async function setOutfit(o: Outfit) {
  outfit = o; outfitLoaded = true;
  outfitListeners.forEach((l) => l(o));
  try { await AsyncStorage.setItem(OUTFIT_KEY, o); } catch { /* memory only */ }
}
export function onOutfit(l: (o: Outfit) => void) { outfitListeners.add(l); return () => { outfitListeners.delete(l); }; }
