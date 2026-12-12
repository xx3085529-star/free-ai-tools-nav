let tools = [];
let activeCategory = "全部";
let keyword = "";

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const categoriesEl = document.getElementById("categories");

function priceClass(pricing) {
  if (pricing === "免费") return "price-free";
  if (pricing === "付费") return "price-paid";
  return "";
}

function render() {
  const list = tools.filter(t => {
    const inCategory = activeCategory === "全部" || t.category === activeCategory;
    const inKeyword = !keyword || (t.name + t.desc + t.category).toLowerCase().includes(keyword);
    return inCategory && inKeyword;
  });
  grid.innerHTML = list.map(t => `
    <a class="card" href="${t.url}" target="_blank" rel="noopener">
      <h2>${t.name}</h2>
      <p>${t.desc}</p>
      <div class="tags">
        <span class="tag">${t.category}</span>
        <span class="tag ${priceClass(t.pricing)}">${t.pricing}</span>
      </div>
    </a>`).join("");
  empty.hidden = list.length > 0;
}

function renderCategories() {
  const cats = ["全部", ...new Set(tools.map(t => t.category))];
  categoriesEl.innerHTML = cats.map(c =>
    `<button class="${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
  categoriesEl.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      render();
    });
  });
}

document.getElementById("search").addEventListener("input", e => {
  keyword = e.target.value.trim().toLowerCase();
  render();
});

fetch("data/tools.json")
  .then(r => r.json())
  .then(data => {
    tools = data.tools;
    document.getElementById("updated").textContent = data.updated;
    renderCategories();
    render();
  })
  .catch(() => { empty.hidden = false; empty.textContent = "数据加载失败，请用本地服务器打开（见 README）。"; });
