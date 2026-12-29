const topics = document.querySelector('.collection-head details');
if (topics) {
  document.addEventListener('click', event => {
    if (!topics.contains(event.target)) topics.open = false;
  });
  topics.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      topics.open = false;
      topics.querySelector('summary').focus();
    }
  });

  const views = document.querySelector('.views');
  views.hidden = false;
  const buttons = views.querySelectorAll('button');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      document.querySelector('.posts').classList.toggle('list', index === 1);
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
    });
  });
}

const search = document.querySelector('#search');
const dialog = document.querySelector('dialog');
const input = dialog.querySelector('input');
const results = dialog.querySelector('#results');
let posts;

function showResults() {
  const words = input.value.toLowerCase().trim().split(/\s+/);
  results.replaceChildren();
  for (const post of posts) {
    const text = [post.title, post.description, post.tags, post.text].join(' ').toLowerCase();
    if (words.every(word => text.includes(word))) {
      const link = document.createElement('a');
      link.href = post.url;
      link.textContent = post.title;
      results.append(link);
    }
  }
  if (!results.childElementCount) results.textContent = 'No matching posts.';
}

search.hidden = false;
search.addEventListener('click', async () => {
  dialog.showModal();
  if (!posts) {
    results.textContent = 'Loading posts…';
    try {
      const response = await fetch('/index.json');
      if (!response.ok) throw new Error(response.statusText);
      posts = await response.json();
    } catch {
      results.textContent = 'Search is unavailable. Try the archive instead.';
      return;
    }
  }
  showResults();
});
input.addEventListener('input', () => {
  if (posts) showResults();
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
input.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    results.querySelector('a')?.click();
  }
});
