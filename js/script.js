const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTJQbRy7ALSeCwJ5DP4A4AFE5NMJ1zB6u7XqkG1qm5yEwIgQPkfi4ZZSTYZODGPJIwgYdrqoc5PtihC/pub?gid=0&single=true&output=csv";

function groupBy(rows, key) {
  const groups = {};

  for (const row of rows) {
    const name = row[key] || "Other";

    if (!groups[name]) {
      groups[name] = [];
    }

    groups[name].push(row);
  }

  return groups;
}

const list = document.querySelector(".medialisttracy");

if (list) {
  const pageType = list.dataset.type;

  Papa.parse(SHEET_URL, {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (results) {

      const rows = results.data.filter(function (row) {
        return (row.type || "").trim().toLowerCase() === pageType;
      });

      const groups = groupBy(rows, "outlet");

      for (const [outlet, articles] of Object.entries(groups)) {

      
        const li = document.createElement("li");
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "";

try {
  const domain = new URL(articles[0].url).hostname;
  const logo = document.createElement("img");
  logo.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  logo.alt = "";
  logo.className = "outlet-logo";
  summary.appendChild(logo);
} catch (e) {
  // no logo if the URL is missing or invalid
}

summary.append(`${outlet} (${articles.length})`);
        details.appendChild(summary);

        
        const articleList = document.createElement("ul");

        articles.forEach(function (row) {
          const item = document.createElement("li");
          const a = document.createElement("a");

          const icon = document.createElement("span");
          icon.className = "link-icon";
          icon.textContent = "🔗";

          a.appendChild(icon);
          a.append(" " + row.headline);
          a.href = row.url;
          a.target = "_blank";
          a.rel = "noopener";

          item.appendChild(a);
          articleList.appendChild(item);
        });

        details.appendChild(articleList);
        li.appendChild(details);
        list.appendChild(li);
        li.addEventListener("mouseenter", function () {
        details.open = true;
        });

        li.addEventListener("mouseleave", function () {
          details.open = false;
        });
      }

    }
  });
}