import { content } from '../content'

export default function ProjectLinks({ study = false }) {
  const project = content.works[0]
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
      {!study && (
        <a href={project.study} className="link-line link-line-on text-ember">
          Case study →
        </a>
      )}
      <a href={project.href} target="_blank" rel="noreferrer" className="link-line link-line-on">
        Dashboard ↗
      </a>
      <a href={project.source} target="_blank" rel="noreferrer" className="link-line link-line-on">
        GitHub ↗
      </a>
    </div>
  )
}
