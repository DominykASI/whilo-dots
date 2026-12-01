#!/usr/bin/env python3
"""Display-only rebrand of the OpenBot v0.81 codebase to Whilo.

Run from the repository root:  python3 scripts/rebrand-whilo.py

Scope: user-facing strings only. Functional identifiers stay untouched:
`openbot.*` tool names, `OPENBOT_*` env vars, the `openbot://` scheme,
`window.openbot`, `openbot:` storage keys, `openbot-*` CSS classes,
`app.openbot.desktop` / `run.openbot.*` package ids, `openbot.apparmor`
artifact names, `nearintents.openbot.run` (third-party NEAR wallet),
`openbot-sites*` R2 bucket names and `@openbot/*` package names.

The replacement list is ordered: exact social/profile URLs first (they
would otherwise be mangled by the bare-domain rule), then domains, then
the product name. `nearintents.openbot.run` is parked behind a placeholder
while `openbot.run` is rewritten.
"""
import os
import re
import subprocess
import sys

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

KEEP_NEARINTENTS = "__WHILO_KEEP_NEARINTENTS_OPENBOT_RUN__"

# Exact URLs, longest first. These encode our real social profiles.
URL_REPLACEMENTS = [
    ("https://x.com/OpenBot_", "https://x.com/Whilo_"),
    ("https://www.threads.com/@openbot.run", "https://www.threads.com/@whilo.onerall"),
    ("https://www.instagram.com/openbot.run/", "https://www.instagram.com/whilo.onerall/"),
    ("https://www.tiktok.com/@openbot.run", "https://www.tiktok.com/@whilo.onerall"),
    ("https://www.reddit.com/r/OpenBot_/", "https://www.reddit.com/r/Whilo_/"),
    ("https://www.linkedin.com/company/openbot-si/", "https://www.linkedin.com/company/whilo-onerall/"),
    ("https://www.producthunt.com/products/openbot-3", "https://www.producthunt.com/products/whilo-3"),
    # The X handle the extension and mobile clients match on; our account is @Whilo_.
    ("@OpenBot_", "@Whilo_"),
    ("www.openbot.run", "whilo.onerall.com"),
]

DOMAIN_REPLACEMENTS = [
    ("openbot.site", "whilo.site"),
    ("github.com/nightly-labs/openbot", "github.com/DominykASI/whilo-dots"),
    ("nightly-labs/openbot", "DominykASI/whilo-dots"),
    ("openbot.run", "whilo.onerall.com"),
]

# `openbot.app` is a real host only in docs/plugin links; `run.openbot.app`
# is the Android applicationId and `openbot.app-lock` a storage key, so the
# match must not touch a `run.` prefix, a word char, a dot or a hyphen.
OPENBOT_APP_RE = re.compile(r"(?<!run\.)openbot\.app(?![\w.-])")
PRODUCT_NAME_RE = re.compile(r"\bOpen[Bb]ot\b")


def rebrand_text(text: str) -> str:
    text = text.replace("nearintents.openbot.run", KEEP_NEARINTENTS)
    for old, new in URL_REPLACEMENTS:
        text = text.replace(old, new)
    for old, new in DOMAIN_REPLACEMENTS:
        text = text.replace(old, new)
    text = OPENBOT_APP_RE.sub("whilo.app", text)
    text = PRODUCT_NAME_RE.sub("Whilo", text)
    return text.replace(KEEP_NEARINTENTS, "nearintents.openbot.run")


def tracked_files() -> list[str]:
    out = subprocess.run(
        ["git", "ls-files", "-z"],
        cwd=REPO_ROOT,
        check=True,
        capture_output=True,
    ).stdout
    return [p for p in out.decode("utf-8", "surrogateescape").split("\0") if p]


SELF = os.path.relpath(os.path.abspath(__file__), REPO_ROOT)


def main() -> int:
    changed = []
    for rel in tracked_files():
        if rel == SELF:
            continue
        path = os.path.join(REPO_ROOT, rel)
        try:
            with open(path, "r", encoding="utf-8") as fh:
                text = fh.read()
        except (OSError, UnicodeDecodeError):
            continue
        updated = rebrand_text(text)
        if updated != text:
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(updated)
            changed.append(rel)
    for rel in changed:
        print(rel)
    print(f"rebranded {len(changed)} files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
