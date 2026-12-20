import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import {
  baseEyes,
  incognitoConceptEyes,
  incognitoEyes,
  seasonalEyes,
} from '../../../product/brand/seasonalEyes'

test('Tabby PNGs retain matching pupils and glimmer at their declared sizes', async ({
  page,
}) => {
  const root = new URL('../../../', import.meta.url)
  const entries = [
    ...[
      { prefix: 'tabby-face', eyes: baseEyes },
      ...Object.entries(seasonalEyes).map(([name, eyes]) => ({
        prefix: `seasonal-icons/${name}`,
        eyes,
      })),
      ...Object.entries(incognitoEyes).map(([name, eyes]) => ({
        prefix: `incognito-icons/${name}`,
        eyes,
      })),
    ].map((entry) => ({
      ...entry,
      prefix: `chrome-extension/public/${entry.prefix}`,
      sizes: [16, 32, 48, 128],
    })),
    ...Object.entries(incognitoConceptEyes).map(([name, eyes]) => ({
      prefix: `product/brand/incognito-icons/concepts/${name}`,
      eyes,
      sizes: [128, 1254],
    })),
  ]
  const images = await Promise.all(
    entries.map(async ({ prefix, eyes, sizes }) => {
      let fullSize = Buffer.alloc(0)
      for (const size of sizes) {
        const png = await readFile(new URL(`${prefix}-${size}.png`, root))
        expect([png.readUInt32BE(16), png.readUInt32BE(20)], prefix).toEqual([
          size,
          size,
        ])
        if (size === 128) fullSize = png
      }
      return {
        prefix,
        eyes,
        data: `data:image/png;base64,${fullSize.toString('base64')}`,
      }
    }),
  )
  const shared = await readFile(new URL('product/brand/tabby-face.png', root))
  for (const path of [
    'chrome-extension/public/tabby-face-128.png',
    'product/promotional-assets/icon-options/icon-option-4-simple-cat-128.png',
  ])
    expect((await readFile(new URL(path, root))).equals(shared), path).toBe(
      true,
    )

  const samples = await page.evaluate(
    async (images) =>
      Promise.all(
        images.flatMap((image) => {
          if (!image.eyes) return []
          return [
            (async () => {
              const source = new Image()
              source.src = image.data
              await source.decode()
              const canvas = document.createElement('canvas')
              canvas.width = canvas.height = 128
              const context = canvas.getContext('2d')!
              context.drawImage(source, 0, 0)
              const { left, right, y, rx, ry } = image.eyes!
              const pixel = (x: number, y: number) =>
                Array.from(
                  context.getImageData(Math.floor(x), Math.floor(y), 1, 1).data,
                )
              return {
                name: image.prefix,
                eyes: [left, right].map((x) => ({
                  pupil: pixel(x, y),
                  iris: pixel(x, y - ry * 0.78),
                  glimmer: pixel(x - (rx * 4) / 11.8, y - (ry * 4) / 11.8),
                })),
              }
            })(),
          ]
        }),
      ),
    images,
  )
  for (const sample of samples) {
    for (const eye of sample.eyes) {
      expect(eye.pupil, sample.name).toEqual([10, 16, 22, 255])
      expect(eye.iris, sample.name).toEqual([3, 26, 57, 255])
      expect(eye.glimmer, sample.name).toEqual([255, 255, 255, 255])
    }
  }
})
