---
title: "Research"
layout: gridlay
permalink: /research/
mathjax: true
scholar:
  bibliography_list_attributes: {}
  bibliography_list_tag: ul
  bibliography_template: >-
    {% if entry.doi and entry.doi != empty %}
      <a href="https://doi.org/{{ entry.doi | escape }}">{{ reference }}</a>
    {% elsif entry.eprint and entry.archiveprefix == 'arXiv' %}
      <a href="https://arxiv.org/abs/{{ entry.eprint | escape }}">{{ reference }}</a>
    {% else %}
      {{ reference }}
    {% endif %}
---


<div style="margin-top:10px; text-align:left;">

My research focuses on the theory and computation of inverse problems, with numerical linear algebra providing the algorithmic foundation for scalable methods and scientific machine learning motivating data-driven problems and new computational approaches.

<div class="jumbotron">
<h3>Regularization for inverse problems</h3>
An [inverse problem](https://en.wikipedia.org/wiki/Inverse_problem){:target="_blank" rel="noopener"} is a process whereby the causal factors behind a phenomenon are determined from its observed effects, as opposed to a forward problem, which derives effects from known causes.
Given a forward map $$G:X\rightarrow Y$$ between two separable Hilbert spaces $X$ and $Y$, the corresponding inverse problem can usually be written as 
$y = G(u) + \eta$
where $\eta$ is a measurement error in the deterministic case, or a $Y$-valued random noise in the stochastic case.
Representative applications include X-ray computed tomography, source reconstruction in acoustics, and image deblurring. 

This research focuses on the regularization and computation of inverse problems in both deterministic and stochastic cases. My current project aims to develop efficient iterative regularization methods for large-scale linear inverse problems with diverse regularizers.
Here are several representative papers:

{% nocite li2024scalable li2024projected li2024preconditioned %}
{% bibliography --cited_in_order --clear %}
</div>



<div class="jumbotron">
<h3>Large-scale matrix computation</h3>
[Numerical linear algebra](https://en.wikipedia.org/wiki/Numerical_linear_algebra){:target="_blank" rel="noopener"} is the study of matrix-based algorithms that can be used to create computer algorithms which efficiently and accurately provide approximate answers to questions in continuous mathematics. It sits at the intersection of linear algebra and numerical analysis, with core topics including matrix decompositions, linear systems, and eigenvalue problems. My research mainly focuses on the analysis and computation of matrix problems related to the regularization and computation of ill-posed inverse problems.

My current project develops novel perspectives on the analysis and computation of matrix-pair problems, with a particular focus on scalable iterative algorithms for large-scale instances.
Here are several representative papers:

{% nocite li2024new li2025lse li2024characterizing %}
{% bibliography --cited_in_order --clear %}
</div>



<div class="jumbotron">
<h3>Scientific Machine Learning</h3>
[Scientific machine learning](https://sciml.wur.nl/){:target="_blank" rel="noopener"} (SciML) integrates tools from machine learning and scientific computing to tackle domain-specific data challenges, enabling scalable, interpretable, and physically informed learning. It is widely regarded as a key driver of the next wave of data-driven discovery in the physical and engineering sciences.

My growing research interest in SciML is centered on discovering the governing dynamics from data, with a particular emphasis on kernel methods and neural networks. Here are several related papers:

{% nocite li2025auto li2025rkhsODE li2023alkpu %}
{% bibliography --cited_in_order --clear %}
</div>

