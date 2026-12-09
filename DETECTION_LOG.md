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
