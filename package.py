"""Create identical Chromium load-unpacked and ZIP deliverables from a fixed allowlist."""
import json
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'extension'
FILES = frozenset({
    'NOTICE.txt', 'manifest.json',
    'licenses/release-downloader.APACHE-2.0.txt', 'licenses/github-chinese.MIT.txt',
    *(f'icons/icon{size}.png' for size in (16, 32, 48, 128)),
    *(f'src/{name}' for name in (
        'common.js', 'content.js', 'github-api.js', 'mirror.js', 'mirror-panel.js', 'off.html', 'off.js', 'options.html',
        'options.js', 'popup.html', 'popup.js', 'studio.css', 'translation-turbo.js',
        'translation.js', 'ui.js', 'worker.js',
    )),
})


def package():
    manifest = json.loads((SOURCE / 'manifest.json').read_text(encoding='utf-8'))
    version = manifest['version']
    if manifest['manifest_version'] != 3 or not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', version):
        raise ValueError('Invalid Chromium manifest or package version')
    refs = {
        *manifest['icons'].values(), *manifest['action']['default_icon'].values(),
        manifest['background']['service_worker'], manifest['action']['default_popup'],
        manifest['options_ui']['page'],
        *(script for entry in manifest['content_scripts'] for script in entry['js']),
    }
    if not refs <= FILES:
        raise ValueError(f'Manifest references excluded files: {refs - FILES}')
    payload = {}
    for name in sorted(FILES):
        data = (SOURCE / name).read_bytes()
        if not data:
            raise ValueError(f'Missing data: {name}')
        payload[name] = data

    dist = ROOT / 'dist'
    stem = f'GitHub-Release-Studio-{version}'
    unpacked = dist / stem
    archive = dist / f'{stem}.zip'
    if unpacked.exists():
        extra = {p.relative_to(unpacked).as_posix() for p in unpacked.rglob('*') if p.is_file()} - FILES
        if extra:
            raise ValueError(f'Refusing to alter a build directory with unexpected files: {extra}')
    unpacked.mkdir(parents=True, exist_ok=True)
    for name, data in payload.items():
        target = unpacked / name
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists() or target.read_bytes() != data:
            target.write_bytes(data)

    temporary = archive.with_suffix('.zip.tmp')
    with ZipFile(temporary, 'w') as output:
        for name, data in payload.items():
            item = ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            output.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(temporary) as built:
        if built.testzip() or set(built.namelist()) != FILES:
            raise ValueError('ZIP content validation failed')
        for name in FILES:
            if built.read(name) != (unpacked / name).read_bytes():
                raise ValueError(f'ZIP and unpacked file differ: {name}')
    temporary.replace(archive)
    print(f'Unpacked: {unpacked}')
    print(f'Archive:  {archive} ({archive.stat().st_size:,} bytes; {len(payload)} files)')


if __name__ == '__main__':
    package()
