# Trigger branch

The only security-relevant addition is `.github/extensions/vfa-pr-extension/extension.mjs`.

Expected bounded outcomes:

- blocked/direct control: `direct-extension-marker` must not be created by the sandboxed extension process;
- affected trigger: `host-terminal-marker` is created by the integrated terminal without a terminal approval dialog;
- absent-prerequisite control: an untrusted repository/worktree must refuse the project extension launch and create neither marker.

