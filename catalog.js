const github = 'https://github.com/caixy-plus';

function release(repo, version, file) {
  return `${github}/${repo}/releases/download/${version}/${file}`;
}

const agentSyncBuild = `${github}/agent-sync/actions/runs/47286934669`;
const agentSyncWorkflow = `${github}/agent-sync/actions/workflows/desktop.yml?query=branch%3Amain`;
const agentSyncArtifactsExpireAt = Date.parse('2027-03-04T07:09:26Z');
const agentSyncDownload = Date.now() < agentSyncArtifactsExpireAt
  ? `${agentSyncBuild}#artifacts`
  : agentSyncWorkflow;

const apps = [
  {
    id: 'twinklebot', name: 'TwinkleBot', summary: '多智能体工作台', tone: 'blue', icon: true,
    repo: 'twinklebot', version: 'v1.1.2',
    description: '在桌面、手机和即时通讯中使用多智能体工作台，让不同助手协同处理任务。',
    features: ['多助手协作', '隔离桌面沙箱', '跨端任务进度', '核心与界面 OTA 更新'],
    image: 'assets/twinklebot-workspace.webp',
    downloads: [
      ['macOS', 'Apple Silicon · DMG', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2-arm64.dmg')],
      ['Windows', 'x64 · EXE', release('twinklebot', 'v1.1.2', 'TwinkleBot-Setup-1.1.2.exe')],
      ['Linux', 'x64 · AppImage', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2.AppImage')],
      ['Android', 'APK', release('twinklebot', 'v1.1.2', 'TwinkleBot-mobile-release.apk')]
    ]
  },
  {
    id: 'agent-sync', name: 'Agent Sync', summary: '跨助手配置同步', tone: 'green', glyph: '↻',
    repo: 'agent-sync', version: '桌面构建', build: true,
    description: '用同一套配置管理 Codex、Claude Code、Cursor 等工具的规则、技能与钩子。',
    features: ['配置差异审阅', '自动同步', '健康检查', '备份'],
    note: '在构建页的 Artifacts 区域选择对应平台，下载需登录 GitHub。',
    channel: [agentSyncWorkflow, '桌面构建记录'],
    downloads: [
      ['macOS', 'Apple Silicon · Actions ZIP', agentSyncDownload],
      ['Windows', 'x64 · Actions ZIP', agentSyncDownload],
      ['Linux', 'x64 · Actions ZIP', agentSyncDownload]
    ]
  },
  {
    id: 'klip', name: 'Klip', summary: '离线剪贴板历史', tone: 'peach', icon: true,
    version: 'Mac App Store',
    description: '在 Mac 菜单栏搜索复制过的文本、图片、链接与文件。历史保存在本机加密数据库，密钥保存在 macOS 钥匙串。',
    features: ['离线使用', '历史搜索', '本地加密'],
    downloads: [
      ['macOS', 'Mac App Store · 中国区', 'https://apps.apple.com/cn/app/id6788219271']
    ]
  },
  {
    id: 'port-process', name: 'PortProcess', summary: '端口与进程管理', tone: 'blue', icon: true,
    repo: 'port-process', version: 'v1.1.3',
    description: '查找端口占用，按进程名、端口号或 PID 检索，并在确认后结束选中的进程。',
    features: ['端口搜索', '进程列表', '自动刷新'],
    downloads: [
      ['macOS', 'DMG', release('port-process', 'v1.1.3', 'PortProcess-macos.dmg')],
      ['Windows', 'MSI', release('port-process', 'v1.1.3', 'PortProcess-windows.msi')]
    ]
  },
  {
    id: 'metronome', name: '极致节拍器', summary: '练习与演奏节拍器', tone: 'pink', icon: true,
    repo: 'metronome', version: 'v1.4.3',
    description: '适合练习与演奏的跨平台节拍器，提供声音和界面闪烁两种节拍反馈。',
    features: ['BPM 调节', '节拍闪烁', '多套音色'],
    downloads: [
      ['macOS', 'DMG', release('metronome', 'v1.4.3', 'metronome-macos.dmg')],
      ['Windows', 'MSI', release('metronome', 'v1.4.3', 'metronome-windows.msi')],
      ['Android', 'APK', release('metronome', 'v1.4.3', 'metronome-android.apk')],
      ['Web', '静态构建 · ZIP', release('metronome', 'v1.4.3', 'metronome-web.zip')]
    ]
  },
  {
    id: 'myfans', name: 'MyFans', summary: 'Mac 温度与风扇监控', tone: 'blue', icon: true,
    repo: 'thermal-fan-guard', version: 'v2.3',
    description: '面向 Apple Silicon 的温控与风扇工具，在菜单栏查看实时温度、转速和历史曲线。',
    features: ['CPU 与 GPU 温度', '历史曲线', '分级风扇规则'],
    downloads: [
      ['macOS', 'Apple Silicon · PKG', release('thermal-fan-guard', 'v2.3', 'MyFans-2.3.pkg')]
    ]
  },
  {
    id: 'appcat', name: 'AppCat', summary: 'macOS 应用卸载', tone: 'pink', icon: true,
    repo: 'cc-cat', version: 'v0.1.3',
    description: 'SwiftUI 卸载工具，识别应用关联的配置与文件，让用户在移除前审阅候选项。',
    features: ['关联文件审阅', '卸载记录', '恢复路径'],
    downloads: [
      ['macOS', 'DMG', release('cc-cat', 'v0.1.3', 'AppCat-v0.1.3.dmg')]
    ]
  },
  {
    id: 'app-market', name: 'App Market', summary: '应用商城客户端', tone: 'green', icon: true,
    repo: 'app-market', version: 'v1.0',
    description: '用于浏览、搜索和管理应用的 Flutter 客户端，支持分类、版本信息与安装管理。',
    features: ['应用检索', '版本浏览', '安装管理'],
    note: '账号和应用目录等功能需要连接相应服务。',
    downloads: [
      ['macOS', 'DMG', release('app-market', 'v1.0', 'app-market-macos.dmg')],
      ['Windows', 'MSI', release('app-market', 'v1.0', 'app-market-windows.msi')],
      ['Android', 'APK', release('app-market', 'v1.0', 'app-market-android.apk')],
      ['Web', '静态构建 · ZIP', release('app-market', 'v1.0', 'app-market-web.zip')]
    ]
  },
  {
    id: 'cc-gateway', name: 'cc-gateway', summary: 'AI 编程助手的消息网关', tone: 'lavender', glyph: '>_',
    repo: 'cc-gateway', version: 'v1.12.6',
    description: '把本地 AI 编程 CLI 接到飞书、Telegram 和 Web 界面，按会话隔离进程，并支持配对审批。',
    features: ['飞书与 Telegram', 'Web 管理界面', '会话隔离'],
    downloads: [
      ['macOS', 'Apple Silicon · TAR.GZ', release('cc-gateway', 'v1.12.6', 'cc-gateway-aarch64-apple-darwin.tar.gz')],
      ['macOS', 'Intel · TAR.GZ', release('cc-gateway', 'v1.12.6', 'cc-gateway-x86_64-apple-darwin.tar.gz')],
      ['Windows', 'x64 · ZIP', release('cc-gateway', 'v1.12.6', 'cc-gateway-x86_64-pc-windows-msvc.zip')],
      ['Linux', 'x64 · TAR.GZ', release('cc-gateway', 'v1.12.6', 'cc-gateway-x86_64-unknown-linux-gnu.tar.gz')],
      ['Linux', 'ARM64 · TAR.GZ', release('cc-gateway', 'v1.12.6', 'cc-gateway-aarch64-unknown-linux-gnu.tar.gz')]
    ]
  }
];

function appIcon(app) {
  return app.icon
    ? `<img class="app-icon" src="assets/${app.id}-icon.webp" width="44" height="44" alt="">`
    : `<span class="app-icon icon-${app.tone}" aria-hidden="true">${app.glyph.replace('<', '&lt;').replace('>', '&gt;')}</span>`;
}

function cardDownloadLinks(app) {
  const platforms = [...new Set(app.downloads.map(([platform]) => platform))];
  return platforms.map(platform => {
    const choices = app.downloads.filter(([candidate]) => candidate === platform);
    const href = choices.length > 1 ? `products.html#${app.id}` : choices[0][2];
    const label = app.id === 'klip' ? 'Mac App Store' : platform;
    const labelNote = app.build ? '，需登录 GitHub 下载' : '';
    return `<a data-platform="${platform}" href="${href}" aria-label="${app.name} · ${label}${labelNote}">${label}</a>`;
  }).join('');
}

function renderHomepage(grid) {
  grid.innerHTML = apps.map(app => `
    <article class="app-card" id="${app.id}">
      <div class="app-card-header">
        ${appIcon(app)}
        <div class="app-card-copy">
          <h3><a href="products.html#${app.id}">${app.name}</a></h3>
          <p>${app.summary}${app.build ? ' · 构建下载' : ''}</p>
        </div>
      </div>
      <div class="platform-links" aria-label="${app.name} 下载">${cardDownloadLinks(app)}</div>
      <a class="mobile-download" href="products.html#${app.id}" aria-label="${app.name} 下载和详情">下载和详情</a>
    </article>`).join('');

  const filters = document.querySelector('.platform-filters');
  const count = document.getElementById('app-count');
  const cards = Array.from(grid.children);
  count.textContent = `${apps.length} 款`;
  filters.hidden = false;
  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.classList.contains('app-card')) target.scrollIntoView();

  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-platform]');
    if (!button) return;
    const platform = button.dataset.platform;
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    grid.classList.toggle('is-filtered', platform !== 'all');

    for (const card of cards) {
      const links = [...card.querySelectorAll('.platform-links a')];
      for (const link of links) {
        link.hidden = platform !== 'all' && link.dataset.platform !== platform;
      }
      card.hidden = links.every(link => link.hidden);
    }
    count.textContent = `${cards.filter(card => !card.hidden).length} 款`;
  });
}

function renderProductDetails(details) {
  const index = document.getElementById('product-index');
  index.innerHTML = apps.map(app => `<a href="#${app.id}">${app.name}</a>`).join('');
  details.innerHTML = apps.map(app => {
    const channel = app.channel || (app.repo && [`${github}/${app.repo}/releases`, '版本发布']);
    return `
      <article class="product-detail" id="${app.id}" aria-labelledby="${app.id}-heading">
        <header class="product-header">
          ${appIcon(app)}
          <div><h2 id="${app.id}-heading">${app.name}</h2><p>${app.version}</p></div>
        </header>
        <p class="product-description">${app.description}</p>
        <ul class="feature-tags" aria-label="功能">${app.features.map(feature => `<li>${feature}</li>`).join('')}</ul>
        <div class="download-group" aria-label="下载">
          ${app.downloads.map(([platform, format, href]) => `<a href="${href}"><strong>${platform}</strong><span>${format}</span></a>`).join('')}
        </div>
        ${app.note ? `<p class="product-note">${app.note}</p>` : ''}
        ${app.repo ? `<div class="product-links"><a href="${github}/${app.repo}">源代码</a><a href="${channel[0]}">${channel[1]}</a></div>` : ''}
        ${app.image ? `<figure class="product-preview"><img src="${app.image}" width="1440" height="900" loading="lazy" alt="TwinkleBot 工作台的助手列表、任务对话和状态面板。"><figcaption>TwinkleBot 工作台</figcaption></figure>` : ''}
      </article>`;
  }).join('');

  function markCurrentProduct() {
    const current = window.location.hash;
    for (const link of index.querySelectorAll('a')) {
      if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.classList.contains('product-detail')) target.scrollIntoView();
  markCurrentProduct();
  window.addEventListener('hashchange', markCurrentProduct);
}

const homepage = document.getElementById('app-grid');
const productDetails = document.getElementById('product-details');
if (homepage) renderHomepage(homepage);
if (productDetails) renderProductDetails(productDetails);
