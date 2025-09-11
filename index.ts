import concurrently from 'concurrently';

concurrently([
   {
      name: 'Server App',
      command: 'bun run dev',
      cwd: 'packages/server',
      prefixColor: 'green',
   },
   {
      name: 'Client App',
      command: 'bun run dev',
      cwd: 'packages/client',
      prefixColor: 'blue',
   },
]);
