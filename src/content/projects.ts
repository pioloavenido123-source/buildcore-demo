import cedarPhoto from '../assets/images/showcase/exterior-concrete-house.jpg'
import meridianPhoto from '../assets/images/showcase/exterior-geometric.jpg'
import studioPhoto from '../assets/images/showcase/facade-copenhagen.jpg'
import livingPhoto from '../assets/images/detail/interior-living-room.jpg'
import fireplacePhoto from '../assets/images/detail/interior-fireplace.jpg'
import doorsPhoto from '../assets/images/detail/doors-concrete.jpg'
import pillarsPhoto from '../assets/images/detail/concrete-pillars.jpg'
import courtyardPhoto from '../assets/images/section/courtyard-water-feature.jpg'
import plazaPhoto from '../assets/images/section/plaza-shadows.jpg'

/** Required literal: the content seam cannot publish an unlabeled sample. */
export type SampleLabel = 'Sample Project'
export type ProjectCategory = 'Residential' | 'Adaptive reuse' | 'Commercial'

export interface ProjectImage {
  src: string
  alt: string
  caption: string
  credit: string
}

export interface Project {
  id: string
  title: string
  sampleLabel: SampleLabel
  summary: string
  location: string
  year: string
  category: ProjectCategory
  area: string
  scope: string
  brief: string
  approach: string
  details: string[]
  cover: ProjectImage
  gallery: ProjectImage[]
}

export const PROJECT_CATEGORIES: ProjectCategory[] = ['Residential', 'Adaptive reuse', 'Commercial']

/**
 * All briefs, dates, areas and locations below are invented design scenarios,
 * not completed work or business results. The licensed photos are independent
 * architectural references, not photographs of these fictional projects.
 */
export const PROJECTS: Project[] = [
  {
    id: 'cedar-ridge-residence',
    title: 'Cedar Ridge Residence',
    sampleLabel: 'Sample Project',
    location: 'Austin, TX',
    year: '2024',
    category: 'Residential',
    area: '3,200 sq ft',
    scope: 'Custom home · concept brief',
    summary:
      'A fictional hillside home organized around a sheltered courtyard, warm interiors and a quiet connection to the landscape.',
    brief:
      'Imagine a home that turns a sloping site into a sequence of calm, usable rooms. This fictional brief pairs an open living space with a separate bedroom wing, giving a busy household room to gather and room to retreat.',
    approach:
      'The concept puts the courtyard at the center of the plan. Deep thresholds would temper the afternoon sun, while a restrained palette of concrete, oak and soft plaster would carry from the entry into the living spaces. Early coordination would focus on site levels, drainage and the junction between glazing and structure.',
    details: [
      'A sheltered entry and courtyard make the transition from street to home feel gradual.',
      'A compact material palette gives the main living spaces a consistent, tactile character.',
      'The hypothetical construction sequence starts with site access and retaining conditions before interior detailing.',
    ],
    cover: {
      src: cedarPhoto,
      alt: 'White concrete house beside trees beneath a clear sky; architectural reference, not a Buildcore build.',
      caption: 'Exterior reference · clean volumes and a sheltered approach',
      credit: 'Pixasquare · Unsplash License',
    },
    gallery: [
      {
        src: livingPhoto,
        alt: 'Contemporary living room with a sectional sofa and artwork; illustrative reference photograph.',
        caption: 'Interior reference · a quiet palette for the shared living space',
        credit: 'Aalo Lens · Unsplash License',
      },
      {
        src: fireplacePhoto,
        alt: 'Modern living room arranged around a fireplace; illustrative reference photograph.',
        caption: 'Material reference · a grounded focal point for the room',
        credit: 'GoodLifeConstruction · Unsplash License',
      },
      {
        src: doorsPhoto,
        alt: 'Door openings set into a concrete house; illustrative architectural reference.',
        caption: 'Threshold reference · depth, shade and a simple material language',
        credit: 'Amber Kipp · Unsplash License',
      },
    ],
  },
  {
    id: 'meridian-warehouse-loft',
    title: 'Meridian Warehouse Loft',
    sampleLabel: 'Sample Project',
    location: 'East Austin, TX',
    year: '2023',
    category: 'Adaptive reuse',
    area: '6,800 sq ft',
    scope: 'Warehouse conversion · concept brief',
    summary:
      'A fictional warehouse conversion exploring how generous structural bays could become flexible places to work and gather.',
    brief:
      'This invented adaptive-reuse brief asks how an industrial shell could support a small creative workplace without losing its sense of scale. Meeting rooms, shared tables and a communal kitchen sit within an open framework rather than a corridor of enclosed offices.',
    approach:
      'The concept treats the existing structure as the starting point, with new partitions held back from the perimeter. Before any real conversion, the team would need to establish the condition of the shell, review accessibility and egress, and coordinate building services around the retained frame. Here, those steps form the narrative rather than a claim of completed work.',
    details: [
      'Freestanding meeting rooms would preserve long views through the original structural bays.',
      'New services would follow clear routes to avoid a ceiling crowded with competing systems.',
      'An early survey and code review would determine what could be retained, repaired or replaced.',
    ],
    cover: {
      src: meridianPhoto,
      alt: 'Modern exterior with geometric architectural elements; reference imagery, not a converted Buildcore warehouse.',
      caption: 'Facade reference · rhythm and a clear structural expression',
      credit: 'Pranav Gupta · Unsplash License',
    },
    gallery: [
      {
        src: pillarsPhoto,
        alt: 'Concrete interior with a repeated rhythm of columns; illustrative reference photograph.',
        caption: 'Structure reference · generous bays and exposed concrete',
        credit: 'Justin Chrn · Unsplash License',
      },
      {
        src: doorsPhoto,
        alt: 'Concrete walls and recessed doorways; illustrative architectural reference.',
        caption: 'Detail reference · simple openings within a robust shell',
        credit: 'Amber Kipp · Unsplash License',
      },
      {
        src: plazaPhoto,
        alt: 'Minimalist plaza with strong shadows; illustrative architectural reference.',
        caption: 'Arrival reference · light and shadow define the approach',
        credit: 'Cai Fang · Unsplash License',
      },
    ],
  },
  {
    id: 'north-lamar-studio',
    title: 'North Lamar Studio',
    sampleLabel: 'Sample Project',
    location: 'Austin, TX',
    year: '2025',
    category: 'Commercial',
    area: '4,600 sq ft',
    scope: 'Creative studio · concept brief',
    summary:
      'A fictional neighborhood studio pairing a welcoming public frontage with a quieter workspace and shared outdoor room.',
    brief:
      'A small design practice needs a place that can host an exhibition one evening and return to focused work the next morning. This fictional studio brief places a public-facing project room at the front and a more private work area behind a shared courtyard.',
    approach:
      'The proposed layout uses a change in light and enclosure to separate public and private uses without a hard visual divide. Durable finishes would suit daily studio use, while a regular facade rhythm would give the street edge a calm presence. The illustrative coordination priorities are acoustics, accessible circulation and the transition to the outdoor room.',
    details: [
      'A flexible front room could accommodate presentations, pin-ups and small exhibitions.',
      'A shared courtyard would bring daylight into the center of a narrow hypothetical site.',
      'Acoustic separation and a legible visitor route would help public events coexist with studio work.',
    ],
    cover: {
      src: studioPhoto,
      alt: 'Contemporary building facade against a cloudy sky; reference imagery, not a Buildcore studio.',
      caption: 'Facade reference · a measured rhythm along the street',
      credit: 'Marco Bianchetti · Unsplash License',
    },
    gallery: [
      {
        src: courtyardPhoto,
        alt: 'Modern courtyard with a water feature; illustrative reference photograph.',
        caption: 'Courtyard reference · an outdoor room between uses',
        credit: 'I P · Unsplash License',
      },
      {
        src: pillarsPhoto,
        alt: 'Open concrete interior with repeated columns; illustrative reference photograph.',
        caption: 'Workspace reference · an open, adaptable structural rhythm',
        credit: 'Justin Chrn · Unsplash License',
      },
      {
        src: plazaPhoto,
        alt: 'Minimalist building and plaza with long shadows; illustrative reference photograph.',
        caption: 'Public-edge reference · a clear and uncluttered arrival',
        credit: 'Cai Fang · Unsplash License',
      },
    ],
  },
]
