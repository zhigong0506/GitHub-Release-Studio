# GitHub Release Studio

[简体中文](README.md) | English

GitHub Release Studio is a Chromium Manifest V3 extension (Chrome 120+) that brings a Simplified Chinese interface, enhanced release assets, and a download queue to github.com, with optional mirror acceleration for GitHub access.

## Highlights

- **Simplified Chinese UI**: Bundles the github-chinese dictionary. Automatically switches to Chinese README files when available and offers a "Show original / Show Chinese" toggle, optional bilingual display (inline, brackets, or hover), and localized time formatting.
- **Release asset enhancements**: Shows asset download counts, supports filtering by Windows, macOS, Linux, Android, or not downloaded, select-all and batch downloads, and copying the current releases page link.
- **Floating download panel**: Adds a panel at the bottom-right of release pages with platform and not-downloaded filters, select-all scoped to the current filter, a copy-releases-link button, and ordinary-click capture for assets inside the release assets area.
- **Mirror acceleration (off by default)**: One master switch, "GitHub access acceleration". Speed-test all candidates first, then check the mirrors you want, grant access, and add them to the backup pool. The pool automatically selects the lowest-latency healthy mirror and falls back on failure. Includes a probe report and multi-select domain permission management.
- **Reliable downloads**: Supports native browser downloads and concurrent ranged downloads with bandwidth-based lane assignment, verifies SHA-256 when GitHub provides it, and falls back to official direct downloads when a mirror segment fails or its permission is revoked.
- **Privacy and safety boundaries**: Tokens are sent only to the official GitHub API. Mirror requests are anonymous and carry no Token, Cookie, or Referer, and only handle small assets confirmed public by the official anonymous API and carrying an official digest. No DNR global redirects are used. Login, password, and non-GET forms may only submit to official GitHub.

## Installation

1. Download `GitHub-Release-Studio-1.1.0.zip` from [Releases](https://github.com/zhigong0506/GitHub-Release-Studio/releases/latest) and extract it to a permanent directory. Alternatively, run `npm ci && npm run package` locally and use `dist/GitHub-Release-Studio-1.1.0/`.
2. Open `chrome://extensions/`, enable Developer mode, click "Load unpacked", and select the directory containing `manifest.json`.
3. Open the extension from the toolbar, enter `owner/repo` or a GitHub repository URL, then scan and choose a release and assets. You can also use the floating panel on release pages.
4. To uninstall, click "Remove" in `chrome://extensions/`. Files already downloaded to disk are not deleted.

## Permissions and credentials

| Permission | Purpose |
| --- | --- |
| `storage` | Stores settings, download history, the session queue, and the optional Token. |
| `downloads` | Creates and manages browser downloads, including progress, pause, resume, and cancel. |
| `contextMenus`, `notifications`, `alarms` | Release page entry points, download completion notifications, and probe cache cleanup. |
| `scripting` | Registers the notice, mirror-switch, and download-capture scripts only for authorized and enabled web-mirror origins. |
| `webNavigation` | Detects failed top-level GitHub navigations (such as `ERR_CONNECTION_CLOSED`) and, only when mirroring is enabled and the official anonymous API confirms the repository is public, replaces the current tab with an authorized mirror. Other sites are not observed. |
| `offscreen` | Downloads segments, assembles files, and verifies SHA-256 in a hidden document. |
| Official GitHub domains | `github.com` for page features, `api.github.com` for metadata, GitHub asset domains for direct downloads, and `raw.githubusercontent.com` to refresh mirror candidates. |
| Optional HTTPS origins | Granted per full HTTPS origin. Custom mirrors may use a public HTTPS IPv4 address with a non-default port (for example `https://1.1.1.1:8092/`); HTTP, loopback, private, reserved addresses, paths, queries, fragments, and credentials are rejected. |

Public repositories do not require a Token. To scan private repositories, enter a Personal Access Token with read access in the settings page. The Token is sent only to the official GitHub API, is never shown back in the input, and can be removed at any time. Downloading private assets relies on the browser's login session on official GitHub; a Token cannot replace a web login. Content scripts cannot read Token storage, and the extension refuses to save a Token when trusted-context isolation cannot be enabled.

## Mirror routes

- **Off by default**: Turning off the master switch returns to official GitHub direct connections and aborts in-flight mirror segments. Turning it off does not revoke browser permissions already granted to mirror origins.
- **Probe first, then authorize**: Speed tests cover all candidate routes. Unauthorized origins measure first-packet latency through anonymous `no-cors` requests to a public neutral target and are labeled "Precheck" in the UI. Authorized origins test real web availability and download bandwidth for the first 256 KiB of a public asset with an official digest.
- **Checked rows form the backup pool**: After checking unauthorized rows, click "Authorize and set as backup" to request permissions in one gesture, add them to the pool, and turn on the master switch, followed by automatic re-probing. When only authorized rows change, click "Apply backup selection". Origins not checked into the pool are never selected automatically.
- **Automatic selection**: The web "Auto (lowest latency)" mode probes only enabled backup routes in real time and picks the lowest-latency healthy mirror. The dropdown can prefer a specific route and falls back to the fastest available route in the pool when it fails. Before opening a mirror, the target repository page is probed; if no mirror is available, an error is shown instead of an error or landing page.
- **Automatic fallback and same-tab replacement**: When a top-level GitHub navigation fails with a connection error such as `ERR_CONNECTION_CLOSED`, if mirroring is enabled and the official anonymous API confirms the repository is public, the same tab is replaced with the lowest-latency authorized mirror. Subframes, login / account / sensitive paths, asset download links, and non-GitHub URLs are ignored. The manual "Open mirror" action overwrites the current tab when it is the same GitHub repository and opens a new tab otherwise; when the official anonymous API is unreachable or rate-limited, the repository is not sent to mirrors.
- **Mirror download boundary**: Only assets confirmed public by the official anonymous GitHub API, carrying an official SHA-256 digest, and within 128 MiB and the configured segment limit are eligible. Mirror requests carry no Token, Cookie, or Referer; mirror operators can still see public asset URLs and connection metadata.
- **Web mirrors**: Once authorized and enabled, mirror pages show a notice bar, can return to the source site, switch mirrors on rate limiting, rewrite links, and enqueue release assets on real clicks. Login, password, and non-GET forms may only submit to official GitHub. Account and sensitive paths, including percent-encoded forms, are never rewritten to mirror URLs. Links to other repositories stay on the official site. Switching mirrors keeps only the GitHub path and does not forward query strings or fragments.
- **Cache and permissions**: Probe caches expire by type and are cleaned by the background alarm (web 10 minutes, precheck 5 minutes, bandwidth 5 minutes, with shorter failure TTLs). The "Advanced" settings section supports multi-select grant or revoke. Revoking a permission aborts in-flight segments for that mirror, removes it from the backup pool, and falls back to official direct connections.

## Known limitations

- Anonymous API access is subject to rate limits and network reachability. Missing download counts are never shown as zero, and site navigation continues to work independently.
- Only ordinary clicks inside the release assets area on official GitHub are captured; source archives, body links, and modifier-key clicks are not. Click capture can be disabled in settings.
- Anonymity applies to the extension background's API probes, speed tests, and Range downloads, not to third-party mirror pages the user opens directly. Links, forms, and scripts on mirror pages remain under the third-party site's control.
- Ranged downloads require correct HTTP Range support; otherwise the extension falls back to a native browser download. The session queue does not survive a browser restart, and native download resumption depends on the browser and server. A browser `FILE_FAILED` error usually points to download directory permissions or security software.
- The translation dictionary does not translate user-authored content and does not cover every page or layout.

## Repository layout

| Path | Description |
| --- | --- |
| `extension/src/*.ts`, `types.d.ts` | Extension sources and shared types. Strict TypeScript; `tsc` emits `.js` next to each source file (build outputs are not tracked). |
| `extension/` | `manifest.json`, HTML / CSS, icons, `NOTICE.txt`, and third-party licenses. |
| `integration/`, `vendor/github-chinese/` | Translation engine adapter and the locally bundled dictionary core (MIT). |
| `tests/` | `node:test` automated tests; `ego-ui.mjs` is a simulated-page smoke script. |
| `build.mjs`, `package.py` | Translation bundle build and release package generation. |

## Build and verification

Requires Node.js 22+ and Python 3. Run in the project directory:

```bash
npm ci
npm run typecheck
npm run build
npm test
npm run package
```

`npm run build` compiles `extension/src/*.ts` with `tsc` and bundles the translation scripts. `npm run package` rebuilds, runs tests, and creates the unpacked directory and ZIP under `dist/`. The packaging script checks manifest references, ZIP integrity, and per-file consistency between the ZIP and unpacked directory. `npm test` and `tests/ego-ui.mjs` use fixtures or simulated APIs and do not replace real-browser acceptance after installation.

## License

Released under the [Apache License 2.0](LICENSE). Upstream sources, modifications, and third-party licenses are listed in `NOTICE.txt` and `licenses/`.
