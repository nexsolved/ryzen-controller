<div align="center">

**[🇧🇷 Português (Brasil)](README.md)** &nbsp;|&nbsp; **🇺🇸 English**

# 🔥❄️ Ryzen Controller — Lenovo IdeaPad Gaming 3 Edition (PT-BR & EN)

**Modernized Ryzen Controller fork for Windows 10 / 11 — Lower CPU temperatures and control TDP on AMD Ryzen 5 5600H, Ryzen 7 5800H & Ryzen 5000H laptops (tuned for Lenovo IdeaPad Gaming 3 15ACH6)**

[![Download v2.7.0](https://img.shields.io/badge/⬇️%20Download-v2.7.0%20(Windows%2064--bit)-1e87f0?style=for-the-badge)](https://github.com/nexsolved/ryzen-controller-ptbr/releases/latest)
[![Telegram](https://img.shields.io/badge/Telegram-@AKALISK8-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/AKALISK8)
[![GitHub Stars](https://img.shields.io/github/stars/nexsolved/ryzen-controller-ptbr?style=for-the-badge&color=f5a623&label=⭐%20Stars)](https://github.com/nexsolved/ryzen-controller-ptbr/stargazers)

</div>

---

## 🎯 Why does this project exist?

Anyone who owns a **Lenovo IdeaPad Gaming 3 15ACH6 (Ryzen 5 5600H / Ryzen 7 5800H)** knows the struggle: the CPU easily hits **95°C–102°C**, the fans sound like a jet engine, and thermal throttling kicks in.

The original **Ryzen Controller was discontinued in 2021**, used an outdated `RyzenAdj` build, lacked Brazilian Portuguese translation, and completely closed when clicking the `X` button.

This fork was **rebuilt and modernized** to be fast, beginner-friendly (with clear explanations under every setting), and ready to download and run in seconds — in both **English** and **Brazilian Portuguese (PT-BR)**!

---

## 🧪 Real-World Thermal Test

The effect is **real, immediate, and noticeable** — both in temperatures and fan noise / keyboard comfort.

In the real test below on a **Lenovo IdeaPad Gaming 3 (Ryzen 7 5800H)**, capping the temperature limit to **`53°C`** with **`30W`** sustained TDP immediately held the CPU steady around **`55°C–57°C`** (**`56°C`** / **`5.7W`** live on the Status tab):

| ⚙️ Limit applied on CPU tab (`53°C` + `30W`) | 📊 Live result on Status tab (`56°C` / `5.7W`) |
| :---: | :---: |
| ![Applied limit 53°C and 30W](docs/screenshots/teste-limite-53c.jpg) | ![Live result 56°C and 5.7W](docs/screenshots/teste-resultado-56c.png) |

> 💡 **Tip:** for everyday use or gaming you don't need to cap as low as `53°C` — the **4 built-in tuned profiles** below give you the sweet spot between **cool temperatures (70°C–83°C)** and **full gaming FPS**!

---

## ⚡ 4 Ready-to-Use Tuned Profiles (1-Click Apply)

Not sure what values to use? Open the **Presets** tab (or right-click the **Windows system tray icon**) and pick a mode in 1 click:

![Ready-to-Use Profiles — Lenovo IdeaPad Gaming 3](docs/screenshots/perfis-prontos.jpg)

| Profile | 🌡️ Max Temp | ⚡ Sustained TDP | 🚀 Fast / Slow | 🔋 SMU Mode | 🎯 Best for |
| :--- | :---: | :---: | :---: | :---: | :--- |
| ❄️ **Cool / Daily Use** *(Recommended)* | `78°C` | `30W` | `38W / 34W` | Default | Daily work, browsing, studying & light gaming with quiet fans |
| 🎮 **Balanced Gaming** | `83°C` | `35W` | `45W / 40W` | Default | Gaming with GTX 1650 / RTX 3050 / 3060 — **10°C–15°C cooler with virtually the same FPS** |
| 🔥 **Max Performance** | `90°C` | `54W` | `65W / 55W` | `--max-performance` | Competitive gaming, video editing, rendering & compiling plugged in |
| 🔋 **Silent / Battery** | `70°C` | `18W` | `25W / 20W` | `--power-saving` | Whisper-quiet fans and longer battery life on the go |

---

## ✨ What's New & Improved

- 🌍 **Full Brazilian Portuguese (PT-BR) + English UI** (switch language anytime in the top bar) with clear explanations under each control.
- ⚡ **4 tuned profiles** calibrated for the Lenovo IdeaPad Gaming 3 thermal design.
- 📌 **Close (`X`) minimizes to the system tray:** never accidentally quit while tweaking settings! To fully exit, right-click the tray icon → **Exit / Quit**.
- 🖱️ **Quick profile switching** directly from the Windows system tray.
- 🛡️ **Native Administrator elevation**, official Ryzen Controller icon, and NSIS Windows Installer + Portable build.
- 🔄 **Automatic periodic re-apply (every 60s)** so Lenovo's BIOS doesn't reset your limits + automatic **AC vs. Battery** profile switching.
- 🔔 **Automatic GitHub Releases update checker** + new **About** tab with full credits.
- 🚀 **Modernized stack:** Electron 33 + Vite 6 + React 18 + stable **RyzenAdj `v0.16.0`** *(avoids the `0xC0000005` Windows crash bug present in v0.17–v0.19)*.

---

## 📥 How to Download & Use

1. Go to **[Releases](https://github.com/nexsolved/ryzen-controller-ptbr/releases/latest)**.
2. Download your preferred build:
   - **`Ryzen Controller Setup 2.7.0.exe` (Recommended):** full Windows installer, creates Desktop & Start Menu shortcuts, launches in **< 1 second**.
   - **`Ryzen Controller 2.7.0.exe` (Portable):** no installation needed — just download and run.
3. Accept the **Administrator (UAC)** prompt *(required for `RyzenAdj` to communicate with the CPU SMU)*.
4. Switch to English in the top bar (`🌐 Idioma`) if needed, open **Presets**, and click **Apply**!

> ℹ️ **Note on Curve Optimizer / Undervolt on Ryzen 5000H:** `--set-coall` is exposed on the CPU tab for unlocked HX chips, but AMD locks Curve Optimizer at the SMU level on mobile **5600H / 5800H** processors. The 4 built-in profiles use **Temperature + TDP (STAPM / Fast / Slow) + SMU Power Mode**, which work 100% reliably on the IdeaPad Gaming 3.

---

## ⭐ Actively Maintained — Star & Share Feedback!

I'm **actively maintaining and improving this fork** based on community feedback!

- ⭐ **If this helped cool down your laptop, leave a Star at the top of the repo** so other Ryzen laptop owners can find it too!
- 👀 **Watch / bookmark the repo** for upcoming updates *(the app also notifies you automatically when a new release drops)*.
- 💬 **Found a bug or have an idea/feature request?**
  - Open an **[Issue on GitHub](https://github.com/nexsolved/ryzen-controller-ptbr/issues)** or
  - Reach out on **Telegram:** **[@AKALISK8](https://t.me/AKALISK8)**

---

## 🛠️ Build from Source

Requires **Node.js 18+**:

```bash
npm install --legacy-peer-deps

# Build unpacked folder (dist/win-unpacked)
npm run dist-unpack

# Build Windows Installer + Portable EXE (dist/)
npm run dist-pack-win
```

---

## ❤️ Credits & Licenses

- **This fork (PT-BR / IdeaPad Gaming 3 Edition):** [nexsolved/ryzen-controller-ptbr](https://github.com/nexsolved/ryzen-controller-ptbr) by **gvbrielsv** ([@nexsolved](https://github.com/nexsolved) | Telegram: [@AKALISK8](https://t.me/AKALISK8))
- **Original project (discontinued):** [Ryzen Controller Team](https://gitlab.com/ryzen-controller-team/ryzen-controller) *(CC0-1.0)*
- **SMU Control Backend:** [FlyGoat/RyzenAdj](https://github.com/FlyGoat/RyzenAdj) *(LGPL)*
