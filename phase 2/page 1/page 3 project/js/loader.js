["header", "footer"].forEach(id => {
  fetch(`../componat/${id}.html`)
    .then(res => res.text())
    .then(html => document.getElementById(id).innerHTML = html);
});
