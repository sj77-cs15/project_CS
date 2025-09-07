document.getElementById("organize").addEventListener("click", () => {
  chrome.tabs.query({}, (tabs) => {
    const groupedTabs = {};
    tabs.forEach((tab) => {
      const url = new URL(tab.url);
      const domain = url.hostname;
      if (!groupedTabs[domain]) groupedTabs[domain] = [];
      groupedTabs[domain].push(tab.id);
    });

    Object.values(groupedTabs).forEach((tabIds) => {
      chrome.tabs.group({ tabIds });
    });
  });
});