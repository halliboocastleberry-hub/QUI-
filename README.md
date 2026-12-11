# QUI — Center Stage

Static artist website built by SiteStyles. Public site source is independent of the SiteStyles application; private Backstage/HQ should use existing shared Creator Foundation, not a duplicate backend.

## Before publishing
- Upload the prepared `assets/` directory with the supplied photos and four videos. The code commit does not include binary media.
- Confirm rights to publish supplied media and preserve photographer credit. Verify official music links, songwriting credits, biography, booking email, and upcoming dates before adding them to `content.json`.
- Serve this folder via a static host (for example Cloudflare Pages). No deployment has been configured by this commit.
- Test video playback with sound, mobile layout, links and gallery. Do not create a fake mailing list or booking flow.

## Content updates
Edit `content.json` and upload the corresponding files in `assets/`. The page reads photo/video lists, catalog links, credits, tour copy and booking email. A secure artist-facing content editor and subscriber storage require an authenticated backend; connect the existing SiteStyles Creator HQ when that integration is ready. Never expose private HQ data in this public repository.
