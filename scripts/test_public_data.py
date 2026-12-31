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

    def test_complete_projection(self):
        from public_data import project
        channel = dict.fromkeys(('ChannelName ChannelId Handle CreatorName CreatorBio Description '
                                 'JoinedDate Pillars Tags Slogan SubscriberCount VideoCount ViewCount').split(), 'demo')
        channel.update(CollabEmail='private', Videos=[None, {
            'Id': 'QwSAotNTsnM', 'Title': 'demo', 'Tags': ['test'], 'secret': 'private'}])
        row = dict(Id=2, Title='demo', Year='2020', Subtitle='demo', Description='demo')
        data = project({
            'Portfolio': [dict(ID=0, Title='demo', BasicInfo='', Description='', Cover='portfolio_1_cover',
                               ImgURL='', VidURL='', TypeID=1, TagIndex=[1], FurtherInfo='private')],
            'Contact': {'Email': 'private'},
            'WorkingExperience': [dict(row, TechSkillStat='private')],
            'Education': [dict(row, Id=1, Description='private'), row],
            'YoutubeChannel': channel,
        })
        self.assertNotIn('private', str(data))
        self.assertEqual(data['Portfolio'][0]['ID'], 0)
        self.assertEqual(data['Education'], [row])
