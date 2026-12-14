# Changelog

All notable changes to Claude Usage Widget are documented here.
Newest releases at the top. Format inspired by [Keep a Changelog](https://keepachangelog.com).

---

## [Unreleased]

### Added
### Changed
### Deprecated
### Removed
### Fixed
### Security

## [1.18.1-gtrows.1] - 2026-12-14

### Fixed
- Verify and flush configuration writes before replacing the active file. Save settings and history retention changes together.
- Restore missing, truncated or malformed configuration from a local recovery copy and archive damaged data before replacement.
- Recover older usage history with stray characters after a numeric quota value when the affected field can be isolated.

## [1.18.0-gtrows.1] - 2026-11-25

### Added
- Add in-app update checks, download progress, and an explicit restart action for supported installations.
- Enable native updates for Linux AppImage installations. Install this release manually once to get the updater.

### Changed
- Ship Windows and Linux builds in this release. Windows Setup and Portable keep the manual download flow. Linux package-manager installations continue updating through their package manager.
- Defer macOS builds until Developer ID signing and notarization are available.

### Security
- Require a trusted Authenticode signature from the configured publisher before launching a native Windows update installer.

## [1.17.5-gtrows.1] - 2026-11-04

### Changed
- Fit normal and compact windows to their visible content, growing and shrinking when graphs, tables, account lists, or Settings change.

### Fixed
- Limit the window to 70% of the current display's usable height and enable scrolling only when content exceeds that limit.
- Preserve scroll positions while measuring content, and keep Settings reachable without a second outer scrollbar.

## [1.17.4-gtrows.1] - 2026-11-03

### Changed
- Use a fixed window size for each view mode, with scrolling for content that exceeds the available height.

### Fixed
- Stop content changes, refreshes, graph/history controls, account setup, and Settings from resizing or moving the window.
- Keep compact Settings reachable after scrolling, and restore compact startup positioning above the tray.

## [1.17.3-gtrows.1] - 2026-11-03

### Changed
- Replace the full-screen account-switch loader with in-place placeholders, a subtle progress indicator, and a short fade transition.

### Fixed
- Keep the window size unchanged during cached and slow account switches, including changes to graph visibility while loading.
- Respect reduced-motion preferences and ignore stale account presentation updates.

## [1.17.2-gtrows.1] - 2026-11-03

### Changed
- Show Add account only in Settings.
- Place account switching below the session and weekly usage cards while keeping it available in compact and error views.

## [1.17.1-gtrows.1] - 2026-11-03

### Fixed
- Keep the Add account window at its content height instead of repeatedly shrinking with the viewport.
- Include widget borders in automatic height measurement and restore the setup form after a small-window transition.

## [1.17.0-gtrows.1] - 2026-11-03

Independent account monitoring and desktop themes contributed by KadirOzturkk in PR #2.

### Added
- Independent account monitoring for local Claude Code and Codex subscription profiles, alongside Claude web and OpenAI API accounts.
- Glass and Graphite desktop themes with dark, light, and system appearance modes.
- Account-scoped history retention, disconnected-account history browsing, and API billing charts.

### Changed
- Improve macOS tray activation, Dock visibility, window recovery, and clean shutdown.
- Use native macOS menu bar percentages and monochrome Retina tray icons.

### Fixed
- Preserve unrelated account history during refresh and prevent delayed settings saves from changing another account's retention policy.
- Keep API billing separate from local Codex subscription metadata and normalize quota history when switching used/remaining display modes.
- Preserve the quota display and CLI options from v1.16.4-gtrows.2.
- Pin Linux packaging to Ubuntu 24.04 so the bundled FPM remains compatible with RPM buildroot handling.

## [1.16.4-gtrows.2] - 2026-05-29

GTRows fork. Fixes Codex local quota display and adds user-selectable quota direction.

### Added
- Codex quota display setting for used percentage (`0` to `100`) or remaining percentage (`100` to `0`)
- CLI support for `--quota-display used|remaining` and `CODEX_QUOTA_DISPLAY`

### Fixed
- Codex local rate-limit logs now drive 5-hour and weekly quota bars without requiring the OpenAI usage API
- Recent Codex premium exhaustion is mapped to 5-hour quota exhaustion while preserving weekly usage
- Codex history entries preserve provider and quota-display mode for consistent chart rendering

## [1.16.4-gtrows.1] - 2026-05-25

GTRows fork. Emergency fix for Codex usage refresh and visible fetch errors.

### Fixed
- Codex usage requests now use valid OpenAI daily bucket limits for the 7-day window
- Codex fetch errors now appear in the widget instead of only disappearing into DevTools
- Codex main cards now show 7-day request count and cost instead of Claude quota percentages

## [1.16.3-gtrows.1] - 2026-05-25

GTRows fork. Emergency fix for the Codex login flow.

### Fixed
- Codex login now opens the OpenAI admin key page instead of doing nothing
- OpenAI admin key URLs are allowed by the external-link security allowlist
- Codex manual entry now labels the credential as an OpenAI admin key and shows provider-specific guidance and errors

## [1.16.2-gtrows.1] - 2026-05-25

GTRows fork. Emergency login fix for account naming.

### Fixed
- Login account name input is editable in Electron and starts with a provider-specific default value
- Manual and browser login save a default account label when the field is left unchanged or empty

## [1.16.1-gtrows.1] - 2026-05-25

GTRows fork. Patch release for stable GitHub release publishing and update-link handling.

### Fixed
- GitHub build workflows now publish fork builds as stable releases instead of prereleases
- Update notifications now open the actual latest release URL instead of GitHub's stable-only `/releases/latest` redirect

## [1.16.0-gtrows.1] - 2026-05-15

GTRows fork. Adds multi-account support, introduces Codex/OpenAI usage support,
and ports the project automation files from Claude Code conventions to Codex.

### Added
- Shared provider/account model for Claude and Codex accounts
- Multiple saved accounts with an active-account selector in the settings drawer
- Provider picker and account label input on the login screen
- Codex/OpenAI organization usage and costs fetching through the OpenAI Usage and Costs APIs
- CLI support for `claude-usage login --provider codex --key K`
- CLI support for `OPENAI_ADMIN_KEY` / `OPENAI_API_KEY` as Codex credentials
- Codex-ready `.codex/` hooks, scripts, docs, command files, and hook tests
- `AGENTS.md` project guidance and AGENTS drift checker for Codex workflows

### Changed
- Legacy single-account Claude credentials are read as the default Claude account
- Credential storage now separates account metadata from encrypted per-account secrets
- `fetch-usage-data` dispatches by active provider instead of assuming one Claude session
- README now documents Claude + Codex usage, multi-account setup, and CLI provider flows
- Template setup, audit, usage-log, manifest, and plugin-pin helpers now target Codex paths

### Fixed
- Language-change re-render now calls the existing `updateUI` path instead of a missing renderer function
- Hook test suite now runs from `.codex/hooks/tests`

## [1.15.0-gtrows.1] - 2026-05-08

GTRows fork. Drops the no-op auto-fire feature, adds full tr/en localization,
a manual update-check button, and fixes the settings drawer drag regression.

### Added
- Settings drawer Language selector (tr / en) with hot-swap, persisted via electron-store
- Settings drawer "Check for updates" button under a new `07 Updates` group, with inline status (idle / checking / up-to-date / available / failed) and last-checked timestamp
- Shared `src/shared/i18n.js` home-grown `t()` seam plus `tr` / `en` locale catalogs (~247 keys per locale, covering renderer, tray menu, dialogs, and CLI surfaces)
- `get-language` / `set-language` IPC and `language-changed` broadcast; preload exposes `getLanguage`, `setLanguage`, `onLanguageChanged`

### Changed
- Tray menu, tooltip, dialog titles, renderer DOM, notifications, and the full `bin/cli.js` help/output now resolve through `t()`; default UI language is `tr` per `CLAUDE.md`
- `check-for-update` IPC handler resolves with an `ok` boolean so the renderer can distinguish transport failure from a clean "up to date" result

### Removed
- Auto-fire 5-hour-window-renewal feature (modules, IPC handlers, schema keys, tests, settings UI). The v1.14 implementation shipped a placeholder payload that did not actually start a real 5h window; rather than research the billable claude.ai endpoint we have dropped the feature. `apiKey` / `apiKey_encrypted` store entries are silently cleaned up at boot

### Fixed
- Settings drawer drag regression: `.settings-overlay` no longer occludes the title-bar `-webkit-app-region: drag` while the drawer is open

## [1.14.0-gtrows.1] — 2026-05-07

GTRows fork. Auto-renew the active 5-hour usage window the moment it expires,
and soft-deprecate the peak-hour throttle indicator.

### Auto-window-renewal
- Background scheduler arms on every fresh `data.five_hour.resets_at` and fires once when that timestamp passes, even when the widget is unfocused or in tray
- Single-flight dispatcher with 60s debounce and idempotent re-arm
- User-selectable channel:
  - Web session: minimal `(smallest model, 1-char prompt, max_tokens=1)` request via the existing claude.ai session — burns one quota message, no dollar cost
  - Anthropic API key: separate paid channel via Node `fetch` — no quota burn, no bot-flag risk
- API key stored encrypted via Electron `safeStorage` (same policy as `sessionKey`; plain-text fallback only when encryption is unavailable)
- Settings drawer gains an Auto-renew window toggle, channel selector, and masked API-key input with save / clear / status indicator

### Peak-throttle (soft-deprecated)
- Default off; promo card removed from the renderer; `get-peak-throttle-status` IPC handler and preload bridge dropped
- `src/shared/peak-throttle.js` and its 13 vitest cases retained for re-use

### Tests
- 14 test files / 118 vitest cases green, including 7 scheduler, 5 web-channel, 8 dispatcher, 9 api-channel, and 1 schema/apiKey-preservation specs

## [1.13.0-gtrows.1] — 2026-04-18

GTRows fork. Keyboard shortcuts for every widget control.

### Keyboard shortcuts
- `Ctrl/Cmd + R` refresh, `G` graph, `H` history, `M` compact, `P` pin, `,` settings, `Q` quit
- Shortcuts are window-focused and skip editable targets (inputs, textareas)
- Default Electron menu disabled (`Menu.setApplicationMenu(null)`) so `Ctrl+R` no longer reloads the renderer
- Settings → `06 Shortcuts` section lists all mappings with mono keycaps; mod key renders as `⌘` on macOS, `Ctrl` elsewhere
- Title-bar button tooltips now include the shortcut hint

## [1.12.0-gtrows.1] — 2026-04-17

GTRows fork. Surfaces Anthropic's 2026-03-26 peak-hour session throttle and expands Linux packaging.

### Peak-hour throttle indicator
- Tray icon shows an edge-to-edge red underline whenever the user is inside the peak window (5–11 AM PT / 8 AM–2 PM ET / 1–7 PM GMT, Mon–Fri)
- Dashboard gains a thin card under Session / Weekly with a `PEAK` / `OFF-PEAK` chip, `Throttled` vs `Normal rate` label, countdown to the next boundary, and the peak window translated to the local time zone

### Update check
- Fork prereleases now surface: `/releases?per_page=20` replaces `/releases/latest`, compared with the shared semver helper

### Linux packaging
- Adds RPM, DEB, Pacman, and tar.gz targets for both x64 and arm64, alongside the existing AppImage

### CI
- Tests no longer try to restore an npm cache (package-lock.json is gitignored)
- macOS build is manual-only until notarization secrets are configured

## [1.11.0-gtrows.1] — 2026-04-15

GTRows fork. CLI improvements plus a rework of the tray mascot.

### Tray / Mascot
- Animate mascot now renders the mascot at 64px so the OS downscale stays sharp, with larger motion deltas (scale pulse, head tilt, eye darts, color flash) that read at 16–24px
- New setting Mascot animation length (1–60s, default 2s) scales the full play to the requested duration
- New setting Pause between plays (0–600s, default 10s) holds the big-number tray icon between animations, so the tray is not in constant motion
- Launch renders the big number first; the mascot plays only after the first pause elapses
- Animate mascot toggle now dedicates the tray to the mascot cycle when on, rather than appending it to the number frame

### CLI
- `claude-usage history --since N --format csv|json [--output FILE]` reads the desktop widget's stored history without going through Electron
- `claude-usage doctor` diagnoses credentials (env vs file), widget store presence, and live API reachability
- `claude-usage prompt --segments 5h,7d,opus,sonnet,extra` selects which usage segments render inline
- `claude-usage prompt --cache N` caches the latest response for N seconds, so shell prompts redraw without hitting the API each keystroke
- Prompt snippets under `docs/prompts/` updated to lead with `--cache 60`

### Settings / Data
- Settings → Data → Export history now offers a date-range selector (All / 24h / 7d / 30d / 90d) before exporting CSV/JSON

### Tests
- New vitest coverage for `src/cli/api.js` (error mapping, fetchUsage merging), `src/cli/widget-store.js` (cross-platform store paths), and expanded `settings-schema` and `cli/render` cases
- Test count climbs from 55 → 72, all green on Node 18 + 20

## [1.7.1] — 2026-03-21

### New Features
- Configurable auto-refresh interval — set polling frequency via settings (15s, 30s, 1min, 2min, 5min)
- Auto-refresh pauses when settings panel is open, resumes cleanly on Done
- Refresh button visible in compact mode with clockwise spin animation during refresh
- Dynamic threshold colors — all usage bars now display orange/red based on warning/danger thresholds set in settings

### Enhancements
- Graph and expanded rows state persists across restarts — app reopens exactly as you left it
- Compact mode fully persists including graph/expanded state when toggling between modes

### Bug Fixes
- Settings save crash fixed — `refreshInterval` undefined was crashing electron-store on Done
- Compact mode no longer blows to full size on every data refresh
- Graph visibility correctly restored when exiting compact mode
- Graph redraws immediately when time format changes in settings
- Settings/refresh/graph buttons hidden on login screen
- Settings overlay resize corrected to 288px
- Stop countdown timer on logout — prevents stale timers running after logout
- Reset alert state on logout/relogin — new session no longer inherits suppressed alerts
- In-flight fetch guard — overlapping refresh calls from manual, tray, timer, and reset triggers are now dropped rather than piling up
- Periodic always-on-top re-assertion (5-second interval) — prevents z-order loss from hidden BrowserWindows, alt-tab, window manager shortcuts, and other disruptions

### macOS
- Widget width 590px on macOS vs 560px on Windows/Linux — prevents date/time column clipping
- `NSHumanReadableCopyright` added to mac `extendInfo` for correct About dialog display
- Code signing and notarization support — macOS builds are now properly signed with Developer ID and notarized by Apple (no more Gatekeeper warnings)

### Security
- Content-Security-Policy header added — renderer locked to self-only resources
- URL validation with allowlist — only claude.ai, github.com, and paypal.me permitted via shell.openExternal
- Google Fonts dependency removed — Libre Baskerville bundled locally, no external network call on startup
- OS keychain storage for sessionKey — Windows DPAPI and macOS Keychain integration for secure credential storage
- History rotation cap (10,000 samples max) — prevents unbounded growth

### Optimization
- Debounced window position writes on drag — reduces disk I/O churn
- Debounced compact mode and view state saves — eliminates lag during compact mode transition
- Settings panel layout consolidated into 2-column rows
- Dark mode disclaimer, dropdown option, and version label colors corrected

### Docs
- Updated screenshots for main view and settings panel

---

## [1.7.0-beta.2] — 2026-03-18 — Pre-release

Beta build for testing. Not intended for general use.

### Bug Fixes
- Stop countdown timer on logout — prevents stale timers running after session ends
- Reset alert state on logout/relogin — new session no longer inherits suppressed alerts
- In-flight fetch guard — overlapping refresh calls are now dropped rather than queued
- Settings save crash fixed — undefined `refreshInterval` no longer crashes electron-store on save

### macOS
- Widget width increased to 590px — prevents date/time column clipping
- `NSHumanReadableCopyright` corrected in About dialog

### Improvements
- Debounced window position writes on drag — reduces disk I/O
- Debounced compact mode and view state saves
- Settings panel layout consolidated into 2-column rows
- Dark mode colors corrected for disclaimer, dropdowns, and version label

### Build
- App version now correctly reflects beta tag in About dialog
- Pre-release flag set automatically based on tag name

---

## [1.7.0-beta] — 2026-03-18 — Pre-release

Beta build for testing. Not intended for general use.

### Included
- Configurable auto-refresh interval
- Refresh button visible in compact mode
- Auto-refresh pauses while settings is open
- Graph and expanded rows state persists across restarts
- Compact mode state fully persists
- Graph visibility fix when exiting compact mode
- Settings panel polish — consolidated layout, dark mode colors, correct version label

---

## [1.7.0] — 2026-03-15

### New Features
- **Usage History Graph** (contributed by cwil2072) — toggleable line graph showing up to 7 days
  of session and weekly usage history. Snapshots persisted locally so history survives restarts.
  Session and Weekly lines always shown; Sonnet and Extra Usage appear when those sections are visible.
  Graph button highlights purple when active. Tooltip shows exact timestamp and value on hover.
- **Currency support** — Extra Usage row now displays the correct currency symbol (€, £, $)
  based on the user's account billing currency. Falls back to ISO code for unmapped currencies.

### Improvements
- Refresh icon animation — refresh button now spins during both manual and automatic refreshes
- Always show widget when logged in — shows 0% and "Not started" when no active session exists
- macOS widget width increased from 530px to 560px to prevent date/time clipping on higher-DPI displays

### Bug Fixes
- macOS minimize/restore (contributed by cwil2072) — widget now minimizes to Dock and reliably
  restores when Dock icon is clicked. Windows behavior unchanged.
- Alert crash fix — missing `Notification` import in main.js caused uncaught ReferenceError
  and app crash whenever a usage alert fired
- Weekly limit always visible — fixed bug where widget showed "No Usage Yet" between session
  windows even when weekly usage data was present

---

## [1.6.0] — 2026-03-10

### New Features
- **Usage Alerts** — native OS desktop notifications when usage crosses configurable thresholds.
  Covers both Current Session and Weekly Limit. Smart startup seeding prevents surprise alerts
  on launch. Alerts reset automatically when a usage window resets. Enabled by default.
- **Compact Mode** — minimal view showing just the two progress bars.
  Collapse via ‹ chevron on left edge, expand via › chevron on right edge of compact view.
  Also toggleable from Settings panel. Mode persisted across restarts.

---

## [1.5.3] — 2026-03-09

### Improvements
- Improved update check frequency — now checks at startup, at each 5-hour session reset,
  and once every 24 hours as a background fallback. Previously only checked once at startup.

---

## [1.5.2] — 2026-03-09

### New Features
- **Linux support** — pre-built AppImage packages for x86_64 and arm64.
  No installation required. Compatible with most modern Linux distributions.

---

## [1.5.1] — 2026-03-07

### Improvements
- Extra Usage row now shows ON/OFF badge so users can see at a glance whether extra
  usage is enabled. Previously showed 0% with no explanation when disabled.

---

## [1.5.0] — 2026-03-07

### New Features
- **Update notifications** — widget checks for new releases at startup. Dismissible banner
  appears when a newer version is available. Current version shown in Settings panel.
- **Configurable date and time formats** — two new settings:
  - Time Format: 12h (3:59 PM) or 24h (15:59)
  - Date Format: Mar 13 / Fri Mar 13 / Fri Mar 13 + time

### Bug Fixes
- Fixed Extra Usage row alignment — now uses correct 5-column grid
- Update banner correctly expands/contracts widget height
- Settings panel height increased for new format options
- Extra Usage section spacing improved when expanded

---

## [1.4.0] — 2026-03-02

### New Features
- **macOS support** — native build with .icns icon, menu bar tray, Dock support,
  auto-start via Login Items, and DMG installer for arm64 and x64.
- **Settings panel** — launch at startup, always on top (now user-controlled), hide from
  taskbar, theme selector (Dark/Light/System), configurable warning thresholds.
- **Improved main widget layout** — 5-column grid with labeled headers. Elapsed column
  shows circular timer. Resets In shows countdown. Resets At shows local clock time.

### Improvements
- Rounded corners matching Windows 11 and macOS system window style
- Tray icon now uses app logo instead of default Electron robot icon
- Window position saved and restored automatically
- Fresh-user state shows "Not started" instead of ambiguous dashes

### Notes
- macOS users: if Gatekeeper shows "app is damaged", run `xattr -cr /Applications/Claude\ Usage\ Widget.app`
  This is a Gatekeeper issue, not file corruption. Notarization is on the roadmap.

---

## [1.3.0] — 2025-12-19

### New Features
- **Session auto-recovery** — when a session expires, the widget attempts silent reconnect
  via a hidden browser window using existing browser cookies. If successful within 15 seconds,
  the widget resumes without user interaction. Falls back to manual login if it fails.
- Auto-login status UI — shows spinner with status message during reconnect attempt.

---

## [1.2.0] — 2025-12-17

### New Features
- Window position remembered and restored on restart
- Clear messaging when usage data is unavailable

### Improvements
- New application icon
- Small UI refinements for smoother first-run experience
- More resilient handling of edge cases when fetching usage data

---

## [1.0.0] — 2025-12-15

Initial release.

### Features
- Real-time usage monitoring — current session (5-hour rolling window) and weekly (7-day) limit
- Visual progress bars with color-coded warnings (yellow at 75%, red at 90%)
- Live countdown timers — circular displays showing time until limit resets
- Auto-refresh every 5 minutes, auto-refresh when limits reset
- Always-on-top floating widget, minimize to system tray
- Draggable window positioning
- Clean dark theme, secure login via Claude.ai
- Settings panel with logout option and manual refresh button
- Windows 10+ support
