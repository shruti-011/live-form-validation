["header", "footer"].forEach(id => {
  fetch(`../componant/${id}.html`)
    .then(res => res.text())
    .then(html => document.getElementById(id).innerHTML = html);
});
