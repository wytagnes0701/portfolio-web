import unittest
from public_data import public_rules, rows, select


class PublicBoundary(unittest.TestCase):
    def test_scope(self):
        private = {'.read': "auth.uid === 'owner'", '.write': False}
        result = public_rules({'rules': private})
        self.assertEqual(result['rules'], dict(private, publicPortfolio={'.read': True, '.write': False}))
        self.assertEqual(public_rules(result), result)
        for drift in [{'.write': True}, {'.read': True}, {'Contact': {'.read': True}}]:
            with self.assertRaises(ValueError):
                public_rules({'rules': {**private, **drift}})

    def test_allowlist(self):
        source = [{'Id': 1, 'CollabEmail': 'private'}, {'Id': 2, 'Private': True},
                  {'Id': 3, 'Public': False}, {'Id': 4}, None]
        self.assertEqual(rows(source, 'Id', {1, 2, 3}, 'Id'), [{'Id': 1}])

    def test_fail_closed(self):
        for value in [{'Contact': 'private'}, [{'Email': 'private'}], 'a@example.org',
                      'wa.me/123', '12345678']:
            with self.assertRaises(ValueError):
                select({'Title': value}, 'Title')
        with self.assertRaises(ValueError):
            rows([{'Id': 1}, {'Id': 1}], 'Id', {1}, 'Id')
