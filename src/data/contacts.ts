import { strings } from './strings'
import type { YoutubeChannel, YoutubeSocial } from './types'

export type ContactItem = {
  icon: string
  label: string
  value?: string
  href?: string
  onClick?: () => void
}

export function developerContacts(): ContactItem[] {
  return [{
    icon: '/icons/ic_web.svg',
    label: 'GitHub',
    value: 'wytagnes0701',
    href: 'https://github.com/wytagnes0701',
  }]
}

export function youtuberSocialContacts(
  channel: YoutubeChannel,
  social: YoutubeSocial,
): ContactItem[] {
  return [
    {
      icon: '/icons/ic_youtube.svg',
      label: strings.labelYoutube,
      value: channel.handle,
      href: social.channelUrl,
    },
    {
      icon: '/icons/ic_instagram.svg',
      label: strings.labelInstagram,
      value: social.instagramHandle,
      href: social.instagramUrl,
    },
    {
      icon: '/icons/ic_facebook.svg',
      label: strings.labelFacebook,
      value: social.facebookHandle,
      href: social.facebookUrl,
    },
  ].filter((item) => Boolean(item.value))
}
