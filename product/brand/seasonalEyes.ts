export type EyePlacement = {
  left: number
  right: number
  y: number
  rx: number
  ry: number
}

export const baseEyes: EyePlacement = {
  left: 38.5,
  right: 89,
  y: 74.7,
  rx: 11.8,
  ry: 11.8,
}

export const incognitoEyes: Record<string, EyePlacement | null> = {
  ninja: { left: 38.5, right: 78.5, y: 75.5, rx: 9.5, ry: 9.5 },
  spy: null,
  ghost: { left: 40.75, right: 84.75, y: 70, rx: 10.25, ry: 10.25 },
}

export const incognitoConceptEyes: Record<string, EyePlacement> = {
  bandit: { left: 38.5, right: 77.5, y: 72.5, rx: 9.75, ry: 9.75 },
  disguise: { left: 40.75, right: 85.5, y: 73.5, rx: 10, ry: 10 },
}

export const seasonalEyes: Record<string, EyePlacement | null> = {
  'christmas-candy-cane-scarf': {
    left: 40.5,
    right: 86,
    y: 61.5,
    rx: 11.05,
    ry: 9.8,
  },
  'christmas-reindeer': { left: 40, right: 87.5, y: 80, rx: 11.05, ry: 10.3 },
  'christmas-santa-hat': { left: 41.5, right: 83.5, y: 79, rx: 9.8, ry: 9.3 },
  'easter-bunny-ears': { left: 45.5, right: 82, y: 85, rx: 8.55, ry: 8.3 },
  'easter-chick-hoodie': { left: 42, right: 85.5, y: 76.5, rx: 10.05, ry: 9.8 },
  'easter-painted-egg': { left: 41.5, right: 86, y: 73, rx: 10.55, ry: 10.3 },
  'halloween-fangs': { left: 42, right: 85, y: 66.5, rx: 10.3, ry: 9.8 },
  'halloween-frankenstein-hoodie': {
    left: 43,
    right: 85,
    y: 75,
    rx: 10.3,
    ry: 9.3,
  },
  'halloween-witch-hat': {
    left: 44,
    right: 83.5,
    y: 80.25,
    rx: 9.05,
    ry: 9.05,
  },
  'st-patricks-lucky-hat': {
    left: 39.5,
    right: 88,
    y: 78.5,
    rx: 11.55,
    ry: 10.8,
  },
  'st-patricks-shamrock': { left: 41, right: 86, y: 65.5, rx: 10.3, ry: 9.8 },
  'st-patricks-shamrock-hoodie': {
    left: 39.5,
    right: 88,
    y: 75.5,
    rx: 11.55,
    ry: 10.8,
  },
  'summer-hibiscus': { left: 37.5, right: 79, y: 65.5, rx: 10.05, ry: 9.8 },
  'summer-snorkel': { left: 44, right: 83.5, y: 70.5, rx: 9.05, ry: 8.8 },
  'summer-sunhat': { left: 44, right: 83, y: 80.5, rx: 9.3, ry: 8.8 },
  'thanksgiving-harvest-leaf': {
    left: 38.5,
    right: 88.5,
    y: 74,
    rx: 11.8,
    ry: 11.3,
  },
  'thanksgiving-harvest-scarf': {
    left: 41.5,
    right: 85.5,
    y: 64,
    rx: 9.8,
    ry: 9.3,
  },
  'thanksgiving-pumpkin-hoodie': {
    left: 43.5,
    right: 88.5,
    y: 78.5,
    rx: 10.8,
    ry: 9.8,
  },
  'valentines-heart-eyes': null,
  'valentines-heart-hoodie': {
    left: 42,
    right: 86,
    y: 66.5,
    rx: 10.3,
    ry: 9.8,
  },
  'valentines-love-bow': { left: 38.5, right: 88.5, y: 71, rx: 11.8, ry: 11.3 },
}
