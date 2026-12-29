# Kanada Engineering & Infrastructure website

A responsive static website for Kanada Engineering & Infrastructure in Bhavnagar, Gujarat. It highlights RCC roads, bridges, residential plotting developments, UB Industrial Park, Vasant Farm, and map links for the office and specified sites. The UB Industrial Park project title opens its video; its project pages include the layout, an interactive plot selector with WhatsApp and call enquiries, and a 3D drive game. Plot areas come from the indicative plan; availability and pricing require confirmation.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Tests

Run the plot-selection interaction tests with Node’s built-in test runner:

```sh
node --test tests/ub-industrial-park-game.test.js
```

## GitHub Pages and custom domain

GitHub Pages is configured to publish the `main` branch root at `kanadagroup.in`. The `CNAME` file keeps the custom domain attached.

For GoDaddy DNS, the root (`@`) should have A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`; `www` should be a CNAME to `Aryan-Kanada.github.io`.

## Security and privacy

- The site is static and has no server-side application, login, contact form, analytics, advertising, or tracking cookies.
- A Content Security Policy limits the page to same-origin scripts and styles and disallows plugins and embedded objects.
- The privacy notice explains what happens when visitors follow the phone, email, and Google Maps links.
- This repository is public by choice. Website source delivered to a browser can always be viewed and copied; this cannot be prevented by browser scripts or styling. Making the repository private can restrict repository access, but not hide the live site's front-end source.

The phone number, email, office address and map links on the page were supplied for this site.
