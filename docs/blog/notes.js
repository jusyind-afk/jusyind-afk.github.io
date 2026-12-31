const language = document.querySelector('#language');
const title = document.querySelector('title');
const english = title.textContent;
const chinese = () => location.hash === '#zh';

function translate() {
  const zh = chinese();
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  title.textContent = zh ? title.dataset.zh : english;
  language.textContent = zh ? 'English' : '中文';
  language.lang = zh ? 'en' : 'zh-CN';
  language.href = zh ? '#en' : '#zh';
  document.querySelectorAll('a[data-local]').forEach(link => {
    const path = link.getAttribute('href').split('#')[0];
    link.href = path + (zh ? '#zh' + link.dataset.local : '');
  });
  document.querySelectorAll('.bar button').forEach(button => {
    button.textContent = zh ? '复制' : 'Copy';
  });
}

for (const bar of document.querySelectorAll('.bar')) {
  const code = bar.parentElement.querySelector('pre code');
  const button = document.createElement('button');
  button.setAttribute('aria-live','polite');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = chinese() ? '已复制' : 'Copied';
    } catch {
      window.getSelection().selectAllChildren(code);
      button.textContent = chinese() ? '请手动复制' : 'Copy selection';
    }
    setTimeout(() => {button.textContent = chinese() ? '复制' : 'Copy';}, 2000);
  };
  bar.append(button);
}
translate();
window.addEventListener('hashchange',translate);
