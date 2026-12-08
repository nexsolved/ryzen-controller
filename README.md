<div align="center">

**🇧🇷 Português (Brasil)** &nbsp;|&nbsp; **[🇺🇸 Read in English](README.en.md)**

# 🔥❄️ Ryzen Controller em Português (PT-BR) — Lenovo IdeaPad Gaming 3 Edition

**Baixar Ryzen Controller atualizado em Português (Windows 10 / 11) — Como reduzir temperatura e controlar TDP em notebooks AMD Ryzen 5 5600H, Ryzen 7 5800H e linha Ryzen 5000H (calibrado para Lenovo IdeaPad Gaming 3 15ACH6)**

[![Download v2.7.0](https://img.shields.io/badge/⬇️%20Download-v2.7.0%20(Windows%2064--bit)-1e87f0?style=for-the-badge)](https://github.com/nexsolved/ryzen-controller-ptbr/releases/latest)
[![Telegram](https://img.shields.io/badge/Telegram-@AKALISK8-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/AKALISK8)
[![GitHub Stars](https://img.shields.io/github/stars/nexsolved/ryzen-controller-ptbr?style=for-the-badge&color=f5a623&label=⭐%20Estrelas)](https://github.com/nexsolved/ryzen-controller-ptbr/stargazers)

</div>

---

## 🎯 Por que este projeto existe?

Quem tem um **Lenovo IdeaPad Gaming 3 (Ryzen 5 5600H / Ryzen 7 5800H)** sabe bem o sofrimento: a CPU bate **95°C–102°C** com facilidade, as ventoinhas viram turbina de avião e o notebook perde desempenho por *thermal throttling*.

O **Ryzen Controller original foi descontinuado em 2021**, não tinha tradução para Português, usava `RyzenAdj` antigo e fechava totalmente ao clicar no `X`.

Esta edição foi **reconstruída e otimizada** para ser simples, rápida, **100% explicada em Português** (até para quem nunca mexeu nisso antes) e pronta para baixar e usar em segundos!

---

## 🧪 Funciona de Verdade! (Teste Real na Prática)

O efeito é **real, imediato e muito perceptível** — tanto na temperatura quanto no silêncio das ventoinhas e no conforto do teclado.

No teste abaixo feito no **Lenovo IdeaPad Gaming 3 (Ryzen 7 5800H)**, ao ajustar o limite de temperatura para **`53°C`** com **`30W`** de TDP sustentado, o processador imediatamente estabilizou na casa dos **`55°C–57°C`** (marcando **`56°C`** e **`5.7W`** em tempo real na aba Status):

| ⚙️ Ajuste aplicado na aba CPU (`53°C` + `30W`) | 📊 Resultado real na aba Status (`56°C` / `5.7W`) |
| :---: | :---: |
| ![Ajuste aplicado 53°C e 30W](docs/screenshots/teste-limite-53c.jpg) | ![Resultado real 56°C e 5.7W](docs/screenshots/teste-resultado-56c.png) |

> 💡 **Dica:** para uso diário ou jogos, você não precisa limitar tão baixo quanto `53°C` — os **4 perfis prontos** abaixo já trazem o equilíbrio ideal entre **temperatura baixa (70°C–83°C)** e **FPS alto**!

---

## ⚡ 4 Perfis Prontos (1 Clique para Aplicar)

Não sabe quais valores colocar? Vá na aba **Perfis** (ou clique com o **botão direito no ícone da bandeja do Windows**) e escolha o modo que quiser na hora:

![Perfis Prontos — Lenovo IdeaPad Gaming 3](docs/screenshots/perfis-prontos.jpg)

| Perfil | 🌡️ Temp. Máx | ⚡ TDP Sustentado | 🚀 Pico / Médio | 🔋 Modo SMU | 🎯 Quando usar |
| :--- | :---: | :---: | :---: | :---: | :--- |
| ❄️ **IdeaPad Frio / Uso Diário** *(Recomendado)* | `78°C` | `30W` | `38W / 34W` | Padrão | Uso diário, estudos, navegação e jogos leves com silêncio |
| 🎮 **IdeaPad Jogos Equilibrado** | `83°C` | `35W` | `45W / 40W` | Padrão | Jogos com GTX 1650 / RTX 3050 / 3060 — **10°C a 15°C mais frio mantendo o FPS** |
| 🔥 **IdeaPad Performance Máxima** | `90°C` | `54W` | `65W / 55W` | `--max-performance` | Jogos competitivos, edição de vídeo, renderização e compilação na tomada |
| 🔋 **IdeaPad Silencioso / Bateria** | `70°C` | `18W` | `25W / 20W` | `--power-saving` | Ventoinhas quase inaudíveis e maior autonomia fora da tomada |

---

## 📸 Interface 100% em Português e Detalhada

Cada opção do programa tem uma **explicação clara e direta logo abaixo do título**, dizendo exatamente o que faz e quais valores são seguros — sem termos confusos:

![Aba CPU em Português com explicações](docs/screenshots/aba-cpu.jpg)

---

## ✨ O que foi melhorado nesta edição

- 🇧🇷 **100% em Português (PT-BR)** como idioma padrão, com explicações didáticas em todos os controles.
- ⚡ **4 perfis calibrados** para o sistema térmico do Lenovo IdeaPad Gaming 3.
- 📌 **Botão `X` minimiza para a bandeja do Windows:** nunca mais fecha por acidente! Para encerrar de verdade, clique com o botão direito no ícone perto do relógio → **Sair / Fechar**.
- 🖱️ **Troca rápida de perfis direto pela bandeja** sem nem precisar abrir a janela.
- 🛡️ **Permissão de Administrador nativa** + ícone oficial do Ryzen Controller + instalador em Português.
- 🔄 **Reaplicação automática a cada 60 segundos** (evita que a BIOS da Lenovo resete os limites).
- 🔌 **Troca automática Tomada vs. Bateria** configurável na aba *Perfis*.
- 🔔 **Verificador automático de atualizações** conectado ao GitHub Releases + nova aba **Sobre**.
- 🚀 **Motor modernizado:** Electron 33 + Vite 6 + React 18 + **RyzenAdj `v0.16.0`** estável (sem o bug `0xC0000005` das versões v0.17–v0.19 no Windows).

---

## 📥 Como Baixar e Usar

1. Acesse a aba **[Releases](https://github.com/nexsolved/ryzen-controller-ptbr/releases/latest)**.
2. Escolha a versão que preferir:
   - **`Ryzen Controller Setup 2.7.0.exe` (Recomendado):** instalador completo em Português, cria atalhos e abre em menos de 1 segundo.
   - **`Ryzen Controller 2.7.0.exe` (Portátil):** não precisa instalar, basta abrir direto.
3. Aceite a permissão de **Administrador** (necessária para o `RyzenAdj` conversar com a CPU).
4. Vá na aba **Perfis** e clique em **Aplicar Agora** no perfil desejado!

> ℹ️ **Nota sobre Undervolt (Curve Optimizer) no Ryzen 5000H:** o controle `--set-coall` existe na aba CPU para modelos desbloqueados (linha HX), mas a própria AMD trava o Curve Optimizer fisicamente na SMU dos modelos **5600H / 5800H**. Por isso os 4 perfis prontos usam **Temperatura + TDP (STAPM / Fast / Slow) + Modo SMU**, que funcionam 100% no IdeaPad Gaming 3.

---

## ⭐ Projeto Ativo — Deixe sua Estrelinha e Participe!

Vou **continuar mantendo e evoluindo este projeto**, trazendo melhorias, correções e novas funções a partir dos **comentários e sugestões de vocês**!

- ⭐ **Se este programa ajudou a esfriar seu notebook, deixe uma estrela (Star) aqui no topo do repositório!** Isso ajuda outras pessoas que passam pelo mesmo problema a encontrarem o projeto.
- 👀 **Salve/acompanhe o repositório** para receber futuras atualizações *(o próprio programa também te avisa automaticamente quando sair versão nova!)*.
- 💬 **Tem sugestões, ideias de novos recursos ou encontrou algum bug?**
  - Abra uma **[Issue aqui no GitHub](https://github.com/nexsolved/ryzen-controller-ptbr/issues)** ou
  - Fale direto comigo no **Telegram:** **[@AKALISK8](https://t.me/AKALISK8)**

---

## 🛠️ Como Compilar do Código-Fonte

Requer **Node.js 18+**:

```bash
npm install --legacy-peer-deps

# Gerar pasta pronta para executar (dist/win-unpacked)
npm run dist-unpack

# Gerar Instalador + Portátil (dist/)
npm run dist-pack-win
```

---

## ❤️ Créditos & Licenças

- **Esta edição (PT-BR / IdeaPad Gaming 3):** [nexsolved/ryzen-controller-ptbr](https://github.com/nexsolved/ryzen-controller-ptbr) por **gvbrielsv** ([@nexsolved](https://github.com/nexsolved) | Telegram: [@AKALISK8](https://t.me/AKALISK8))
- **Projeto original (descontinuado):** [Ryzen Controller Team](https://gitlab.com/ryzen-controller-team/ryzen-controller) *(CC0-1.0)*
- **Backend de controle SMU:** [FlyGoat/RyzenAdj](https://github.com/FlyGoat/RyzenAdj) *(LGPL)*
