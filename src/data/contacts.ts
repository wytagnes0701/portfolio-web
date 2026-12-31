import { strings } from './strings'
import type { YoutubeChannel, YoutubeSocial } from './types'

export type ContactItem = {
  icon: string
  label: string
  value?: string
  href?: string
  onClick?: () => void
}

export type PublicContacts = Partial<YoutubeSocial> & {
  email?: string
  whatsApp?: string
  linkedIn?: string
  web?: string
  collabEmail?: string
}

export function parseContacts(raw: unknown): PublicContacts {
  if (!raw || typeof raw !== 'object') return {}
  const record = raw as Record<string, unknown>
  function field(key: string) {
    const value = record[key]
    return typeof value === 'string' ? value.trim() : ''
  }
  function email(key: string) {
    const value = field(key)
    return /^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(value) ? value : ''
  }
  function link(key: string, domain?: string) {
    try {
      const url = new URL(field(key))
      if (url.protocol !== 'https:' || url.username || url.password) return ''
      if (domain && url.hostname !== domain && !url.hostname.endsWith('.' + domain)) return ''
      return url.href
    } catch {
      return ''
    }
  }
  const phone = field('WhatsApp')
  return {
    email: email('Email'),
    whatsApp: /^\+?\d{8,15}$/.test(phone.replace(/\s/g, '')) ? phone : '',
    linkedIn: link('LinkedIn', 'linkedin.com'),
    web: link('Web'),
    collabEmail: email('CollabEmail'),
    channelUrl: link('ChannelUrl', 'youtube.com'),
    instagramUrl: link('InstagramUrl', 'instagram.com'),
    instagramHandle: field('InstagramHandle'),
    facebookUrl: link('FacebookUrl', 'facebook.com'),
    facebookHandle: field('FacebookHandle'),
  }
}

function emailItem(value?: string): ContactItem {
  return { icon: '/icons/ic_email.svg', label: 'Email', value, href: value && 'mailto:' + value }
}

function messageItem(value?: string): ContactItem {
  return { icon: '/icons/ic_message.svg', label: 'WhatsApp', value,
    href: value && 'https://wa.me/' + value.replace(/\D/g, '') }
}

function linked(item: ContactItem) {
  return Boolean(item.value && item.href)
}

export function developerContacts(info: PublicContacts = {}): ContactItem[] {
  return [
    emailItem(info.email),
    messageItem(info.whatsApp),
    { icon: '/icons/ic_linkedin.svg', label: 'LinkedIn', value: info.linkedIn, href: info.linkedIn },
    { icon: '/icons/ic_web.svg', label: 'Web CV', value: info.web, href: info.web },
    { icon: '/icons/ic_web.svg', label: 'GitHub', value: 'wytagnes0701', href: 'https://github.com/wytagnes0701' },
  ].filter(linked)
}

export function collaborationContacts(info: PublicContacts = {}): ContactItem[] {
  return [emailItem(info.collabEmail), messageItem(info.whatsApp)].filter(linked)
}

export function youtuberSocialContacts(
  channel: YoutubeChannel,
  social: YoutubeSocial,
  info?: PublicContacts,
): ContactItem[] {
  return [
    { icon: '/icons/ic_youtube.svg', label: strings.labelYoutube, value: channel.handle, href: social.channelUrl },
    emailItem(info?.collabEmail),
    { icon: '/icons/ic_instagram.svg', label: strings.labelInstagram, value: social.instagramHandle, href: social.instagramUrl },
    { icon: '/icons/ic_facebook.svg', label: strings.labelFacebook, value: social.facebookHandle, href: social.facebookUrl },
  ].filter(linked)
}
