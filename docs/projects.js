// Each link is a stable, shareable view. No remote API or runtime dependencies.
const works = [
  ['flowpilot', 'FlowPilot', 'Visual workflows', '可视化工作流', 'React · TypeScript · FastAPI',
    'Run a search across sample documents, inspect step timings and compare revisions. The online editor simulates model calls. The Python service can search a local RAGForge library.',
    '运行知识检索，逐步查看耗时并比较工作流版本。在线版模拟模型调用，本机服务可以检索 RAGForge 文档库。'],
  ['ragforge', 'RAGForge', 'Hybrid retrieval', '混合检索', 'Python · BM25 · RRF',
    'Ask when a reset link expires and check the cited passage. The demo extracts lines from text in your tab. Run locally to search PDF and Word documents.',
    '询问密码重置链接何时过期，点击引用核对原文。在线版在当前标签页抽取文本，本机服务还支持文字型 PDF 和 DOCX。'],
  ['tracedock', 'TraceDock', 'LLM observability', '模型调用监测', 'Python · FastAPI · SQLite',
    'Which requests account for most of a model bill? Explore cost and latency on sample data, then run the collector locally to record usage without storing prompts.',
    '哪些请求花费最高？在样例数据上对照费用和延迟，或在本机运行采集器，记录用量而不保存提示词。'],
  ['neural-lab', 'NeuralLab', 'Neural network sandbox', '神经网络实验', 'JavaScript · Canvas · MLP',
    'Watch a classifier draw its decision boundary. Change the learning rate, train one step at a time and compare the predictions on held-out points.',
    '观察分类器如何画出决策边界。调整学习率、逐步训练，再查看模型对留出样本的预测表现。'],
  ['repo-canvas', 'RepoCanvas', 'Repository artwork', '仓库分享图', 'JavaScript · SVG · PNG',
    'Turn a public repository into a shareable graphic. Start with a sample or your own text, choose a layout and export editable SVG or a ready-to-share PNG.',
    '把公开仓库变成分享图。从示例或手动输入开始，切换版式，导出可编辑的 SVG 或方便分享的 PNG。'],
  ['leasequeue', 'LeaseQueue', 'Durable task queue', '持久化任务队列', 'Python · SQLite · CLI',
    'What happens when a worker disappears after claiming a job? Run a local simulation where a second worker takes over and the first worker’s late acknowledgement is rejected.',
    '进程领取任务后突然失联怎么办？在本地模拟第二个进程接管任务，再验证第一个进程迟到的确认被拒绝。'],
  ['ragcheck-local', 'RagCheck', 'Retrieval evaluation', '检索评测', 'Python · BM25 · JSONL',
    'Compare two retrieval methods on labeled English and Chinese queries. Inspect misses to distinguish poor ordering from a complete vocabulary mismatch.',
    '用中英文标注查询比较两种检索方法。逐条检查未命中的文档，区分排名靠后与完全没有共同词元。'],
  ['dataforge', 'DataForge', 'Classification experiments', '分类实验', 'Python · pandas · scikit-learn',
    'Do stable measurements give away a subject’s identity? Compare six synthetic holdouts, inspect the errors and train on a CSV locally.',
    '稳定的测量值会不会泄露对象身份？对比六组合成数据实验，查看误判，也可以在本机用 CSV 训练模型。'],
  ['splitprobe', 'SplitProbe', 'Data leakage audit', '数据泄漏检测', 'Python · 1-NN · CSV',
    'Can a model guess random labels? Hold the test subjects fixed and switch the training population to see how subject overlap can inflate accuracy on synthetic data.',
    '模型为什么能猜中随机标签？在合成数据上固定测试对象、替换训练人群，观察人员重叠怎样使准确率虚高。']
];

function artwork(i) {
  const repeat = (n, draw) => Array.from({length:n}, (_, j) => draw(j)).join('');
  const [paper, ink, accent] = [
    ['#162554','#a2e2f0','#ff9573'], ['#154446','#51d4b4','#ff9163'],
    ['#142955','#91dedc','#ff936c'], ['#d7ede6','#1b5680','#eb623a'], ['#ffd6b3','#612e61','#fb6545'],
    ['#342a66','#b4c0ff','#ffda74'], ['#dfdcfa','#45289b','#e85940'], ['#192d46','#81dfc6','#ffae77'], ['#0f494a','#86ddbb','#ffc697']
  ][i];
  const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  let drawing;
  switch(i-2) {
    case -2:
      drawing = `<path d="M65 126H185C270 126 245 54 335 54S400 126 495 126H615M185 126C270 126 245 198 335 198S400 126 495 126" stroke="${ink}" fill="none" stroke-width="5"/>`+
        [[65,126],[185,126],[335,54],[335,198],[495,126],[615,126]].map(([x,y],j)=>
          `<rect x="${x-26}" y="${y-21}" width="52" height="42" rx="9" fill="${paper}" stroke="${j===3?accent:ink}" stroke-width="4"/>`+dot(x,y,7,j===3?accent:ink)).join('');
      break;
    case -1:
      drawing = repeat(5,j=>`<path d="M60 ${42+j*42}h${350-j*52}" stroke="${ink}" stroke-width="20"/><path d="M${410-j*52} ${42+j*42}h${200+j*21}" stroke="${accent}" stroke-width="20"/>`);
      break;
    case 0: // Parallel request traces, with the longest calls highlighted.
      drawing = repeat(16, j => {
        const x = 48 + j*27, y = 28+j*13, width = 35+(j*53)%140;
        return `<path d="M${x} ${y}h${width}" stroke="${width>140?accent:ink}" stroke-width="7" stroke-linecap="round"/>` + dot(x+width+14,y,3,ink);
      });
      break;
    case 1:
      drawing = `<path d="M0 217C260 217 170 0 355 118S520 50 680 50" fill="none" stroke="${ink}" stroke-width="2.5"/>` +
        repeat(2, k => repeat(48, j => dot(64+11*j+k*17,125+57*Math.cos(j/6)+38*(2*k-1)+12*Math.sin(31*j),5,k?accent:ink)));
      break;
    case 2:
      drawing = repeat(4, j => `<g transform="translate(${92+88*j} 40) rotate(${4*j-6} 112 87)"><rect width="224" height="174" rx="12" fill="${j===3?ink:paper}" stroke="${ink}" stroke-width="3"/>${dot(38,38,15,accent)}<path d="M24 91h166m-166 22h124m-124 22h50" stroke="${paper}" stroke-width="9"/></g>`);
      break;
    case 3:
      drawing = repeat(3, k => repeat(8, j => `<rect x="${52+74*j}" y="${47+62*k}" width="58" height="42" rx="5" fill="${j===k+3?accent:ink}" opacity="${j<k+3?0.24:1}"/>`));
      break;
    case 4:
      drawing = [2,4,0,3,1].map((rank,j) => `<path d="M75 ${48+40*j}C340 ${48+40*j} 340 ${48+40*rank} 605 ${48+40*rank}" stroke="${rank===0?accent:ink}" stroke-width="${rank===0?10:4}" fill="none"/>`+dot(75,48+40*j,9,ink)+dot(605,48+40*rank,9,ink)).join('');
      break;
    case 5:
      drawing = repeat(6,j=>`<path d="M${75+96*j} 212v-${[162,94,173,102,156,73][j]}" stroke="${j%2?accent:ink}" stroke-width="48"/>`);
      break;
    case 6:
      drawing = repeat(120, j => dot(49+30*(j%20)+(j%20>=10?16:0),48+32*Math.floor(j/20),8,j%20>=10&&Math.sin(j*9)>0?accent:ink));
  }
  return `<svg viewBox="0 0 680 252" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">${dot(10,10,1.1,ink)}</pattern></defs><rect width="680" height="252" fill="${paper}"/><rect width="680" height="252" fill="url(#grid)" opacity=".23"/>${drawing}</svg>`;
}

function showProject() {
  const [lang, slug] = location.hash.slice(1).split('/');
  const zh = lang === 'zh';
  const current = Math.max(0, works.findIndex(p => p[0] === slug));
  const [repo, title, , , tech, enDescription, zhDescription] = works[current];
  const $ = id => document.getElementById(id);
  const url = 'https://github.com/jusyind-afk/'+repo;
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = title+' / jusyind-afk';
  $('headline').textContent = zh ? '工具与实验。' : 'Tools & experiments.';
  $('bio').textContent = zh ? '我是一名本科生，正在通过可复现的小实验学习 Python 后端、信息检索和机器学习。' : "I'm an undergraduate exploring Python backends, retrieval and machine learning by building small, reproducible experiments.";
  $('language').href = `#${zh?'en':'zh'}/${repo}`;
  $('language').lang = zh ? 'en' : 'zh-CN';
  $('language').textContent = zh ? 'English' : '中文';
  $('notes').textContent = zh ? '实验笔记' : 'Field notes';
  $('notes').href = zh ? 'blog/#zh' : 'blog/';
  $('list').setAttribute('aria-label',zh?'项目':'Projects');
  if (!$('list').children.length) works.forEach(() => $('list').appendChild(document.createElement('a')));
  works.forEach((p,i) => {
    const link = $('list').children[i];
    link.href = `#${zh?'zh':'en'}/${p[0]}`;
    if (i===current) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    link.innerHTML = `<span>0${i+1}</span><b>${p[1]}<small>${p[zh?3:2]}</small></b>`;
  });
  $('plate').innerHTML = artwork(current);
  $('number').textContent = `0${current+1} / ${String(works.length).padStart(2,'0')}`;
  $('category').textContent = tech;
  $('title').textContent = title;
  $('description').textContent = zh?zhDescription:enDescription;
  const live = ['flowpilot','ragforge','dataforge','tracedock','neural-lab','repo-canvas'].includes(repo);
  $('try').href = live ? `https://jusyind-afk.github.io/${repo}/` : `${url}/blob/main/README${zh?'.zh-CN':''}.md`;
  if (repo==='ragforge') $('try').href += 'knowledge.html';
  $('try').textContent = live ? (zh?'在线体验 ↗':'Open demo ↗') : (zh?'查看用法 ↗':'Read the guide ↗');
  $('code').href = url;
  $('code').textContent = zh?'项目源码 ↗':'Source code ↗';
  $('source').textContent = zh?'网站源码 ↗':'Site source ↗';
}
showProject();
window.addEventListener('hashchange',showProject);
