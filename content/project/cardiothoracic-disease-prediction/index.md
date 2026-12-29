---
title: Multimodal AI for cardiothoracic assessment
date: "2023-07-05"
weight: 7
summary: We explored how AI could help assess heart and lung disease. Two studies examined how to estimate pressure in the heart using non-invasive tests.
aire_status: Earlier
tags:
- Healthcare and medicine
- Multimodal AI
- Explainable AI
authors:
- Mohammod Suvon
- Wenrui Fan
- Prasun Tripathi
- Andrew Swift
- Venet Osmani
- Samer Alabed
- Pete Metherall
- Xianyuan Liu
- Shuo Zhou
- Chen Chen
- Haiping Lu
aire_links:
- name: MICCAI 2024 paper
  url: https://papers.miccai.org/miccai-2024/549-Paper1503.html
- name: CardioVAE code
  url: https://github.com/Shef-AIRE/AI4Cardiothoracic-CardioVAE
- name: IEEE TMI 2026 paper
  url: https://eprints.whiterose.ac.uk/id/eprint/242635/
- name: TMI code
  url: https://github.com/prasunc/hemodynamics
image:
  focal_point: Smart
---

Working with Andrew Swift and colleagues at Sheffield Teaching Hospitals, we explored how combining medical images, heart recordings and clinical records could help assess heart and lung disease.

One question concerned the pressure at which the heart fills. Measuring it can involve passing a catheter into a blood vessel. Could researchers identify elevated pressure from non-invasive tests?

### Combining routine tests

In our [MICCAI 2024 paper](https://papers.miccai.org/miccai-2024/549-Paper1503.html), Mohammod Suvon and colleagues developed [CardioVAE](https://github.com/Shef-AIRE/AI4Cardiothoracic-CardioVAE) to combine chest X-rays and electrocardiograms. They used data from more than 50,000 people to pre-train the model before adapting it to records from 795 participants in the ASPIRE registry.

### Connecting scans and clinical records

In [*IEEE Transactions on Medical Imaging*](https://eprints.whiterose.ac.uk/id/eprint/242635/) in 2026, Prasun Tripathi and colleagues combined cardiac MRI scans with electronic health records. They evaluated their [interpretable model](https://github.com/prasunc/hemodynamics) on **2,641 ASPIRE participants**, examining which features of the scans and records influenced each prediction.

### Support

The 2026 study acknowledges Wellcome and the National Institute for Health and Care Research (NIHR) Sheffield Biomedical Research Centre.
