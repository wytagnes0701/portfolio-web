import { useNavigate } from 'react-router-dom'
import { AboutCard } from '../components/sections'
import { Card, ContactGroup, PageWrap, SectionHeading, SettingsRow, TwoCol } from '../components/ui'
import { developerContacts, youtuberSocialContacts } from '../data/contacts'
import { usePortfolio } from '../data/portfolio-context'
import { strings } from '../data/strings'

export function MorePage() {
  const navigate = useNavigate()
  return (
    <PageWrap>
      <SectionHeading eyebrow="menu" title={strings.labelMore} />
      <Card pad="sm" className="mx-auto max-w-xl">
        <SettingsRow icon="/icons/ic_personal.svg" label={strings.labelAbout} onClick={() => navigate('/about')} />
        <SettingsRow icon="/icons/icon_info.svg" label={strings.labelContact} onClick={() => navigate('/contact')} />
      </Card>
    </PageWrap>
  )
}

export function AboutPage() {
  return (
    <PageWrap>
      <SectionHeading eyebrow={strings.aboutEyebrow} title={strings.labelAbout} />
      <AboutCard compact />
    </PageWrap>
  )
}

export function ContactPage() {
  const { snapshot, contacts, youtubeSocial } = usePortfolio()
  return (
    <PageWrap>
      <SectionHeading eyebrow={strings.contactEyebrow} title={strings.labelContact} />
      <TwoCol className="mx-auto max-w-4xl">
        <ContactGroup
          title={strings.contactDeveloper}
          subtitle={strings.developerInvite}
          items={developerContacts(contacts)}
          variant="row"
        />
        <ContactGroup
          title={strings.contactYoutuber}
          subtitle={strings.youtubeSocialInvite}
          items={youtuberSocialContacts(snapshot.youtubeChannel, youtubeSocial, contacts)}
          variant="row"
        />
      </TwoCol>
    </PageWrap>
  )
}
