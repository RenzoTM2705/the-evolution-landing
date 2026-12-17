import { useEffect, useRef } from 'react'

/**
 * 2D analog static drawn on a small canvas and scaled up (no WebGL needed).
 * Used by the fallback intro and behind the timelapse placeholder.
 */
export function StaticNoise({ className = '', opacity = 1 }: { className?: string; opacity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const w = (canvas.width = 160)
    const h = (canvas.height = 120)
    const image = ctx.createImageData(w, h)
    let raf = 0
    let last = 0

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw)
      if (time - last < 1000 / 24) return
      last = time
      const flicker = 0.75 + Math.random() * 0.25
      for (let i = 0; i < image.data.length; i += 4) {
        const v = Math.random() * 255 * flicker
        image.data[i] = image.data[i + 1] = image.data[i + 2] = v
        image.data[i + 3] = 255
      }
      ctx.putImageData(image, 0, 0)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`h-full w-full [image-rendering:pixelated] ${className}`}
      style={{ opacity }}
    />
  )
}
