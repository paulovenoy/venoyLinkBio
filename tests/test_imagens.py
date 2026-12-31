import unittest
from page_support import Page, ROOT


class PageTest(unittest.TestCase):
    def test_imagens(self):
        self.page = Page()
        images = self.page.select("img")
        self.assertTrue(images)
        for image in images:
            self.assertTrue(image.get("alt", "").strip())
            self.assertTrue((ROOT / image["src"]).is_file(), image["src"])
