import unittest
from page_support import Page, ROOT
from urllib.parse import urlsplit
import re


class PageTest(unittest.TestCase):
    def test_recursos_css(self):
        self.page = Page()
        css = (ROOT / "style.css").read_text(encoding="utf-8")
        css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
        urls = re.findall(r"url\(([^)]+)\)", css)
        self.assertTrue(urls)
        for url in urls:
            href = url.strip().strip("\"'")
            if not urlsplit(href).scheme:
                self.assertTrue((ROOT / href).is_file(), href)
