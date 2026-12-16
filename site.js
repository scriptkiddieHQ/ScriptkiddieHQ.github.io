const home = document.body.dataset.page === "home";
document.querySelector("header").innerHTML = `
  <div class="masthead">
    <a class="brand" href="index.html">Script <span>Kiddie</span></a>
    <nav aria-label="Main">
      <a class="tile" href="index.html" ${home ? 'aria-current="page"' : ""}>Home</a>
      <a class="tile" href="watch.html" ${home ? "" : 'aria-current="page"'}>Watch</a>
    </nav>
  </div>`;

// Decorative artwork for the category strips.
const icons = {
  Networking: '<circle cx="32" cy="32" r="24"/><ellipse cx="32" cy="32" rx="11" ry="24"/><path d="M10 24h44M10 40h44"/>',
  Cryptography: '<circle cx="20" cy="23" r="14"/><path d="M31 32l24 24m-9-9 8-8M38 39l6-6" stroke-width="8"/><circle cx="17" cy="20" r="3"/>',
  Privacy: '<path d="M17 29V19a15 15 0 0 1 30 0v10"/><rect x="10" y="27" width="44" height="31" rx="4"/><path d="M32 39v8" stroke-width="8"/>',
  Foundations: '<rect x="12" y="12" width="40" height="40"/><path d="M24 4v8m16-8v8M24 52v8m16-8v8M4 24h8m-8 16h8m40-16h8m-8 16h8"/><rect x="24" y="24" width="16" height="16"/>'
};

function resourceCard(resource, index) {
  const card = document.createElement("article");
  card.innerHTML = `
    <div class="band">
      <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5">
        ${icons[resource.topic] || '<path d="M16 8v48l36-24Z"/>'}
      </svg>
      <span></span><b aria-hidden="true"></b>
    </div>
    <div class="details">
      ${!home && index === 0 ? '<em>★ Featured pick</em>' : ''}
      <small><span></span><span></span><span>Free</span></small>
      <h3></h3>
      <strong></strong>
      <p></p>
      <a></a>
    </div>`;
  card.querySelector(".band span").textContent = resource.topic;
  card.querySelector("b").textContent = "#" + String(index + 1).padStart(2, "0");
  card.querySelector("small span:first-child").textContent = resource.type;
  card.querySelector("small span:nth-child(2)").textContent = resource.level;
  card.querySelector("h3").textContent = resource.title;
  card.querySelector("strong").textContent = resource.creator;
  card.querySelector("p").textContent = resource.description;

  // Sample entries use a search until a direct video or playlist URL is supplied.
  const link = card.querySelector("a");
  const query = encodeURIComponent(resource.creator + " " + resource.title);
  link.href = resource.url || "https://www.youtube.com/results?search_query=" + query;
  link.textContent = resource.url ? "Watch on YouTube ↗" : "Find on YouTube ↗";
  link.setAttribute("aria-label", link.textContent + " — " + resource.title);
  return card;
}

async function loadResources() {
  const grid = document.querySelector(".cards");
  try {
    const response = await fetch("resources.json");
    if (!response.ok) throw new Error(response.statusText);
    const resources = await response.json();
    const picks = home ? resources.slice(0, 3) : resources;
    grid.replaceChildren(...picks.map(resourceCard));
  } catch (error) {
    grid.textContent = location.protocol === "file:"
      ? "Preview this site through a local web server to load the video picks."
      : "Couldn’t load the video picks. Please refresh to try again.";
    console.error(error);
  }
}

loadResources();
