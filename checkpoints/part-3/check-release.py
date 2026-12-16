#!/usr/bin/env python3
"""Read-only release checks for a RadioLab training deployment."""
import argparse
import json
import sys
from urllib.request import urlopen
from urllib.parse import urlsplit

p = argparse.ArgumentParser()
p.add_argument('origin', help='Your own HTTPS station origin')
a = p.parse_args()
parts = urlsplit(a.origin)
if parts.scheme != 'https' or not parts.hostname or parts.username or parts.password or parts.path not in ('', '/'):
    sys.exit('Provide a plain HTTPS origin with no credentials or path')
for path in ('/', '/api/station'):
    try:
        with urlopen(a.origin.rstrip('/') + path, timeout=5) as r:
            body = r.read(1048576)
            if r.status != 200: raise ValueError('HTTP '+str(r.status))
            if path == '/api/station':
                data = json.loads(body)
                if data.get('mode') not in ('training', 'live'): raise ValueError('Unexpected mode')
            print(path, 'OK')
    except Exception as e:
        sys.exit(f'{path} FAILED: {e}')
print('Public read-only checks passed. Authentication, stream and rollback still require separate testing.')
