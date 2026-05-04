(async () => {
  const loading = document.getElementById("loading");
  const sites = document.getElementById("sites");

  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const owner = 'AzareelJames';
  const repo = 'HTML-from-users-uploads';
  const url = `https://api.github.com/repos/${owner}/${repo}/issues`;
  console.log(url);

  var titleAndHTML = {};

  fetch(url, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
  })  
  .then(response => response.json())
  .then(issues => {
    try {titleAndHTML[issues[0]["title"]] = issues[0]["body"];}
    catch {}
    loading.textContent = "Loading: Get Ready...";
  })



  await wait(1000);
  loading.style.display = "none";


  titleAndHTML = Object.keys(titleAndHTML)
  .sort()
  .reverse()
  .reduce((acc, key) => {
    acc[key] = titleAndHTML[key];
    return acc;
  }, {});

  for (const name in titleAndHTML) {
    const code = String(titleAndHTML[name]).replaceAll("\n", "");

    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    sites.innerHTML += `<a href="${url}" target="_blank">${name}</a>`;
  }
})();