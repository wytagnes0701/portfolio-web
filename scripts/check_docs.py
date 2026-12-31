"""Validate local Markdown references and classify the complete Git change set."""
import os
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)


def docs_only(base, head):
    if not all(re.fullmatch(r'[0-9a-f]{40}', sha) for sha in (base, head)):
        return False
    diff = subprocess.run(['git', 'diff', '--no-renames', '--name-only', '-z', base, head],
                          capture_output=True)
    paths = diff.stdout.rstrip(b'\0').split(b'\0')
    allowed = rb'([^/]+\.md|docs/.*\.(md|png|jpg|gif|svg)|\.github/(ISSUE_TEMPLATE/[^/]+|PULL_REQUEST_TEMPLATE)\.md)'
    return diff.returncode == 0 and all(re.fullmatch(allowed, path) for path in paths)


def anchor(title):
    return re.sub(r'[^\w -]', '', title.strip().lower()).replace(' ', '-')


def check():
    errors = []
    required = 'README.md ARCHITECTURE.md SECURITY.md PRIVACY.md docs/USER_GUIDE.md docs/INSTALLATION.md docs/DEPLOYMENT.md'
    for name in required.split():
        if not Path(name).is_file():
            errors.append(f'Missing {name}')
    files = subprocess.check_output(['git', 'ls-files', '-z', '*.md']).decode().strip('\0').split('\0')
    count = 0
    for name in files:
        path = Path(name)
        body = path.read_text(encoding='utf-8')
        if not re.search(r'^#{1,6} \S', body, re.M) or body.count('```') % 2:
            errors.append(f'{name}: missing heading or unmatched code fence')
        if re.search(r'-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_\w{30,}|AIza[\w-]{35}|github_pat_\w{30,}', body):
            errors.append(f'{name}: possible credential')
        for link in re.findall(r'(?:\]\(|<img [^>]*?src=")([^)"\s]+)', body):
            url = urlsplit(link)
            if url.scheme in ('https', 'http', 'mailto'):
                continue
            target = (path.parent / unquote(url.path) if url.path else path).resolve()
            count += 1
            if url.scheme or url.netloc or ROOT not in target.parents or not target.exists():
                errors.append(f'{name}: invalid local target {link}')
            elif url.fragment and target.suffix == '.md':
                headings = re.findall(r'^#{1,6} (.+)$', target.read_text(), re.M)
                if unquote(url.fragment) not in {anchor(h) for h in headings}:
                    errors.append(f'{name}: invalid fragment {link}')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'Checked {len(files)} Markdown files and {count} local references')


if __name__ == '__main__':
    check()
    if 'GITHUB_OUTPUT' in os.environ:
        skip = docs_only(os.getenv('BASE_SHA', ''), os.getenv('HEAD_SHA', ''))
        with open(os.environ['GITHUB_OUTPUT'], 'a') as out:
            print(f'full={str(not skip).lower()}', file=out)
