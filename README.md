# College Admission Data Viewer

A simple, browser-based viewer for **JoSAA 2025 counselling data**. It combines opening and closing ranks across all counselling rounds into a single searchable interface, with filtering options that make exploring college and branch choices easier.

## Features

- **Merged counselling data:** View opening and closing ranks from all JoSAA 2025 rounds together.
- **College filtering:** Filter by institute type or select an exact college.
- **Branch filtering:** Explore specific branches or choose computer-related branches.
- **Quota and category filters:** Narrow results by seat quota and candidate category.
- **Gender filter:** Switch between Gender-Neutral and Female-Only seats.
- **Rank range filtering:** Set minimum and maximum closing ranks.
- **Browser-based:** No installation or account required.

## Live Demo

[Open College Admission Data Viewer](https://yashakyt.github.io/josaa-2025-college-admission-viewer/)

## Running Locally

Clone the repository:

```bash
git clone https://github.com/YashAkYT/josaa-2025-college-admission-viewer.git
cd josaa-2025-college-admission-viewer
```

Start a local HTTP server using Python:

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000/
```

Alternatively, the application can be hosted using GitHub Pages.

## Project Structure

```text
.
├── index.html
├── script.js
├── style.css
│
├── merged_data.json
├── computer_branches.json
└── other_branches.json
```

## Data

The application uses three JSON datasets:

| File | Description |
|---|---|
| `merged_data.json` | Combined JoSAA 2025 counselling records |
| `computer_branches.json` | List of computer-related branches |
| `other_branches.json` | List of other branches |

The data is based on JoSAA 2025 counselling results. It is intended to make historical admission data easier to explore and compare.

## Disclaimer

This is an independent, unofficial project and is not affiliated with JoSAA or any participating institute.

The data represents the 2025 counselling cycle. Opening and closing ranks from previous years should not be treated as guarantees of admission in future counselling sessions. Always verify information against official JoSAA publications.

## Technology

- HTML
- CSS
- JavaScript
- JSON

The application runs entirely in the browser and does not require a dedicated backend.