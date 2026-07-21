# Asset inventory

Review date: **2026-07-21**

Source game repository inspected read-only: `C:\Users\survi\Projects\NovaRuntime`

Website repository: `C:\Users\survi\Projects\AethercellWebsite`

## Findings

The NovaRuntime asset tree currently contains directory/readme scaffolding but no raster, vector, model, texture or finished P1 art files. A broader filename search of likely local user folders found two Aethercell brand candidates and one Iteracat developer portrait on the owner's desktop. The owner also supplied one conceptual landscape as a direct reference for this website preparation.

No source file was moved, renamed, overwritten or deleted. Only resized/compressed derivatives are included in the website.

## Candidate assets

| Source file | Original location | Motif | Resolution | Format | Actual material type | Possible website use | Required crop / web variants | Origin / rights status | Owner release required? | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ACQ Icon.png` | `C:\Users\survi\Desktop\ACQ Icon.png` | Central turquoise Aethercell surrounded by exactly seven outer spheres: red, orange, yellow, green, turquoise, blue and indigo; ornate dark circular frame | 1254 × 1254 | PNG, 24-bit RGB | Branding asset | Header mark, favicon family, brand gallery, social card, watermark source | Square WebP at 640/1000; PNG icons at 16/32/48/180/192/512; ICO; low-contrast watermark | Locally available project-named file. Creator, generation method, chain of title and embedded license are not documented in the file metadata reviewed here. | **Yes.** Confirm ownership/right to publish and that this is the approved emblem. | Used as derived copies only |
| `ACQ YT.png` | `C:\Users\survi\Desktop\ACQ YT.png` | Luminous central cell with seven outer colored nodes in a lighter circular composition | 1254 × 1254 | PNG, 24-bit RGB | Branding asset | Secondary gallery image and later channel artwork | Square WebP at 640/1000 | Locally available project-named file. Creator, generation method, chain of title and embedded license are not documented in the file metadata reviewed here. | **Yes.** Confirm ownership/right to publish and intended channel/website use. | Used as derived copies only |
| `ChatGPT Image 21. Juli 2026, 10_53_18.png` | `C:\Users\survi\Desktop\ChatGPT Image 21. Juli 2026, 10_53_18.png` | Dark organic landscape with water, luminous vegetation, a central cell/tree structure and connected points of resonance | 1672 × 941 | PNG, 24-bit RGB | Concept graphic / styleframe; not an in-engine screenshot | Hero, conceptual media entry, Open Graph background | Aspect-preserving WebP at 768/1280/1600; centered landscape crop for 1200 × 630 social card | Directly supplied by the owner as a reference. Filename indicates ChatGPT image generation; exact prompt, model/version, edits and publication-rights review are not documented in this repository. | **Yes.** Confirm final public-use approval and preserve the “conceptual / not gameplay” label. | Used as derived copies only |
| `Iteracat.png` | `C:\Users\survi\Desktop\Iteracat.png` | Square illustration of a tabby cat wearing black glasses | 1254 × 1254 | PNG | Personal developer illustration | Iteracat profile on the About page | Square WebP at 640 × 640 | Owner-provided and explicitly designated in this task for the public Iteracat developer identity. Detailed creator/generation provenance is not recorded in the website repository. | **Confirmed for this scoped website use.** Keep separate from the official project brand. | Included as `assets/images/creators/iteracat-640.webp`; About page only |
| Garden Lab window rendered from current NovaRuntime | Runtime source under `garden_lab/`; no existing screenshot file found | Tile-based local Garden Lab with player, NPCs, garden interactions and development UI | Runtime window is defined as 1220 × 790; no image file captured | Potential derived PNG/WebP | In-engine / prototype screenshot only after an actual capture | Future media gallery and current-prototype section | Capture at native window size; crop only non-game desktop chrome; export WebP; retain unedited review capture | Source code and repository are owner-provided, but a screenshot still requires content/privacy review to exclude local profile data, diagnostics and unapproved UI. | **Yes.** Approve the exact captured frame and public labels. | Not included: no existing screenshot was available and a live capture was not authorized during preparation |

## NovaRuntime asset-tree result

Inspected paths:

- `assets/source/`
- `assets/export/`
- `assets/p1/characters/`
- `assets/p1/creatures/`
- `assets/p1/tiles/`
- `assets/p1/objects/`
- `assets/p1/effects/`
- `assets/p1/icons/`
- `assets/p1/ui/`
- `assets/p1/debug/`

These contain only readme or `.gitkeep` scaffolding in the reviewed repository state. They were not copied because they are production-organization documents rather than public visual assets.

## Publication gate for every asset

Before publication, the owner must confirm:

1. the asset is owned or licensed for public website, social-preview and promotional use;
2. any AI-generation or external-tool terms have been reviewed for the intended use;
3. the selected emblem is canonically approved;
4. the displayed label accurately describes the material type;
5. the specific derived file is approved, including its crop, compression and alt text.

The Iteracat portrait has a narrower approved scope: public developer representation on the About page. It must not replace the official emblem, favicon, wordmark or navigation identity.
