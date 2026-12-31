import { useState } from 'react'
import { ChannelCard, VideoPlayer } from '../components/sections'
import { ContactGroup, Copy, Heading, MediaCard, MediaGrid, PageWrap, SectionHeading } from '../components/ui'
import { collaborationContacts, youtuberSocialContacts } from '../data/contacts'
import { usePortfolio } from '../data/portfolio-context'
import { strings } from '../data/strings'
import { videosFor, youtubeThumb, type YoutubeVideo } from '../data/youtube'

export function YoutubePage() {
  const { snapshot, contacts, youtubeSocial, liveStats, liveVideos } = usePortfolio()
  const channel = snapshot.youtubeChannel
  const [playing, setPlaying] = useState<YoutubeVideo | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const videos = videosFor(channel, liveVideos, selectedTag)
  const collaboration = collaborationContacts(contacts)
  const social = youtuberSocialContacts(channel, youtubeSocial)

  return (
    <PageWrap>
      <SectionHeading
        eyebrow={strings.youtubeEyebrow}
        title={channel.channelName || strings.youtubeChannelName}
        subtitle={channel.slogan || strings.channelsSubtitle}
      />
      <ChannelCard
        channel={channel}
        social={youtubeSocial}
        liveStats={liveStats}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
      />

      <Heading as="h3" size="title" className="mb-6 text-center">{strings.featuredVideos}</Heading>
      {videos.length === 0 ? (
        <Copy variant="empty">{strings.youtubeEmptyVideos}</Copy>
      ) : (
        <MediaGrid tight>
          {videos.map((video) => (
            <MediaCard
              key={video.id}
              imageUrl={youtubeThumb(video.id)}
              title={video.title}
              onClick={() => setPlaying(video)}
            />
          ))}
        </MediaGrid>
      )}

      <ContactGroup
        className="mx-auto mt-12 max-w-2xl text-center"
        title={strings.youtubeSectionSocial}
        subtitle={strings.youtubeSocialInvite}
        items={social}
        variant="row"
      />

      {collaboration.length > 0 && (
        <ContactGroup
          className="mx-auto mt-6 max-w-2xl text-center"
          title="商業合作"
          items={collaboration}
          variant="row"
        />
      )}

      {playing ? <VideoPlayer video={playing} onClose={() => setPlaying(null)} /> : null}
    </PageWrap>
  )
}
