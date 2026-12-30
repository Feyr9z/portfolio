---
title: "Anemia Classification (Fuzzy Mamdani)"
slug: "klasifikasi-anemia-streamlit"
summary: "Interactive Python & Streamlit web app classifying anemia types and severity levels from Hb, MCV, and MCHC values using Fuzzy Mamdani logic."
category: "Fuzzy Logic / Python"
stack: ["Python", "Streamlit", "scikit-fuzzy", "Plotly", "Pandas", "NumPy"]
repo: "https://github.com/Feyr9z/klasifikasi-anemia-streamlit"
cover: "/images/projects/klasifikasi-anemia-streamlit.svg"
order: 6
year: "2025"
---

## Overview

An educational and simulation web application that applies **Fuzzy Mamdani** inference to classify anemia morphology and severity based on standard hematology parameters.

## Key Features

- **Lab Parameter Input**: Evaluates Hemoglobin (Hb), Mean Corpuscular Volume (MCV), and Mean Corpuscular Hemoglobin Concentration (MCHC).
- **Type & Severity Classification**: Classifies patterns (Microcytic Hypochromic, Microcytic Normochromic, Normocytic Normochromic, Macrocytic) and severity levels (Normal, Mild, Moderate, Severe).
- **Fuzzy & Distribution Charts**: Visualizes fuzzy membership functions, radar charts, and patient position against simulated distributions using Plotly.
- **Medical Reference Guide**: Presents WHO reference thresholds and hematology background alongside an educational disclaimer.

## Technical Notes

- Built with Python, Streamlit, `scikit-fuzzy`, NumPy, Pandas, and Plotly.
- Designed to deploy directly to Streamlit Community Cloud with Python 3.11.
