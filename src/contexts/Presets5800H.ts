import { getOptionDefinition } from "./RyzenAdjContext";

export type Curated5800HPresetInfo = {
  name: string;
  badge: string;
  badgeColor: string;
  summary: string;
  details: string;
  overrides: PartialRyzenAdjOptionListType;
};

export const CURATED_5800H_PRESETS: Curated5800HPresetInfo[] = [
  {
    name: "IdeaPad Frio / Uso Diario",
    badge: "RECOMENDADO",
    badgeColor: "#1e87f0",
    summary: "78°C max | 30W sustentado / 38W pico / 34W medio",
    details:
      "Mantem o IdeaPad Gaming 3 bem frio e silencioso no dia a dia, estudos, navegacao e jogos leves sem perder fluidez.",
    overrides: {
      "--tctl-temp=": { enabled: true, value: 78 },
      "--stapm-limit=": { enabled: true, value: 30 },
      "--fast-limit=": { enabled: true, value: 38 },
      "--slow-limit=": { enabled: true, value: 34 },
    },
  },
  {
    name: "IdeaPad Jogos Equilibrado",
    badge: "JOGOS",
    badgeColor: "#32d296",
    summary: "83°C max | 35W sustentado / 45W pico / 40W medio",
    details:
      "Ponto ideal para jogar (GTX 1650 / RTX 3050 / 3060): entrega praticamente o mesmo FPS do modo turbo, mas 10°C a 15°C mais frio.",
    overrides: {
      "--tctl-temp=": { enabled: true, value: 83 },
      "--stapm-limit=": { enabled: true, value: 35 },
      "--fast-limit=": { enabled: true, value: 45 },
      "--slow-limit=": { enabled: true, value: 40 },
    },
  },
  {
    name: "IdeaPad Performance Maxima",
    badge: "MAXIMO",
    badgeColor: "#f0506e",
    summary: "90°C max | 54W sustentado / 65W pico / 55W medio + Max Perf",
    details:
      "Libera toda a forca do processador na tomada para jogos competitivos, edicao de video, renderizacao e compilacao.",
    overrides: {
      "--tctl-temp=": { enabled: true, value: 90 },
      "--stapm-limit=": { enabled: true, value: 54 },
      "--fast-limit=": { enabled: true, value: 65 },
      "--slow-limit=": { enabled: true, value: 55 },
      "--max-performance": { enabled: true, value: 1 },
    },
  },
  {
    name: "IdeaPad Silencioso / Bateria",
    badge: "ECONOMIA",
    badgeColor: "#faa05a",
    summary: "70°C max | 18W sustentado / 25W pico / 20W medio + Economia",
    details:
      "Ventoinhas quase inaudiveis e maior duracao de bateria. Mantem o Windows rapido para navegar, estudar e assistir videos.",
    overrides: {
      "--tctl-temp=": { enabled: true, value: 70 },
      "--stapm-limit=": { enabled: true, value: 18 },
      "--fast-limit=": { enabled: true, value: 25 },
      "--slow-limit=": { enabled: true, value: 20 },
      "--power-saving": { enabled: true, value: 1 },
    },
  },
];

export function buildFullPresetFromOverrides(
  basePreset: RyzenAdjOptionListType,
  overrides: PartialRyzenAdjOptionListType
): RyzenAdjOptionListType {
  const result: RyzenAdjOptionListType = { ...basePreset };
  for (const key in overrides) {
    if (Object.prototype.hasOwnProperty.call(overrides, key)) {
      const arg = key as RyzenAdjArguments;
      const val = overrides[arg];
      if (val && getOptionDefinition(arg)) {
        result[arg] = { enabled: val.enabled, value: val.value };
      }
    }
  }
  return result;
}
