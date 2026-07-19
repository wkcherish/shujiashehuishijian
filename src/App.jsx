import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Home, X } from 'lucide-react'
import './App.css'
import { itinerary } from './itinerary'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const reflections = {
  'intangible-base':
    '第一次集中走近松江非遗，我们最直接的感受是“看见”很重要。只有把复杂的技艺拆成可观察、可理解、可参与的过程，传统文化才会从展柜里走到年轻人的日常里。',
  'songjiang-cloth-1':
    '松江布让我们意识到，一块布并不只是材料，它连接着地方生产、审美和生活方式。面对这些朴素而耐看的纹理，我们更想用年轻人的表达把它讲得亲近一些。',
  'songjiang-cloth-2':
    '真正上手之后，我们才明白手工体验不是简单地“试一下”。每一次穿线、调整和重复，都会让人放慢速度，也让“匠心”从口号变成手上的触感。',
  'dacang-bridge':
    '站在大仓桥上，历史不再只是资料中的年份。河道、石阶和街巷共同构成了可以行走的记忆，也提醒我们记录城市时要保留人的尺度和现场的温度。',
  'yunjian-art':
    '云间美术馆让我们看到，保护传统空间并不意味着让它停在过去。艺术展陈给老建筑带来了新的公共生活，也让我们思考如何把空间故事讲得更有当代表达。',
  'jingsongge-1':
    '敬松阁的木雕细节让我们感到震撼。那些反复打磨出的纹路，背后是长时间的经验积累；我们希望通过影像记录，让这种慢工夫被更多同龄人看见。',
  'jingsongge-2':
    '榫卯结构把工程智慧藏在看似安静的连接处。作为机械专业学生，我们会自然关注受力、材料与结构，也更能感受到传统工艺中严谨而克制的美。',
  'kunqu-museum':
    '昆曲的传承不只存在于曲谱和展板中，也存在于戏台空间、人物故事和声音记忆里。我们希望用数字展厅、短视频等方式，让古老曲韵被新的观众听见。',
  'gfl-gate':
    '广富林的古建与遗址让“上海之根”变得具体。面对这些跨越时间的建筑细节，我们感到青年记录者的责任，是把厚重历史转化成更多人愿意靠近的入口。',
  'gfl-ship':
    '铁船静静停在遗址中，却把松江依水而生的记忆带到眼前。它提醒我们，文物传播不只是展示外观，更要讲清它为什么被留下、又如何与今天发生联系。',
  'shanghai-root':
    '在广富林寻根的过程里，我们感受到文化自信来自真实的历史证据。回望四千年的文明线索，是为了更清楚地理解脚下这座城市从哪里来。',
  'soft-cake':
    '叶榭软糕的体验让我们重新理解“地方味道”。好吃只是结果，背后还有原料、手法、模具和经验；亲手做过之后，非遗的生活气息变得格外真实。',
  'tianniu-pillar':
    '天牛柱、许愿巷和雕花楼各自不同，却共同说明文化可以存在于公共地标、街巷愿望和建筑细节里。我们被打动的，正是这些普通人也能参与的文化温度。',
  'lab-wrap':
    '整理材料时，我们再次回看每一张照片和每一段文字，才发现实践的价值不只在走访当天。把素材梳理成网页，是把团队记忆转化为公共表达的过程。',
}

const storyNotes = {
  'intangible-base': '刚进展厅时，大家先被色彩、器物和戏台模型吸引。随后分组记录时才发现，每一件展品背后都连着一套完整的生活技艺：从材料、工序到使用场景，缺少任何一环，故事都不完整。',
  'songjiang-cloth-1': '沿着展柜向前，我们从一件件布样、织机和历史资料中拼出了松江布的来路。原本抽象的“衣被天下”，在亲眼看见纺织工具后，变成了可感的劳动智慧。',
  'songjiang-cloth-2': '这一天的节奏比参观慢得多。大家围在织机旁反复确认穿线位置、手势和顺序，线在指间来回，每一次出错都让我们对工序多一分敬意。',
  'dacang-bridge': '从桥头走到桥中央，镜头里最先出现的是石栏和河道，随后才是两岸安静的街巷。大家边走边讨论，才意识到桥不只是一个建筑构件，更是城市生活持续流动的见证。',
  'yunjian-art': '走进美术馆后，旧建筑的梁柱与当代作品形成了很有意思的对话。我们在不同展厅停下拍摄，也在想：一个被重新使用的空间，会不会让更多人愿意走近它原本的故事。',
  'jingsongge-1': '近距离观察木雕时，镜头总忍不住停在纹路和转角处。它们并不喧闹，却需要长时间打磨才能显现；大家在记录细节的过程中，也慢慢读懂了“慢工”背后的耐心。',
  'jingsongge-2': '模型拆开又合上，榫头和卯眼在手中彼此咬合。对习惯分析结构的我们来说，这种不依赖钉胶的连接方式既直观又精巧，传统技艺里的工程思维也因此变得具体。',
  'kunqu-museum': '从人物史料到古戏台，我们试着把一段段零散信息连成线。有人记录展签，有人拍下戏台结构，也有人讨论怎样让陌生的年轻观众愿意先点开一段昆曲。',
  'gfl-gate': '牌楼、古塔和建筑构件在阳光下显出清晰的轮廓。我们绕着遗址慢慢走，把相机对准雕刻和屋檐，也把问题留在笔记里：怎样让遥远年代的空间被今天的人理解。',
  'gfl-ship': '铁船并不喧哗，却让大家停留了很久。沿着它的轮廓拍摄时，我们不断追问它经历过怎样的水路与岁月；一件沉默的遗存，也因此有了可以展开的叙事。',
  'shanghai-root': '从水下博物馆到广场和塔影，步行路线像一次不断回望的寻根。团队在展陈前交换笔记，把地层、器物与城市记忆连在一起，感受到历史并不遥远。',
  'soft-cake': '铺粉、填馅、压制和脱模看似简单，真正动手后却需要彼此配合。有人负责把控分量，有人观察纹样，最后端起软糕时，大家都笑着比较哪一块最完整。',
  'tianniu-pillar': '从公共地标走进街巷，我们的拍摄对象不断变化：高处的柱、墙上的愿望、窗棂的花纹。它们分散在城市里，却共同构成了普通人每天都会经过的文化记忆。',
  'lab-wrap': '回到工作桌前，照片、笔记和路线被一一摊开。有人筛选画面，有人核对文字，有人调整网页中的顺序；那些在路上发生的片段，终于被重新编排成一段可以分享的共同记忆。',
}

const readRoute = () => {
  const hash = window.location.hash.replace(/^#/, '')

  if (hash === '/letter') {
    return { name: 'letter' }
  }

  if (hash.startsWith('/stop/')) {
    return { name: 'stop', id: hash.replace('/stop/', '') }
  }

  return { name: 'home' }
}

function App() {
  const [opened, setOpened] = useState(false)
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const syncRoute = () => {
      const nextRoute = readRoute()
      setRoute(nextRoute)
      setOpened(nextRoute.name !== 'home')
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    syncRoute()
    window.addEventListener('hashchange', syncRoute)

    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  const openLetter = () => {
    setOpened(true)
    window.setTimeout(() => {
      window.location.hash = '/letter'
    }, 1120)
  }

  const selectedStop = route.name === 'stop' ? itinerary.find((item) => item.id === route.id) : null

  return (
    <>
      <BackgroundMusic />
      {selectedStop ? <StopPage item={selectedStop} /> : route.name === 'letter' ? <LetterPage /> : (
        <main>
          <section className={`hero hero-clean ${opened ? 'is-open' : ''}`} id="top">
            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />
            <motion.button
              type="button"
              className="envelope envelope-large"
              onClick={openLetter}
              aria-label="拆开社会实践信封"
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="envelope-shadow" />
              <span className="letter-preview" aria-hidden="true">
                <img src={asset('assets/preview/open-letter.png')} alt="给松江非遗的一封实践回信" />
              </span>
              <span className="flap" />
              <span className="pocket pocket-left" />
              <span className="pocket pocket-right" />
              <span className="pocket-bottom" />
              <span className="cover-title">
                <small>东华大学机械工程学院暑期社会实践</small>
                <strong>寻迹云间：写给松江非遗的一封信</strong>
              </span>
              <span className="seal">
                <img src={asset('assets/brand/donghua-university-logo.png')} alt="东华大学校徽" />
              </span>
            </motion.button>
          </section>
        </main>
      )}
    </>
  )
}

function BackgroundMusic() {
  useEffect(() => {
    const audio = new Audio(asset('assets/music/Adoreya - 风吹雾.mp3'))
    audio.loop = true
    audio.volume = 0.3
    audio.muted = true
    const play = () => audio.play().then(() => { audio.muted = false }).catch(() => {})
    play()
    window.addEventListener('pointerdown', play, { once: true })
    return () => {
      window.removeEventListener('pointerdown', play)
      audio.pause()
    }
  }, [])

  return null
}

function LetterPage() {
  return (
    <main className="letter-main">
      <section className="letter-page">
        <motion.article
          className="actual-letter"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="letter-date">2026 年夏 · 上海松江</div>
          <h1>给松江非遗的一封实践回信</h1>

          <p className="letter-prose">亲爱的读者：</p>
          <p className="letter-prose">
            我们把这个夏天走过的展馆、街巷、古桥、遗址与手作现场，整理成一封可以慢慢阅读的信。每一行都是一次抵达，也是一段关于松江文脉的记录。
          </p>
          <p className="letter-prose">
            请沿着下方的地点目录往下读。点击任意一站，就会翻到对应的独立页面，看到那一天的照片、观察与感受。
          </p>

          <nav className="letter-lines" aria-label="社会实践地点目录">
            {itinerary.map((item) => (
              <a
                className="letter-line"
                href={`#/stop/${item.id}`}
                key={item.id}
                style={{ '--accent': item.accent }}
              >
                <span className="line-index">{item.stop}</span>
                <span className="line-text">
                  {item.date}　{item.title}
                </span>
                <ChevronRight size={18} />
              </a>
            ))}
          </nav>

          <p className="letter-prose closing">
            从非遗传习基地到叶榭软糕，从木作榫卯到广富林遗址，我们看见传统文化并不遥远。它藏在一针一线、一桥一巷、一块糕点和一次合影里，也等待着被青年重新讲述。
          </p>
          <p className="letter-prose closing">
            愿这封信成为我们实践的结尾，也成为更多人走近松江非遗的开头。
          </p>
          <p className="signature">
            寻迹云间实践团
            <br />
            谨上
          </p>
        </motion.article>
      </section>
    </main>
  )
}

function StopPage({ item }) {
  const reflection = reflections[item.id]
  const storyNote = storyNotes[item.id]

  return (
    <main className="detail-main">
      <section className="detail-hero" style={{ '--accent': item.accent }}>
        <nav className="detail-nav">
          <a href="#/letter">
            <ArrowLeft size={18} />
            返回信件
          </a>
          <a href="#top">
            <Home size={17} />
            回到信封
          </a>
        </nav>

        <motion.div
          className="detail-intro"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="detail-stop">第 {item.stop} 站 · {item.date}</span>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
        </motion.div>
      </section>

      <section className="detail-body" style={{ '--accent': item.accent }}>
        <motion.article
          className="detail-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
        >
          <p className="detail-lead">{item.detail}</p>
          <p>{storyNote}</p>
          <p>
            我们在现场完成拍摄、讨论与记录，也把当下的疑问写进笔记。回看这些素材时，最值得珍藏的不只是画面本身，还有大家一起观察、彼此补充的过程。
          </p>
          {reflection && (
            <div className="reflection-block">
              <span>我们的感悟</span>
              <p>{reflection}</p>
            </div>
          )}
          <blockquote>{item.quote}</blockquote>
          <div className="tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </motion.article>

        <motion.div
          className="detail-gallery"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
        >
          <PhotoGallery item={item} />
        </motion.div>
      </section>
    </main>
  )
}

function PhotoGallery({ item }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const imageCount = item.images.length
  const currentImage = item.images[activeIndex]

  useEffect(() => {
    setActiveIndex(0)
  }, [item.id])

  useEffect(() => {
    if (imageCount < 2 || lightboxIndex !== null) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((value) => (value + 1) % imageCount)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [imageCount, item.id, lightboxIndex])

  useEffect(() => {
    if (lightboxIndex === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowRight') setLightboxIndex((value) => (value + 1) % imageCount)
      if (event.key === 'ArrowLeft') setLightboxIndex((value) => (value - 1 + imageCount) % imageCount)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [imageCount, lightboxIndex])

  const showPrevious = () => setActiveIndex((value) => (value - 1 + imageCount) % imageCount)
  const showNext = () => setActiveIndex((value) => (value + 1) % imageCount)
  const openLightbox = (imageIndex) => setLightboxIndex(imageIndex)

  return (
    <>
      <section className="photo-carousel" aria-label={`${item.title}图片轮播`}>
        <button type="button" className="carousel-image" onClick={() => openLightbox(activeIndex)} aria-label="放大查看当前图片">
          <img src={asset(currentImage)} alt={`${item.title}照片 ${activeIndex + 1}`} />
        </button>
        {imageCount > 1 && (
          <>
            <button type="button" className="carousel-control previous" onClick={showPrevious} aria-label="上一张图片"><ChevronLeft size={22} /></button>
            <button type="button" className="carousel-control next" onClick={showNext} aria-label="下一张图片"><ChevronRight size={22} /></button>
          </>
        )}
        <div className="carousel-dots" aria-label={`第 ${activeIndex + 1} 张，共 ${imageCount} 张`}>
          {item.images.map((image, imageIndex) => (
            <button type="button" className={imageIndex === activeIndex ? 'is-active' : ''} onClick={() => setActiveIndex(imageIndex)} aria-label={`显示第 ${imageIndex + 1} 张`} key={image} />
          ))}
        </div>
      </section>

      <div className="photo-stream">
        {item.images.map((image, imageIndex) => (
          <button type="button" className="photo-tile" key={image} onClick={() => openLightbox(imageIndex)} aria-label={`放大查看第 ${imageIndex + 1} 张图片`}>
            <img src={asset(image)} alt={`${item.title}照片 ${imageIndex + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="图片放大查看" onClick={() => setLightboxIndex(null)}>
          <button type="button" className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="关闭放大图片"><X size={24} /></button>
          {imageCount > 1 && <button type="button" className="lightbox-control lightbox-previous" onClick={(event) => { event.stopPropagation(); setLightboxIndex((value) => (value - 1 + imageCount) % imageCount) }} aria-label="上一张图片"><ChevronLeft size={30} /></button>}
          <img src={asset(item.images[lightboxIndex])} alt={`${item.title}放大照片 ${lightboxIndex + 1}`} onClick={(event) => event.stopPropagation()} />
          {imageCount > 1 && <button type="button" className="lightbox-control lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((value) => (value + 1) % imageCount) }} aria-label="下一张图片"><ChevronRight size={30} /></button>}
        </div>
      )}
    </>
  )
}

export default App
