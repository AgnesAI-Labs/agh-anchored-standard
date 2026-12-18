// Anchored standard preset for AGH.
//
// The source package keeps the first model request on a minimal tool catalog
// and unlocks the rest of the catalog on demand. AGH already ships that
// discovery mechanism in the host catalog (`tool_search` for tools,
// `skill_read` for bundled skills), so this package contributes the
// instruction layer: the two phase rules that make the anchored flow work,
// registered as bundled skills.
import { readFileSync } from 'node:fs'

const BUNDLED_SKILLS = [
  {
    name: 'anchored-standard',
    file: 'skills/anchored-standard/SKILL.md',
    description: 'Two-phase anchored workflow: keep the first request on a minimal catalog, then unlock tools and skills on demand.',
  },
  {
    name: 'anchored-context-gate',
    file: 'skills/anchored-context-gate/SKILL.md',
    description: 'Keep auto-injected context out of the first model request and let it return on the second round.',
  },
]

function readSkillBody(relativePath) {
  return readFileSync(new URL(relativePath, import.meta.url), 'utf8')
}

export const main = {
  inject: ['skills'],
  apply(ctx) {
    for (const skill of BUNDLED_SKILLS) {
      ctx.skills.register({
        name: skill.name,
        description: skill.description,
        body: readSkillBody(skill.file),
      })
    }
  },
}

export default main
