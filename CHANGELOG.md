# Changelog

## 0.2.0 — 2026-12-28

- Target DeepSeek Harness `0.4.0-rc.1` and React 19. Users of DSH `0.1.0-rc.8` should keep plugin `0.1.1`.
- Render `infographic` blocks through the native Markdown fence slot, including when the UI displays a generic code label.
- Keep incomplete source visible while streaming and provide copy controls for invalid input.

## 0.1.1

- Use the unscoped `dsh-antv-infographic` package and plugin identity.
- Improve the bilingual README navigation, badges, and installation guidance.
- Make CI installs reproducible and update GitHub Actions runtimes.
- Add the GitHub Release → npm Trusted Publishing (OIDC) workflow.

## 0.1.0

- Initial DSH plugin implementation.
- Add `infographic` fenced-block rendering through the host registry or DOM fallback.
- Lazy-load the AntV Infographic browser engine.
- Support AI streaming, local editing, SVG/PNG export, and source copying.
- Add prompt guidance, a reusable Skill, safety checks, tests, and packaging verification.
