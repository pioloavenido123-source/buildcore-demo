import { useState } from 'react'
import type { ProjectImage } from '../content/projects'

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [selected, setSelected] = useState(0)
  const image = images[selected]

  return (
    <div>
      <figure>
        <div className="aspect-[4/3] overflow-hidden bg-carbon-soft sm:aspect-[3/2]">
          <img
            src={image.src}
            alt={image.alt}
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="mt-4 flex flex-col gap-2 text-sm leading-relaxed sm:flex-row sm:justify-between sm:gap-8">
          <span aria-live="polite" aria-atomic="true">
            {selected + 1} / {images.length} · {image.caption}
          </span>
          <span className="shrink-0 text-ink-muted">{image.credit}</span>
        </figcaption>
      </figure>
      <div aria-label={`${title} reference images`} role="group" className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {images.map((item, index) => (
          <button
            data-testid={`gallery-image-${index + 1}`}
            key={item.src}
            type="button"
            aria-label={`View reference image ${index + 1}: ${item.caption}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`group min-h-11 border-2 p-1 transition-colors duration-150 ${
              selected === index ? 'border-orange' : 'border-transparent hover:border-concrete/50'
            }`}
          >
            <img
              src={item.src}
              alt=""
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="block py-2 text-xs font-semibold">
              {String(index + 1).padStart(2, '0')}{selected === index ? ' · Selected' : ''}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        Licensed reference photography. These images show independent real buildings and interiors,
        not this fictional project or work by Buildcore.
      </p>
    </div>
  )
}
