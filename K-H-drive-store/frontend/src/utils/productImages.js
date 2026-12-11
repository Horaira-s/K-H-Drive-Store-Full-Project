const legacyImagePaths = [
  [
    /^(?:https?:\/\/[^/]+)?\/images\/bike-accessories\//,
    '/images/draft-catalog/motorcycle/'
  ],
  [
    /^(?:https?:\/\/[^/]+)?\/images\/car-accessories\//,
    '/images/draft-catalog/car/'
  ]
];

export function getProductImageUrl(image) {
  if (!image) return image;

  for (const [legacyPath, currentPath] of legacyImagePaths) {
    if (legacyPath.test(image)) {
      return image.replace(legacyPath, currentPath);
    }
  }

  return image;
}
