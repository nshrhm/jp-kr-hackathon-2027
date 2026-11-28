"""Check local links and keep the runnable examples aligned across translations."""

from pathlib import Path
import re
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
documents = [
    *root.glob("README*.md"), *root.glob("PLAN*.md"),
    *root.glob("guides/*.md"), *root.glob("schedule/*.md"),
    *root.glob("training/*.md"), *root.glob("templates/*/README.md"),
]
for document in documents:
    for target in re.findall(r"\]\(([^)\s]+)\)", document.read_text(encoding="utf-8")):
        url = urlsplit(target)
        if not url.scheme and url.path:
            path = (document.parent / url.path).resolve()
            assert path.is_relative_to(root) and path.exists(), (document, target)
            assert not path.is_relative_to(root / "archive"), (document, target)

def examples(language):
    text = (root / f"training/{language}.md").read_text(encoding="utf-8")
    return re.findall(r"```(\w+)\n(.*?)\n```", text, re.DOTALL)

blocks = examples("ja")
assert [language for language, code in blocks] == ["python", "python", "javascript", "sh"]
assert blocks == examples("en") == examples("ko")
model = {}
exec(blocks[0][1], model)
for demand, moved, expected in [(6, 0, 8), (6, 2, 10), (8, 2, 8), (8, 4, 10)]:
    assert model["riders"](moved, demand) == expected
print(f"Local links in {len(documents)} documents and all three workshop editions passed.")
