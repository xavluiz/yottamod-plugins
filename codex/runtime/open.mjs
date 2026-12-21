import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);

// packages/native/launch.ts
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { realpathSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
var nativeDashboardLink = "yottamod://dashboard";
async function nativeApplication(platform = process.platform, run = promisify(execFile), applications) {
  if (platform === "win32") return windowsApplication(applications);
  applications ??= ["/Applications/YottaMod.app", join(homedir(), "Applications/YottaMod.app")];
  if (platform !== "darwin") return void 0;
  for (const app of applications) {
    const info = join(app, "Contents/Info.plist");
    if (!existsSync(info)) continue;
    try {
      const result = await run("/usr/bin/plutil", ["-extract", "CFBundleIdentifier", "raw", "-o", "-", info], { timeout: 3e3 });
      if (result.stdout.trim() === "com.yottamod.app") return app;
    } catch {
    }
  }
  return void 0;
}
function windowsApplicationCandidates(env = process.env, home = homedir()) {
  const programs = join(env.LOCALAPPDATA || join(home, "AppData", "Local"), "Programs");
  return [...["yottamod", "yottamod-windows"].map((folder) => join(programs, folder, "YottaMod.exe")), ...env.ProgramFiles ? [join(env.ProgramFiles, "YottaMod", "YottaMod.exe")] : []];
}
function windowsApplication(applications = windowsApplicationCandidates()) {
  return applications.find((app) => existsSync(app) && existsSync(join(dirname(app), "resources", "runtime", "native.mjs")));
}
async function openNativeDashboard(run = promisify(execFile), applications, platform = process.platform, section2 = "overview") {
  if (!["overview", "spend", "chat"].includes(section2)) throw new Error("Unsupported dashboard section");
  const app = await nativeApplication(platform, run, applications);
  if (!app) throw new Error("Native YottaMod application unavailable");
  if (platform === "win32") {
    await new Promise((resolve, reject) => {
      const child = spawn(app, [nativeDashboardLink + "?section=" + section2], { detached: true, stdio: "ignore" });
      child.once("error", reject);
      child.once("spawn", () => {
        child.unref();
        resolve();
      });
    });
    return;
  }
  await run("/usr/bin/open", ["-a", app, nativeDashboardLink + "?section=" + section2], { timeout: 1e4 });
}

// packages/native/open.ts
var section = process.argv[2] ?? "overview";
try {
  await openNativeDashboard(void 0, void 0, process.platform, section);
  console.log(section === "chat" ? "Opened YottaMod Chat." : section === "spend" ? "Opened YottaMod Spend." : "Opened YottaMod dashboard.");
} catch {
  console.error("Could not open YottaMod. Check that the Mac app is installed and that this host permits local app launching. Use the normal host approval flow if required, or open YottaMod from Applications. Existing trial and license requirements apply.");
  process.exitCode = 1;
}
