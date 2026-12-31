"""Build a new public document. Never copy arbitrary keys or nested objects."""
import re


def public_rules(current):
    rules = current['rules']
    if (set(rules) - {'.read', '.write', 'publicPortfolio'}
            or rules.get('.write') is not False
            or not re.fullmatch(r"auth\.uid === '[\w-]+'", str(rules.get('.read')))):
        raise ValueError('Review changed private rules before deploying')
    return {'rules': {**rules, 'publicPortfolio': {'.read': True, '.write': False}}}


def select(row, fields):
    result = {}
    for key in fields.split():
        value = row[key]
        values = value if isinstance(value, list) else [value]
        if not all(type(v) in (str, int) for v in values):
            raise ValueError(f'Unexpected structure in {key}')
        if any(re.search(r'[\w.+-]+@[\w.-]+\.|wa\.me/|mailto:|tel:|\b\d{8,}\b', str(v), re.I)
               for v in values):
            raise ValueError(f'Review possible contact data in {key}')
        if values:
            result[key] = value
    return result


def rows(source, key, allowed, fields):
    items = [select(row, fields) for row in source
             if row and row[key] in allowed and row.get('Private') is not True
             and row.get('Public', True) is True]
    if not items or len({item[key] for item in items}) != len(items):
        raise ValueError('Empty collection or duplicate IDs')
    return items


def project(source):
    projects = rows(source['Portfolio'], 'ID', range(42),
                    'ID Title BasicInfo Description Cover ImgURL VidURL TypeID TagIndex')
    for item in projects:
        for name in [item['Cover'], *item['ImgURL'].splitlines()]:
            if not re.fullmatch(r'portfolio_\d+_(cover|\d+)', name):
                raise ValueError('Use local portfolio images')
        for video in item['VidURL'].splitlines():
            if not re.fullmatch(r'[\w-]{11}', video):
                raise ValueError('Invalid video ID')
    channel = source['YoutubeChannel']
    public_channel = select(channel, 'ChannelName ChannelId Handle CreatorName CreatorBio Description '
                            'JoinedDate Pillars Tags Slogan SubscriberCount VideoCount ViewCount')
    public_channel['Videos'] = rows(channel['Videos'], 'Id',
                                    {'QwSAotNTsnM', 'lZl6zjNq4As', '4s4aEiSa8rE', 'uJRaMK8SKBI'},
                                    'Id Title Tags')
    return {
        'Portfolio': projects,
        'WorkingExperience': rows(source['WorkingExperience'], 'Id', {1, 2, 3, 4},
                                  'Id Year Title Description'),
        'Education': rows(source['Education'], 'Id', {2, 3, 4}, 'Id Year Title Subtitle Description'),
        'YoutubeChannel': public_channel,
    }
