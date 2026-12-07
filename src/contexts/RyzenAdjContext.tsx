import NotificationContext from "./NotificationContext";
import { getRyzenAdjExecutablePath } from "./RyzenControllerAppContext";
import { getTranslation } from "./LocaleContext";

const RyzenAdjOptionDefinitions: Array<RyzenAdjOptionDefinition> = [
  {
    description: getTranslation(
      "ryzenAdj.tctlTemp.desc",
      "Temperatura máxima que o processador pode atingir. Quando chega nesse valor, ele reduz um pouco o turbo para não esquentar demais. Para o seu Ryzen 7 5800H: 80°C (frio/uso diário), 85°C (jogos equilibrado), 90°C (performance máxima)."
    ),
    label: getTranslation("ryzenAdj.tctlTemp.label", "Limite de Temperatura da CPU (°C)"),
    tab: "cpu",
    min: 50,
    max: 105,
    step: 1,
    default: 85,
    ryzenadj_arg: "--tctl-temp=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.coall.desc",
      "Undervolt (Curve Optimizer): diminui a voltagem da CPU sem perder velocidade, reduzindo calor e permitindo manter clocks mais altos. Use valores negativos como -15 (seguro) ou -20 (mais frio). 0 = padrão de fábrica. (Algumas BIOS Lenovo bloqueiam essa opção — se bloquear, o app avisa e aplica o resto normalmente.)"
    ),
    label: getTranslation("ryzenAdj.coall.label", "Undervolt / Curve Optimizer (Todos os Núcleos)"),
    tab: "cpu",
    min: -30,
    max: 0,
    step: 1,
    default: -15,
    ryzenadj_arg: "--set-coall=",
    ryzenadj_value_convert: "toCurveOptimizer",
  },
  {
    description: getTranslation(
      "ryzenAdj.apuSkinTemp.desc",
      "Limite de temperatura na carcaça/teclado do notebook. Se o teclado esquentar muito, baixar para 55°C–65°C deixa o notebook mais confortável ao toque."
    ),
    label: getTranslation("ryzenAdj.apuSkinTemp.label", "Limite de Temperatura do Chassi / Teclado (°C)"),
    tab: "cpu",
    min: 35,
    max: 85,
    step: 1,
    default: 60,
    ryzenadj_arg: "--apu-skin-temp=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.stapmLimit.desc",
      "Potência sustentada (TDP) que a CPU pode puxar por longos períodos. Menos Watts = menos calor e ventoinha mais silenciosa; mais Watts = mais FPS em jogos pesados. No 5800H: 20W (bateria), 40W (frio), 45W (padrão), 54W (máximo)."
    ),
    label: getTranslation("ryzenAdj.stapmLimit.label", "Potência Sustentada da CPU / TDP (W)"),
    tab: "cpu",
    min: 3,
    max: 100,
    step: 1,
    default: 45,
    ryzenadj_arg: "--stapm-limit=",
    ryzenadj_value_convert: "toThousand",
  },
  {
    description: getTranslation(
      "ryzenAdj.stapmTime.desc",
      "Tempo (em segundos) que o notebook mantém a potência do turbo longo antes de estabilizar no TDP sustentado. Na dúvida, deixe desmarcado (padrão de fábrica)."
    ),
    label: getTranslation("ryzenAdj.stapmTime.label", "Duração do Turbo Longo (segundos)"),
    tab: "cpu",
    min: 1,
    max: 3600,
    step: 1,
    default: 900,
    ryzenadj_arg: "--stapm-time=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.fastLimit.desc",
      "Pico máximo de energia que a CPU pode usar nos primeiros segundos de carga pesada (abrir programas, carregar fases de jogos). Geralmente fica 5W a 15W acima do TDP sustentado."
    ),
    label: getTranslation("ryzenAdj.fastLimit.label", "Potência de Pico / Turbo Rápido (W)"),
    tab: "cpu",
    min: 3,
    max: 100,
    step: 1,
    default: 55,
    ryzenadj_arg: "--fast-limit=",
    ryzenadj_value_convert: "toThousand",
  },
  {
    description: getTranslation(
      "ryzenAdj.slowTime.desc",
      "Tempo (em segundos) da janela de turbo curto/médio antes de cair para a potência sustentada. Na dúvida, deixe desmarcado."
    ),
    label: getTranslation("ryzenAdj.slowTime.label", "Duração do Turbo Curto (segundos)"),
    tab: "cpu",
    min: 1,
    max: 1000,
    step: 1,
    default: 60,
    ryzenadj_arg: "--slow-time=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.slowLimit.desc",
      "Potência média que a CPU mantém após o pico inicial do turbo rápido. Fica normalmente igual ou 5W acima do TDP sustentado."
    ),
    label: getTranslation("ryzenAdj.slowLimit.label", "Potência Média / Turbo Lento (W)"),
    tab: "cpu",
    min: 3,
    max: 100,
    step: 1,
    default: 45,
    ryzenadj_arg: "--slow-limit=",
    ryzenadj_value_convert: "toThousand",
  },
  {
    description: getTranslation(
      "ryzenAdj.minGfxclk.desc",
      "Frequência mínima da placa de vídeo integrada (Radeon). Como seu notebook tem GTX 1650 dedicada para jogos, normalmente você pode deixar desmarcado."
    ),
    label: getTranslation("ryzenAdj.minGfxclk.label", "Clock Mínimo da GPU Integrada Radeon (MHz)"),
    tab: "gpu",
    min: 400,
    max: 2200,
    step: 1,
    default: 400,
    ryzenadj_arg: "--min-gfxclk=",
    ryzenadj_value_convert: "roundTen",
  },
  {
    description: getTranslation(
      "ryzenAdj.maxGfxclk.desc",
      "Frequência máxima da GPU integrada (Radeon). Útil apenas se quiser limitar consumo da GPU integrada fora de jogos (os jogos usam sua GTX 1650)."
    ),
    label: getTranslation("ryzenAdj.maxGfxclk.label", "Clock Máximo da GPU Integrada Radeon (MHz)"),
    tab: "gpu",
    min: 400,
    max: 2200,
    step: 1,
    default: 2000,
    ryzenadj_arg: "--max-gfxclk=",
    ryzenadj_value_convert: "roundTen",
  },
  {
    description: getTranslation(
      "ryzenAdj.minFclkFrequency.desc",
      "Velocidade mínima do barramento interno (Infinity Fabric) que liga os núcleos da CPU à memória RAM. Deixe desmarcado se não souber o que ajustar."
    ),
    label: getTranslation("ryzenAdj.minFclkFrequency.label", "Frequência Mínima do Infinity Fabric (MHz)"),
    tab: "gpu",
    min: 400,
    max: 2133,
    step: 1,
    default: 800,
    ryzenadj_arg: "--min-fclk-frequency=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.maxFclkFrequency.desc",
      "Velocidade máxima do barramento interno (Infinity Fabric). Deixe desmarcado para manter o controle automático de fábrica."
    ),
    label: getTranslation("ryzenAdj.maxFclkFrequency.label", "Frequência Máxima do Infinity Fabric (MHz)"),
    tab: "gpu",
    min: 400,
    max: 2133,
    step: 1,
    default: 1600,
    ryzenadj_arg: "--max-fclk-frequency=",
    ryzenadj_value_convert: null,
  },
  {
    description: getTranslation(
      "ryzenAdj.powerSaving.desc",
      "Ativa o modo de economia máxima direto no processador. Ideal para usar na bateria ou deixar o notebook bem silencioso. Não marque junto com Modo Desempenho Máximo."
    ),
    label: getTranslation("ryzenAdj.powerSaving.label", "Modo Economia de Energia do Processador"),
    tab: "power",
    min: 0,
    max: 1,
    step: 1,
    default: 1,
    ryzenadj_arg: "--power-saving",
    ryzenadj_value_convert: "flagOnly",
    isFlag: true,
  },
  {
    description: getTranslation(
      "ryzenAdj.maxPerformance.desc",
      "Ativa o modo de desempenho máximo direto no processador (boost mais agressivo). Ideal para jogos na tomada. Não marque junto com Modo Economia."
    ),
    label: getTranslation("ryzenAdj.maxPerformance.label", "Modo Desempenho Máximo do Processador"),
    tab: "power",
    min: 0,
    max: 1,
    step: 1,
    default: 1,
    ryzenadj_arg: "--max-performance",
    ryzenadj_value_convert: "flagOnly",
    isFlag: true,
  },
  {
    description: getTranslation(
      "ryzenAdj.vrmCurrent.desc",
      "Limite contínuo de corrente elétrica (TDC) que a placa-mãe envia à CPU. Só mexa se entender de VRM; os perfis prontos já funcionam sem precisar alterar isso."
    ),
    label: getTranslation("ryzenAdj.vrmCurrent.label", "Limite de Corrente Contínua VRM / TDC (A)"),
    tab: "power",
    min: 20,
    max: 120,
    step: 1,
    default: 60,
    ryzenadj_arg: "--vrm-current=",
    ryzenadj_value_convert: "toThousand",
  },
  {
    description: getTranslation(
      "ryzenAdj.vrmmaxCurrent.desc",
      "Limite máximo de pico de corrente elétrica (EDC) que a placa-mãe pode entregar à CPU. Recomendado deixar desmarcado para uso normal."
    ),
    label: getTranslation("ryzenAdj.vrmmaxCurrent.label", "Limite de Pico de Corrente VRM / EDC (A)"),
    tab: "power",
    min: 20,
    max: 150,
    step: 1,
    default: 90,
    ryzenadj_arg: "--vrmmax-current=",
    ryzenadj_value_convert: "toThousand",
  },
  {
    description: getTranslation(
      "ryzenAdj.psi0Current.desc",
      "Configuração avançada de corrente de baixo consumo do VRM (PSI0). Deixe desmarcado — não traz ganho prático para uso comum."
    ),
    label: getTranslation("ryzenAdj.psi0Current.label", "Limite de Corrente PSI0 (mA) — Avançado"),
    tab: "power",
    min: 20,
    max: 150,
    step: 1,
    default: 20,
    ryzenadj_arg: "--psi0-current=",
    ryzenadj_value_convert: "toHex",
  },
];

const valueConverter = function(converterName: RyzenAdjConverter, value: number): string {
  switch (converterName) {
    case "toHex":
      if (value < 0) {
        value = 0xffffffff + value * 1000 + 1;
      }
      return "0x" + value.toString(16).toUpperCase();

    case "toCurveOptimizer":
      if (value < 0) {
        return "0x" + (0x100000 + value).toString(16).toUpperCase();
      }
      return `${value}`;

    case "flagOnly":
      return "";

    case "roundTen":
      return `${Math.round(value / 10) * 10}`;

    case "toThousand":
      return `${value * 1000}`;

    case null:
      return `${value}`;

    default:
      return "";
  }
};

const getOptionDefinition = function(name: RyzenAdjArguments): RyzenAdjOptionDefinition {
  return RyzenAdjOptionDefinitions.filter(definition => {
    return definition.ryzenadj_arg === name;
  })[0];
};

const createRyzenAdjCommandLine = function(preset: RyzenAdjOptionListType): Array<string> {
  const commandLine: Array<string> = [];
  for (const key in preset) {
    if (!Object.prototype.hasOwnProperty.call(preset, key)) {
      continue;
    }
    const arg = key as RyzenAdjArguments;
    const optionValue = preset[arg];
    const def = getOptionDefinition(arg);
    if (!optionValue || !optionValue.enabled || !def) {
      continue;
    }
    if (def.ryzenadj_value_convert === "flagOnly") {
      commandLine.push(arg);
    } else {
      commandLine.push(`${arg}${valueConverter(def.ryzenadj_value_convert, optionValue.value)}`);
    }
  }
  return commandLine;
};

export const ryzenAdjProcess = function(parameters: Array<string>): Promise<string> {
  return new Promise((res, rej) => {
    const child = window.require("child_process").execFile;
    const pathModule = window.require("path");
    const executablePath = getRyzenAdjExecutablePath();
    const binDir = pathModule.dirname(executablePath);

    if (parameters.length === 0) {
      NotificationContext.warning(
        getTranslation("ryzenAdj.pleaseAddSomeOptions", "Marque pelo menos uma opção antes de aplicar.")
      );
      return;
    }

    console.log(`[RyzenAdj] ${executablePath} ${parameters.join(" ")} (cwd: ${binDir})`);

    child(
      executablePath,
      parameters,
      { cwd: binDir, windowsHide: true },
      function(err: any, data: Buffer | string, stderr: Buffer | string) {
        const stdoutStr = data ? data.toString().trim() : "";
        const stderrStr = stderr ? stderr.toString().trim() : "";
        const combined = [stdoutStr, stderrStr].filter(Boolean).join(" | ");
        if (err) {
          rej({ error: err, output: combined || String(err.message || err) });
        } else if (combined) {
          res(combined);
        } else {
          res("ok");
        }
      }
    );
  });
};

function formatRyzenAdjError(raw: string): string {
  const cleaned = raw.replace(/^Command failed:[^\r\n]*[\r\n]*/i, "").trim();
  const lower = cleaned.toLowerCase();
  if (lower.includes("os_access") || lower.includes("permission") || lower.includes("driver not loaded")) {
    return "Sem permissão de Administrador ou driver WinRing0 bloqueado pelo Windows (verifique Integridade de Memória).";
  }
  return (cleaned || raw).slice(0, 180);
}

const executeRyzenAdj = function(parameters: Array<string>, notification: boolean = true, retry = 2) {
  if (parameters.length === 0) {
    NotificationContext.warning(
      getTranslation("ryzenAdj.pleaseAddSomeOptions", "Marque pelo menos uma opção antes de aplicar.")
    );
    return;
  }

  ryzenAdjProcess(parameters)
    .then((output: string) => {
      if (notification) {
        NotificationContext.success(
          getTranslation("ryzenAdj.applySuccess", "Configurações aplicadas com sucesso no Ryzen 7 5800H!"),
          "ryzenadj_applied"
        );
        console.log("[RyzenAdj OK]", output);
      }
    })
    .catch(err => {
      const errOut: string = String(err?.output || err?.error?.message || "");
      console.error("[RyzenAdj ERR]", errOut);

      // Se falhou e tinha --set-coall=, testa aplicar sem --set-coall= (algumas BIOS Lenovo bloqueiam CO)
      const hasCoall = parameters.some(p => p.startsWith("--set-coall="));
      if (hasCoall && parameters.length > 1) {
        const withoutCoall = parameters.filter(p => !p.startsWith("--set-coall="));
        ryzenAdjProcess(withoutCoall)
          .then(() => {
            if (notification) {
              NotificationContext.warning(
                "Temperatura e TDP aplicados! Obs: a BIOS deste notebook bloqueou o Undervolt (Curve Optimizer).",
                "ryzenadj_applied"
              );
            }
          })
          .catch(err2 => {
            const err2Out = String(err2?.output || err2?.error?.message || errOut);
            if (retry > 1) {
              executeRyzenAdj(parameters, notification, retry - 1);
            } else if (notification) {
              NotificationContext.error(`Erro no RyzenAdj: ${formatRyzenAdjError(err2Out)}`, "ryzenadj_applied");
            }
          });
        return;
      }

      if (retry > 1) {
        executeRyzenAdj(parameters, notification, retry - 1);
      } else if (notification) {
        NotificationContext.error(`Erro no RyzenAdj: ${formatRyzenAdjError(errOut)}`, "ryzenadj_applied");
      }
    });
};

export { RyzenAdjOptionDefinitions, getOptionDefinition, executeRyzenAdj, createRyzenAdjCommandLine };
