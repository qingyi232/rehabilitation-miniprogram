# 肠归有期 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-fidelity uni-app mini program demo for `肠归有期` with a polished five-tab information architecture, strong nursing-safe content boundaries, and presentation-ready visuals for the temporary stoma recovery journey before reversal surgery.

**Architecture:** Keep the app as a static-data-driven multi-page uni-app project. Use `pages.json` to define the native tab bar, create one page per major section, centralize demo content in a small local data module, and share the visual system through common SCSS tokens plus reusable section/card classes.

**Tech Stack:** uni-app, Vue 3 single-file components, `pages.json`, SCSS, static local data, external Iconfont CSS link

---

## File Structure

### Existing files to modify

- Modify: `/Users/xavier/Desktop/康复小程序/pages.json`
- Modify: `/Users/xavier/Desktop/康复小程序/manifest.json`
- Modify: `/Users/xavier/Desktop/康复小程序/App.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/uni.scss`
- Replace: `/Users/xavier/Desktop/康复小程序/pages/index/index.vue`

### New files to create

- Create: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Create: `/Users/xavier/Desktop/康复小程序/common/theme.scss`
- Create: `/Users/xavier/Desktop/康复小程序/pages/plan/index.vue`
- Create: `/Users/xavier/Desktop/康复小程序/pages/risk/index.vue`
- Create: `/Users/xavier/Desktop/康复小程序/pages/support/index.vue`
- Create: `/Users/xavier/Desktop/康复小程序/pages/profile/index.vue`

### Responsibility map

- `pages.json`: Declare all routes, tab bar, and top navigation titles.
- `manifest.json`: Inject external Iconfont CSS through mini-program compatible configuration if supported by the current target; otherwise keep icon usage local to page markup fallback.
- `App.vue`: Add app-level background and shared global utility classes only if needed.
- `uni.scss`: Hold shared spacing, shadows, radii, and brand color tokens.
- `common/theme.scss`: Hold reusable page-shell, hero-card, section-block, tag, and list-card styles.
- `common/demo-data.js`: Central source of static demo copy, staged plans, diet lists, complication cards, countdown data, peer posts, and profile summary.
- `pages/index/index.vue`: Build the dashboard-style home page.
- `pages/plan/index.vue`: Build the phased bowel rehabilitation page with stage switcher and chart mockup.
- `pages/risk/index.vue`: Build the diet and complication risk-control page.
- `pages/support/index.vue`: Build the peer support and countdown preparation page.
- `pages/profile/index.vue`: Build the lightweight “My” page with progress summary and resources.

## Task 1: Reshape app shell and route structure

**Files:**
- Modify: `/Users/xavier/Desktop/康复小程序/pages.json`
- Modify: `/Users/xavier/Desktop/康复小程序/App.vue`

- [ ] **Step 1: Inspect the current route config before changing it**

Run: `sed -n '1,220p' /Users/xavier/Desktop/康复小程序/pages.json`
Expected: only the starter `pages/index/index` route is present and no tab bar is configured.

- [ ] **Step 2: Write the failing route target checklist in the plan notes**

Expected missing targets:
- `pages/plan/index`
- `pages/risk/index`
- `pages/support/index`
- `pages/profile/index`
- native `tabBar` entries for 5 tabs

- [ ] **Step 3: Update `pages.json` with the full five-tab route structure**

Implement:
- keep `pages/index/index` as the first launch page
- add the four new page entries
- set navigation bar titles for each page
- configure a fixed tab bar for `首页 / 康复计划 / 护理风控 / 同伴支持 / 我的`
- use brand-matching active/inactive colors

- [ ] **Step 4: Add minimal app-level shell styling in `App.vue`**

Implement:
- define a neutral app background color
- avoid putting page-specific styles in the app root

- [ ] **Step 5: Verify the route config was updated correctly**

Run: `sed -n '1,260p' /Users/xavier/Desktop/康复小程序/pages.json`
Expected: five page objects plus a `tabBar` block appear.

- [ ] **Step 6: Commit the routing scaffold**

```bash
git add /Users/xavier/Desktop/康复小程序/pages.json /Users/xavier/Desktop/康复小程序/App.vue
git commit -m "feat: scaffold five-tab rehab app shell"
```

## Task 2: Create shared design tokens and static demo data

**Files:**
- Modify: `/Users/xavier/Desktop/康复小程序/uni.scss`
- Create: `/Users/xavier/Desktop/康复小程序/common/theme.scss`
- Create: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`

- [ ] **Step 1: Check whether a shared style token file already exists**

Run: `sed -n '1,240p' /Users/xavier/Desktop/康复小程序/uni.scss`
Expected: only the starter uni-app variables or a very small style file exists.

- [ ] **Step 2: Write the static data contract before implementation**

Create data groups for:
- home hero and highlights
- rehab stages and task cards
- daily record summary and chart points
- diet-stage content
- complication handling cards
- support posts and checklist items
- profile summary and resources

- [ ] **Step 3: Add brand tokens to `uni.scss`**

Implement:
- medical green palette
- warm accent palette
- text and border colors
- radius, shadow, spacing, and page gutter variables

- [ ] **Step 4: Create `common/theme.scss` for reusable section and card patterns**

Implement reusable classes for:
- page shell and hero section
- large cards and compact cards
- badge/tag rows
- progress strips
- section headers
- list tiles and callout boxes

- [ ] **Step 5: Create `common/demo-data.js` with all display copy and arrays**

Implement:
- export a single structured object or named exports
- keep every high-risk string explicitly nursing-safe
- include countdown numbers and fake chart data for the plan page

- [ ] **Step 6: Verify the shared files contain the expected exports and tokens**

Run: `sed -n '1,260p' /Users/xavier/Desktop/康复小程序/common/demo-data.js`
Expected: readable structured demo data with named sections for all five tabs.

- [ ] **Step 7: Commit the shared theme and demo content layer**

```bash
git add /Users/xavier/Desktop/康复小程序/uni.scss /Users/xavier/Desktop/康复小程序/common/theme.scss /Users/xavier/Desktop/康复小程序/common/demo-data.js
git commit -m "feat: add shared theme tokens and demo content"
```

## Task 3: Build the presentation-first home page

**Files:**
- Replace: `/Users/xavier/Desktop/康复小程序/pages/index/index.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/common/theme.scss`
- Test: manual smoke check in uni-app preview

- [ ] **Step 1: Inspect the starter home page before replacing it**

Run: `sed -n '1,260p' /Users/xavier/Desktop/康复小程序/pages/index/index.vue`
Expected: placeholder logo/title starter content only.

- [ ] **Step 2: Define the target home modules in the component outline**

Implement sections for:
- brand hero with positioning copy
- countdown card
- today focus cards
- three core feature entry cards
- nurse-reviewed workflow strip
- urgent care boundary reminder

- [ ] **Step 3: Implement the new home page using static data**

Implement:
- import demo data and shared theme file
- create a premium hero card with layered gradient background
- surface the exclusive “回纳前肠道康复训练计划” value early
- add clearly separated safety reminders
- keep copy concise and presentation-friendly

- [ ] **Step 4: Add or refine any shared styles required by the home layout**

Implement:
- hero overlays
- metric cards
- icon badge containers
- feature-grid responsive behavior for narrow screens

- [ ] **Step 5: Verify the home page markup and style wiring**

Run: `sed -n '1,320p' /Users/xavier/Desktop/康复小程序/pages/index/index.vue`
Expected: no starter placeholder remains; sections map to the approved design.

- [ ] **Step 6: Manual smoke-check the home page in preview**

Run: `open the project in HBuilderX or WeChat DevTools preview`
Expected: the home tab opens with a polished hero, readable card hierarchy, and no layout collapse on mobile width.

- [ ] **Step 7: Commit the home page**

```bash
git add /Users/xavier/Desktop/康复小程序/pages/index/index.vue /Users/xavier/Desktop/康复小程序/common/theme.scss
git commit -m "feat: build high-fidelity rehab dashboard home"
```

## Task 4: Build the rehabilitation plan page

**Files:**
- Create: `/Users/xavier/Desktop/康复小程序/pages/plan/index.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Modify: `/Users/xavier/Desktop/康复小程序/common/theme.scss`

- [ ] **Step 1: Define the page sections from the spec**

Implement sections for:
- stage switcher
- rehabilitation task cards
- nurse-audit safety banner
- bowel record summary
- fake recovery curve chart

- [ ] **Step 2: Extend `common/demo-data.js` if any plan-page fields are missing**

Implement:
- stage labels
- task descriptions
- nursing warnings
- chart points with short axis labels

- [ ] **Step 3: Implement `pages/plan/index.vue`**

Implement:
- local active-stage state
- stage chips or pill buttons
- current-stage task panel
- static record summary cards
- chart mockup built with CSS bars/lines or a lightweight custom view structure

- [ ] **Step 4: Add plan-page-specific shared styles only where reuse is likely**

Implement reusable classes for:
- chip switchers
- timeline/task list rows
- chart frame and axis labels

- [ ] **Step 5: Verify the page file content**

Run: `sed -n '1,360p' /Users/xavier/Desktop/康复小程序/pages/plan/index.vue`
Expected: the page includes stage switching, plan cards, and a visible curve/chart section.

- [ ] **Step 6: Manual smoke-check interaction**

Run: `open the rehab plan tab in preview and switch stages`
Expected: each stage updates the visible task content without runtime errors.

- [ ] **Step 7: Commit the plan page**

```bash
git add /Users/xavier/Desktop/康复小程序/pages/plan/index.vue /Users/xavier/Desktop/康复小程序/common/demo-data.js /Users/xavier/Desktop/康复小程序/common/theme.scss
git commit -m "feat: add phased bowel rehab plan page"
```

## Task 5: Build the nursing risk-control page

**Files:**
- Create: `/Users/xavier/Desktop/康复小程序/pages/risk/index.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Modify: `/Users/xavier/Desktop/康复小程序/common/theme.scss`

- [ ] **Step 1: Define the page information layout**

Implement sections for:
- current dietary stage overview
- recommended foods
- foods to avoid
- eating principles
- complication cards with home-care and hospital-boundary blocks

- [ ] **Step 2: Extend shared data for the risk page**

Implement:
- stage-tagged diet content
- complication cards with `居家护理步骤 / 观察重点 / 必须就医`

- [ ] **Step 3: Implement `pages/risk/index.vue`**

Implement:
- a stage summary hero
- food lists rendered as chips or compact cards
- complication cards with strong section labels
- a non-diagnostic disclaimer at the top or bottom

- [ ] **Step 4: Add styles for expandable or stacked knowledge cards**

Implement reusable classes for:
- content chips
- split text blocks
- warning callouts

- [ ] **Step 5: Verify the page content structure**

Run: `sed -n '1,360p' /Users/xavier/Desktop/康复小程序/pages/risk/index.vue`
Expected: the page clearly distinguishes home care from must-seek-care boundaries.

- [ ] **Step 6: Manual smoke-check readability**

Run: `open the nursing risk tab in preview`
Expected: information hierarchy is scan-friendly and no section looks like a diagnosis result screen.

- [ ] **Step 7: Commit the risk page**

```bash
git add /Users/xavier/Desktop/康复小程序/pages/risk/index.vue /Users/xavier/Desktop/康复小程序/common/demo-data.js /Users/xavier/Desktop/康复小程序/common/theme.scss
git commit -m "feat: add nursing risk control guidance page"
```

## Task 6: Build the support and countdown page

**Files:**
- Create: `/Users/xavier/Desktop/康复小程序/pages/support/index.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Modify: `/Users/xavier/Desktop/康复小程序/common/theme.scss`

- [ ] **Step 1: Define the support-page modules**

Implement sections for:
- countdown hero
- surgery preparation checklist
- exam reminder cards
- peer-support post feed
- volunteer Q&A entry card

- [ ] **Step 2: Extend shared data for support content**

Implement:
- countdown values
- checklist rows
- post author aliases and excerpts
- volunteer support scope copy

- [ ] **Step 3: Implement `pages/support/index.vue`**

Implement:
- a slightly warmer visual tone while staying within the app palette
- checklist progress display
- clearly limited-topic peer support content
- volunteer section that only mentions nursing process and emotional support

- [ ] **Step 4: Add shared style hooks if needed**

Implement reusable classes for:
- checklist rows
- feed cards
- warm-accent countdown blocks

- [ ] **Step 5: Verify the support page file**

Run: `sed -n '1,360p' /Users/xavier/Desktop/康复小程序/pages/support/index.vue`
Expected: the page combines countdown, preparation, and peer support in one coherent flow.

- [ ] **Step 6: Manual smoke-check the support page**

Run: `open the support tab in preview`
Expected: the page feels warmer than the clinical tabs but still professional and scoped.

- [ ] **Step 7: Commit the support page**

```bash
git add /Users/xavier/Desktop/康复小程序/pages/support/index.vue /Users/xavier/Desktop/康复小程序/common/demo-data.js /Users/xavier/Desktop/康复小程序/common/theme.scss
git commit -m "feat: add reversal countdown and peer support page"
```

## Task 7: Build the lightweight “My” page and polish shared consistency

**Files:**
- Create: `/Users/xavier/Desktop/康复小程序/pages/profile/index.vue`
- Modify: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Modify: `/Users/xavier/Desktop/康复小程序/common/theme.scss`
- Modify: `/Users/xavier/Desktop/康复小程序/manifest.json`

- [ ] **Step 1: Define the profile-page content blocks**

Implement sections for:
- user stage summary
- reversal progress snapshot
- reminders and resources
- follow-up placeholder
- settings entry list

- [ ] **Step 2: Decide Iconfont integration fallback before editing**

Implement one of:
- external Iconfont stylesheet configured through supported mini-program injection
- or inline/local class fallback if external injection is not supported in the current target

- [ ] **Step 3: Implement `pages/profile/index.vue`**

Implement:
- concise profile header
- reminder/resource cards
- lightweight list rows
- no unnecessary social/account complexity

- [ ] **Step 4: Update `manifest.json` only if the icon integration path requires it**

Implement:
- minimal configuration for external styles if supported
- otherwise leave `manifest.json` unchanged and document the fallback

- [ ] **Step 5: Verify the profile page and icon strategy**

Run: `sed -n '1,320p' /Users/xavier/Desktop/康复小程序/pages/profile/index.vue`
Expected: the final tab looks complete and visually consistent with the rest of the app.

- [ ] **Step 6: Manual smoke-check full tab flow**

Run: `open all five tabs in preview`
Expected: tab switching works, page titles are correct, and no tab feels visually unfinished.

- [ ] **Step 7: Commit the profile page and final integration**

```bash
git add /Users/xavier/Desktop/康复小程序/pages/profile/index.vue /Users/xavier/Desktop/康复小程序/common/demo-data.js /Users/xavier/Desktop/康复小程序/common/theme.scss /Users/xavier/Desktop/康复小程序/manifest.json
git commit -m "feat: complete profile tab and visual integration"
```

## Task 8: Final verification and delivery cleanup

**Files:**
- Review: `/Users/xavier/Desktop/康复小程序/pages.json`
- Review: `/Users/xavier/Desktop/康复小程序/pages/index/index.vue`
- Review: `/Users/xavier/Desktop/康复小程序/pages/plan/index.vue`
- Review: `/Users/xavier/Desktop/康复小程序/pages/risk/index.vue`
- Review: `/Users/xavier/Desktop/康复小程序/pages/support/index.vue`
- Review: `/Users/xavier/Desktop/康复小程序/pages/profile/index.vue`
- Review: `/Users/xavier/Desktop/康复小程序/common/demo-data.js`
- Review: `/Users/xavier/Desktop/康复小程序/common/theme.scss`

- [ ] **Step 1: Run a repo-level file presence check**

Run: `find /Users/xavier/Desktop/康复小程序/pages /Users/xavier/Desktop/康复小程序/common -maxdepth 2 -type f | sort`
Expected: all five page files plus shared files exist.

- [ ] **Step 2: Run a content safety wording check**

Run: `grep -R "诊断\\|自动判断\\|替代就医" /Users/xavier/Desktop/康复小程序/pages /Users/xavier/Desktop/康复小程序/common || true`
Expected: no unsafe diagnostic-style wording appears in the demo content.

- [ ] **Step 3: Perform final manual acceptance pass**

Run: `preview the app in uni-app tooling and navigate all tabs top-to-bottom`
Expected:
- home clearly explains product positioning
- rehab plan feels like the flagship module
- risk page keeps strong nursing boundaries
- support page feels warm but scoped
- profile page cleanly closes the experience

- [ ] **Step 4: Record any remaining environment gaps**

Note:
- this repo currently has no automated test harness
- if external Iconfont CSS cannot load in the chosen mini-program runtime, replace with local image/icon fallback in a follow-up pass

- [ ] **Step 5: Commit the final verification state**

```bash
git add /Users/xavier/Desktop/康复小程序
git commit -m "feat: deliver changguiyouqi mini program demo"
```
