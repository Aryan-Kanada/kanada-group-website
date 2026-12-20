# Kanada Engineering & Infrastructure website

A responsive static website for Kanada Engineering & Infrastructure in Bhavnagar, Gujarat. It highlights RCC roads, bridges, residential plotting developments, UB Industrial Park, Vasant Farm, and map links for the office and specified sites.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with a custom domain

1. In the repository, open **Settings → Pages** and publish from the `main` branch, root folder.
2. In GoDaddy DNS for `kanadagroup.in`, point the root (`@`) to GitHub Pages with A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
3. Add a `www` CNAME pointing to `Aryan-Kanada.github.io`.
4. In GitHub Pages settings, enter `kanadagroup.in` as the custom domain. The `CNAME` file in this repository records that domain.
5. After DNS propagates and GitHub verifies the domain, enable HTTPS in Pages settings.

The phone number, email, office address and map links on the page were supplied for this site. The custom domain is `kanadagroup.in`.
