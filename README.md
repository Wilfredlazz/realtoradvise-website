# realtoradvise.com — how this site works

- Pages: index, about, properties, areas, developers, tools, contact (root), blog/ (Insights).
- New blog post: add content/posts/<slug>.md (front matter: title, description, date, category, sources separated by |),
  then run `python3 tools/build_blog.py`. It rebuilds blog/, the home page "Latest guides" block and sitemap.xml.
- Photo: put a portrait at img/wilfred.jpg (about 800x1000 px). The About page shows it automatically.
- Hosting: upload everything to public_html on Hostinger (content/ and tools/ can stay; they're harmless).
