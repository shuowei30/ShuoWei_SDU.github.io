<section id="publications" aria-labelledby="papers-heading">
  <h2 id="papers-heading">Publications</h2>
  <div class="paper-group" id="preprints">
    <h3>Preprints</h3>
    {% include paper-list.html papers=site.data.publications.preprints %}
  </div>
  <div class="paper-group" id="journal-articles">
    <h3>Journal articles</h3>
    {% include paper-list.html papers=site.data.publications.articles %}
  </div>
</section>
