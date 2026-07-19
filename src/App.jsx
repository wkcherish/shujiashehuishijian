import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ChevronRight, Home, Sparkles } from 'lucide-react'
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
    }, 560)
  }

  const selectedStop = route.name === 'stop' ? itinerary.find((item) => item.id === route.id) : null

  if (selectedStop) {
    return <StopPage item={selectedStop} index={itinerary.indexOf(selectedStop)} />
  }

  if (route.name === 'letter') {
    return <LetterPage />
  }

  return (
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
          <span className="flap" />
          <span className="pocket pocket-left" />
          <span className="pocket pocket-right" />
          <span className="cover-title">
            <small>东华大学机械工程学院暑期社会实践</small>
            <strong>寻迹云间：写给松江非遗的一封信</strong>
          </span>
          <span className="seal">
            <Sparkles size={24} />
          </span>
        </motion.button>
      </section>
    </main>
  )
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
            请沿着下方带下划线的地点往下读。点击任意一站，就会翻到对应的独立页面，看到那一天的照片、观察与感受。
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

function StopPage({ item, index }) {
  const layout = `detail-layout-${(index % 4) + 1}`
  const reflection = reflections[item.id]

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
          className={`detail-gallery ${layout}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
        >
          {item.images.map((image, imageIndex) => (
            <figure key={image}>
              <img src={asset(image)} alt={`${item.title}照片 ${imageIndex + 1}`} loading="lazy" />
            </figure>
          ))}
        </motion.div>
      </section>
    </main>
  )
}

export default App
