---
title: Reading historical newspapers
date: "2023-07-06"
weight: 6
summary: We tested how well AI could correct errors in digitised British newspapers, first using text alone and then combining it with images of the original pages.
search_terms: OCR BLN600
aire_status: Earlier
tags:
- Digital humanities
- Multimodal AI
authors:
- Alan Thomas
- Xianyuan Liu
- Robert Gaizauskas
- Valeria Vitale
- Michael Pidd
- Robert Shoemaker
- Haiping Lu
aire_links:
- name: EMNLP 2026 paper
  url: https://aclanthology.org/2026.findings-emnlp.60/
- name: Research code
  url: https://github.com/Shef-AIRE/vlms_post-ocr_correction
- name: OCR models
  url: https://huggingface.co/pykale
- name: BLN600 image patches
  url: https://huggingface.co/datasets/pykale/bln600-img-patch
image:
  focal_point: Smart
---

A single misread letter can hide a person’s name from a historian searching a newspaper archive. When the surrounding words offer few clues, can an AI model resolve the ambiguity by looking back at the printed page?

### What the image adds

Our [2024 study](https://aclanthology.org/2024.lt4hala-1.14/) tested how well language models could correct the text produced by optical character recognition (OCR). In [*Findings of EMNLP 2026*](https://aclanthology.org/2026.findings-emnlp.60/), Alan Thomas, Xianyuan Liu and colleagues paired the OCR text with corresponding images from the [British Library Newspapers collection](https://www.gale.com/primary-sources/british-library-newspapers).

On [BLN600](https://aclanthology.org/2024.lrec-main.219/), a collection of 19th-century newspaper articles, the vision-language models **reduced character and word error rates by about 90%** compared with the original OCR.

### Resources for researchers

- For **text correction**, explore the [2024 code](https://github.com/Shef-AIRE/llms_post-ocr_correction) and the [BART and Llama 2 models on Hugging Face](https://huggingface.co/pykale).
- To **combine images and text**, pair the [BLN600 image patches](https://huggingface.co/datasets/pykale/bln600-img-patch) with the [2026 code and matching transcriptions](https://github.com/Shef-AIRE/vlms_post-ocr_correction).

### Support

The 2024 study acknowledges Sheffield’s Centre for Machine Intelligence and Digital Humanities Institute. Xianyuan Liu and Haiping Lu acknowledge [EPSRC grant UKRI396](https://gtr.ukri.org/find-research-and-innovation/project/4ae9d5f2-0a9c-488b-987b-0d4b634fc103) in the 2026 paper.
