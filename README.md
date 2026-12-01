# ATELIER MORN — Client Photo Delivery Gallery

A responsive, modern client photo delivery gallery prototype combining **Pixieset / Pic-Time / CloudSpot** studio delivery workflows with **Are.na / Readymag**-inspired editorial layout and utilitarian metadata precision.

## Features
- **Asymmetric Editorial Cover Hero**: Session summary, expiry pill, and staggered 3-frame preview collage.
- **3 View Modes**:
  - `Masonry`: Balanced multi-column layout preserving original photo aspect ratios.
  - `Editorial`: 12-column asymmetric magazine spread with contextual captions.
  - `Contact`: Uniform contact-sheet grid with EXIF & frame index visibility.
- **Client Proofing & Retouching Selection**: Heart toggle (`♡`), floating bottom selection dock, per-photo retouching note drawer with quick tags, and clipboard export.
- **Lightbox & PIN Gate Demo**: Keyboard navigation (`←`, `→`, `F`, `Z`, `Esc`), click-to-zoom, resolution export modal, and client PIN lock preview (`1130`).

## Local Preview
```bash
python3 -m http.server 8123
```
Open `http://localhost:8123` in your browser.
