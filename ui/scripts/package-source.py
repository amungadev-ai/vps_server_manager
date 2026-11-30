"""Build a portable, verified source download without host identity or runtime data."""
from pathlib import Path
import zipfile

root = Path(__file__).resolve().parent.parent
output = root / 'static' / 'portside-svelte-source.zip'
roots = ['src', 'tests', 'docs', 'contracts', 'scripts', 'prototype', 'static']
files = [root / name for name in [
    'package.json', 'package-lock.json', 'svelte.config.js', 'vite.config.ts',
    'tsconfig.json', '.gitignore', 'README.md', 'HANDOFF.md', 'AGENTS.md', 'PLATFORM_PLAN.md'
]]
for name in roots:
    files.extend(path for path in (root / name).rglob('*') if path.is_file()
                 and path != output and '__pycache__' not in path.parts
                 and not path.name.startswith('.env') and not path.name.endswith('.pyc'))
files = sorted(set(files))
assert all(path.is_file() for path in files)
with zipfile.ZipFile(output, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as bundle:
    for path in files:
        info = zipfile.ZipInfo(path.relative_to(root).as_posix(), date_time=(2026, 11, 28, 0, 0, 0))
        info.external_attr = 0o100644 << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        bundle.writestr(info, path.read_bytes())
with zipfile.ZipFile(output) as bundle:
    assert bundle.testzip() is None
    assert len(bundle.namelist()) == len(files)
    for path in files:
        assert bundle.read(path.relative_to(root).as_posix()) == path.read_bytes()
    assert 'package-lock.json' in bundle.namelist()
    assert 'src/routes/+layout.svelte' in bundle.namelist()
    assert not any(name.startswith(('.git/', '.openai/', 'node_modules/', 'build/', '.svelte-kit/')) for name in bundle.namelist())
print(f'Verified portable Svelte source ZIP: {len(files)} files, {output.stat().st_size:,} bytes.')
