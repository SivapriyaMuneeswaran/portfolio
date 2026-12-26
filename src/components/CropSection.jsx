import { useState } from 'react'
import { projects, schedulerCrops } from '../data/portfolio'
import { AnimatedListItem } from './magicui/AnimatedList'
import { BlurFade } from './magicui/BlurFade'

const scheduler = projects.find((project) => project.id === 'ai-scheduler')

export default function CropSection() {
  const [viewId, setViewId] = useState('dispatch')
  const view = schedulerCrops.find((item) => item.id === viewId) ?? schedulerCrops[0]

  return (
    <section id="detail" className="piece-4" aria-labelledby="detail-heading">
      <div className="other crop-toggle-box">
        <p className="sample-note">Multi-Tenant AI Social Scheduler · {scheduler.team}</p>
        <div className="choice-controls" role="group" aria-label="Choose architecture view">
          {schedulerCrops.map((crop) => (
            <button
              key={crop.id}
              type="button"
              className="choice-btn"
              aria-pressed={crop.id === view.id}
              onClick={() => setViewId(crop.id)}
            >
              {crop.label}
            </button>
          ))}
        </div>
      </div>

      <h2 id="detail-heading" className="heading">
        Inside the scheduler queue
      </h2>

      <BlurFade className="work" inView offset={12} duration={0.48}>
      <div className="crop-diagram" aria-live="polite">
        <div className="crop-map-strip" aria-label="Position within full system">
          <span className={`crop-map-node ${view.id === 'overview' ? 'is-highlighted' : ''}`}>
            React frontend
          </span>
          <span className={`crop-map-node ${view.id === 'overview' ? 'is-highlighted' : ''}`}>
            JWT &amp; tenant layer
          </span>
          <span className={`crop-map-node ${view.id === 'overview' ? 'is-highlighted' : ''}`}>
            OpenAI API
          </span>
          <span className="crop-map-node is-highlighted">
            Celery &amp; Redis
          </span>
          <span className={`crop-map-node ${view.id === 'overview' ? 'is-highlighted' : ''}`}>
            MySQL database
          </span>
        </div>

        <div key={view.id} className="crop-nodes-grid">
          {view.nodes.map((node, index) => (
            <AnimatedListItem
              key={node.id}
              index={index}
              className={`crop-node ${view.id === 'dispatch' || index === 3 ? 'is-accent' : ''}`}
            >
              <h3>{node.title}</h3>
              <p>{node.detail}</p>
            </AnimatedListItem>
          ))}
        </div>
      </div>
      </BlurFade>

      <p className="context">{view.caption}</p>
    </section>
  )
}
