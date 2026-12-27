<p align="center">
  <a href="https://github.com/Parad0x-Labs/vool"><img src="https://raw.githubusercontent.com/Parad0x-Labs/vool/main/docs/assets/vool-flag-banner.png" alt="VOOL Goblin v1.0.9 — Your machine, your agent" width="100%" /></a>
</p>

<h1 align="center">Parad0x Labs</h1>

<p align="center"><img src="assets/tagline.svg" alt="Local-first AI agents. Your machine, your keys. Open source, Apache-2.0." width="560" /></p>

<p align="center"><strong>Zero-bloat, cryptographic, local-first software that keeps your AI, your code, and your money under your own control.</strong></p>

<p align="center">
  <a href="https://github.com/Parad0x-Labs/vool"><img src="https://img.shields.io/github/v/release/Parad0x-Labs/vool?style=for-the-badge&label=VOOL_Goblin&color=ea580c&labelColor=1c1917" alt="VOOL Goblin latest release" /></a>
  <a href="https://github.com/Parad0x-Labs/vool/stargazers"><img src="https://img.shields.io/github/stars/Parad0x-Labs/vool?style=for-the-badge&label=%E2%98%85_Star_VOOL&labelColor=1c1917&color=f59e0b" alt="Star Parad0x-Labs/vool on GitHub" /></a>
  <a href="https://github.com/Parad0x-Labs/vool/releases/latest"><img src="https://img.shields.io/github/downloads/Parad0x-Labs/vool/total?style=for-the-badge&label=downloads&labelColor=1c1917&color=ea580c" alt="VOOL total downloads" /></a>
  <a href="https://github.com/Parad0x-Labs/vool"><img src="https://img.shields.io/badge/0_npm_deps-~115_MiB_RAM-eee8d5?style=for-the-badge&labelColor=1a1a1a" alt="0 npm dependencies and ~115 MiB RAM" /></a>
  <a href="https://vool.dev"><img src="https://img.shields.io/badge/Web-vool.dev-eee8d5?style=for-the-badge&labelColor=1a1a1a" alt="vool.dev" /></a>
  <a href="https://discord.gg/V9NkjP3Fzz"><img src="https://img.shields.io/badge/Discord-join-eee8d5?style=for-the-badge&labelColor=1a1a1a" alt="Discord" /></a>
  <a href="https://x.com/Parad0x_Labs"><img src="https://img.shields.io/badge/X-@Parad0x__Labs-eee8d5?style=for-the-badge&labelColor=1a1a1a" alt="X @Parad0x_Labs" /></a>
</p>

---

## Flagship Release — [VOOL Goblin `v1.0.9`](https://github.com/Parad0x-Labs/vool) (`Apache-2.0`)

<p align="center">
  <a href="https://github.com/Parad0x-Labs/vool"><img src="https://raw.githubusercontent.com/Parad0x-Labs/vool/main/docs/assets/ui-workbench-hero.png" alt="VOOL Goblin v1.0.9 Desktop Workbench — Post-Quantum TLS, 93% KV Cache Hit, Inline PNG Hot-Edit" width="100%" /></a>
</p>

[**VOOL Goblin v1.0.9**](https://github.com/Parad0x-Labs/vool) is a clean-sheet, local-first AI personal assistant and coding workstation built on **pure Node.js 22 stdlib (`0` runtime `npm` dependencies, `<40K` core engine LOC across 30 ESM modules, `~115 MiB` RAM)** inside a native **`<43 MiB` Tauri v2 desktop app (`<700` LOC Rust shell)** for **macOS (Apple Silicon & Intel), Windows 10/11 (`x64`), and Linux**.

- **Post-Quantum & Zero-Telemetry Security:** Negotiates hybrid Post-Quantum TLS (`X25519MLKEM768`) on cloud connections, verifies 1-click updates via **Ed25519 + `SHA-256` + Post-Quantum `SHA3-512`**, passes session tokens over `stdin` IPC (`0` tokens in `ps eww`), and emits **`0` unsolicited WAN packets on cold boot**.
- **Byte-Exact KV Prompt Caching (`83.4%–97.2%` Cloud · `97.4%` Local `llama-server`):** Built-in 21-family wire engine built **8 complete zero-dependency web apps across 8 model families (`56` sequential coding turns, `6.88M` tokens) for `$0.3487` total combined cloud spend** (`$0.0060` for a 7-turn app build on `tencent/hy4-flash`), delivers **`97.4%` peak KV slot hits (`16.1×` faster TTFT)** on local `llama.cpp`, and spends **`3.0×–12.5×` fewer tokens** and **`5×–10×` less RAM** than Hermes `v1.0.0` and OpenClaw `2026.12.6` on the [Sealed Phase B Competitive Holdout](https://github.com/Parad0x-Labs/vool/blob/main/docs/benchmarks/PHASE-B-COMPETITIVE-BENCHMARK.md).
- **Self-Forged Seatbelt Skills (`0` Registry Poisoning):** Zero blind downloads from hijacked 3,000-skill community registries. VOOL writes and SHA-256 hash-pins its own zero-dependency local Skills & stdio MCP tools inside **macOS Apple Seatbelt** with deterministic internal-runtime/credential-CLI shell guards, backed by an **OS Keychain & Windows Credential Manager Blind Skill Vault** and fail-closed **Action PIN** (including auto-discovery for OpenRouter, Exa, Brave, Tavily, Fal.ai, Helius, Blind Burner Solana Wallets & x402 payment receipts).
- **Chief-of-Staff PA, Native Exa Neural Search, In-Chat Action Cards & Universal `Hot-Edit`:** Zero-dep **Exa AI Search (`EXA_API_KEY` neural highlights)** alongside Brave/Tavily/SearXNG, native in-chat `vool-cards` interactive cutout decks (live char-counted drafts + clickable **Post / Redo / Skip** buttons), grouped multi-step reasoning (`▸ Reasoning (N steps)`), null-origin sandboxed `.html` preview, macOS `WKWebView` drag-and-drop & `Cmd+V`/`Ctrl+V` screenshot paste, cross-chat O(1) local `KYU` memory (`0%` cloud leak under `exclude_all`), GPU-VRAM-aware Metal/MLX/NVIDIA `CUDA`/AMD `ROCm` local advisor (`$0.00`), true `PERM: FULL YOLO` (75-step) + **SHA-256 Deletion Recovery Vault**, native **PDF / Excel `.xlsx` / Word `.docx` / `SVG→PNG` / `ZIP`** binary `Hot-Edit`, and 8-language UI.
- **Direct Downloads (`v1.0.9`):** [macOS Apple Silicon `.dmg` (`40.7 MiB`)](https://github.com/Parad0x-Labs/vool/releases/download/v1.0.9/VOOL_1.0.9_AppleSilicon_arm64.dmg) · [macOS Intel `.dmg` (`42.7 MiB`)](https://github.com/Parad0x-Labs/vool/releases/download/v1.0.9/VOOL_1.0.9_Intel_x64.dmg) · [Windows 10/11 `x64` Installer `.exe` (`23.5 MiB`)](https://github.com/Parad0x-Labs/vool/releases/download/v1.0.9/VOOL_1.0.9_x64-setup.exe) · [Windows Portable `.zip` (`35.6 MiB`)](https://github.com/Parad0x-Labs/vool/releases/download/v1.0.9/vool-goblin-1.0.9-windows-x64.zip) · [Linux Universal `.tar.gz` (`759 KiB`)](https://github.com/Parad0x-Labs/vool/releases/download/v1.0.9/vool-goblin-1.0.9-linux-universal.tar.gz) · [All Releases](https://github.com/Parad0x-Labs/vool/releases/latest) · **[⭐ Star `Parad0x-Labs/vool` on GitHub →](https://github.com/Parad0x-Labs/vool)**
- **Guides & Dispatches (`vool.dev`):** [Local AI (`$0` Hardware Guide)](https://vool.dev/local-ai) · [OpenRouter Desktop (`0%` Markup BYOK)](https://vool.dev/openrouter-desktop) · [Free AI APIs](https://vool.dev/free-ai-apis) · [Compare AI Agents](https://vool.dev/compare) · [Cloud Pass](https://vool.dev/cloud-pass) · [VOOL News](https://vool.dev/news)

<table>
  <tr>
    <td width="50%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/vool"><strong>Parad0x-Labs/vool</strong></a><br /><strong>VOOL Goblin v1.0.9</strong> — Zero-dep Node 22 + Tauri v2 AI personal &amp; coding workstation (<code>Apache-2.0</code>) for macOS, Windows &amp; Linux.</td>
    <td width="50%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/vool/blob/main/docs/OPENROUTER-ENGINEERING-RULES.md"><strong>21-Family KV Prompt-Caching Engine</strong></a><br />Wire-level specification behind VOOL's <code>83.4%–97.2%</code> KV cache hits &amp; <code>$0.35</code> 8-app benchmark.</td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/vool/blob/main/FOR-AI-AGENTS.md"><strong>Facts with Offline Proof</strong></a><br />Every PQ-TLS, Seatbelt, Recovery Vault &amp; zero-leak claim mapped to deterministic <code>node:test</code> verification commands.</td>
    <td width="50%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/vool-legacy"><strong>Parad0x-Labs/vool-legacy</strong></a><br />Archived <code>0.8.x</code> Python beta codebase (superseded by <code>VOOL Goblin v1.0.9</code>).</td>
  </tr>
</table>

---

## Agent Payments, Custody & Zero-Knowledge Privacy on Solana

<table>
  <tr>
    <td width="33%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/dna-x402"><strong>dna-x402</strong></a><br />Payment rails for AI agents: x402 micropayments on Solana with netting, transfer &amp; stream settlement, and on-chain receipt anchoring.</td>
    <td width="33%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/Dark-Null-Protocol"><strong>Dark-Null-Protocol</strong></a><br />Privacy settlement for Solana with a published Groth16 zero-knowledge proof stack: circuit, verifying key, Rust verifier, and manifest.</td>
    <td width="33%" align="center" valign="middle"><a href="https://github.com/Parad0x-Labs/openclaw-skills"><strong>openclaw-skills</strong></a><br />Encrypted vault, ZK settlement archiving, x402 payment receipts, Agent Passport binding, and Solana anchoring for agent runtimes.</td>
  </tr>
</table>

## Built With

<p align="center"><img src="https://skillicons.dev/icons?i=nodejs,js,rust,sqlite,linux,apple,windows&theme=dark" alt="Node.js, JavaScript, Rust, SQLite, Linux, macOS, Windows" /></p>

---

<p align="center"><a href="https://vool.dev"><strong>vool.dev</strong></a> · <a href="https://x.com/Parad0x_Labs"><strong>X (@Parad0x_Labs)</strong></a> · <a href="https://discord.gg/V9NkjP3Fzz"><strong>VOOL Discord</strong></a> · <a href="https://t.me/Null_Parad0x"><strong>Telegram</strong></a></p>
