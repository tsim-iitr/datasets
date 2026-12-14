/*
 * All site content lives in this file. Edit it to change the site; no build step.
 *
 * SITE     - name, contact address and access conditions.
 * DATASETS - one { ... } block per dataset. Copy a block, change the values.
 *
 * Rules:
 *   - "id" must be unique, lowercase, no spaces (it appears in the page address).
 *   - "access" must be exactly "Open" or "On request".
 *   - Leave a field as "" (or [] for lists) if you have nothing to put there.
 */

window.SITE = {
  name: "TSim Lab Data Catalogue",
  shortName: "TSim Lab Data",
  organisation: "TSim Lab, Department of Civil Engineering, IIT Roorkee",
  // The lab's own website. Linked from the footer and the About page.
  labUrl: "https://tsim-iitr.github.io",
  tagline: "Transport datasets held by TSim Lab, available to approved researchers on request.",

  // Logo shown in the header and as the browser tab icon. Path inside this folder, or "" for none.
  logo: "assets/iitr-logo.jpg",
  logoAlt: "Indian Institute of Technology Roorkee",

  // Address that receives access requests.
  contactEmail: "contact@tsim.iitr.ac.in",

  // Shown in the footer and on the Help page. TODO: confirm.
  contactAddress: "Department of Civil Engineering, IIT Roorkee, Roorkee 247667, Uttarakhand, India",

  // Shown on the Help page: how long a requester should expect to wait. TODO: confirm.
  responseTime: "[number] working days",

  // Set to false once all placeholders (datasets, resources, page text) are replaced.
  showSampleNotice: true,

  // Shown on the "Request access" page. TODO: replace with the lab's actual conditions.
  accessConditions: [
    "Data is shared for academic and research use only, unless agreed otherwise in writing.",
    "Data must not be redistributed to third parties.",
    "Publications using the data must cite the dataset as shown on its page.",
    "Requests from students should name their supervisor."
  ]
};

window.DATASETS = [
  // ---- EXAMPLE ENTRIES: placeholders to show the layout. Replace with real datasets. ----
  {
    id: "example-traffic-counts",
    title: "Example: Classified traffic volume counts",
    summary: "Placeholder entry. Classified vehicle counts at mid-block sections and intersections.",
    description: "Placeholder description. Describe what was collected, how (manual, video, sensor), and anything a user must know before using it.",
    category: "Traffic counts",
    format: "CSV",
    access: "On request",
    location: "City / corridor name",
    period: "Month Year - Month Year",
    provider: "Collected by the lab",
    size: "",
    updated: "2026-01-01",
    fields: ["Location ID", "Timestamp", "Vehicle class", "Count", "Direction"],
    licence: "Research use only",
    citation: "",
    tags: ["mixed traffic", "volume"]
  },
  {
    id: "example-travel-survey",
    title: "Example: Household travel diary survey",
    summary: "Placeholder entry. Trip diaries with socio-demographic attributes of respondents.",
    description: "Placeholder description. Note the sampling method, sample size and whether the data is anonymised.",
    category: "Travel surveys",
    format: "Excel",
    access: "On request",
    location: "City name",
    period: "Year",
    provider: "Collected by the lab",
    size: "",
    updated: "2026-01-01",
    fields: ["Person ID", "Trip origin zone", "Trip destination zone", "Mode", "Purpose", "Departure time"],
    licence: "Research use only",
    citation: "",
    tags: ["mode choice", "trip diary"]
  },
  {
    id: "example-gtfs",
    title: "Example: Bus network in GTFS format",
    summary: "Placeholder entry. Routes, stops and schedules in General Transit Feed Specification (GTFS) format.",
    description: "Placeholder description. State the operator, the feed version and how it was validated.",
    category: "Public transport",
    format: "GTFS",
    access: "Open",
    location: "City name",
    period: "Year",
    provider: "Operator name",
    size: "",
    updated: "2026-01-01",
    fields: ["routes.txt", "stops.txt", "trips.txt", "stop_times.txt"],
    licence: "",
    citation: "",
    tags: ["bus", "schedule"]
  },
  {
    id: "example-simulation-scenario",
    title: "Example: Agent-based simulation scenario",
    summary: "Placeholder entry. Network, synthetic population and plans for an agent-based transport simulation.",
    description: "Placeholder description. State the simulator and version, the population sample size and how the scenario was calibrated.",
    category: "Simulation scenarios",
    format: "XML",
    access: "On request",
    location: "City name",
    period: "Base year",
    provider: "Built by the lab",
    size: "",
    updated: "2026-01-01",
    fields: ["Network", "Population / plans", "Vehicle types", "Configuration"],
    licence: "Research use only",
    citation: "",
    tags: ["synthetic population", "network"]
  },
  {
    id: "example-emissions",
    title: "Example: On-road emission measurements",
    summary: "Placeholder entry. Second-by-second tailpipe emission and speed traces from instrumented vehicles.",
    description: "Placeholder description. State the instrument, vehicle types tested and the driving conditions.",
    category: "Emissions",
    format: "CSV",
    access: "On request",
    location: "City / corridor name",
    period: "Year",
    provider: "Collected by the lab",
    size: "",
    updated: "2026-01-01",
    fields: ["Timestamp", "Speed", "Pollutant concentrations", "Vehicle class"],
    licence: "Research use only",
    citation: "",
    tags: ["tailpipe", "driving cycle"]
  },
  {
    id: "example-trajectories",
    title: "Example: Vehicle trajectories from video",
    summary: "Placeholder entry. Vehicle positions extracted from roadside or drone video.",
    description: "Placeholder description. State the frame rate, the extraction method and the estimated positional accuracy.",
    category: "Trajectories",
    format: "CSV",
    access: "On request",
    location: "Site name",
    period: "Year",
    provider: "Collected by the lab",
    size: "",
    updated: "2026-01-01",
    fields: ["Vehicle ID", "Frame", "x", "y", "Vehicle class"],
    licence: "Research use only",
    citation: "",
    tags: ["mixed traffic", "video"]
  }
];

/*
 * RESOURCES - items listed on the Resources page.
 * "type" is a free label (for example "Guide", "Publication", "Tool").
 * "link" may be a web address, a file path inside this folder (for example "docs/guide.pdf"), or "".
 */
window.RESOURCES = [
  {
    title: "TSim Lab website",
    type: "Website",
    description: "What the lab is, what it works on, and how to reach it.",
    link: "https://tsim-iitr.github.io"
  },
  {
    title: "Projects, publications and theses",
    type: "Publication",
    description: "Research projects, publications and theses of the lab, on the lab head's faculty page.",
    link: "https://faculty.iitr.ac.in/~amitfce/"
  },
  {
    title: "Code and open data on GitHub",
    type: "Code",
    description: "The lab's public repositories, including simulation scenarios and traffic datasets.",
    link: "https://github.com/tsim-iitr"
  },

  // ---- EXAMPLE ENTRIES: placeholders. Replace with real resources. ----
  {
    title: "Example: Data dictionary and file formats",
    type: "Guide",
    description: "Placeholder entry. A document describing field names, units and file layouts used across the datasets.",
    link: ""
  },
  {
    title: "Example: How to cite datasets from this catalogue",
    type: "Guide",
    description: "Placeholder entry. The citation format requesters should use in publications.",
    link: ""
  },
  {
    title: "Example: Publication that uses a dataset",
    type: "Publication",
    description: "Placeholder entry. Authors, year, title and venue of a paper based on data in this catalogue.",
    link: ""
  },
  {
    title: "Example: Processing scripts",
    type: "Tool",
    description: "Placeholder entry. Code used to clean or convert a dataset, with a link to its repository.",
    link: ""
  }
];
