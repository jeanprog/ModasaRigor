import { useState } from 'react'

type Props = {
  alt: string
  localSrc: string
  remoteSrc: string
  className?: string
}

const placeholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='800' viewBox='0 0 400 800'%3E%3Crect fill='%23f8f2f8' width='400' height='800'/%3E%3Ctext x='50%25' y='48%25' dominant-baseline='middle' text-anchor='middle' fill='%23612f74' font-family='system-ui' font-size='14'%3EReferência Stitch%3C/text%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' fill='%234d444e' font-family='system-ui' font-size='12'%3EBaixe PNG em public/stitch%3C/text%3E%3C/svg%3E"

export const StitchPreviewImage = ({
  alt,
  localSrc,
  remoteSrc,
  className,
}: Props) => {
  const [src, setSrc] = useState(localSrc)

  const onError = () => {
    if (src === localSrc) setSrc(remoteSrc)
    else if (src === remoteSrc) setSrc(placeholder)
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={onError}
      className={[
        'block h-auto max-w-full w-full align-middle [image-rendering:auto]',
        className ?? '',
      ]
        .join(' ')
        .trim()}
      loading="lazy"
      decoding="async"
    />
  )
}
