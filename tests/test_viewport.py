import unittest
from page_support import Page, ROOT


class PageTest(unittest.TestCase):
    def test_viewport(self):
        self.page = Page()
        options = next(meta["content"] for meta in self.page.select("meta") if meta.get("name") == "viewport")
        parts = {s.strip() for s in options.split(",")}
        self.assertIn("width=device-width", parts)
        self.assertTrue(any(s.startswith("initial-scale=") and float(s.split("=")[1]) == 1 for s in parts))
