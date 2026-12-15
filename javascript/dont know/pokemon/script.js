(() => {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Config
   * ------------------------------------------------------------------ */
  const API_URL = "https://pokeapi.co/api/v2/pokemon";
  const MAX_ID = 1025;
  const MAX_HISTORY = 50;
  const STAT_LABELS = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed",
  };

  /* ------------------------------------------------------------------ *
   * DOM references
   * ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const el = {
    card: $("card"),
    image: $("pokemonImage"),
    number: $("pokemonNumber"),
    id: $("pokemonId"),
    name: $("pokemonName"),
    types: $("pokemonTypes"),
    height: $("pokemonHeight"),
    weight: $("pokemonWeight"),
    abilities: $("pokemonAbilities"),
    stats: $("pokemonStats"),
    nextBtn: $("nextBtn"),
    prevBtn: $("prevBtn"),
    retryBtn: $("retryBtn"),
    errorPanel: $("errorPanel"),
    errorMessage: $("errorMessage"),
    form: $("searchForm"),
    input: $("searchInput"),
    announcer: $("announcer"),
  };

  /* ------------------------------------------------------------------ *
   * State
   * ------------------------------------------------------------------ */
  const cache = new Map(); // id and name -> normalized Pokémon
  const state = {
    history: [], // Pokémon ids, in the order they were viewed
    index: -1,
    controller: null, // AbortController of the in-flight request
    retry: null,
  };

  class NotFoundError extends Error {}

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  const titleCase = (slug) =>
    slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

  const padId = (id) => String(id).padStart(4, "0");

  const randomId = (exclude) => {
    let id;
    do {
      id = Math.floor(Math.random() * MAX_ID) + 1;
    } while (id === exclude);
    return id;
  };

  const preloadImage = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = img.onerror = resolve; // never block the UI on a broken image
      img.src = src;
    });

  const isTypingTarget = (node) =>
    node instanceof HTMLElement && (node.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(node.tagName));

  /* ------------------------------------------------------------------ *
   * Data layer
   * ------------------------------------------------------------------ */
  function normalize(raw) {
    return {
      id: raw.id,
      name: titleCase(raw.name),
      types: raw.types.map((t) => t.type.name),
      height: raw.height / 10, // decimetres -> metres
      weight: raw.weight / 10, // hectograms -> kilograms
      abilities: raw.abilities.map((a) => ({ name: titleCase(a.ability.name), hidden: a.is_hidden })),
      stats: raw.stats.map((s) => ({
        label: STAT_LABELS[s.stat.name] ?? titleCase(s.stat.name),
        value: s.base_stat,
      })),
      image:
        raw.sprites.other?.["official-artwork"]?.front_default ??
        raw.sprites.front_default ??
        "",
    };
  }

  async function fetchPokemon(query, signal) {
    const key = String(query).toLowerCase();
    if (cache.has(key)) return cache.get(key);

    const response = await fetch(`${API_URL}/${encodeURIComponent(key)}`, { signal });
    if (response.status === 404) throw new NotFoundError(key);
    if (!response.ok) throw new Error(`PokéAPI responded with ${response.status}`);

    const pokemon = normalize(await response.json());
    cache.set(String(pokemon.id), pokemon);
    cache.set(pokemon.name.toLowerCase().replace(/ /g, "-"), pokemon);
    return pokemon;
  }

  /* ------------------------------------------------------------------ *
   * Rendering
   * ------------------------------------------------------------------ */
  function setState(value) {
    el.card.dataset.state = value;
    el.card.setAttribute("aria-busy", String(value === "loading"));
    el.errorPanel.hidden = value !== "error";
  }

  function render(pokemon) {
    el.card.dataset.type = pokemon.types[0] ?? "normal";

    el.image.src = pokemon.image;
    el.image.alt = `Official artwork of ${pokemon.name}`;
    el.number.textContent = padId(pokemon.id);
    el.id.textContent = `#${padId(pokemon.id)}`;
    el.name.textContent = pokemon.name;
    el.height.textContent = `${pokemon.height.toFixed(1)} m`;
    el.weight.textContent = `${pokemon.weight.toFixed(1)} kg`;

    el.types.replaceChildren(
      ...pokemon.types.map((type) => {
        const li = document.createElement("li");
        li.className = "chip";
        li.dataset.type = type;
        li.textContent = type;
        return li;
      })
    );

    el.abilities.replaceChildren(
      ...pokemon.abilities.map(({ name, hidden }) => {
        const li = document.createElement("li");
        li.textContent = name;
        li.classList.toggle("is-hidden", hidden);
        return li;
      })
    );

    const total = pokemon.stats.reduce((sum, s) => sum + s.value, 0);
    const rows = [...pokemon.stats.map((s) => statRow(s.label, s.value)), statRow("Total", total, true)];
    el.stats.replaceChildren(...rows);

    document.title = `${pokemon.name} · Pokémon Explorer`;
    el.announcer.textContent = `${pokemon.name}, number ${pokemon.id}`;
  }

  function statRow(label, value, isTotal = false) {
    const li = document.createElement("li");
    li.className = isTotal ? "stat stat--total" : "stat";

    const name = document.createElement("span");
    name.className = "stat__label";
    name.textContent = label;

    const number = document.createElement("span");
    number.className = "stat__value";
    number.textContent = value;

    li.append(name, number);

    if (!isTotal) {
      const bar = document.createElement("span");
      bar.className = "stat__bar";
      const fill = document.createElement("span");
      fill.className = "stat__fill";
      // Set after insertion so the width transition runs
      requestAnimationFrame(() => fill.style.setProperty("--v", Math.min(value, 255)));
      bar.append(fill);
      li.append(bar);
    }
    return li;
  }

  function showError(error, query, record) {
    if (error instanceof NotFoundError) {
      el.errorMessage.textContent = `No Pokémon found for "${query}". Check the spelling, or try a number from 1 to ${MAX_ID}.`;
    } else if (error instanceof TypeError) {
      el.errorMessage.textContent = "Can't reach PokéAPI. Check your connection and try again.";
    } else {
      el.errorMessage.textContent = "PokéAPI returned an unexpected error. Try again in a moment.";
    }
    state.retry = () => load(query, { record });
    setState("error");
    console.error("[Pokémon Explorer]", error);
  }

  /* ------------------------------------------------------------------ *
   * Navigation
   * ------------------------------------------------------------------ */
  function recordHistory(id) {
    if (state.history[state.index] === id) return;
    state.history = state.history.slice(0, state.index + 1);
    state.history.push(id);
    if (state.history.length > MAX_HISTORY) state.history.shift();
    state.index = state.history.length - 1;
  }

  function syncControls() {
    el.prevBtn.disabled = state.index <= 0;
  }

  async function load(query, { record = true } = {}) {
    state.controller?.abort(); // a newer request always wins
    const controller = new AbortController();
    state.controller = controller;
    setState("loading");

    try {
      const pokemon = await fetchPokemon(query, controller.signal);
      await preloadImage(pokemon.image);
      if (controller.signal.aborted) return;

      if (record) recordHistory(pokemon.id);
      render(pokemon);
      setState("ready");
      syncControls();
    } catch (error) {
      if (error.name === "AbortError") return;
      showError(error, query, record);
    }
  }

  const showRandom = () => load(randomId(state.history[state.index]));

  function showPrevious() {
    if (state.index <= 0) return;
    state.index -= 1;
    load(state.history[state.index], { record: false });
    syncControls();
  }

  function search(event) {
    event.preventDefault();
    const query = el.input.value.trim().toLowerCase().replace(/^#/, "").replace(/\s+/g, "-");
    if (!query) return;
    load(query);
    el.input.blur();
  }

  /* ------------------------------------------------------------------ *
   * Events
   * ------------------------------------------------------------------ */
  el.nextBtn.addEventListener("click", showRandom);
  el.prevBtn.addEventListener("click", showPrevious);
  el.retryBtn.addEventListener("click", () => state.retry?.());
  el.form.addEventListener("submit", search);

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
    switch (event.key) {
      case "ArrowRight": showRandom(); break;
      case "ArrowLeft": showPrevious(); break;
      case "/": event.preventDefault(); el.input.focus(); break;
    }
  });

  /* ------------------------------------------------------------------ *
   * Init
   * ------------------------------------------------------------------ */
  showRandom();
})();