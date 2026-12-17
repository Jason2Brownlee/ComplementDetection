# Complement Detection Laboratory

An interactive worked example for *Complement Detection*. The laboratory has its own JavaScript implementation. It is separate from the scientific reference models, their evidence and the book’s publication workflow.

## Run

Open [the lab](../static/lab/index.html) in a current desktop browser. No package installation or build is required. Alternatively, from the project root run:

```sh
python3 -m http.server 8000
```

Visit <http://localhost:8000/static/lab/>. This source preview serves the lab only. The relative chapter links expect a built Hugo site. Opening the HTML from disk uses the book’s public base URL for reading links.

Hugo copies `static/lab/` to `lab/` alongside the existing site. The landing page introduces it under “Code and companion materials.” Use the site's normal checkout with its theme, layouts and shortcodes for a full Hugo build. No changes to the print or ebook sources are required. Stable links select the lesson and seed, without restoring modified controls or a running session.

## Try a lesson

Append a query such as `?scenario=structural-hole` to the lab URL. Select the title for a named list.

| Lesson | Scenario parameter | Try it |
|---|---|---|
| An immune world | `immune-world` | Inject 35° and inspect a local alert. |
| The impossible antigen | `structural-hole` | Inject 270°, change 15° to 9° and inject again. |
| The self we never met | `unseen-self` | Compare the same 290° injection before and after complete education. |
| The expensive repertoire | `expensive-repertoire` | Compare 118°, 119° and 120° with a finite budget. |
| Nobody was there | `nobody-there` | Inject 35° on the right, return to Guide and select global access. |
| Keeping the repertoire alive | `renewal` | Let the initial stock expire. Increase the draw rate. |
| A different way to build it | `construction` | Switch builders and inspect both work ledgers and the global Boolean checks. |
| Free play | `free-play` | Open More settings to combine the mechanisms or change the true second band. |

Pause, step by 1/30 s, adjust playback speed or reset to lesson defaults. Space toggles play outside controls. Dialogs pause updates. A hidden tab does not accumulate simulation time. Playback speed and display layers leave the model unchanged. A reduced-motion preference starts the lab paused.

The main injection button uses the lesson’s example. Its arrow configures 1–12 objects and placement. “Near a match” uses a matching detector’s neighborhood if available, otherwise the center. The field holds 100 objects. Click an entity or choose it in Inspector. The coverage strip supports hover, arrow keys and Enter. The legend uses shape for class and role. Rings show deployed detectors, dashed candidates replay recent tests and a dashed halo marks an alert.

## Model and choices

- The physical world is a reflecting 800 × 440 rectangle. Coordinates rescale to the display. Constant-velocity particles keep their hue. Pair availability is checked at tick boundaries using Euclidean distance or global access. A sustained contact counts once until separation. A matching contact causes recognition. Only the first recognition per object invokes the selected policy. Alerts leave the object in place by default. Nonself carries no implication of harm.
- Identities are integers 0–359. Support consists of hues at circular distance at most the radius. True self is 180–260 and 281–300 inclusive. The educator receives only observations. Incomplete education withholds the second band. Free play can instead classify that entire band as nonself. The evaluator enumerates exact regions over the true partition independently.
- Each uninterrupted target arc of length L admits max(0, L − 2r) sound centers here. The two lengths are 239 and 20. At 9° the narrow arc admits 270° and 271°. At 15° none fits. At 119° one center fits the long arc. At 120° no center survives full education. Exact coverage counts distinct identities. Repeated detectors occupy separate slots.
- Uniform draws use replacement over all centers or the restricted prefix 0–179°. Drawing pauses at capacity. A positive lifetime expires entries by age. Capacity cuts retire oldest entries first. Zero lifetime and zero budget mean unlimited. A zero rate stops generation. Some lessons start with a counted lead-in before objects enter. The renewal lesson starts with six seconds at ten draws/s. The seeds illustrate particular teaching cases. They provide no estimates of typical performance.
- Controls marked ↻ start a fresh run with the changed settings, clearing all prior objects, counters and detectors. Other settings act on the current run. Step first advances time, expires entries, moves survivors, builds when permitted, moves objects, then checks contacts. Handling does not reclassify earlier alerts.
- The screening route tests observations in order until the first conflict. Direct preparation marks a 360-slot table, slides a conflict window and lists valid accessible centers. Uniform ranks reproduce the accepted-center law conditional on completion. Scenario 7 maintains both histories with a common injection stream, a shared proposal domain, equal draw opportunities and matched constraints. The same number of draws need not cost the same or fill the same number of slots.
- Scenario 7 also compares a short-circuit scan with a compiled membership count table for each builder’s current repertoire. Both answer the same global Boolean query. The table cannot supply local proximity or detector identities. See Construction costs for initialization, updates, checks and query counts. Logical counts exclude instrumentation, implementation overhead and elapsed machine time.
- The operational unavailability counter considers only object-ticks with a new contact and at least one matching detector somewhere. It counts the subset with no matching detector in range. First-delay averages exclude still-waiting objects. Repeated encounters, deliberate injections and the initial illustrative population preclude interpreting these counters as accuracy estimates.

## Verify

Run the exact and fixed-seed checks with Node.js 20 or later. No npm packages are required.

```sh
make lab-test
# or
node --test lab/verify.cjs
```

For a separate browser check, start the HTTP server above and open <http://localhost:8000/lab/browser-smoke.html>. It drives a fresh lab iframe, prints individual checks and checks several viewport widths. The browser check needs same-origin HTTP. It is excluded from the public lab.

## Source map

All runtime code is in `static/lab/`. The entry point and stylesheet are `index.html` and `lab.css`. The scripts in `js/` use classic script tags in dependency order.

| Source | Responsibility |
|---|---|
| `recognition.js`, `environment.js` | Circular matching, seeded streams, truth, exposure and motion |
| `education.js` | Screening, constructive sampling and global compiled comparator |
| `deployment.js` | Repertoire, expiry, availability, contacts and handling |
| `evaluator.js` | Exact finite coverage, validity and hole attribution |
| `world.js`, `scenarios.js` | Fixed ticks, per-run state, decisions, lessons and seeds |
| `field.js`, `readouts.js`, `ui.js` | Canvas rendering, inspection, interpretation and controls |

The lab does not load the book’s experiment code or run data. The project snapshot target includes the runtime and these separate companion checks.
