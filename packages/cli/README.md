# @kerdosui/cli

Add [Kerdos UI](https://ui.kerdos.in) components to your project as source code.

```bash
npx kerdos@latest init
npx kerdos@latest add button card dialog
```

`kerdos` is the short name for this package. `npx @kerdosui/cli@latest ...` does exactly the same thing, and both are released together at the same version.

The command is `kerdos` once installed. It works with Next.js, Vite and Remix, and needs Node 18+, React 18 and Tailwind CSS 3.4.

## Commands

| Command | What it does |
| --- | --- |
| `kerdos init` | Detects your setup, writes `kerdos.json`, adds the Tailwind preset and theme CSS, and copies the core files. |
| `kerdos add [names...]` | Copies components, blocks and the items they depend on, and installs their npm packages. Opens a picker with no names. `--all` adds every component. |
| `kerdos list` | Lists the registry. `--json` for scripts. |
| `kerdos diff [components...]` | Shows how installed files differ from the registry. |
| `kerdos update [components...]` | Replaces installed files with the registry version, asking before each overwrite. |

Run any command with `--help` for its options. Files you have edited are never replaced without confirmation. Use `--registry <url-or-folder>` or `KERDOS_REGISTRY` to point at another registry.

Documentation: https://ui.kerdos.in/docs/cli

## License

MIT
