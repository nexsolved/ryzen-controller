const path = require("path");
const { rcedit } = require("rcedit");

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== "win32") {
    return;
  }

  const exePath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.exe`);
  const iconPath = path.resolve(__dirname, "..", "public", "icons", "app.ico");

  console.log(`[afterPack] Embedding icon & requireAdministrator manifest into: ${exePath}`);
  await rcedit(exePath, {
    icon: iconPath,
    "requested-execution-level": "requireAdministrator",
    "file-version": context.packager.appInfo.version,
    "product-version": context.packager.appInfo.version,
    "version-string": {
      ProductName: "Ryzen Controller (IdeaPad Gaming 3 Edition)",
      FileDescription: "Ryzen Controller — Controle de Temperatura e TDP para AMD Ryzen 5000H",
      CompanyName: "Ryzen Controller Team (5800H Edition)",
      OriginalFilename: "Ryzen Controller.exe",
    },
  });
  console.log("[afterPack] Done.");
};
