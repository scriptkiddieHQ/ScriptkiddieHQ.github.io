const home = document.body.dataset.page === "home";
document.querySelector("header").innerHTML = `
  <div class="masthead">
    <a class="brand" href="index.html" aria-label="Script Kiddie home">
      <svg viewBox="0 0 494 72" aria-hidden="true">
        <defs>
          <g id="wordmark" fill-rule="evenodd">
            <!-- SCRIPT -->
            <path fill="white" d="
              M8 0H36V12H14V20H29L36 27V44L28 52H0V40H22V32H7L0 25V8Z
              M49 0H77V13H55V39H77V52H49L41 44V8Z
              M82 0H111L119 8V25L112 32L121 52H105L97 34H96V52H82Z M96 12V23H105V12Z
              M125 0H140V52H125Z
              M146 0H175L183 8V29L175 37H160V52H146Z M160 12V25H169V12Z
              M187 0H225V13H213V52H199V13H187Z"/>
            <!-- KIDDIE -->
            <path fill="#ffda39" d="
              M239 0H253V20L264 0H280L265 25L281 52H264L253 31V52H239Z
              M285 0H300V52H285Z
              M306 0H334L344 10V42L334 52H306Z M320 12V40H327L330 37V15L327 12Z
              M349 0H377L387 10V42L377 52H349Z M363 12V40H370L373 37V15L370 12Z
              M393 0H408V52H393Z
              M414 0H449V12H428V20H446V31H428V40H449V52H414Z"/>
          </g>
        </defs>
        <g transform="translate(20 5) skewX(-14)" stroke-linejoin="round">
          <path fill="#ff4134" d="M0 10H455V62H0Z"/>
          <path fill="#ffda39" d="M460 6H468V58H460Z"/>
          <path fill="#57e5ef" d="M473 2H478V54H473Z"/>
          <use href="#wordmark" x="3" y="4" stroke="#050916" stroke-width="7"/>
          <use href="#wordmark" stroke="#050916" stroke-width="6"/>
          <use href="#wordmark"/>
        </g>
      </svg>
    </a>
    <nav aria-label="Main">
      <a class="tile" href="index.html" ${home ? 'aria-current="page"' : ""}>Home</a>
      <a class="tile" href="watch.html" ${home ? "" : 'aria-current="page"'}>Watch</a>
    </nav>
  </div>`;

// Decorative artwork for the category strips.
const icons = {
  networking: '<circle cx="32" cy="32" r="24"/><ellipse cx="32" cy="32" rx="11" ry="24"/><path d="M10 24h44M10 40h44"/>',
  Cryptography: '<circle cx="20" cy="23" r="14"/><path d="M31 32l24 24m-9-9 8-8M38 39l6-6" stroke-width="8"/><circle cx="17" cy="20" r="3"/>',
  Privacy: '<path d="M17 29V19a15 15 0 0 1 30 0v10"/><rect x="10" y="27" width="44" height="31" rx="4"/><path d="M32 39v8" stroke-width="8"/>',
  Foundations: '<rect x="12" y="12" width="40" height="40"/><path d="M24 4v8m16-8v8M24 52v8m16-8v8M4 24h8m-8 16h8m40-16h8m-8 16h8"/><rect x="24" y="24" width="16" height="16"/>'
};

const actionLabels = {
  video: "Watch on YouTube",
  playlist: "Watch playlist",
  course: "Open course",
  tool: "Open tool",
  lab: "Start lab",
  ctf: "Open challenge"
};

function externalUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

function timestampSeconds(value) {
  if (!value) return null;
  let seconds;
  if (/^\d+s?$/.test(value)) {
    seconds = Number(value.replace(/s$/, ""));
  } else {
    const parts = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:([0-5]?\d)s)?$/);
    if (!parts) return null;
    seconds = Number(parts[1] || 0) * 3600 + Number(parts[2] || 0) * 60 + Number(parts[3] || 0);
  }
  return Number.isSafeInteger(seconds) ? seconds : null;
}

function youtubeEmbed(value) {
  const url = externalUrl(value);
  if (!url || url.port || url.username || url.password) return null;

  let id;
  if (url.hostname === "youtu.be") {
    id = url.pathname.slice(1);
  } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
    id = url.pathname === "/watch"
      ? url.searchParams.get("v")
      : url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)\/?$/)?.[1];
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return null;

  const embed = new URL("https://www.youtube.com/embed/" + id);
  const params = url.searchParams;
  const start = timestampSeconds(params.get("start") ?? params.get("t"));
  const end = timestampSeconds(params.get("end"));
  if (start !== null) embed.searchParams.set("start", start);
  // YouTube measures both boundaries from the beginning of the video.
  if (end !== null && end > (start ?? 0)) embed.searchParams.set("end", end);
  return embed.href;
}

function setResourceLink(link, resource) {
  const url = externalUrl(resource.url);
  if (!url) {
    link.removeAttribute("href");
    link.removeAttribute("aria-label");
    link.textContent = "Link unavailable";
    return;
  }
  const embed = resource.type === "video" && youtubeEmbed(resource.url);
  link.href = url.href;
  if (embed && (url.searchParams.has("start") || url.searchParams.has("t") || url.searchParams.has("end"))) {
    const player = new URL(embed);
    const start = player.searchParams.get("start");
    // The external watch page supports a start time but may ignore an end time.
    link.href = "https://www.youtube.com/watch?v=" + player.pathname.split("/").pop()
      + (start === null ? "" : "&t=" + start + "s");
  }
  const label = resource.type === "video" && !embed
    ? "Open video" : actionLabels[resource.type];
  link.textContent = (label || "Open resource") + " ↗";
  link.setAttribute("aria-label", link.textContent + " — " + resource.title);
}

function appendSupplementaryLinks(container, resource) {
  for (const item of resource.supplementary_links ?? []) {
    const url = externalUrl(item.url);
    if (!url || !item.label) continue;
    const link = document.createElement("a");
    link.className = "supplementary-link";
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.label + " ↗";
    container.append(link);
  }
}

function resourceCard(resource, index) {
  const card = document.createElement("article");
  card.innerHTML = `
    <div class="band">
      <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5">
        ${icons[resource.category] || '<path d="M16 8v48l36-24Z"/>'}
      </svg>
      <span></span><b aria-hidden="true"></b>
    </div>
    <div class="details">
      ${!home && index === 0 ? '<em>★ Featured pick</em>' : ''}
      <small><span></span><span></span><span></span></small>
      <h3></h3>
      <strong></strong>
      <p></p>
      <a></a>
    </div>`;
  card.querySelector(".band span").textContent = resource.category;
  const optional = resource.tags.includes("optional");
  card.querySelector("b").textContent = optional ? "★" : "#" + String(index + 1).padStart(2, "0");
  if (optional) {
    const badge = document.createElement("em");
    badge.textContent = "Optional deep dive";
    card.querySelector(".details").prepend(badge);
  }
  card.querySelector("small span:first-child").textContent = resource.type;
  card.querySelector("small span:nth-child(2)").textContent = resource.difficulty;
  card.querySelector("small span:last-child").textContent = resource.cost;
  card.querySelector("h3").textContent = resource.title;
  card.querySelector("strong").textContent = resource.creator;
  card.querySelector("p").textContent = resource.description;

  const link = card.querySelector("a");
  setResourceLink(link, resource);
  appendSupplementaryLinks(card.querySelector(".details"), resource);
  return card;
}

function renderMedia(deck, resource) {
  const screen = deck.querySelector(".player-window");
  const fallback = screen.querySelector("div");
  const link = deck.querySelector(".deck-action");
  const src = resource.type === "video" && youtubeEmbed(resource.url);
  screen.querySelector("iframe")?.remove();
  setResourceLink(link, resource);
  fallback.hidden = Boolean(src);
  if (!src) {
    fallback.append(link);
    return;
  }

  // Keep a direct link available even when YouTube blocks embedded playback.
  deck.querySelector(".player-info").append(link);
  const frame = document.createElement("iframe");
  frame.title = "YouTube video — " + resource.title;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allowFullscreen = true;
  frame.src = src;
  screen.append(frame);
}

function renderRelationships(deck, resource, byId, activate) {
  const status = deck.querySelector(".player-status");
  const path = status.querySelector("[data-field=paths]").parentElement;
  status.replaceChildren(path);

  function addPanel(label, id) {
    const target = byId.get(id);
    const panel = document.createElement(target ? "button" : "span");
    const title = document.createElement("b");
    title.textContent = target ? target.title : (id ? "Coming soon" : "Not assigned");
    panel.append(label, title);
    if (target) {
      panel.type = "button";
      panel.setAttribute("aria-controls", deck.id);
      panel.addEventListener("click", () => activate(target));
    }
    path.before(panel);
  }

  const next = new Set(resource.next);
  const practice = new Set(resource.practice);
  next.delete(resource.id);
  practice.delete(resource.id);
  if (!next.size) addPanel("Next");
  for (const id of next) {
    addPanel(practice.has(id) ? "Next + Practice" : "Next", id);
  }
  if (!practice.size) addPanel("Practice");
  for (const id of practice) {
    if (!next.has(id)) addPanel("Practice", id);
  }
}

function renderMediaDeck(deck, resource) {
  const fields = {
    ...resource,
    runtime: resource.estimated_minutes == null ? "Not listed" : resource.estimated_minutes + " min",
    topics: resource.topics.join(", "),
    paths: resource.paths.map(id => id.replaceAll("-", " ")).join(" · ") || "Not assigned"
  };
  for (const element of deck.querySelectorAll("[data-field]")) {
    element.textContent = fields[element.dataset.field];
  }
  // The description is reset above on each selection.
  appendSupplementaryLinks(deck.querySelector(".deck-description"), resource);
  renderMedia(deck, resource);
  deck.hidden = false;
}

function connectWatchCards(deck, cards, resources) {
  const byId = new Map(resources.map(resource => [resource.id, resource]));
  function select(index) {
    if (cards[index].classList.contains("selected")) return;
    cards.forEach((card, i) => {
      card.classList.toggle("selected", i === index);
      card.querySelector("button").setAttribute("aria-pressed", String(i === index));
    });
    renderMediaDeck(deck, resources[index]);
    renderRelationships(deck, resources[index], byId, activate);
  }

  function activate(resource) {
    select(resources.indexOf(resource));
    deck.focus({ preventScroll: true });
    deck.scrollIntoView({ block: "nearest" });
  }

  cards.forEach((card, index) => {
    const heading = card.querySelector("h3");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = resources[index].title;
    button.setAttribute("aria-label", "Show in Media Deck — " + resources[index].title);
    button.setAttribute("aria-controls", deck.id);
    heading.replaceChildren(button);
    for (const link of card.querySelectorAll("a")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    card.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      activate(resources[index]);
    });
  });
  select(0);
}

async function loadResources() {
  const grid = document.querySelector(".cards");
  try {
    const response = await fetch("resources.json");
    if (!response.ok) throw new Error(response.statusText);
    const resources = (await response.json()).filter(resource => resource.status === "approved");
    const picks = home ? resources.filter(resource => resource.tags.includes("core")).slice(0, 3) : resources;
    const cards = picks.map(resourceCard);
    grid.replaceChildren(...cards);
    const deck = document.querySelector(".player");
    if (deck && picks.length) connectWatchCards(deck, cards, picks);
  } catch (error) {
    grid.textContent = location.protocol === "file:"
      ? "Preview this site through a local web server to load the video picks."
      : "Couldn’t load the video picks. Please refresh to try again.";
    console.error(error);
  }
}

loadResources();
