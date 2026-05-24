/**
 * Verified Unsplash image URLs (404-checked).
 * Use `unsplash()` for any new images and verify with HEAD request.
 */
export function unsplash(photoId: string, width = 1600): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

/** Resize an `unsplash()` or `images.*` URL to a different width. */
export function withWidth(url: string, width: number): string {
  return url.replace(/w=\d+/, `w=${width}`);
}

export const images = {
  /** Modern dental clinic — hero, CTA, booking */
  hero: unsplash("1629909613654-28e377c37b09", 2400),

  /** Bright clinic / treatment room */
  clinic: unsplash("1629909613654-28e377c37b09", 1600),

  /** Modern office interior */
  office: unsplash("1497366216548-37526070297c", 2000),

  /** Warm living-space interior */
  interior: unsplash("1600607687939-ce8a6c25118c", 2000),

  /** Smile / cosmetic result */
  smile: unsplash("1609840114035-3c981b782dfe", 1600),

  /** Dental care close-up */
  dental: unsplash("1588776814546-1ffcf47267a5", 1600),

  /** Dental instruments / procedure */
  dentalProcedure: unsplash("1607619056574-7b8d3ee536b2", 1600),

  /** Whitening / clinical */
  clinical: unsplash("1579684385127-1ef15d508118", 1600),

  /** Portrait — patient */
  portrait: unsplash("1598256989800-fe5f95da9787", 1200),

  /** Portrait — wellness */
  portraitAlt: unsplash("1582750433449-648ed127bb54", 1200),

  /** Doctor / specialist */
  doctor: unsplash("1559839734-2b71ea197ec2", 1200),
} as const;
