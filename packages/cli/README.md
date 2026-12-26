# @kerdosui/cli

Add [Kerdos UI](https://ui.kerdos.in) components to your project as source code.

```bash
# New project: Next.js, Vite, React Router or Astro
npx kerdos@latest create my-app

# Existing project
npx kerdos@latest init
npx kerdos@latest add button card dialog
```

`kerdos` is the short name for this package. `npx @kerdosui/cli@latest ...` does exactly the same thing, and both are released together at the same version.

The command is `kerdos` once installed. It works with Next.js, Vite, React Router (and Remix) and Astro, and needs Node 18+, React 18 or 19 and Tailwind CSS 4. For Tailwind CSS 3 projects, use `kerdos@0.9`.

## Commands

| Command | What it does |
| --- | --- |
| `kerdos create [dir]` | Writes a starter project with Tailwind CSS 4 and the theme set up, installs it, and adds a few components. `--template next\|vite\|react-router\|astro`. |
| `kerdos init` | Detects your setup, writes `kerdos.json`, adds the theme to your global CSS, and copies the core files. In an empty folder it offers to create a project. |
| `kerdos add [names...]` | Copies components, blocks and the items they depend on, and installs their npm packages. Opens a picker with no names. `--all` adds every component. |
| `kerdos list` | Lists the registry. `--json` for scripts. |
| `kerdos diff [components...]` | Shows how installed files differ from the registry. |
| `kerdos update [components...]` | Replaces installed files with the registry version, asking before each overwrite. |

Run any command with `--help` for its options. Files you have edited are never replaced without confirmation. Use `--registry <url-or-folder>` or `KERDOS_REGISTRY` to point at another registry.

Documentation: https://ui.kerdos.in/docs/cli

## License

MIT
