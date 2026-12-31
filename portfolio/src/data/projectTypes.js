// A project's "type" in projects.json must be one of these keys.
// The filter tab for a type only shows up once a project uses it.
const PROJECT_TYPES = {
  personal: { filter: 'Personal', card: 'Personal', detail: 'Personal project' },
  university: {
    filter: 'University',
    card: 'University · Team',
    detail: 'University · Team project',
    soloCard: 'University · Solo',
    soloDetail: 'University · Solo project',
  },
  game: { filter: 'Game dev', card: 'Game dev', detail: 'Game development' },
}

export default PROJECT_TYPES

// Label for a project, honouring "solo": true on team-by-default types
export function typeLabel(project, kind) {
  const t = PROJECT_TYPES[project.type]
  if (!t) return ''
  const soloKey = kind === 'card' ? 'soloCard' : 'soloDetail'
  return project.solo && t[soloKey] ? t[soloKey] : t[kind]
}
