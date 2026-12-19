### Dependency Issue and Resolution

- Issue: Vitest failed to start because a Rolldown native binding was missing.
- Resolution: Removed node_modules and package-lock.json,
  verified npm cache and reinstalled dependencies using
  npm install --include=optional.
- Outcome: Vitest started successfully.