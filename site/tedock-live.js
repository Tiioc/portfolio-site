/* Keeps the tedock tool list current: loads tedock's public tools from the
   Apify Store when the page opens. If that fails, the list already in the
   page stays as it is. */
(function () {
  var pills = document.getElementById("tedock-live");
  var list = document.getElementById("tedock-tools");
  if (!pills && !list) return;
  function split(title) {
    var parts = String(title || "").split(/\s+[-–|:]\s+/);
    return { name: parts[0].trim(), sub: parts.slice(1).join(", ").trim() };
  }
  var ctrl = "AbortController" in window ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
  fetch("https://api.apify.com/v2/store?username=tedock&limit=50", ctrl ? { signal: ctrl.signal } : {})
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) {
      clearTimeout(timer);
      var items = ((j && j.data && j.data.items) || []).filter(function (i) {
        return i && i.username === "tedock" && i.name && i.title;
      });
      if (!items.length) return;
      if (pills) {
        pills.textContent = "";
        items.forEach(function (i) {
          var s = document.createElement("span");
          s.className = "pill g";
          s.textContent = split(i.title).name;
          pills.appendChild(s);
        });
      }
      if (list) {
        list.textContent = "";
        items.forEach(function (i) {
          var t = split(i.title);
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = "https://apify.com/tedock/" + encodeURIComponent(i.name);
          a.target = "_blank"; a.rel = "noopener";
          a.setAttribute("data-umami-event", "about-tool-" + i.name);
          a.textContent = t.name;
          li.appendChild(a);
          if (t.sub) li.appendChild(document.createTextNode(": " + t.sub));
          list.appendChild(li);
        });
      }
    })
    .catch(function () { clearTimeout(timer); });
})();
