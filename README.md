# Ryzen Controller — Lenovo IdeaPad Gaming 3 Edition (Ryzen 5000H)

Versão modernizada, traduzida para **Português (Brasil)** e calibrada especialmente para donos de notebooks **Lenovo IdeaPad Gaming 3 15ACH6 (82MJ)** com processadores **AMD Ryzen 5 5600H / Ryzen 7 5800H** (e compatível com outros notebooks Ryzen 5000H).

[![Baixar última versão](https://img.shields.io/badge/Download-v2.7.0%20(Windows%2064--bit)-1e87f0?style=for-the-badge)](https://github.com/nexsolved/ryzen-controller-ideapad-gaming-3/releases/latest)

Baseado no projeto original [Ryzen Controller](https://gitlab.com/ryzen-controller-team/ryzen-controller) e alimentado pelo [FlyGoat/RyzenAdj](https://github.com/FlyGoat/RyzenAdj) **`v0.16.0`** estável.

---

## Capturas de Tela

### Perfis Prontos (1 clique para aplicar)
![Perfis Prontos — Lenovo IdeaPad Gaming 3](docs/screenshots/perfis-prontos.jpg)

### Controles da CPU em Português com Explicações Didáticas
![Aba CPU em Português](docs/screenshots/aba-cpu.jpg)

### Monitoramento de Temperatura e Consumo em Tempo Real
![Aba Status — Monitoramento em Tempo Real](docs/screenshots/aba-status.png)

---

## Por que este projeto existe?

O **Lenovo IdeaPad Gaming 3 15ACH6** com Ryzen 5 5600H / Ryzen 7 5800H costuma bater **95°C–102°C** facilmente em jogos e uso pesado, gerando ruído alto e thermal throttling. O Ryzen Controller original foi descontinuado em 2021, não tinha tradução para português, usava `RyzenAdj` antigo e fechava completamente ao clicar no `X`.

Esta edição resolve tudo isso de forma simples e segura.

---

## O que foi melhorado

- **100% em Português (PT-BR)** como idioma padrão, com **explicações simples e didáticas** logo abaixo de cada controle (dizendo o que faz e quais valores são seguros).
- **4 Perfis Prontos calibrados para o IdeaPad Gaming 3** com aplicação em 1 clique na aba **Perfis** ou direto pelo **ícone na bandeja do Windows**:

| Perfil | Temp. Máx | TDP Sustentado | Pico / Médio | Modo SMU | Indicação |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **IdeaPad Frio / Uso Diário** | `78°C` | `30W` | `38W / 34W` | Padrão | Uso diário, estudos, navegação e jogos leves com silêncio |
| **IdeaPad Jogos Equilibrado** | `83°C` | `35W` | `45W / 40W` | Padrão | Jogos com GTX 1650 / RTX 3050 / 3060 — 10°C a 15°C mais frio sem perder FPS |
| **IdeaPad Performance Máxima** | `90°C` | `54W` | `65W / 55W` | `--max-performance` | Jogos competitivos, renderização e compilação na tomada |
| **IdeaPad Silencioso / Bateria** | `70°C` | `18W` | `25W / 20W` | `--power-saving` | Ventoinhas quase inaudíveis e maior duração de bateria |

- **Botão `X` minimiza para a bandeja do Windows:** nunca mais fecha o app por acidente. Para encerrar de verdade, clique com o botão direito no ícone perto do relógio → **Sair / Fechar**.
- **Troca rápida de perfis pela bandeja do sistema** (botão direito no ícone → escolher o perfil).
- **Auto-elevação para Administrador:** ao abrir o `Ryzen Controller.exe`, ele solicita automaticamente a permissão de Administrador (UAC) necessária para o `RyzenAdj` comunicar com a SMU do processador.
- **Reaplicação automática a cada 60 segundos** (evita que a BIOS da Lenovo resete os limites após alguns minutos).
- **Troca automática Tomada vs. Bateria** configurável na aba **Perfis**.
- **Stack modernizada:** Electron 33 + Vite 6 + React 18 + `RyzenAdj v0.16.0` (sem o bug `0xC0000005` presente nas versões `v0.17`–`v0.19` no Windows).

---

## Nota sobre Undervolt (Curve Optimizer) no Ryzen 5000H

O controle de **Curve Optimizer (`--set-coall`)** está disponível na aba **CPU** para notebooks com processadores desbloqueados (como a linha **HX**), porém a própria AMD trava fisicamente o Curve Optimizer na SMU dos processadores móveis **5600H / 5800H**. Por isso, os 4 perfis prontos usam exclusivamente limites de **Temperatura + TDP (STAPM / Fast / Slow) + Modo SMU**, que funcionam 100% no IdeaPad Gaming 3.

---

## Requisitos (Windows 10 / 11)

- Windows 10 ou Windows 11 (64-bit)
- Executar como **Administrador** (o app já pede automaticamente ao abrir)
- Caso o Windows 11 exiba erro de driver (`WinRing0` / `os_access`), verifique em **Segurança do Windows → Segurança do dispositivo → Isolamento de núcleo** se a opção **Integridade de memória** está bloqueando o driver `WinRing0x64.sys`.

---

## Como compilar do código-fonte

Requer **Node.js 18+** (testado até Node 26):

```bash
npm install --legacy-peer-deps
```

### Gerar pasta pronta para executar (`dist/win-unpacked/Ryzen Controller.exe`)
```bash
npm run dist-unpack
```

### Gerar executável único portátil (ideal para subir em GitHub Releases)
```bash
npm run dist-portable
```

---

## Créditos

- **Esta edição (IdeaPad Gaming 3):** [nexsolved/ryzen-controller-ideapad-gaming-3](https://github.com/nexsolved/ryzen-controller-ideapad-gaming-3) por `gvbrielsv (@nexsolved)`
- **Projeto original (descontinuado):** [Ryzen Controller Team](https://gitlab.com/ryzen-controller-team/ryzen-controller) (CC0-1.0)
- **Backend de controle SMU:** [FlyGoat/RyzenAdj](https://github.com/FlyGoat/RyzenAdj) (LGPL)
