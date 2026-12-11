# Detection Log

Things noticed while building this project, in order.

| Step | What was detected                                                                                     | What was done                                           |
| ---- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1    | The home folder was not a git repo; no `reading-shelf` folder; `tree` missing; `gh` already installed | Created `~/reading-shelf` and ran `git init`            |
| 2    | `uvx` not installed, so the usual fetch server launcher was unavailable                               | Installed the fetch server in a Python venv instead     |
| 2    | New MCP servers are not loaded as tools until Claude Code restarts                                    | Tested both servers by calling them directly            |
| 3    | `gh` logged in as uitest72-boop                                                                       | Installed `tree` with Homebrew                          |
| 4    | npm skipped the `fsevents` install script                                                             | Ignored; harmless                                       |
| 4    | Prettier reordered `package.json` scripts                                                             | Expected: that is `prettier-plugin-packagejson` working |
| 5    | Vite demo files (`counter.js`, icons, assets) unused                                                  | Removed them                                            |

## Tests (2026-12-10)

| Type | Name                           | How installed                           | Where configured                | How used                                  | Proof                       |
| ---- | ------------------------------ | --------------------------------------- | ------------------------------- | ----------------------------------------- | --------------------------- |
| Tool | Node test runner (`node:test`) | Not installed; comes with Node v24.21.0 | `test` script in `package.json` | Runs `test/shelf.test.js` with `npm test` | 4 tests, 4 passed, 0 failed |

## One of each type (2026-12-10)

| Type       | Name       | How installed          | Where configured           | How used                      | Proof                     |
| ---------- | ---------- | ---------------------- | -------------------------- | ----------------------------- | ------------------------- |
| MCP server | filesystem | Already available      | Not in this project        | Called `list_directory`       | Listed the project folder |
| MCP server | fetch      | Already available      | Not in this project        | Called `fetch` on example.com | Returned "Example Domain" |
| Skill      | hello-test | Already available      | `hello-test` plugin        | Ran the skill                 | Greeting given            |
| Plugin     | hello-test | Already available      | Claude Code synced plugins | Ran its skill                 | Greeting given            |
| Package    | vite       | Already in the project | `package.json`             | `npm run build`               | Built with no errors      |

## PowerShell (2026-12-10)

| Type | Name             | How installed                                          | Where configured      | How used                       | Proof                                       |
| ---- | ---------------- | ------------------------------------------------------ | --------------------- | ------------------------------ | ------------------------------------------- |
| Tool | PowerShell 7.6.6 | Microsoft's signed installer (`.pkg`), run by the user | `/usr/local/bin/pwsh` | Ran a test command with `pwsh` | Printed "Hello from PowerShell" and `7.6.6` |

## Vinyl Vault (2026-12-10 UTC)

| Type         | Name                           | How installed      | Where configured                         | How used                               | Proof                                                         |
| ------------ | ------------------------------ | ------------------ | ---------------------------------------- | -------------------------------------- | ------------------------------------------------------------- |
| MCP server   | git                            | pip                | `.codex/config.toml`, launched with pipx | Checked installed version              | Success, 2026-12-10 15:00 UTC, 2026.12.5                      |
| MCP server   | memory                         | npm                | `.codex/config.toml`, launched with npx  | Checked installed version              | Success, 2026-12-10 15:00 UTC, 2.2.3                          |
| MCP tool     | `mcp__git__git_status`         | Provided by git    | `.codex/config.toml`                     | Requested repo-root call               | Unavailable, 2026-12-10 15:03 UTC, no exact tool in session   |
| MCP tool     | `mcp__git__git_log`            | Provided by git    | `.codex/config.toml`                     | Requested call with `max_count: 5`     | Unavailable, 2026-12-10 15:03 UTC, no exact tool in session   |
| MCP tool     | `mcp__memory__create_entities` | Provided by memory | `.codex/config.toml`                     | Requested entity “Vinyl Vault”         | Unavailable, 2026-12-10 15:03 UTC, no exact tool in session   |
| MCP tool     | `mcp__memory__read_graph`      | Provided by memory | `.codex/config.toml`                     | Requested graph read                   | Unavailable, 2026-12-10 15:03 UTC, no exact tool in session   |
| Plugin skill | `ping-check:ping-check`        | Plugin unavailable | No project entry                         | Looked for exact skill                 | Unavailable, 2026-12-10 14:57 UTC                             |
| Plugin skill | `diagnostics:inspect`          | Plugin unavailable | No project entry                         | Looked for read-only inspection        | Unavailable, 2026-12-10 15:03 UTC                             |
| Plugin skill | `ui-builder:ui-builder`        | Plugin unavailable | No project entry                         | Looked for exact skill before building | Unavailable, 2026-12-10 15:03 UTC                             |
| Tool         | jq                             | Already installed  | Homebrew binary                          | `jq --version`                         | Success, 2026-12-10 15:03 UTC, 1.8.2                          |
| Tool         | eza                            | Homebrew           | Homebrew binary                          | `eza --tree src test`                  | Success, 2026-12-10 15:03 UTC, 0.23.5 printed the folder tree |
| Code plugin  | eslint-plugin-sonarjs          | npm                | `eslint.config.js`                       | Checked code with ESLint               | Success, 2026-12-10 15:03 UTC, 4.2.3                          |
| Code plugin  | prettier-plugin-tailwindcss    | npm                | `.prettierrc.json`                       | Ran Prettier with the plugin enabled   | Success, 2026-12-10 15:03 UTC, 0.8.1                          |
| Package      | vite                           | Already installed  | `package.json`                           | Built the page                         | Success, 2026-12-10 15:03 UTC, 8.4.2                          |
| Package      | uuid                           | npm                | `package.json`                           | Generated five stable record IDs       | Success, 2026-12-10 15:04 UTC, 14.0.3                         |
| Package      | eslint                         | Already installed  | `eslint.config.js`                       | Ran `npm run lint`                     | Success, 2026-12-10 15:03 UTC, 10.16.0                        |
| Package      | prettier                       | Already installed  | `.prettierrc.json`                       | Formatted changed project files        | Success, 2026-12-10 15:03 UTC, 3.10.2                         |
| Package      | date-fns                       | npm                | `package.json`                           | Formatted acquisition dates            | Success, 2026-12-10 15:04 UTC, 4.4.0                          |
| Package      | lodash-es                      | npm                | `package.json`                           | Made readable links with `kebabCase`   | Success, 2026-12-10 15:04 UTC, 4.18.1                         |
| Package      | tailwind-merge                 | npm                | `package.json`                           | Merged card spacing and corner classes | Success, 2026-12-10 15:04 UTC, 3.7.3                          |
## Budget Buddy (2026-12-11 UTC)

| Type       | Name                | How installed                           | Where configured    | How used                                      | Proof                                             |
| ---------- | ------------------- | --------------------------------------- | ------------------- | --------------------------------------------- | ------------------------------------------------ |
| MCP server | filesystem          | npm via npx, version 2.3.0              | `.codex/config.toml` | Called `list_directory` on the repo           | Listed repo files and folders                    |
| MCP server | sequential-thinking | npm via npx, version 2.1.1              | `.codex/config.toml` | Planned JSON expense storage in four steps    | Four thought steps completed                     |
| Tool       | gh                  | Already installed with Homebrew, 2.101.0 | Homebrew binary     | Ran `gh auth status`                          | GitHub token is invalid; login is needed to push |
| Tool       | tree                | Already installed with Homebrew, 2.3.2   | Homebrew binary     | Ran `tree -a -L 2 -I 'node_modules|.git'`      | Printed the repo tree                            |
| Package    | rich                | pip in `.venv`                          | `requirements.txt`  | Printed the expense list as a table           | Sample expense appeared in the table             |
| Package    | typer               | pip in `.venv`                          | `requirements.txt`  | Defined the `add` and `list` commands         | Both commands ran                                |
| Plugin     | pytest-cov           | pip in `.venv`                          | `requirements.txt`  | Ran test coverage                             | 2 tests passed; reported 61% coverage            |
| Plugin     | pytest-html          | pip in `.venv`                          | `requirements.txt`  | Generated the self-contained HTML test report | `pytest-report.html` created                     |
