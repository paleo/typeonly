# Instructions for Agent - TypeOnly

## Start every session with the project context

Run `npx -y alignfirst context` from the repository root once, as your first command in the session, whatever the task. It prints the project conventions, the documentation map, and the AlignFirst protocols.

### Essential Documentation

Always read before any investigation or work:

- `docs/architecture.md` — the packages and how they fit together
- `docs/code-style.md` — the conventions every change must follow

## Project conventions

Omit ticket IDs from commit messages. Without a ticket, name branches `<type>/<slug>`.
