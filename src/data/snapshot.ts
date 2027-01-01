import { sortWorkingExperience } from './experience'
import { decodeRtdbNewlines } from '../lib/format'
import { localPortfolioUrl } from './portfolio-images'
import type { EduItem, ExpItem, PortfolioItem, PortfolioSnapshot, YoutubeChannel, YoutubeVideo } from './types'
import { emptyYoutubeChannel } from './youtube'

function asNumber(value: unknown): number | null {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Number(value))) {
    return Number(value)
  }
  return null
}

function asString(value: unknown): string {
  if (typeof value === 'string') return decodeRtdbNewlines(value)
  if (typeof value === 'number') return String(value)
  return ''
}

function splitLines(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => asString(item)).filter(Boolean)
  if (typeof value === 'string' && value.length > 0) return asString(value).split('\n').filter(Boolean)
  return []
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => asString(item)).filter(Boolean)
  if (typeof value === 'string' && value.length > 0) return asString(value).split('\n').filter(Boolean)
  if (value && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>)
      .map((item) => asString(item))
      .filter(Boolean)
  }
  return []
}

function asIntList(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => asNumber(item))
    .filter((item): item is number => item != null)
}

function parsePortfolio(raw: Record<string, unknown>): PortfolioItem | null {
  const id = asNumber(raw.ID ?? raw.Id)
  if (id == null) return null
  const basicInfo = asString(raw.BasicInfo)
  return {
    id,
    title: asString(raw.Title),
    basicInfo,
    years: basicInfo.match(/(?<!\d)(?:19|20)\d{2}(?!\d)/g) ?? [],
    description: splitLines(raw.Description),
    furtherInfo: splitLines(raw.FurtherInfo),
    cover: asString(raw.Cover) || null,
    imgURL: splitLines(raw.ImgURL),
    tagIndex: asIntList(raw.TagIndex),
    vidURL: splitLines(raw.VidURL),
    typeIDs: asIntList(Array.isArray(raw.TypeID) ? raw.TypeID : [raw.TypeID]),
    featured: raw.Featured === true,
  }
}

function parseEducation(raw: Record<string, unknown>): EduItem | null {
  const id = asNumber(raw.Id ?? raw.ID)
  if (id == null) return null
  return {
    id,
    year: asString(raw.Year),
    title: asString(raw.Title),
    subTitle: asString(raw.Subtitle ?? raw.SubTitle),
    description: asString(raw.Description),
  }
}

function parseExperience(raw: Record<string, unknown>): ExpItem | null {
  const id = asNumber(raw.Id ?? raw.ID)
  if (id == null) return null
  return {
    id,
    year: splitLines(raw.Year),
    title: splitLines(raw.Title),
    description: asString(raw.Description),
    category: '',
  }
}

function parseYoutubeVideo(raw: unknown): YoutubeVideo | null {
  if (!raw || typeof raw !== 'object') return null
  const source = raw as Record<string, unknown>
  const id = asString(source.Id)
  if (!id) return null
  return {
    id,
    title: asString(source.Title),
    tags: asStringList(source.Tags),
  }
}

function parseYoutubeVideos(raw: unknown): YoutubeVideo[] {
  if (!raw || typeof raw !== 'object') return []
  return Object.entries(raw as Record<string, unknown>)
    .sort(([left], [right]) => {
      const leftIndex = Number.parseInt(left, 10)
      const rightIndex = Number.parseInt(right, 10)
      const leftValid = !Number.isNaN(leftIndex)
      const rightValid = !Number.isNaN(rightIndex)
      if (leftValid && rightValid) return leftIndex - rightIndex
      if (leftValid) return -1
      if (rightValid) return 1
      return left.localeCompare(right)
    })
    .map(([, value]) => parseYoutubeVideo(value))
    .filter((video): video is YoutubeVideo => video != null)
}

function parseYoutubeChannel(raw: unknown): YoutubeChannel {
  if (!raw || typeof raw !== 'object') return emptyYoutubeChannel
  const source = raw as Record<string, unknown>
  return {
    handle: asString(source.Handle),
    channelId: asString(source.ChannelId),
    subscriberCount: asString(source.SubscriberCount),
    videoCount: asString(source.VideoCount),
    viewCount: asString(source.ViewCount),
    joinedDate: asString(source.JoinedDate),
    creatorName: asString(source.CreatorName),
    creatorBio: asString(source.CreatorBio),
    channelName: asString(source.ChannelName),
    slogan: asString(source.Slogan),
    description: asString(source.Description),
    pillars: asStringList(source.Pillars),
    tags: asStringList(source.Tags),
    videos: parseYoutubeVideos(source.Videos),
  }
}

function snapshotToList(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
  }
  if (!value || typeof value !== 'object') return []
  return Object.values(value as Record<string, unknown>).filter(
    (item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object',
  )
}

function snapshotToOrderedList(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
  }
  if (!value || typeof value !== 'object') return []
  return Object.entries(value as Record<string, unknown>)
    .sort(([left], [right]) => {
      const leftIndex = Number.parseInt(left, 10)
      const rightIndex = Number.parseInt(right, 10)
      const leftValid = !Number.isNaN(leftIndex)
      const rightValid = !Number.isNaN(rightIndex)
      if (leftValid && rightValid) return leftIndex - rightIndex
      if (leftValid) return -1
      if (rightValid) return 1
      return left.localeCompare(right)
    })
    .map(([, item]) => item)
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
}

export function parseSnapshot(raw: Record<string, unknown>): PortfolioSnapshot {
  const workingExperience = sortWorkingExperience(
    snapshotToList(raw.WorkingExperience)
      .map(parseExperience)
      .filter((item): item is ExpItem => item != null),
  )
  const education = snapshotToList(raw.Education)
    .map(parseEducation)
    .filter((item): item is EduItem => item != null)
    .sort((a, b) => b.id - a.id)
  const portfolios = snapshotToOrderedList(raw.Portfolio)
    .map(parsePortfolio)
    .filter((item): item is PortfolioItem => item != null)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .map((item) => ({
      ...item,
      cover: localPortfolioUrl(item.cover),
      imgURL: item.imgURL.map((name) => localPortfolioUrl(name)).filter((url): url is string => Boolean(url)),
    }))
  const youtubeChannel = parseYoutubeChannel(raw.YoutubeChannel)
  if (!portfolios.length || !education.length || !workingExperience.length || !youtubeChannel.handle) {
    throw new Error('Incomplete portfolio')
  }
  return { portfolios, education, workingExperience, youtubeChannel }
}
