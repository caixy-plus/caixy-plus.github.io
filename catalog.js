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
    id: 'twinklebot', name: 'TwinkleBot', icon: true, featured: true,
    repo: 'twinklebot', version: 'v1.1.2',
    summary: '在电脑和手机上，让多个 AI 助手协作处理任务。',
    scenario: '例如让一个助手收集资料，另一个整理结果，换到手机后继续查看任务进度。你也可以为助手分配隔离的桌面环境。',
    image: 'assets/twinklebot-workspace.webp',
    install: 'Mac 安装包适用于 Apple 芯片。Windows 安装选 EXE，手动解压可选对应平台的压缩包。',
    downloads: [
      ['macOS', 'Apple Silicon · DMG', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2-arm64.dmg')],
      ['macOS', 'Apple Silicon · ZIP', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2-arm64-mac.zip')],
      ['Windows', 'x64 · EXE 安装程序', release('twinklebot', 'v1.1.2', 'TwinkleBot-Setup-1.1.2.exe')],
      ['Windows', 'x64 · ZIP 压缩包', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2-win.zip')],
      ['Linux', 'x64 · AppImage', release('twinklebot', 'v1.1.2', 'TwinkleBot-1.1.2.AppImage')],
      ['Linux', 'x64 · TAR.GZ 压缩包', release('twinklebot', 'v1.1.2', 'twinklebot-1.1.2.tar.gz')],
      ['Android', 'APK', release('twinklebot', 'v1.1.2', 'TwinkleBot-mobile-release.apk')]
    ]
  },
  {
    id: 'klip', name: 'Klip', icon: true, kind: 'store',
    summary: '在 Mac 上快速找回刚复制过的文字、图片和文件。',
    scenario: '复制过几段文字后，打开菜单栏历史，搜索并取回想用的那一段。历史离线保存在本机的加密数据库里。',
    install: '在 Mac 上打开 App Store 产品页即可安装。商店页面会显示系统要求。',
    support: 'https://caixy-plus.github.io/klip-docs/support.html',
    downloads: [
      ['macOS', 'Mac App Store · 中国区', 'https://apps.apple.com/cn/app/id6788219271']
    ]
  },
  {
    id: 'agent-sync', name: 'Agent Sync', glyph: '↻', kind: 'build',
    repo: 'agent-sync', buildHistory: agentSyncWorkflow,
    summary: '在不同 AI 编程助手之间同步常用规则、技能和配置。',
    scenario: '在 Codex、Claude Code 或 Cursor 之间切换时，用一套配置管理共用规则。桌面端可以审阅变更、检查同步状态和备份。',
    install: '打开构建记录后，在 Artifacts 区域选对应平台的 ZIP。需登录 GitHub；构建过期后可从记录里选择新的成功构建。',
    downloads: [
      ['macOS', 'Apple Silicon · ZIP', agentSyncDownload],
      ['Windows', 'x64 · ZIP', agentSyncDownload],
      ['Linux', 'x64 · ZIP', agentSyncDownload]
    ]
  },
  {
    id: 'metronome', name: '极致节拍器', icon: true,
    repo: 'metronome', version: 'v1.4.3',
    summary: '用声音和闪烁提示节拍，方便练习和演奏。',
    scenario: '练习一段曲子前设置 BPM，挑一种听得清的音色。要看着节拍练习时，可以用界面闪烁跟拍。',
    install: '桌面和 Android 使用各自的安装包。Web 版是静态构建 ZIP，解压后可部署到静态服务器。',
    downloads: [
      ['macOS', 'DMG', release('metronome', 'v1.4.3', 'metronome-macos.dmg')],
      ['Windows', 'MSI', release('metronome', 'v1.4.3', 'metronome-windows.msi')],
      ['Android', 'APK', release('metronome', 'v1.4.3', 'metronome-android.apk')],
      ['Web', '静态构建 · ZIP', release('metronome', 'v1.4.3', 'metronome-web.zip')]
    ]
  },
  {
    id: 'myfans', name: 'MyFans', icon: true,
    repo: 'thermal-fan-guard', version: 'v2.3',
    summary: '在 Mac 菜单栏查看温度和风扇转速。',
    scenario: '运行编译或渲染任务时，从菜单栏查看 CPU、GPU 温度和风扇状态，也可以回看温度曲线。',
    install: '下载并打开 PKG 安装包。请使用支持 SMC 风扇控制的 Apple Silicon Mac。',
    downloads: [
      ['macOS', 'Apple Silicon · PKG', release('thermal-fan-guard', 'v2.3', 'MyFans-2.3.pkg')]
    ]
  },
  {
    id: 'cc-gateway', name: 'cc-gateway', glyph: '>_', variant: '架构',
    repo: 'cc-gateway', version: 'v1.12.6',
    summary: '通过飞书、Telegram 或浏览器使用本地的 AI 编程助手。',
    scenario: '把编程助手留在电脑上运行，通过手机上的飞书或 Telegram 接着处理任务。你也可以从浏览器查看会话，并审核新的配对请求。',
    install: '选择与系统和芯片匹配的压缩包，解压后按项目文档完成配置和配对。',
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
    : `<span class="app-icon glyph-${app.id}" aria-hidden="true">${app.glyph.replace('<', '&lt;').replace('>', '&gt;')}</span>`;
}

function platformsFor(options) {
  return [...new Set(options.map(([platform]) => platform))];
}

function downloadLabel(app, platform) {
  if (app.kind === 'store') return '前往 Mac App Store';
  if (app.kind === 'build') return '查看构建产物';
  return platform === 'Web' ? '下载 Web 构建包' : `下载 ${platform} 版`;
}

function homeAction(app, platform, options) {
  const [system, format, href] = options[0];
  const direct = app.kind || options.length === 1;
  const label = direct
    ? downloadLabel(app, system)
    : platform === 'all' ? '选择下载平台' : `选择 ${platform} ${app.variant || '格式'}`;
  const hints = [];
  if (app.kind === 'build') hints.push('需登录 GitHub');
  if (options.length === 1 && app.kind !== 'store') hints.push(format);
  const hintId = `${app.id}-action-hint`;
  const actionAttrs = `class="primary-action" aria-label="${label} · ${app.name}"${hints.length ? ` aria-describedby="${hintId}"` : ''}`;
  const control = direct
    ? `<a ${actionAttrs} href="${href}">${label}</a>`
    : `<button ${actionAttrs} type="button" data-choose="${app.id}" aria-haspopup="dialog">${label}</button>`;
  return `<div class="card-actions">${control}${hints.length ? `
    <div class="action-hints" id="${hintId}">${hints.map(hint => `<span class="action-hint">${hint}</span>`).join('')}</div>
  ` : ''}</div>`;
}

function homepageCard(app, platform, options) {
  const devices = platformsFor(options).join(' · ');
  const heading = app.featured ? 'h2' : 'h3';
  const content = `
    <div class="app-title">${appIcon(app)}<${heading}><a href="products.html#${app.id}">${app.name}</a></${heading}></div>
    <p class="app-summary">${app.summary}</p>
    ${platform === 'all' ? `<p class="app-compatibility">${devices}</p>` : ''}`;
  const actions = homeAction(app, platform, options);

  if (app.featured) {
    return `<article class="app-card featured-app" id="${app.id}">
      <div class="featured-copy">${content}
        <div class="featured-actions">${actions}<a class="detail-link" href="products.html#${app.id}">产品详情</a></div>
      </div>
      <div class="featured-image"><img src="${app.image}" width="1440" height="900" alt="TwinkleBot 工作台的助手列表、任务对话和状态面板。"></div>
    </article>`;
  }

  return `<article class="app-card app-row" id="${app.id}">
    <div class="row-copy">${content}</div>${actions}
  </article>`;
}

function packageGroups(app, options) {
  if (app.kind === 'build') {
    return `
      <ul class="build-platforms">${options.map(([platform, format]) => `<li>${platform} · ${format}</li>`).join('')}</ul>
      <div class="download-group">
        <a href="${options[0][2]}"><strong>查看构建产物</strong><span>需登录 GitHub</span></a>
      </div>`;
  }

  return `<div class="download-group">${options.map(([platform, format, href]) => `
    <a href="${href}"><strong>${downloadLabel(app, platform)}</strong><span>${format}</span></a>`).join('')}</div>`;
}

function renderHomepage(grid) {
  const filters = document.querySelector('.platform-filters');
  const count = document.getElementById('app-count');
  const dialog = document.getElementById('download-dialog');
  const optionsPanel = document.getElementById('download-options');
  let platform = 'all';
  let opener;

  function matchingDownloads(app) {
    return platform === 'all' ? app.downloads : app.downloads.filter(([system]) => system === platform);
  }

  function renderCards() {
    const visible = apps.filter(app => matchingDownloads(app).length);
    const feature = visible.find(app => app.featured);
    const rows = visible.filter(app => !app.featured);
    grid.innerHTML = `
      ${feature ? homepageCard(feature, platform, matchingDownloads(feature)) : ''}
      ${rows.length ? `
        ${feature ? '<h2 class="other-apps-heading">更多应用</h2>' : ''}
        <div class="app-list">${rows.map(app => homepageCard(app, platform, matchingDownloads(app))).join('')}</div>
      ` : ''}`;
    count.textContent = `共 ${visible.length} 款应用`;
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-platform]');
    if (!button || button.dataset.platform === platform) return;
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    platform = button.dataset.platform;
    renderCards();
  });

  grid.addEventListener('click', event => {
    const choice = event.target.closest('button[data-choose]');
    if (!choice) return;
    const app = apps.find(item => item.id === choice.dataset.choose);
    const options = matchingDownloads(app);
    document.getElementById('download-title').textContent = `下载 ${app.name}`;
    optionsPanel.innerHTML = platformsFor(options).map(system => `
      <section class="dialog-platform">
        <h3>${system}</h3>
        ${packageGroups(app, options.filter(([platform]) => platform === system))}
      </section>`).join('');
    opener = choice;
    dialog.showModal();
  });

  dialog.addEventListener('close', () => opener?.focus());

  renderCards();
  filters.hidden = false;
  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.classList.contains('app-card')) target.scrollIntoView();
}

function renderProductDetails(details) {
  const index = document.getElementById('product-index');
  index.innerHTML = apps.map(app => `<a href="#${app.id}">${app.name}</a>`).join('');
  details.innerHTML = apps.map(app => {
    const repo = app.repo && `${github}/${app.repo}`;
    const channels = repo ? [
      [repo, '源码与贡献'],
      [app.buildHistory || `${repo}/releases`, app.buildHistory ? '构建记录' : '版本记录'],
      [`${repo}/issues`, '反馈问题']
    ] : [[app.support, '技术支持与反馈']];
    return `
      <article class="product-detail" id="${app.id}" aria-labelledby="${app.id}-heading">
        <header class="product-header">
          ${appIcon(app)}
          <h2 id="${app.id}-heading">${app.name}</h2>
        </header>
        <p class="product-summary">${app.summary}</p>
        <p class="product-scenario">${app.scenario}</p>
        ${app.image ? `<figure class="product-preview">
          <img src="${app.image}" width="1440" height="900" loading="lazy" alt="TwinkleBot 工作台的助手列表、任务对话和状态面板。">
          <figcaption>TwinkleBot 工作台 <a href="${app.image}">查看大图</a></figcaption>
        </figure>` : ''}
        <section class="product-downloads" aria-labelledby="${app.id}-download-heading">
          <div class="product-download-heading">
            <h3 id="${app.id}-download-heading">下载与安装</h3>
            ${app.version ? `<span>${app.version}</span>` : ''}
          </div>
          ${packageGroups(app, app.downloads)}
          <p class="product-note">${app.install}</p>
        </section>
        <div class="product-links">${channels.map(([url, label]) => `<a href="${url}">${label}</a>`).join('')}</div>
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
