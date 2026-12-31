"""Run on a trusted maintainer machine with Firebase CLI, outside Pages CI."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from public_data import project, public_rules


def publish(args, directory):
    def cli(*command):
        result = subprocess.run(['firebase', *command, '--project', args.project, '--non-interactive'],
                                cwd=directory, capture_output=True)
        if result.returncode:
            raise SystemExit(f'Firebase {command[0]} failed for {command[1]}. Check project and permissions.')

    def read(key):
        output = directory / (key.split('/')[-1] + '.json')
        cli('database:get', '/' + key, '-o', str(output))
        return json.loads(output.read_text())

    current = read('.settings/rules')
    rules = public_rules(current)
    data = project({key: read(key) for key in
                    ['Portfolio', 'Education', 'WorkingExperience', 'YoutubeChannel']})
    body = json.dumps(data, sort_keys=True, ensure_ascii=False, indent=2)
    digest = hashlib.sha256(body.encode()).hexdigest()
    if not args.approve:
        print(body)
        print('Review the complete document before publishing. SHA256', digest)
        return
    if digest != args.approve:
        raise SystemExit('Content changed. Review again.')
    existing = read('publicPortfolio')
    if current != rules and (not args.initialize or existing is not None):
        raise SystemExit('Initialize only an empty, private node. Review existing rules and data.')
    if current != rules:
        (directory / 'database.rules.json').write_text(json.dumps(rules))
        (directory / 'firebase.json').write_text(json.dumps({'database': {'rules': 'database.rules.json'}}))
        if read('.settings/rules') != current:
            raise SystemExit('Rules changed during review')
        cli('deploy', '--only', 'database')
    if read('.settings/rules') != rules:
        raise SystemExit('Unexpected deployed rules')
    if existing != data:
        output = directory / 'approved.json'
        output.write_text(body)
        cli('database:set', '/publicPortfolio', str(output), '--force')
    if read('publicPortfolio') != data:
        raise SystemExit('Published document did not match approved data')
    print('Public document verified', digest, 'unchanged' if existing == data else 'published')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--project', required=True)
    parser.add_argument('--approve', help='SHA256 from a reviewed preview')
    parser.add_argument('--initialize', action='store_true', help='Install child rule on first publication')
    with TemporaryDirectory() as temp:
        publish(parser.parse_args(), Path(temp))
