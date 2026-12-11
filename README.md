# QUI — Center Stage / The Session

## Preview
Extract the full bundle, keep the `assets` folder alongside `index.html`, and open `index.html` in a browser. No build or package installation is required. For production, serve the directory over HTTPS on an authorized host.

## Included
13 supplied photographs (including cropped Instagram screenshots), four web-optimized H.264/AAC videos with sound, four video posters, responsive gallery, lightbox, persistent video controls, artist sections, and the existing @4quiqui Instagram link. The photos are not AI-generated. Captions are editorial labels, not verified release titles or event dates. Confirm permission and photo/video credits before public release. The two SXSW images are credited to Jackson Visuals based on the supplied post.

## Updating content
The offline `editor.html` utility exports editable content.js and content.json files. Update the two files together, upload any new assets to `assets/`, and publish via the authorized hosting workflow. It does not authenticate, save to the live site, or store subscriber information. Do not expose private contact or HQ records. Keep the editor in a private working folder rather than publishing it to the public site.

## Live launch / integration pending
- Upload the media and site files to the existing QUI- repository and connect the chosen static host (e.g. Cloudflare Pages). No domain is assumed.
- Confirm approved artist biography, official music/streaming links, track titles, verified songwriting credits, upcoming appearances, and booking email. No invented credits, bookings, or tour dates are included.
- Connect the existing authenticated SiteStyles Creator Foundation / Backstage to the public content configuration, including upload/edit/remove media, approval/publish, and a real consent-based mailing list. Do not build a duplicate HQ or put private data into a public Git repository.
- Check mobile, desktop, playback, links and permissions before publication.

## Cloudflare Pages deployment
The GitHub repository stores large videos as small binary parts under `media/`. Set the Pages build command to `node build.mjs` and build output directory to `dist`. This restores the exact four optimized videos and verifies the SHA-256 hash of each. No external dependency installation is required. The downloadable local bundle already includes the complete MP4s and also supports this build command. Do not publish the private offline editing utility or media transport files.
