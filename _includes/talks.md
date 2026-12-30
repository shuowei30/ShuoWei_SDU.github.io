<section id="talks" aria-labelledby="talks-heading">
  <h2 id="talks-heading">Talks &amp; conferences</h2>
  <ul class="events">
    {% for talk in site.data.talks.main %}
    <li>
      <div class="when">{{ talk.date | escape }}<br><span class="location">{{ talk.location | escape }}</span></div>
      <div>
        {% if talk.slides %}
          <h3>{{ talk.title | escape }}</h3>
        {% else %}
          <h3><a href="{{ talk.page | escape }}">{{ talk.title | escape }}</a></h3>
        {% endif %}
        {% if talk.subtitle %}<p>{{ talk.subtitle | escape }}</p>{% endif %}
        {% if talk.event %}<p>{{ talk.event | escape }}</p>{% endif %}
        {% if talk.venue %}<p>{{ talk.venue | escape }}</p>{% endif %}
        <div class="resources">
          <span>{{ talk.role | escape }}</span>
          {% if talk.slides %}<a href="{{ talk.slides | relative_url }}" aria-label="Slides for {{ talk.title | escape }}">Slides</a>{% endif %}
        </div>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>
