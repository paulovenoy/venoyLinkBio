import unittest
from page_support import Page, ROOT
from urllib.parse import urlsplit


class PageTest(unittest.TestCase):
    def test_scripts(self):
        self.page = Page()
        scripts = [tag["src"] for tag in self.page.select("script") if tag.get("src") and not urlsplit(tag["src"]).netloc]
        self.assertTrue(scripts)
        for src in scripts:
            self.assertTrue((ROOT / src).is_file(), src)
