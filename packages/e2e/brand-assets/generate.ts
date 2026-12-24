import { readdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  baseEyes,
  incognitoConceptEyes,
  incognitoEyes,
  seasonalEyes,
} from '../../../product/brand/seasonalEyes'
import { CAT_EYE_RADIUS, CatEye } from '../../ui/lib/CatEye'
import type { EyePlacement } from '../../../product/brand/seasonalEyes'

const root = new URL('../../../', import.meta.url)
const file = (path: string) => new URL(path, root)
const sizes = [16, 32, 48, 128]
const directory = 'chrome-extension/public/seasonal-icons'
const names = (await readdir(file(directory)))
  .filter((name) => name.endsWith('-128.png'))
  .map((name) => name.slice(0, -8))

for (const name of names)
  if (!(name in seasonalEyes)) throw new Error(`Missing eye placement: ${name}`)

const sources = await Promise.all(
  [
    {
      path: 'product/brand/tabby-face.png',
      artwork: 'tabby-face.png',
      eyes: baseEyes,
      sizes,
    },
    {
      path: 'product/promotional-assets/icon-options/icon-option-4-simple-cat.png',
      artwork: 'tabby-face-large.png',
      eyes: baseEyes,
      sizes: [1254],
    },
    ...names.flatMap((name) => {
      const eyes = seasonalEyes[name]
      return eyes
        ? [
            {
              path: `${directory}/${name}-128.png`,
              artwork: `${name}.png`,
              eyes,
              sizes,
            },
          ]
        : []
    }),
    ...Object.entries(incognitoEyes).flatMap(([name, eyes]) =>
      eyes
        ? [
            {
              path: `chrome-extension/public/incognito-icons/${name}-128.png`,
              artwork: `incognito-${name}.png`,
              eyes,
              sizes,
            },
          ]
        : [],
    ),
    ...Object.entries(incognitoConceptEyes).map(([name, eyes]) => ({
      path: `product/brand/incognito-icons/concepts/${name}-128.png`,
      artwork: `incognito-${name}.png`,
      eyes,
      sizes: [128, 1254],
    })),
  ].map(async (source) => ({
    ...source,
    data: `data:image/png;base64,${(await readFile(file(`product/brand/source-art/${source.artwork}`))).toString('base64')}`,
  })),
)

const svg = (source: string, eyes: EyePlacement, size: number) =>
  renderToStaticMarkup(
    createElement(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 128 128',
      },
      createElement('image', { href: source, width: 128, height: 128 }),
      [eyes.left, eyes.right].map((x) =>
        createElement(
          'g',
          {
            key: x,
            transform: `translate(${x} ${eyes.y}) scale(${eyes.rx / CAT_EYE_RADIUS} ${eyes.ry / CAT_EYE_RADIUS})`,
          },
          createElement(CatEye, { x: 0, y: 0 }),
        ),
      ),
    ),
  )

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage()
  let count = 0
  for (const source of sources) {
    for (const size of source.sizes) {
      const markup = svg(source.data, source.eyes, size)
      const png = await page.evaluate(
        async ({ markup, size }) => {
          const image = new Image()
          image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`
          await image.decode()
          const canvas = document.createElement('canvas')
          canvas.width = canvas.height = size
          canvas.getContext('2d')!.drawImage(image, 0, 0)
          return canvas.toDataURL('image/png').split(',')[1]!
        },
        { markup, size },
      )
      const path =
        source.path === 'product/brand/tabby-face.png'
          ? `chrome-extension/public/tabby-face-${size}.png`
          : source.path.replace('-128.png', `-${size}.png`)
      const output = Buffer.from(png, 'base64')
      await writeFile(file(path), output)
      count += 1
      if (source.path === 'product/brand/tabby-face.png' && size === 128) {
        await writeFile(file(source.path), output)
        await writeFile(
          file(
            'product/promotional-assets/icon-options/icon-option-4-simple-cat-128.png',
          ),
          output,
        )
        count += 2
      }
    }
  }
  console.log(`Updated ${count} PNG assets in ${fileURLToPath(root)}`)
} finally {
  await browser.close()
}
