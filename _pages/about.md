---
title: "About"
layout: gridlay
permalink: /about/
---

<!-- ## About -->

{% for member in site.data.pi %}

<div class="jumbotron">
<div class="row">
<div class="col-sm-3">
  <img src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" alt="Portrait of {{ member.name | escape }}" width="100%" style="max-width:250px"/>
</div>
<div class="col-sm-8 col-xs-12">
  <h3>{{ member.name }}</h3>
  <h4><i>{{ member.info }}</i></h4>
  {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" aria-label="Email {{ member.name | escape }}"><i class="fa fa-envelope-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}
  {% if member.scholar %} <a href="{{ member.scholar }}" target="_blank" aria-label="Google Scholar profile"><i class="ai ai-google-scholar-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}
  {% if member.researchgate %} <a href="{{ member.researchgate }}" target="_blank" aria-label="ResearchGate profile"><i class="ai ai-researchgate-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}
  {% if member.github %} <a href="{{ member.github }}" target="_blank" aria-label="GitHub profile"><i class="fa fa-github-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}
  {% if member.linkedin %} <a href="{{ member.linkedin }}" target="_blank" aria-label="LinkedIn profile"><i class="fa fa-linkedin-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}
  {% if member.cv %} <a href="{{ site.url }}{{ site.baseurl }}/{{ member.cv }}" target="_blank" aria-label="Curriculum vitae (PDF)"><i class="ai ai-cv-square" style="font-size: 45px;" aria-hidden="true"></i></a> {% endif %}

  <h3>Employment </h3>
  <ul style="overflow: hidden">
    {% for work in member.work %}
      <li>{{ work | replace: "-","&#8211;" }}</li>
    {% endfor %}
  </ul>

  <h3>Education </h3>
  <ul style="overflow: hidden">
    {% for education in member.education %}
      <li>{{ education | replace: "-","&#8211;" }}</li>
    {% endfor %}
  </ul>
  
</div>
</div>
</div>
{% endfor %}


{% if site.data.research %}

<div class="jumbotron">
  <h3>Research Interests </h3>
  <ul>
    {% for research in site.data.research %}
      <li>{{ research.name }}</li>
    {% endfor %}
  </ul>
</div>
{% endif %}


{% if site.data.service.name %}

<div class="jumbotron">
  <h3>Academic Service</h3>
  <ul>
    <li><strong>Reviewer of journals/conferences:</strong>
      <ul>
        {% for service in site.data.service.name.journals %}
          <li>{{ service.name1 }}</li>
        {% endfor %}
      </ul>
    </li>
    <!-- <li><strong>Reviewer of conferences:</strong>
      <ul>
        {% for service in site.data.service.name.conferences %}
          <li>{{ service.name2 }}</li>
        {% endfor %}
      </ul>
    </li> -->
    <li><strong>Reviewer of grants:</strong>
      <ul>
        {% for service in site.data.service.name.grants %}
          <li>{{ service.name3 }}</li>
        {% endfor %}
      </ul>
    </li>
    <li><strong>Reviewer for Mathematical Reviews</strong>
    </li>
  </ul>
</div>

{% endif %}



{% if site.data.awards %}

<div class="jumbotron">
  <h3>Awards</h3>
  <ul>
    {% for award in site.data.awards %}
      <li>{{ award.name | replace: "-","&#8211;" }}</li>
    {% endfor %}
  </ul>
</div>
{% endif %}

{% if site.data.people %}

<div class="jumbotron">
  <h3>Supervision of students</h3>
  <ul>
    {% for student in site.data.people %}
      <li>{{ student.name }}, {{ student.location }} ({{ student.degree }}, {{ student.year | replace: "-","&#8211;" }}{% if student.co_supervisor %}, co-supervised with {{ student.co_supervisor }}{% endif %})</li>
    {% endfor %}
  </ul>
</div>
{% endif %}


{% if site.data.grants %}

<div class="jumbotron">
  <h3>Awards</h3>
  <ul>
    {% for grant in site.data.grants %}
      <li>{{ grant.name }}</li>
    {% endfor %}
  </ul>
</div>
{% endif %}


{% if site.data.funders %}
<div class="jumbotron">
  <h4>Sponsors</h4>
  <div style='display:block; text-align:center; margin-left:auto; margin-right:auto;'>
  {% for funder in site.data.funders %}<a href="{{ funder.url }}" target="_blank"><img src='{{ site.url }}{{ site.baseurl }}/images/{{ funder.image }}' style='max-height: 80px; max-width: 200px; margin: 1%'/></a>{% endfor %}
  </div>
</div>
{% endif %}
