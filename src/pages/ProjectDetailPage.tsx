import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TechoDialog } from '../components/Dialogs'
import { BackLink, Copy, CopyList, CoverPager, Heading, IconButton, InkButton, LinkifiedLine, PageWrap, SkillIcon, Tabs, Thumbnail, YoutubeEmbed } from '../components/ui'
import { usePortfolio } from '../data/portfolio-context'
import { SKILLS, skillsFromTagIndex } from '../data/skills'
import { strings } from '../data/strings'
import { publicUrl } from '../lib/format'

// Keep repository destinations independent of user-supplied text.
const repositories = new Map([[42, 'https://github.com/wytagnes0701/lykos']])

const lykosTour = 'https://wytagnes0701.github.io/lykos/'

function LykosTour() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <figure>
      <div className="site-card overflow-hidden">
        <video
          ref={video}
          aria-label="Lykos product tour"
          className="aspect-video w-full bg-ink"
          controls={started}
          playsInline
          preload="none"
          poster={lykosTour + 'poster.jpg'}
          src={lykosTour + 'tour.mp4'}
        />
        {!started && (
          <button
            type="button"
            aria-label="Play Lykos tour with sound"
            className="group absolute inset-0 grid place-items-center bg-black/10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            onClick={() => {
              setStarted(true)
              void video.current?.play().catch(() => setStarted(false))
            }}
          >
            <span className="grid size-14 place-items-center rounded-full bg-paper text-ink shadow-lg transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
        <span>Product tour · 50 seconds · 1080p</span>
        <a className="underline underline-offset-4" href={lykosTour} target="_blank" rel="noopener noreferrer">
          Open player ↗
        </a>
      </figcaption>
    </figure>
  )
}

function LykosMedia({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState(0)
  return (
    <>
      <Tabs
        items={[{ id: 'tour', label: 'Video' }, { id: 'images', label: 'Screenshots' }]}
        value={selection}
        onChange={setSelection}
      />
      {selection === 0 ? <LykosTour /> : children}
    </>
  )
}

function displayBasicInfo(text: string) {
  return text.replace(/\s+(?=(Date:|Position involved:|Keywords:))/g, '\n').trim()
}

function splitParagraphs(text: string) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export function ProjectDetailPage() {
  const { itemId } = useParams()
  const navigate = useNavigate()
  const { getProject, resolveGallery } = usePortfolio()
  const project = getProject(Number(itemId))
  const [images, setImages] = useState<string[]>([])
  const [showIcons, setShowIcons] = useState(false)
  const skills = useMemo(() => skillsFromTagIndex(project?.tagIndex ?? []), [project])
  const videos = useMemo(() => project?.vidURL.filter(Boolean) ?? [], [project])

  useEffect(() => {
    if (!project) return
    void resolveGallery(project).then(setImages)
  }, [project, resolveGallery])

  if (!project) {
    return (
      <PageWrap>
        <p>{strings.labelEmptyResult}</p>
      </PageWrap>
    )
  }

  const repository = repositories.get(project.id)
  const descriptionText = project.description.join('\n').trim()
  const showDescription = descriptionText.length > 0 && descriptionText !== project.basicInfo.trim()
  const videoParagraphs = [
    ...splitParagraphs(project.basicInfo),
    ...(showDescription ? project.description.map((line) => line.trim()).filter(Boolean) : []),
  ]

  const backButton = (className: string) => (
    <InkButton onClick={() => navigate('/projects')} className={className}>
      {strings.labelBack}
    </InkButton>
  )

  const skillsRow =
    skills.length > 0 ? (
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {skills.map((skill) => (
          <SkillIcon key={skill.key} src={skill.icon} label={skill.label} />
        ))}
      </div>
    ) : null

  const projectActions = (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      {repository && (
        <a className="btn-ink" href={repository} target="_blank" rel="noopener noreferrer">
          View on GitHub ↗
        </a>
      )}
      {backButton(videos.length > 0 ? 'hidden lg:inline-flex' : '')}
    </div>
  )

  const furtherInfo =
    project.furtherInfo.length > 0 ? (
      <section className="mt-8">
        <Copy as="h2" variant="label">{strings.furtherInfoTitle}</Copy>
        <CopyList>
          {project.furtherInfo.map((line) => (
            <LinkifiedLine key={line} text={line} />
          ))}
        </CopyList>
      </section>
    ) : null

  const copy = videos.length > 0 ? (
    <div>
      <Heading as="h1" size="project">{project.title}</Heading>
      {videoParagraphs.length > 0 ? (
        <div className="mt-4 space-y-3">
          {videoParagraphs.map((line) => (
            <Copy key={line} variant="sm">
              {line}
            </Copy>
          ))}
        </div>
      ) : null}
      {skillsRow}
      {furtherInfo}
      {projectActions}
    </div>
  ) : (
    <div>
      <Heading as="h1" size="project">{project.title}</Heading>
      {project.basicInfo ? (
        <Copy variant="sm" className="mt-4 whitespace-pre-wrap">{displayBasicInfo(project.basicInfo)}</Copy>
      ) : null}
      {showDescription ? (
        <section className="mt-8">
          <Copy as="h2" variant="label">{strings.descriptionTitle}</Copy>
          <CopyList>
            {project.description.map((line) => (
              <LinkifiedLine key={line} text={line} />
            ))}
          </CopyList>
        </section>
      ) : null}
      {skillsRow}
      {furtherInfo}
      {projectActions}
    </div>
  )

  const leadVideo = videos[0]
  const moreVideos = videos.slice(1)
  const media =
    leadVideo != null ? (
      <YoutubeEmbed videoId={leadVideo} className="rounded-sm" />
    ) : (
      <CoverPager key={project.id} images={images} fallback={project.cover} />
    )
  const restVideos =
    moreVideos.length > 0 ? (
      <div className="space-y-6">
        {moreVideos.map((id) => (
          <YoutubeEmbed key={id} videoId={id} className="rounded-sm" />
        ))}
      </div>
    ) : null

  return (
    <PageWrap className="py-6 lg:py-12">
      <div className={videos.length > 0 ? 'mx-auto max-w-[980px]' : undefined}>
        <div className="mb-4 flex justify-end gap-1">
          <IconButton
            label={strings.gallery}
            onClick={() => navigate(`/gallery/${project.id}`)}
          >
            <img src={publicUrl('/icons/icon_gallery.svg')} alt="" className="icon-mono" />
          </IconButton>
          <IconButton
            label={strings.info}
            onClick={() => setShowIcons(true)}
          >
            <img src={publicUrl('/icons/icon_info.svg')} alt="" className="icon-mono" />
          </IconButton>
        </div>
        <ProjectSplit
          hasVideo={videos.length > 0}
          media={project.id === 42 ? <LykosMedia>{media}</LykosMedia> : media}
          copy={copy}
          rest={restVideos}
          mobileBack={
            videos.length > 0
              ? backButton('mt-2 lg:hidden')
              : null
          }
        />
      </div>
      {showIcons ? (
        <TechoDialog title={strings.iconList} confirmLabel={strings.cancel} onConfirm={() => setShowIcons(false)}>
          <div className="max-h-80 space-y-2 overflow-y-auto">
            {SKILLS.map((skill) => (
              <div key={skill.key} className="grid grid-cols-[40%_1fr] items-center gap-3">
                <SkillIcon src={skill.icon} />
                <span>{skill.label}</span>
              </div>
            ))}
          </div>
        </TechoDialog>
      ) : null}
    </PageWrap>
  )
}

function ProjectSplit({
  hasVideo,
  media,
  copy,
  rest,
  mobileBack,
}: {
  hasVideo: boolean
  media: ReactNode
  copy: ReactNode
  rest?: ReactNode
  mobileBack?: ReactNode
}) {
  return (
    <div
      className={
        hasVideo
          ? 'grid items-start gap-6 lg:grid-cols-[minmax(0,600px)_minmax(16rem,340px)] lg:gap-x-8 lg:gap-y-6'
          : 'grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(20rem,24rem)] lg:gap-12'
      }
    >
      <div>{media}</div>
      <div>{copy}</div>
      {rest ? <div className="lg:col-start-1">{rest}</div> : null}
      {mobileBack ? <div>{mobileBack}</div> : null}
    </div>
  )
}

export function GalleryPage() {
  const { itemId } = useParams()
  const navigate = useNavigate()
  const { getProject, resolveGallery } = usePortfolio()
  const project = getProject(Number(itemId))
  const [images, setImages] = useState<string[]>([])
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!project) return
    void resolveGallery(project).then(setImages)
  }, [project, resolveGallery])

  return (
    <PageWrap>
      <BackLink onClick={() => navigate(-1)}>← Back</BackLink>
      <Heading as="h1" size="page" className="mb-8">{strings.gallery}</Heading>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((src, index) => (
          <Thumbnail label={`Enlarge ${project?.title} image ${index + 1}`} key={src} src={src} onClick={() => setActive(src)} />
        ))}
      </div>
      {active ? (
        <TechoDialog title={strings.gallery} confirmLabel={strings.cancel} onConfirm={() => setActive(null)}>
          <img src={publicUrl(active)} alt="" className="aspect-video w-full object-contain" />
        </TechoDialog>
      ) : null}
    </PageWrap>
  )
}
