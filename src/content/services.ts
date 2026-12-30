/** Fictional service content. No real contractor credentials or offers are implied. */
export interface Service {
  id: string
  label: string
  title: string
  description: string
  distinction: string
  deliverables: readonly string[]
}

export const SERVICES: readonly Service[] = [
  {
    id: 'residential',
    label: 'Residential',
    title: 'Homes with intention.',
    description:
      'Custom homes and considered additions, with the structure, envelope and interior details planned as one connected whole.',
    distinction:
      'For new builds and additions: establish site constraints, design responsibilities and a complete scope before coordinating the trades.',
    deliverables: [
      'Drawing review and buildability coordination',
      'Site works, structure and weather-tight envelope',
      'Interior finishes, fixtures and final punch list',
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial',
    title: 'Spaces that work harder.',
    description:
      'Workplaces, studios and mixed-use interiors shaped around the people, systems and everyday operations they need to support.',
    distinction:
      'For commercial fit-outs: define landlord requirements, occupancy constraints and specialist consultant inputs before setting the work sequence.',
    deliverables: [
      'Tenant-improvement scope and trade packages',
      'Mechanical, electrical and plumbing coordination',
      'Access, commissioning and closeout planning',
    ],
  },
  {
    id: 'renovation',
    label: 'Renovation & adaptive reuse',
    title: 'A thoughtful next chapter.',
    description:
      'Whole-space renovations and adaptive reuse that balance what is worth keeping with what a building needs to become.',
    distinction:
      'For existing buildings: surveys and selective investigation come first. Concealed conditions and occupied-site phasing need explicit allowances.',
    deliverables: [
      'Existing-condition review and protection plan',
      'Selective demolition and structural coordination',
      'New systems and finishes integrated with retained fabric',
    ],
  },
]

export const SERVICE_PROCESS: readonly { title: string; body: string }[] = [
  { title: 'Define', body: 'Set the priorities, site constraints, design team and scope boundaries in a written brief.' },
  { title: 'Plan', body: 'Review buildability, identify long-lead items and align the trade sequence with the scope.' },
  { title: 'Coordinate', body: 'Track decisions, site quality and proposed changes against an agreed plan before work proceeds.' },
  { title: 'Hand over', body: 'Resolve the punch list and assemble operating information, finish schedules and closeout records.' },
]

export const SERVICE_FAQS: readonly { question: string; answer: string }[] = [
  {
    question: 'Where does general contracting end and design begin?',
    answer:
      'In this model, the architect and specialist consultants own design and engineering. The general contractor coordinates construction, trade sequencing and buildability reviews. Design services, permits and consultant responsibilities must be defined separately in a real project agreement.',
  },
  {
    question: 'What belongs in an initial project brief?',
    answer:
      'Start with the type of space, approximate area, existing conditions, finish priorities and timing constraints. Note what is undecided, too. For this portfolio demo, use invented details only — no real addresses or personal information.',
  },
  {
    question: 'Does the estimator include every project cost?',
    answer:
      'No. It is an illustrative scenario tool, not a site assessment or a contractor quote. Review the assumptions and exclusions on the estimator page; land, design fees, permits and other project-specific costs can sit outside a construction allowance.',
  },
  {
    question: 'Can I book construction or request a real quote?',
    answer:
      'No. Buildcore is a fictional company created for a portfolio. The enquiry form is a local-only demonstration: it sends nothing, books nothing and does not create a real enquiry.',
  },
]
