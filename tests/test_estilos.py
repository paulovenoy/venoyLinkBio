import unittest
from page_support import Page, ROOT
from urllib.parse import urlsplit


class PageTest(unittest.TestCase):
    def test_estilos(self):
        self.page = Page()
        styles = [link["href"] for link in self.page.select("link") if link.get("rel") == "stylesheet" and not urlsplit(link["href"]).netloc]
        self.assertTrue(styles)
        for href in styles:
            self.assertTrue((ROOT / href).is_file(), href)
