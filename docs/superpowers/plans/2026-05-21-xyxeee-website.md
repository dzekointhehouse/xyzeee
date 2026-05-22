# Xyxeee AB Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static one-page website for Xyxeee AB with consulting positioning, Dancing Feet portfolio content, and a hidden-email mailto contact action.

**Architecture:** Use plain static HTML and CSS so the page can be opened directly or served by any static host. Keep content in `index.html`, presentation in `styles.css`, and logo media in `assets/`.

**Tech Stack:** HTML, CSS, Node.js verification script.

---

### Task 1: Static Contract Test

**Files:**
- Create: `scripts/verify-site.mjs`

- [x] **Step 1: Write the failing test**

Create a Node.js script that checks for `index.html`, `styles.css`, `assets/xyzeee-tight-light.svg`, the approved Xyxeee AB copy, the Dancing Feet section, the `mailto:xyzeee.code@gmail.com` target, and verifies the email address is not visible outside the link target.

- [x] **Step 2: Run the test to verify it fails**

Run: `node scripts/verify-site.mjs`

Expected: fails with missing static site files.

### Task 2: Static Site

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `assets/xyzeee-tight-light.svg`

- [x] **Step 1: Add the site files**

Create the approved one-page site with a header, hero, consulting service cards, Dancing Feet portfolio section, contact section, and footer.

- [ ] **Step 2: Run the test to verify it passes**

Run: `node scripts/verify-site.mjs`

Expected: `Static site checks passed`

- [ ] **Step 3: Start preview server**

Run: `python3 -m http.server 62191`

Expected: local preview available at `http://localhost:62191`
