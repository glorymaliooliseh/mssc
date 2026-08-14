# mysafespacecommunity — polished GitHub Pages version

This folder contains the polished version of the mysafespacecommunity website.

## Files

- `index.html` — website structure and polished content
- `styles.css` — responsive styling
- `script.js` — mobile navigation, year and email-form handling
- `assets/logo.png` — mysafespacecommunity logo
- `assets/community-women.png` — existing community image

## Upload to GitHub

1. Open your `mspc` GitHub repository.
2. Replace the existing `index.html`, `styles.css` and `script.js` with the files in this folder.
3. Upload the entire `assets` folder too.
4. Keep `logo.png` and `community-women.png` inside `assets`.
5. Commit the changes.
6. Wait for GitHub Pages to redeploy.
7. Open your GitHub Pages URL and refresh.

## Important: story submissions

The website is hosted on GitHub Pages, which is a static hosting service. The current form therefore uses the visitor's email application and prepares a message addressed to:

`stories@mysafespacecommunity.org`

This means the visitor must have an email application configured on their device.

For a true "submit without opening email" story form, connect the form to a dedicated form service later. This is especially important before collecting sensitive stories at scale. Do not put your Zoho Mail password or any email credentials into `index.html` or `script.js`.

## Custom domain

Once `mysafespacecommunity.org` is correctly connected to GitHub Pages, the same website files will work on the custom domain. The code does not contain a hard-coded GitHub Pages path.

## Images

To add more generated images later:

1. Put the image file inside `assets/`.
2. Use a simple filename, for example `story-community.jpg`.
3. Reference it in HTML as `assets/story-community.jpg`.

Avoid spaces and very long filenames.

## Before a public launch

Consider adding dedicated pages for:
- Privacy Policy
- Community Guidelines
- Safeguarding / Safety Policy
- Terms of Use

These are particularly valuable because mysafespacecommunity invites people to share personal experiences.


## Email routing
- Story submissions: stories@mysafespacecommunity.org
- General enquiries, contact messages and volunteer interest: info@mysafespacecommunity.org
