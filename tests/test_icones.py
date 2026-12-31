import unittest
from page_support import Page, ROOT


class PageTest(unittest.TestCase):
    def test_icones(self):
        self.page = Page()
        icons = [icon.get("name") for icon in self.page.select("ion-icon")]
        self.assertTrue(icons)
        self.assertEqual(len(icons), len(set(icons)))
        for icon in icons:
            self.assertTrue(icon and icon.startswith("logo-"))
