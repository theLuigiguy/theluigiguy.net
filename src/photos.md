---
title: "Photos"
metaDesc: "theLuigiguy's digital photography gallery!"
layout: 'layouts/photos.html'
pagination:
  data: collections.photos
  size: 20
  alias: photos
permalink: "gallery/{% if pagination.pageNumber > 0 %}page/{{ pagination.pageNumber + 1 }}/{% endif %}index.html"
eleventyNavigation:
  key: Photos
---

<div class="two-columns-sidebar">
  <div class="left-column">
    {% include "partials/navigation-buttons.html" %}
  </div>
  <div class="right-column">
    <div class="gallery-grid">
      {% for photo in photos %}
        <button class="gallery-item"
            data-full="/images/gallery/{{ photo.filename }}"
            aria-label="Open image">
          {% galleryImage photo.src, "" %}
        </button>
      {% endfor %}
    </div>
    
    <dialog id="lightbox">
      <img id="lightbox-img" alt="">
    </dialog>
    
    {% set current = pagination.pageNumber %}
    {% set total = pagination.hrefs | length %}
    {% set window = 4 %}
    <nav class="pagination" aria-label="Gallery pages">
    
      {# Previous button #}
      {% if pagination.previousPageHref %}
      <a href="{{ pagination.previousPageHref }}">← Prev</a>
      {% endif %}
    
      <ol class="page-numbers">
        {# First page + ellipsis if far from current #}
        {% if current > window %}
          <li><a href="{{ pagination.hrefs[0] }}">1</a></li>
          <li class="ellipsis">…</li>
        {% endif %}
    
        {# Windowed pages around current #}
        {% for i in range(total) %}
          {% if i >= current - window and i <= current + window %}
            <li>
              {% if i == current %}
                <span class="current" aria-current="page">{{ i + 1 }}</span>
              {% else %}
                <a href="{{ pagination.hrefs[i] }}">{{ i + 1 }}</a>
              {% endif %}
            </li>
          {% endif %}
        {% endfor %}
    
        {# Last page + ellipsis if far from current #}
        {% if current < total - window - 1 %}
          <li class="ellipsis">…</li>
          <li><a href="{{ pagination.hrefs[total - 1] }}">{{ total }}</a></li>
        {% endif %}
      </ol>
    
      {# Next button #}
      {% if pagination.nextPageHref %}
      <a href="{{ pagination.nextPageHref }}">Next →</a>
      {% endif %}
    </nav>
  </div>
</div>

<script>
  const dialog = document.getElementById("lightbox");
  const dialogImg = document.getElementById("lightbox-img");

  document.querySelectorAll(".gallery-item").forEach(btn => {
    btn.addEventListener("click", () => {
      dialogImg.src = btn.dataset.full;
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      dialog.close();
      dialogImg.src = "";
    }
  });
</script>