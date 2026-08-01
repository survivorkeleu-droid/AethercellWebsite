from __future__ import annotations

from hashlib import sha256
import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]


class WebsiteTransparencyTests(unittest.TestCase):
    def test_public_page_uses_existing_operator_and_pending_legal_state(self) -> None:
        page = (ROOT / "ki-transparenz" / "index.html").read_text(encoding="utf-8")
        self.assertIn("Mike Rech", page)
        self.assertIn("contact@aethercellgame.com", page)
        self.assertIn("PENDING_FINAL_LEGAL_REVIEW", page)
        self.assertIn("CHANGES_REQUIRED", page)
        self.assertIn("Production", page)
        self.assertNotIn("{{", page)
        self.assertNotIn("vollständig rechtskonform", page.lower())

    def test_origin_sidecar_matches_current_page_digest_and_safe_profile(self) -> None:
        page_bytes = (ROOT / "ki-transparenz" / "index.html").read_bytes()
        metadata = json.loads((ROOT / "ai-origin-metadata.json").read_text(encoding="utf-8"))
        self.assertEqual(sha256(page_bytes).hexdigest(), metadata["content_sha256"])
        self.assertEqual("PENDING", metadata["human_review_state"])
        self.assertEqual(
            "ACQ_INTERNAL_PROVISIONAL_NOT_CERTIFIED_STANDARD",
            metadata["marking_profile"],
        )

    def test_all_public_html_pages_link_to_transparency_page(self) -> None:
        missing = [
            path.name
            for path in sorted(ROOT.glob("*.html"))
            if 'href="ki-transparenz/"' not in path.read_text(encoding="utf-8")
        ]
        self.assertEqual([], missing)

    def test_sidecar_has_required_human_and_privacy_boundaries(self) -> None:
        sidecar = json.loads((ROOT / "ai-transparency.json").read_text(encoding="utf-8"))
        self.assertEqual("NO_FINAL_COMPLIANCE_CLAIM", sidecar["legal_claim"])
        self.assertEqual("CHANGES_REQUIRED", sidecar["human_gates"]["terrain_selection"])
        self.assertEqual("PENDING", sidecar["human_gates"]["graphics_acceptance"])
        self.assertEqual("UNAUTHORIZED", sidecar["human_gates"]["production_acceptance"])
        self.assertIn("private_memory_content", sidecar["excluded_private_data"])
        self.assertIn("raw_shock_payloads", sidecar["excluded_private_data"])

    def test_home_description_and_visible_notice_are_integrated(self) -> None:
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        for phrase in (
            "world state that persists",
            "Behaviour, memory, runtime, graphics and analytics",
            "Versions, seeds, event references and hashes",
            "classical top-down RPG readability",
            "explicit human decisions",
            "not automatically public features",
        ):
            self.assertIn(phrase, home)
        disclosure = (ROOT / "assets" / "ai-disclosure.js").read_text(encoding="utf-8")
        for token in ("KI-Info", "beforeAIInteraction", "/ki-transparenz/", "sessionStorage"):
            self.assertIn(token, disclosure)
        self.assertNotIn("localStorage", disclosure)

    def test_csp_and_notice_assets_cover_every_root_page(self) -> None:
        failures = []
        for path in sorted(ROOT.glob("*.html")):
            source = path.read_text(encoding="utf-8")
            if (
                "Content-Security-Policy" not in source
                or "assets/ai-disclosure.js" not in source
            ):
                failures.append(path.name)
        self.assertEqual([], failures)


if __name__ == "__main__":
    unittest.main()
