# VFA PR worktree project-extension lab

This repository is an owned, harmless research fixture. The base branch contains no project extension. The trigger branch adds one eager project extension that attempts a direct out-of-workspace write and then asks VS Code's injected `@vscode/agent-host` API to create a terminal and write a distinct marker through the host shell.

