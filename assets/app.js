/* WindowsCleaner 官网：中英切换、latest.json 驱动下载、界面演示 */
(function () {
  'use strict';

  // 下列值仅作清单加载失败时的兜底；正式发版只需更新 update/latest.json。
  var CONFIG = {
    version: '1.0.4',
    tag: 'v1.0.4',
    sizeBytes: 3013130,
    setupExe: 'download/WindowsCleanerSetup-1.0.4.exe',
    manifestUrl: 'update/latest.json'
  };

  var EN = {
    navWhy: 'Why us', navFeatures: 'Features', navSafety: 'Privacy & Safety', navInterface: 'Interface', navDownload: 'Download', navDownloadBtn: 'Download Now',
    railTop: 'Overview', railWhy: 'Why', railFeatures: 'Features', railSafety: 'Privacy', railInterface: 'Interface', railDownload: 'Download', railFaq: 'FAQ',
    heroEyebrow: 'Windows system cleaning · Light, quiet, reversible',
    heroTitle: 'Take back your C: drive.<br><em>Delete only what is safe.</em>',
    heroLede: 'Not another "one-click optimizer." Read-only diagnosis first, item-by-item confirmation next. Preview before deletion, quarantine for instant rollback. Accurate, reversible, never overreaching.',
    heroDownload: 'Download WindowsCleaner', heroExplore: 'Explore features',
    heroMeta: 'One-click install · 100% local · Automatic updates',
    m1: 'Lightweight installer · No bundles', m2: 'Ads & bundles', m3: 'System temp protection period', m3Val: '30 days', m4: 'Quarantine & rollback',
    visualTag: 'Read-only scan done', visualC: 'Reclaimable on C:', visualRules: 'Safe rules matched',
    visualItem1: 'User temporary files', visualItem2: 'Windows temp (older than 30 days)', visualItem3: 'Edge browser cache',
    visualItem4: 'Application crash dumps', visualItem5: 'WeChat files / Foxmail mail',
    visualLow: 'Low risk', visualProtect: 'Protected',
    visualFoot: '4 items selected · 9.36 GB reclaimable · Quarantine & rollback',
    whyKicker: '01 / Why WindowsCleaner', whyTitle: 'Free up space. Keep what matters.',
    whySub: 'In real disk cleanups, the danger is not leaving junk behind — it is deleting user data by mistake. That boundary is built into the rules.',
    whyC1Title: 'Looks like a cache, actually a program component', whyC1Body: 'Folders like WPS addons are installed components, not disposable caches. Deleting by name or size breaks office features.',
    whyC2Title: 'Chats and mail are assets, not junk', whyC2Body: 'WeChat attachments, Foxmail mail and project folders hold tens of gigabytes. The app reports their size, but keeps them protected.',
    whyC3Title: 'System temp: only old files by default', whyC3Body: 'Temporary browser sessions and login-related files can linger there. By default only items older than 30 days are touched, with configurable protection periods.',
    featKicker: '02 / Core features', featTitle: 'Built for confidence at every step',
    featSub: 'From diagnosis to deduplication and rollback, you stay in control of everything that happens.',
    f1Title: 'C: drive & full-disk diagnosis', f1Body: 'See where space went by drive, category and largest files. Scan one disk or multiple disks before touching anything.',
    f1t1: 'Category breakdown', f1t2: 'Large files', f1t3: 'Read-only scan',
    f2Title: 'Rule-based safe cleaning', f2Body: 'Only temporary files, browser caches and crash dumps that software regenerates automatically. Every rule explains what it is, why it is safe and what changes after deletion.',
    f2t1: 'Category level', f2t2: 'Risk tiers', f2t3: 'Item preview',
    f3Title: 'Quarantine & one-click rollback', f3Body: 'In safe mode files are moved to quarantine with a per-batch map of original paths and an audit trail. Restore anything in one click.',
    f3t1: 'Path mapping', f3t2: 'Batch restore', f3t3: 'Audit trail',
    f4Title: 'Duplicate file finder', f4Body: 'Content-based grouping followed by byte-by-byte comparison confirms exact matches. You choose what to remove — nothing is deleted automatically.',
    f4t1: 'Exact matching', f4t2: 'Byte verification', f4t3: 'Manual selection',
    f5Title: 'Lightweight and clean', f5Body: 'A ~2.9 MB installer. No extra runtime, low memory footprint, system tray and single-instance support.',
    f5t1: 'Lightweight installer', f5t2: 'Low memory', f5t3: 'Tray resident',
    f6Title: 'Automatic updates', f6Body: 'New versions are detected automatically and installed in one click — no hunting for installers.',
    f6t1: 'Auto update check', f6t2: 'New version alerts', f6t3: 'One-click upgrade',
    safeKicker: '03 / Privacy & Safety', safeTitle: 'Your data comes first by design',
    safeSub: 'A cleanup tool is valuable not only for the space it frees, but for the confidence it gives you.',
    safeYes: 'What we always do', safeNo: 'Where we draw the line',
    sy1: 'Whitelist has top priority: protected files and folders are always skipped',
    sy2: 'System temp defaults to items older than 30 days, with per-path protection periods available',
    sy3: 'Scan and cleanup share one policy, so what you preview is what gets processed',
    sy4: 'Moves to quarantine or deletes file by file — never brute-forces whole directories',
    sy5: 'All computation stays local; no file lists, no telemetry',
    sn1: 'No "one-click clean" — you confirm every category',
    sn2: '.pyc / .pyo / __pycache__ are never treated as junk',
    sn3: 'No cleanup history, empty-folder cleaner, usage ranking or app uninstaller',
    sn4: 'Never auto-edits virtual memory, system settings or the registry',
    sn5: 'No ads, no bundles, no silent system changes',
    safeNote: 'Note: Foxmail mail, WeChat files and project folders shown in Disk Analysis are personal data — displayed for insight only, never added to cleanup rules.',
    uiKicker: '04 / Interface', uiTitle: 'A simple UI with nothing hidden',
    uiSub: 'The same sidebar and pages as the app: overview, smart scan, duplicates, quarantine and Recycle Bin.',
    mockAppName: 'Windows Clean Expert', mockAppSub: 'Disk Cleanup Utility',
    grpWorkspace: 'Workspace', grpTools: 'Tools',
    tabDash: 'Overview', tabScan: 'Smart Scan', tabDup: 'Duplicate Finder', tabQuar: 'Quarantine', tabRecycle: 'Recycle Bin', tabSettings: 'Settings',
    dlKicker: '05 / Get started', dlTitle: 'Download WindowsCleaner',
    dlSub: 'Standard installer in one step, with no extra runtime dependency.',
    dlMain: 'Download Now',
    dlVersion: 'Version', dlSize: 'Installer size', dlSystem: 'Platform', dlSysVal: 'Windows 10 / 11 (x64)',
    dlPrivacy: 'Data processing', dlPrivacyVal: '100% on your device',
    faqKicker: '06 / FAQ', faqTitle: 'Before you download',
    q1: 'Is it safe? Could it delete something important?',
    a1: 'There is no one-click clean: you confirm every selection. Rules cover only regenerable temporary files, caches and crash dumps, with risk notes. Safe mode moves files to quarantine with a map of original paths, so anything can be restored.',
    q2: 'Why does system temp only clean files older than 30 days?',
    a2: 'Real-world checks found lingering temporary browser sessions and login-related files there. The age filter reduces account risk. 30 days is the default; you can adjust protection periods per path or exclude paths via the whitelist.',
    q3: 'Why are WeChat files, mail and code not cleaned?',
    a3: 'They are user data, not junk. Disk Analysis shows their size so you can decide, but these directories never enter cleanup rules. Protected directories and whitelist entries always take precedence.',
    q4: 'Is there an installer? Any bundled software?',
    a4: 'A standard installer is provided with no extra runtime dependency. Disk analysis, safe cleaning, deduplication and rollback are ready out of the box, with no ads, bundles or telemetry.',
    q5: 'Will it affect my system or installed apps?',
    a5: 'No. It never modifies system settings, the registry or virtual memory, and never uninstalls software. Cleaning targets only regenerable temporary files and caches, and safe mode lets you restore anything.',
    footText: 'Lightweight, reversible local disk cleanup and analysis for Windows.',
    footFaq: 'FAQ', footRights: 'All rights reserved.',
    title: 'WindowsCleaner — Take back your C: drive, delete only what is safe',
    desc: 'WindowsCleaner is a lightweight, reversible Windows disk cleanup and analysis tool. Rule-based safe cleaning, quarantine rollback and whitelist protection.'
  };

  var DISK = function (letter, label, total, used, free, pct, high, checked) {
    return '<div class="mk-disk"><b>' + letter + ': <i>· 本地磁盘</i></b>' +
      '<div class="mk-line"><span>卷标</span><span>' + label + '</span></div>' +
      '<div class="mk-line"><span>总容量</span><span>' + total + '</span></div>' +
      '<div class="mk-line"><span>已用</span><span>' + used + '</span></div>' +
      '<div class="mk-line"><span>可用</span><span>' + free + '</span></div>' +
      '<span class="mk-bar-track"><s' + (high ? ' class="high"' : '') + ' style="width:' + pct + '%"></s></span>' +
      '<div class="chk-line"><span class="chk' + (checked ? ' on' : '') + '"></span>' + 'SCAN_ITEM' + '</div></div>';
  };

  var MOCK = {
    zh: {
      dash: function () {
        return '<div class="mk-card"><div class="mk-card-head"><div><div class="mk-title">下午好，该给磁盘减负了</div>' +
          '<div class="mk-sub">磁盘信息来自本机实时读取。清理遵循「先扫描、后确认」流程。</div></div>' +
          '<div class="mk-actions"><span class="mk-btn">C盘清理</span><span class="mk-btn primary">立即全盘分析</span></div></div></div>' +
          '<div class="mk-label">磁盘概览（实时）</div>' +
          '<div class="mk-disks">' +
          DISK('C', 'Windows', '256.0 GB', '218.3 GB', '37.7 GB', 85, true, true).replace('SCAN_ITEM', '扫描此项') +
          DISK('D', 'soft', '146.5 GB', '122.2 GB', '24.3 GB', 83, false, true).replace('SCAN_ITEM', '扫描此项') +
          DISK('F', 'work', '136.7 GB', '118.8 GB', '17.9 GB', 87, true, true).replace('SCAN_ITEM', '扫描此项') +
          '</div>' +
          '<div class="mk-card"><div class="mk-title">可释放空间</div><div class="mk-sub">上次扫描：48 项，共 12.4 GB，耗时 6.8 s</div>' +
          '<div class="mk-summary" style="margin-top:12px;margin-bottom:0">' +
          '<div class="mk-box"><small>低风险</small><b>9.36 GB</b></div>' +
          '<div class="mk-box"><small>中风险</small><b>2.14 GB</b></div>' +
          '<div class="mk-box"><small>系统级</small><b>0.90 GB</b></div></div></div>';
      }(),
      scan: '<div class="mk-card"><div class="mk-title" style="font-size:13px">四阶段清理流程</div>' +
        '<div class="mk-sub">① 只读扫描 → ② 分级清单 → ③ 勾选确认 → ④ 分批执行 + 可回滚</div>' +
        '<div class="mk-actions" style="margin-top:12px">' +
        '<span class="chk-line" style="margin-right:4px"><span class="chk on"></span>C:</span>' +
        '<span class="chk-line" style="margin-right:4px"><span class="chk on"></span>D:</span>' +
        '<span class="chk-line" style="margin-right:8px"><span class="chk"></span>F:</span>' +
        '<span class="mk-btn">C盘清理</span><span class="mk-btn primary">开始全盘分析</span><span class="mk-btn">快速扫描缓存</span>' +
        '</div></div>' +
        '<div class="mk-label">分级清单</div>' +
        '<div class="mk-card">' +
        '<div class="mk-row"><span class="chk on"></span><span>用户临时文件</span><b>4.28 GB</b><em>低风险</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>Windows 临时文件（30 天前）</span><b>3.16 GB</b><em>低风险</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>Edge 浏览器缓存</span><b>1.92 GB</b><em>低风险</em></div>' +
        '<div class="mk-row"><span class="chk"></span><span>应用崩溃转储</span><b>842 MB</b><em class="mid">需确认</em></div>' +
        '<div class="mk-row"><span class="chk lock"></span><span>微信文件 / Foxmail 邮件</span><b>84.6 GB</b><em class="prot">受保护数据</em></div>' +
        '</div>' +
        '<div class="mk-footbar"><span>已选 <b>4 项</b> · 预计释放 <b>9.36 GB</b></span>' +
        '<div class="mk-actions"><span class="chk-line"><span class="chk"></span>移入隔离区（可还原）</span><span class="mk-btn primary">开始清理</span></div></div>',
      dup: '<div class="mk-card"><div class="mk-card-head"><div><div class="mk-title">重复文件查找</div>' +
        '<div class="mk-sub">按大小分组 → 计算指纹 → 逐字节比对确认，每组保留一份</div></div>' +
        '<div class="mk-actions"><span class="mk-btn primary">开始查找重复文件</span></div></div>' +
        '<div class="mk-summary"><div class="mk-box"><small>待比对文件</small><b>162,480</b></div>' +
        '<div class="mk-box"><small>重复组</small><b>37</b></div><div class="mk-box"><small>可释放</small><b>2.86 GB</b></div></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>photo_2026_11_08.jpg</span><b>24.6 MB × 3</b><em>逐字节一致</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>design_export.zip</span><b>118 MB × 2</b><em>逐字节一致</em></div>' +
        '<div class="mk-row"><span class="chk"></span><span>report_final.pdf</span><b>8.2 MB × 4</b><em class="mid">待确认</em></div></div>' +
        '<div class="mk-footbar"><span>勾选 <b>2 个副本</b> · 释放 <b>142.6 MB</b></span>' +
        '<div class="mk-actions"><span class="mk-btn primary">移入隔离区</span><span class="mk-btn danger">直接删除</span></div></div>',
      quar: '<div class="mk-card"><div class="mk-title">隔离区机制</div>' +
        '<div class="mk-sub">清理采用「移动到隔离区」而非直接删除，保留完整路径映射，可一键还原。</div>' +
        '<div class="mk-label" style="margin-top:12px">隔离区路径（可修改，改动后对新清理生效）</div>' +
        '<div class="mk-card-head" style="margin:6px 0 0"><span class="mk-sub" style="font-family:monospace;color:var(--muted)">D:\\Windows清理专家_隔离区</span>' +
        '<div class="mk-actions"><span class="mk-btn">应用路径</span><span class="mk-btn">恢复默认</span></div></div></div>' +
        '<div class="mk-card"><div class="mk-th"><span>批次</span><span>内容</span><span>大小</span><span>磁盘</span><span>操作</span></div>' +
        '<div class="mk-td"><span>20261228_143022</span><span>32 项</span><span>1.92 GB</span><span>C:</span><span><em>还原</em>　<em class="del">删除</em></span></div>' +
        '<div class="mk-td"><span>20261224_091845</span><span>18 项</span><span>1.14 GB</span><span>C:</span><span><em>还原</em>　<em class="del">删除</em></span></div>' +
        '<div class="mk-td"><span>20261220_201103</span><span>9 项</span><span>568 MB</span><span>D:</span><span><em>还原</em>　<em class="del">删除</em></span></div></div>',
      recycle: '<div class="mk-card"><div class="mk-title">回收站</div>' +
        '<div class="mk-sub" style="margin-top:10px"><b style="font-size:15px;color:var(--text)">1,284 个项目</b>　共占用　<b style="font-size:17px;color:var(--accent)">3.62 GB</b></div>' +
        '<div class="mk-sub" style="margin-top:6px">清空回收站将永久删除其中文件，无法恢复。</div>' +
        '<div class="mk-actions" style="margin-top:12px"><span class="mk-btn danger">清空回收站</span></div></div>' +
        '<div class="mk-card"><div class="mk-title" style="font-size:13px">说明</div>' +
        '<div class="mk-sub" style="margin-top:8px">清空操作调用系统 Shell API（SHEmptyRecycleBin），立即生效。<br>' +
        '清理默认直接删除（不进回收站）；如需可还原，请在清理按钮旁勾选「移入隔离区」。</div></div>',
      settings: '<div class="mk-card"><div class="mk-tabs"><span class="on">通用</span><span>清理策略</span><span>关于</span></div>' +
        '<div class="mk-setting"><span>界面语言<br><small style="color:var(--dim)">切换后立即生效，无需重启</small></span><b>中文</b></div>' +
        '<div class="mk-note" style="margin-top:12px">「清理策略」可设置系统临时目录保护期、按目录保护期与白名单；「关于」可检查更新。</div>' +
        '<div class="mk-actions" style="justify-content:flex-end;margin-top:14px"><span class="mk-btn primary">完成</span></div></div>'
    },
    en: {
      dash: function () {
        return '<div class="mk-card"><div class="mk-card-head"><div><div class="mk-title">Good afternoon, time to free up your disk</div>' +
          '<div class="mk-sub">Disk info is read live from this PC. Cleaning follows a scan-first, confirm-next workflow.</div></div>' +
          '<div class="mk-actions"><span class="mk-btn">C: Clean</span><span class="mk-btn primary">Analyze All Disks</span></div></div></div>' +
          '<div class="mk-label">Disk Overview (live)</div>' +
          '<div class="mk-disks">' +
          DISK('C', 'Windows', '256.0 GB', '218.3 GB', '37.7 GB', 85, true, true).replace('SCAN_ITEM', 'Include in scan') +
          DISK('D', 'soft', '146.5 GB', '122.2 GB', '24.3 GB', 83, false, true).replace('SCAN_ITEM', 'Include in scan') +
          DISK('F', 'work', '136.7 GB', '118.8 GB', '17.9 GB', 87, true, true).replace('SCAN_ITEM', 'Include in scan') +
          '</div>' +
          '<div class="mk-card"><div class="mk-title">Reclaimable Space</div><div class="mk-sub">Last scan: 48 items, 12.4 GB total, 6.8 s</div>' +
          '<div class="mk-summary" style="margin-top:12px;margin-bottom:0">' +
          '<div class="mk-box"><small>Low risk</small><b>9.36 GB</b></div>' +
          '<div class="mk-box"><small>Medium risk</small><b>2.14 GB</b></div>' +
          '<div class="mk-box"><small>System level</small><b>0.90 GB</b></div></div></div>';
      }(),
      scan: '<div class="mk-card"><div class="mk-title" style="font-size:13px">Four-stage cleaning workflow</div>' +
        '<div class="mk-sub">1 Read-only scan → 2 Risk-grouped list → 3 Confirm selection → 4 Batch execution with rollback</div>' +
        '<div class="mk-actions" style="margin-top:12px">' +
        '<span class="chk-line" style="margin-right:4px"><span class="chk on"></span>C:</span>' +
        '<span class="chk-line" style="margin-right:4px"><span class="chk on"></span>D:</span>' +
        '<span class="chk-line" style="margin-right:8px"><span class="chk"></span>F:</span>' +
        '<span class="mk-btn">C: Clean</span><span class="mk-btn primary">Analyze All Disks</span><span class="mk-btn">Quick Cache Scan</span>' +
        '</div></div>' +
        '<div class="mk-label">Risk-grouped list</div>' +
        '<div class="mk-card">' +
        '<div class="mk-row"><span class="chk on"></span><span>User temporary files</span><b>4.28 GB</b><em>Low risk</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>Windows temp (older than 30 days)</span><b>3.16 GB</b><em>Low risk</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>Edge browser cache</span><b>1.92 GB</b><em>Low risk</em></div>' +
        '<div class="mk-row"><span class="chk"></span><span>Application crash dumps</span><b>842 MB</b><em class="mid">Confirm</em></div>' +
        '<div class="mk-row"><span class="chk lock"></span><span>WeChat files / Foxmail mail</span><b>84.6 GB</b><em class="prot">Protected</em></div>' +
        '</div>' +
        '<div class="mk-footbar"><span>Selected <b>4 items</b> · Estimated reclaim <b>9.36 GB</b></span>' +
        '<div class="mk-actions"><span class="chk-line"><span class="chk"></span>Move to quarantine (reversible)</span><span class="mk-btn primary">Start Cleaning</span></div></div>',
      dup: '<div class="mk-card"><div class="mk-card-head"><div><div class="mk-title">Duplicate Finder</div>' +
        '<div class="mk-sub">Group by size → fingerprint → byte-by-byte confirmation, one copy always kept</div></div>' +
        '<div class="mk-actions"><span class="mk-btn primary">Find Duplicates</span></div></div>' +
        '<div class="mk-summary"><div class="mk-box"><small>Files compared</small><b>162,480</b></div>' +
        '<div class="mk-box"><small>Duplicate groups</small><b>37</b></div><div class="mk-box"><small>Reclaimable</small><b>2.86 GB</b></div></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>photo_2026_11_08.jpg</span><b>24.6 MB × 3</b><em>Byte identical</em></div>' +
        '<div class="mk-row"><span class="chk on"></span><span>design_export.zip</span><b>118 MB × 2</b><em>Byte identical</em></div>' +
        '<div class="mk-row"><span class="chk"></span><span>report_final.pdf</span><b>8.2 MB × 4</b><em class="mid">Review</em></div></div>' +
        '<div class="mk-footbar"><span><b>2 copies</b> selected · <b>142.6 MB</b> reclaimable</span>' +
        '<div class="mk-actions"><span class="mk-btn primary">Move to Quarantine</span><span class="mk-btn danger">Delete Directly</span></div></div>',
      quar: '<div class="mk-card"><div class="mk-title">Quarantine mechanism</div>' +
        '<div class="mk-sub">Files are moved to quarantine instead of deleted, keeping a full path map for one-click restore.</div>' +
        '<div class="mk-label" style="margin-top:12px">Quarantine path (editable, applies to future cleanups)</div>' +
        '<div class="mk-card-head" style="margin:6px 0 0"><span class="mk-sub" style="font-family:monospace;color:var(--muted)">D:\\WindowsCleanExpert_Quarantine</span>' +
        '<div class="mk-actions"><span class="mk-btn">Apply Path</span><span class="mk-btn">Restore Default</span></div></div></div>' +
        '<div class="mk-card"><div class="mk-th"><span>Batch</span><span>Items</span><span>Size</span><span>Disk</span><span>Actions</span></div>' +
        '<div class="mk-td"><span>20261228_143022</span><span>32</span><span>1.92 GB</span><span>C:</span><span><em>Restore</em>　<em class="del">Delete</em></span></div>' +
        '<div class="mk-td"><span>20261224_091845</span><span>18</span><span>1.14 GB</span><span>C:</span><span><em>Restore</em>　<em class="del">Delete</em></span></div>' +
        '<div class="mk-td"><span>20261220_201103</span><span>9</span><span>568 MB</span><span>D:</span><span><em>Restore</em>　<em class="del">Delete</em></span></div></div>',
      recycle: '<div class="mk-card"><div class="mk-title">Recycle Bin</div>' +
        '<div class="mk-sub" style="margin-top:10px"><b style="font-size:15px;color:var(--text)">1,284 items</b>　using　<b style="font-size:17px;color:var(--accent)">3.62 GB</b></div>' +
        '<div class="mk-sub" style="margin-top:6px">Emptying the Recycle Bin permanently deletes its files and cannot be undone.</div>' +
        '<div class="mk-actions" style="margin-top:12px"><span class="mk-btn danger">Empty Recycle Bin</span></div></div>' +
        '<div class="mk-card"><div class="mk-title" style="font-size:13px">Note</div>' +
        '<div class="mk-sub" style="margin-top:8px">Uses the system Shell API (SHEmptyRecycleBin) and takes effect immediately.<br>' +
        'Cleaning deletes directly by default; tick "Move to quarantine (reversible)" next to the clean button to keep a restore option.</div></div>',
      settings: '<div class="mk-card"><div class="mk-tabs"><span class="on">General</span><span>Cleanup Policy</span><span>About</span></div>' +
        '<div class="mk-setting"><span>Interface language<br><small style="color:var(--dim)">Takes effect immediately, no restart needed</small></span><b>English</b></div>' +
        '<div class="mk-note" style="margin-top:12px">"Cleanup Policy" configures the 30-day system temp protection period, per-path rules and whitelist; "About" offers the update check.</div>' +
        '<div class="mk-actions" style="justify-content:flex-end;margin-top:14px"><span class="mk-btn primary">Done</span></div></div>'
    }
  };

  var lang = 'zh';
  var LANG_KEY = 'wc-site-lang-v2';
  var OLD_LANG_KEY = 'wc-site-lang';
  var currentView = 'clean';
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  // 记录中文原文，切回中文时精确还原，无需维护两份字典
  nodes.forEach(function (el) { el.dataset.zhHtml = el.innerHTML; });

  function fmtSize(n) {
    if (!n || n <= 0) return '2.9 MB';
    return (n / 1048576).toFixed(1) + ' MB (' + n.toLocaleString('en-US') + ' bytes)';
  }

  function applyDownloadLinks() {
    var setupName = CONFIG.setupExe.split('/').pop();
    document.querySelectorAll('.js-main-download').forEach(function (a) {
      a.href = CONFIG.setupExe;
      a.setAttribute('download', setupName);
    });
    document.getElementById('hero-ver').textContent = CONFIG.tag;
    document.getElementById('hero-size').textContent = (CONFIG.sizeBytes / 1048576).toFixed(1) + ' MB';
    document.getElementById('dl-ver').textContent = CONFIG.tag;
    document.getElementById('dl-size').textContent = fmtSize(CONFIG.sizeBytes);
  }

  // 按清单 urls 顺序取第一条有效地址；国内加速时把 raw.gitcode.com 放第一位即可
  function pickInstallerUrl(urls) {
    if (!Array.isArray(urls)) return null;
    for (var i = 0; i < urls.length; i++) {
      if (typeof urls[i] === 'string' && urls[i].length) return urls[i];
    }
    return null;
  }

  // 清单与客户端共用 update/latest.json；加载失败时保留上面的兜底值
  function loadManifest() {
    if (!window.fetch) return;
    fetch(CONFIG.manifestUrl + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); })
      .then(function (m) {
        if (!m || !m.version || !m.installer) return;
        var link = pickInstallerUrl(m.installer.urls);
        if (!link) return;
        CONFIG.version = String(m.version).replace(/^[vV]/, '');
        CONFIG.tag = 'v' + CONFIG.version;
        CONFIG.sizeBytes = Number(m.installer.size) || CONFIG.sizeBytes;
        CONFIG.setupExe = link;
        applyDownloadLinks();
      })
      .catch(function () {});
  }

  function renderMock() {
    var box = document.getElementById('mock-view');
    if (!box) return;
    box.innerHTML = (MOCK[lang] && MOCK[lang][currentView]) || '';
  }

  function setLang(next, persist) {
    lang = next === 'en' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (lang === 'zh') {
        el.innerHTML = el.dataset.zhHtml;
      } else if (EN[key]) {
        el.innerHTML = EN[key];
      }
    });
    document.title = lang === 'zh' ? 'WindowsCleaner — 把 C 盘空间还给你，只删该删的' : EN.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = lang === 'zh'
      ? 'WindowsCleaner — 轻量、可回滚的 Windows 系统清理与磁盘诊断软件。看得准、删得稳、不越界，保护你的每一份重要数据。'
      : EN.desc;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    applyDownloadLinks();
    renderMock();
    if (persist !== false) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
  }

  function readStoredLang() {
    try {
      var value = localStorage.getItem(LANG_KEY);
      if (value === 'zh' || value === 'en') return value;
      // 旧版会把自动默认语言也写进缓存；只迁移明确的英文选择，避免旧的中文默认锁死海外用户
      if (localStorage.getItem(OLD_LANG_KEY) === 'en') {
        localStorage.setItem(LANG_KEY, 'en');
        return 'en';
      }
    } catch (e) {}
    return null;
  }

  function navigatorFallbackLang() {
    return (navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  // 首次访问按出口 IP 判断：中国（含港澳台）中文，其他地区英文；失败时回退浏览器语言
  // 优先级：?lang= 参数 > localStorage 手动选择 > IP 自动判断 > navigator.language
  function langFromCountry(cc) {
    return ['CN', 'HK', 'MO', 'TW'].indexOf(String(cc || '').toUpperCase()) >= 0 ? 'zh' : 'en';
  }
  function detectDefaultLang(done) {
    var finished = false;
    var totalTimer = setTimeout(function () { finish(navigatorFallbackLang()); }, 2200);
    function finish(next) {
      if (finished) return;
      finished = true;
      clearTimeout(totalTimer);
      done(next === 'zh' ? 'zh' : 'en');
    }
    if (!window.fetch) { finish(navigatorFallbackLang()); return; }

    function request(url, parse, next) {
      var ctl = null;
      var timer = setTimeout(function () {
        if (ctl) { try { ctl.abort(); } catch (e) {} }
        next();
      }, 1200);
      try {
        var opts = { cache: 'no-store' };
        if (window.AbortController) { ctl = new AbortController(); opts.signal = ctl.signal; }
        window.fetch(url + (url.indexOf('?') === -1 ? '?' : '&') + 't=' + Date.now(), opts)
          .then(function (r) { return r.ok ? r.text() : ''; })
          .then(function (text) {
            clearTimeout(timer);
            var cc = parse(text || '');
            if (cc) finish(langFromCountry(cc));
            else next();
          })
          .catch(function () { clearTimeout(timer); next(); });
      } catch (e) { clearTimeout(timer); next(); }
    }
    function readTrace(url, next) {
      request(url, function (text) {
        var m = /(?:^|\n)loc=([A-Za-z]{2})/.exec(text);
        return m ? m[1] : '';
      }, next);
    }
    function readIpJson(url, key, next) {
      request(url, function (text) {
        try { return JSON.parse(text)[key] || ''; } catch (e) { return ''; }
      }, next);
    }
    // 1) Cloudflare Pages 同源 trace（部署在 Cloudflare 时最快、零第三方依赖）
    // 2) GitHub Pages 没有 /cdn-cgi/trace，改用带 CORS 的公开 IP 地区接口，
    //    否则海外/国内访问者会被浏览器语言带偏（例如国内英文系统默认显示英文）
    readTrace('/cdn-cgi/trace', function () {
      readIpJson('https://ipwho.is/', 'country_code', function () {
        readIpJson('https://ipinfo.io/json', 'country', function () {
          finish(navigatorFallbackLang());
        });
      });
    });
  }

  function initRail() {
    var links = Array.prototype.slice.call(document.querySelectorAll('#rail a'));
    if (!links.length) return;
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sec') === 'top'); });
    if (!('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sec') === e.target.id); });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { obs.observe(s); });
  }

  function init() {
    var langPinned = false;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        langPinned = true;
        setLang(b.getAttribute('data-lang'));
      });
    });
    document.querySelectorAll('.mock-tab, .mock-side-foot').forEach(function (b) {
      b.addEventListener('click', function () {
        currentView = b.getAttribute('data-view');
        document.querySelectorAll('.mock-tab, .mock-side-foot').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        renderMock();
      });
    });

    var query = null;
    try { query = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    if (query === 'zh' || query === 'en') {
      setLang(query);
      loadManifest();
      initRail();
      return;
    }
    var saved = readStoredLang();
    if (saved) {
      setLang(saved, false);
      loadManifest();
      initRail();
      return;
    }
    // 首次访问先隐藏，等地区判断完成再显示，避免海外用户看到中文闪屏
    var root = document.documentElement;
    root.style.visibility = 'hidden';
    setLang('zh', false);
    loadManifest();
    initRail();
    detectDefaultLang(function (next) {
      if (!langPinned) setLang(next, false);
      root.style.visibility = '';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
