<section id="publications" aria-labelledby="papers-heading">
  <div class="section-heading">
    <h2 id="papers-heading">Publications</h2>
    <label class="search" hidden>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <circle cx="8" cy="8" r="5.7"/><path d="m12.5 12.5 5.5 5.5"/>
      </svg>
      <input id="paper-query" type="search" autocomplete="off" aria-label="Search papers by title, author or identifier" placeholder="Search papers">
    </label>
  </div>
  <p class="results" aria-live="polite"></p>
  <div class="paper-group" id="preprints">
    <h3>Preprints</h3>
    {% include paper-list.html papers=site.data.publications.preprints %}
  </div>
  <div class="paper-group" id="journal-articles">
    <h3>Journal articles</h3>
    {% include paper-list.html papers=site.data.publications.articles %}
  </div>
</section>
