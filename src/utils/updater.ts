import { compareVersions } from "compare-versions";

export const GITHUB_OWNER = "nexsolved";
export const GITHUB_REPO = "ryzen-controller-ideapad-gaming-3";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const CURRENT_APP_VERSION = "2.7.0";

export type UpdateCheckResult = {
  hasUpdate: boolean;
  currentVersion: string;
  latestVersion: string;
  releaseUrl: string;
  releaseName?: string;
  error?: string;
};

function normalizeSemver(tag: string): string {
  const cleaned = tag.trim().replace(/^v/i, "").split("-")[0];
  return /^\d+(\.\d+){0,2}$/.test(cleaned) ? cleaned : "0.0.0";
}

export async function checkForGithubUpdate(): Promise<UpdateCheckResult> {
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;
  try {
    const response = await fetch(apiUrl, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    });

    if (response.status === 404) {
      return {
        hasUpdate: false,
        currentVersion: CURRENT_APP_VERSION,
        latestVersion: CURRENT_APP_VERSION,
        releaseUrl: GITHUB_RELEASES_URL,
      };
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawTag = String(data?.tag_name || "");
    const latestClean = normalizeSemver(rawTag);
    const currentClean = normalizeSemver(CURRENT_APP_VERSION);

    const hasUpdate = latestClean !== "0.0.0" && compareVersions(latestClean, currentClean) > 0;

    return {
      hasUpdate,
      currentVersion: CURRENT_APP_VERSION,
      latestVersion: rawTag || CURRENT_APP_VERSION,
      releaseUrl: data?.html_url || GITHUB_RELEASES_URL,
      releaseName: data?.name || rawTag,
    };
  } catch (err: any) {
    return {
      hasUpdate: false,
      currentVersion: CURRENT_APP_VERSION,
      latestVersion: CURRENT_APP_VERSION,
      releaseUrl: GITHUB_RELEASES_URL,
      error: String(err?.message || err),
    };
  }
}
