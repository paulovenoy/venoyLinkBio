import unittest
from page_support import Page, ROOT


class PageTest(unittest.TestCase):
    def test_idioma(self):
        self.page = Page()
        self.assertIn(self.page.select("html")[0]["lang"].lower().split("-")[0], {"pt"})
