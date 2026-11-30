import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { C, F } from "./theme";
import { OPERATIVE_IDS, offDutyLook, type HeatId, type OperativeId, type Outfit, type ViceId } from "./prefs";

/**
 * The ten operatives you can be in the 3D street: Meshy-generated bodies from the concept sheets
 * in `art-source/operatives`, rigged with a Mixamo skeleton and shipped as `assets/art/operatives/<id>.glb`
 * with Idle, Walking and Running clips. The thumbnails are head-to-waist crops of the same sheets.
 */
export const OPERATIVES: Record<OperativeId, { name: string; blurb: string }> = {
  f1: { name: "Vesper", blurb: "Armoured tactical suit" },
  f2: { name: "Marlow", blurb: "Hooded long coat" },
  f3: { name: "Sable", blurb: "Braid, moto jacket, harness" },
  f4: { name: "Kestrel", blurb: "Runner build, armoured vest" },
  f5: { name: "Halden", blurb: "Platinum bob, asymmetric coat" },
  m1: { name: "Reeve", blurb: "Hooded long coat, armoured suit" },
  m2: { name: "Dorian", blurb: "Lean, hooded long coat" },
  m3: { name: "Brock", blurb: "Brawler, cropped bomber" },
  m4: { name: "Kaito", blurb: "Seamed bodysuit, hooded shell" },
  m5: { name: "Ashford", blurb: "Veteran, open leather trench" },
};

/** The Vice City off-duty looks: the same seven people out of uniform. */
export const VICE_LOOKS: Record<ViceId, string> = {
  vf1: "Crop top, tropical shirt", vf2: "Pink blazer", vf4: "Studded leather, red dress",
  vm1: "Tropical linen", vm2: "Jersey, bucket hat", vm4: "Leather biker", vm5: "Satin bomber",
};
export const VICE_THUMBS: Record<ViceId, any> = {
  vf1: require("../assets/art/operatives/vf1.jpg"), vf2: require("../assets/art/operatives/vf2.jpg"), vf4: require("../assets/art/operatives/vf4.jpg"),
  vm1: require("../assets/art/operatives/vm1.jpg"), vm2: require("../assets/art/operatives/vm2.jpg"), vm4: require("../assets/art/operatives/vm4.jpg"), vm5: require("../assets/art/operatives/vm5.jpg"),
};
/** The Heat looks: the same people dressed for a neon night out. Replaces Vice as each one is made. */
export const HEAT_LOOKS: Record<HeatId, string> = { hf1: "Black satin slip dress" };
export const HEAT_THUMBS: Record<HeatId, any> = { hf1: require("../assets/art/operatives/hf1.jpg") };
const OFF_LOOKS: Record<ViceId | HeatId, string> = { ...VICE_LOOKS, ...HEAT_LOOKS };
const OFF_THUMBS: Record<ViceId | HeatId, any> = { ...VICE_THUMBS, ...HEAT_THUMBS };
export const THUMBS: Record<OperativeId, any> = {
  f1: require("../assets/art/operatives/f1.jpg"), f2: require("../assets/art/operatives/f2.jpg"), f3: require("../assets/art/operatives/f3.jpg"),
  f4: require("../assets/art/operatives/f4.jpg"), f5: require("../assets/art/operatives/f5.jpg"),
  m1: require("../assets/art/operatives/m1.jpg"), m2: require("../assets/art/operatives/m2.jpg"), m3: require("../assets/art/operatives/m3.jpg"),
  m4: require("../assets/art/operatives/m4.jpg"), m5: require("../assets/art/operatives/m5.jpg"),
};

/** A strip of the ten, one lit in the agency colour. Scrolls sideways; the chosen one is named beneath. */
export function OperativePicker({ value, onChange, disabled, accent = C.cyan }: { value: OperativeId; onChange: (id: OperativeId) => void; disabled?: boolean; accent?: string }) {
  const chosen = OPERATIVES[value];
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 2 }}>
        {OPERATIVE_IDS.map((id) => {
          const on = id === value;
          return (
            <Pressable key={id} onPress={() => onChange(id)} disabled={disabled} accessibilityRole="button" accessibilityLabel={`${OPERATIVES[id].name}, ${OPERATIVES[id].blurb}`} accessibilityState={{ selected: on }}
              style={({ pressed }) => [s.cell, { borderColor: on ? accent : C.hair, opacity: disabled ? 0.5 : pressed ? 0.8 : on ? 1 : 0.72 }]}>
              <Image source={THUMBS[id]} style={s.img} />
              {on && <View style={[s.tick, { backgroundColor: accent }]} />}
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 6 }}>
        <Text style={[s.name, { color: accent }]}>{chosen.name.toUpperCase()}</Text>
        <Text style={s.blurb} numberOfLines={1}>{chosen.blurb}</Text>
      </View>
    </View>
  );
}

/** Agency gear or off duty for the chosen operative; the off-duty cell is greyed when that operative has no such look yet. */
export function WardrobeToggle({ operative, value, onChange, disabled, accent = C.cyan }: { operative: OperativeId; value: Outfit; onChange: (o: Outfit) => void; disabled?: boolean; accent?: string }) {
  const off = offDutyLook(operative);
  const cells: { id: Outfit; label: string; sub: string; img: any; off: boolean }[] = [
    { id: "gear", label: "AGENCY GEAR", sub: OPERATIVES[operative].blurb, img: THUMBS[operative], off: false },
    { id: "vice", label: off?.startsWith("h") ? "HEAT · OFF DUTY" : "VICE · OFF DUTY", sub: off ? OFF_LOOKS[off] : "No off-duty look yet", img: off ? OFF_THUMBS[off] : THUMBS[operative], off: !off },
  ];
  return (
    <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
      {cells.map((c) => {
        const on = c.id === value && !c.off;
        return (
          <Pressable key={c.id} onPress={() => !c.off && onChange(c.id)} disabled={disabled || c.off} accessibilityRole="button" accessibilityLabel={c.label} accessibilityState={{ selected: on, disabled: c.off }}
            style={({ pressed }) => [s.ward, { borderColor: on ? accent : C.hair, opacity: c.off ? 0.35 : disabled ? 0.5 : pressed ? 0.8 : on ? 1 : 0.72 }]}>
            <Image source={c.img} style={s.wardImg} />
            <View style={{ flex: 1 }}>
              <Text style={[s.name, { color: on ? accent : C.dim, fontSize: 11 }]}>{c.label}</Text>
              <Text style={s.blurb} numberOfLines={2}>{c.sub}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  ward: { flex: 1, flexDirection: "row", gap: 8, alignItems: "center", borderRadius: 8, borderWidth: 1.5, padding: 6, backgroundColor: "rgba(0,0,0,0.35)" },
  wardImg: { width: 36, height: 45, borderRadius: 4 },
  cell: { width: 64, height: 80, borderRadius: 8, borderWidth: 1.5, overflow: "hidden", backgroundColor: "#000" },
  img: { width: "100%", height: "100%" },
  tick: { position: "absolute", left: 0, right: 0, bottom: 0, height: 3 },
  name: { fontFamily: F.displayMed, fontSize: 13, letterSpacing: 1.8 },
  blurb: { color: C.dim, fontFamily: F.typed, fontSize: 11, flex: 1 },
});
