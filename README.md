# Skums Lab website

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript. To deploy it, upload the contents of this folder to a static host such as GitHub Pages. No build step is required.

## Site files

- `index.html` contains the lab introduction, the five latest journal research papers, teaching, funding, and contact details.
- `publications.html` holds the full public bibliography assembled from the supplied CV, with search and publication-type filters. The homepage uses the first five journal research papers by online publication date.
- `tools.html` contains research tool descriptions and links to their papers and repositories or official resources.
- `members.html` contains the current UConn team, former Georgia State members, and additional graduate alumni listed in the CV.
- `styles.css` and `site.js` control the shared layout, navigation, and bibliography filters.

When adding a new paper to the bibliography, check whether it also belongs in the five latest papers on the homepage. Keep the publication row’s `id` stable because internal links may point to it.

## Sources

The site uses Pavel Skums’s supplied CV and portrait, publisher records and Crossref bibliographic metadata, the [Georgia State lab archive](https://alan.cs.gsu.edu/compbel/people.html) for the five archived member portraits, and Maryam Kafi Kang’s supplied [Google Scholar profile](https://scholar.google.com/citations?user=kKs_AO4AAAAJ&hl=en&oi=ao) for her name and portrait. The [white UConn wordmark](https://uconn.edu/wp-content/uploads/2019/02/uconn-wordmark-stacked-white.svg) is the university’s footer asset. The homepage network illustration was generated for the original site.

Some older entries use a labeled archive, reference record, or related journal article when a direct publisher record is unavailable. The proceedings links for three citations from 2009–2010 remain unavailable. Manuscripts listed only as submitted or in preparation without a public version are outside the public bibliography. The CV’s institutional awards and grant amounts are recorded as listed there.
