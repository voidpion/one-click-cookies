chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.url) return;

  const cookies = await chrome.cookies.getAll({ url: tab.url });
  const text = cookies.map(c => `${c.name}=${c.value}`).join('; ');
  const count = cookies.length;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (cookieText) => {
      const el = document.createElement('textarea');
      el.value = cookieText;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    },
    args: [text],
  });

  chrome.action.setBadgeBackgroundColor({ color: '#2563eb' });
  chrome.action.setBadgeText({ text: String(count) });
  setTimeout(() => chrome.action.setBadgeText({ text: '' }), 1500);
});
