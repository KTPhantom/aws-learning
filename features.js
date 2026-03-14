// ===== FEATURES.JS — Progress Tracking, Mini-Quizzes, Flashcards, Cheat Sheet =====

// ============ 1. PROGRESS TRACKING ============
const progressStore = {
  _key: 'aws-learn-progress',
  get() {
    try { return JSON.parse(localStorage.getItem(this._key)) || {}; } catch { return {}; }
  },
  save(data) { localStorage.setItem(this._key, JSON.stringify(data)); },
  isComplete(moduleId, topicTitle) {
    const d = this.get(); return d[`${moduleId}::${topicTitle}`] === true;
  },
  toggle(moduleId, topicTitle) {
    const d = this.get(); const k = `${moduleId}::${topicTitle}`;
    d[k] = !d[k]; this.save(d); return d[k];
  },
  getModuleProgress(moduleId) {
    const topics = moduleData[moduleId] || [];
    const done = topics.filter(t => this.isComplete(moduleId, t.title)).length;
    return { done, total: topics.length, pct: topics.length ? Math.round((done / topics.length) * 100) : 0 };
  },
  getOverall() {
    let done = 0, total = 0;
    [1, 2, 3].forEach(id => { const p = this.getModuleProgress(id); done += p.done; total += p.total; });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }
};

function injectProgressBars() {
  // Module cards
  document.querySelectorAll('.module-card').forEach(card => {
    const id = parseInt(card.dataset.module);
    if (!id) return;
    if (card.querySelector('.progress-bar-wrap')) return;
    const p = progressStore.getModuleProgress(id);
    const bar = document.createElement('div');
    bar.className = 'progress-bar-wrap';
    bar.innerHTML = `<div class="progress-bar"><div class="progress-fill" style="width:${p.pct}%"></div></div><span class="progress-label">${p.done}/${p.total} topics</span>`;
    card.appendChild(bar);
  });
}

function injectCompletionButtons() {
  document.querySelectorAll('.topic-item').forEach(item => {
    const body = item.querySelector('.topic-body-inner');
    if (!body || body.querySelector('.mark-complete-btn')) return;
    const h4 = item.querySelector('.topic-header h4');
    if (!h4) return;
    let title = '';
    h4.childNodes.forEach(n => { if (n.nodeType === 3) title += n.textContent; else if (n.tagName !== 'SPAN') title += n.textContent; });
    title = title.trim();
    const moduleEl = item.closest('[data-module-id]') || item.closest('.module-content');
    const moduleId = moduleEl ? (moduleEl.dataset.moduleId || moduleEl.dataset.module) : null;
    if (!moduleId) return;

    const done = progressStore.isComplete(moduleId, title);
    const btn = document.createElement('button');
    btn.className = `mark-complete-btn ${done ? 'completed' : ''}`;
    btn.innerHTML = done ? '✅ Completed — Click to Undo' : '☐ Mark as Complete';
    btn.onclick = (e) => {
      e.stopPropagation();
      const nowDone = progressStore.toggle(moduleId, title);
      btn.className = `mark-complete-btn ${nowDone ? 'completed' : ''}`;
      btn.innerHTML = nowDone ? '✅ Completed — Click to Undo' : '☐ Mark as Complete';
      // Update header checkmark
      const header = item.querySelector('.topic-header');
      header.classList.toggle('topic-done', nowDone);
      updateProgressBars();
    };
    body.appendChild(btn);

    // Add checkmark on header
    if (done) item.querySelector('.topic-header')?.classList.add('topic-done');
  });
}

function updateProgressBars() {
  document.querySelectorAll('.module-card').forEach(card => {
    const id = parseInt(card.dataset.module);
    if (!id) return;
    const p = progressStore.getModuleProgress(id);
    const fill = card.querySelector('.progress-fill');
    const label = card.querySelector('.progress-label');
    if (fill) fill.style.width = p.pct + '%';
    if (label) label.textContent = `${p.done}/${p.total} topics`;
  });
  // Update hero stat
  const ov = progressStore.getOverall();
  const heroStat = document.getElementById('overall-progress');
  if (heroStat) heroStat.textContent = `${ov.pct}%`;
}

// ============ 2. PER-TOPIC MINI-QUIZZES ============
const topicQuizzes = {
  'Amazon EC2': [
    { q: 'Which EC2 pricing model offers up to 90% discount but can be interrupted?', o: ['On-Demand', 'Reserved', 'Spot', 'Dedicated'], a: 2 },
    { q: 'What is an AMI?', o: ['A billing method', 'A pre-configured server template', 'A network protocol', 'A storage type'], a: 1 },
    { q: 'Which instance family is best for in-memory databases?', o: ['Compute Optimized', 'Storage Optimized', 'Memory Optimized', 'General Purpose'], a: 2 }
  ],
  'Amazon S3': [
    { q: 'What is the durability guarantee for all S3 storage classes?', o: ['99.9%', '99.99%', '99.999999999%', '100%'], a: 2 },
    { q: 'Which S3 class is cheapest for long-term archival?', o: ['S3 Standard', 'S3 One Zone-IA', 'Glacier Flexible', 'Glacier Deep Archive'], a: 3 },
    { q: 'What does S3 versioning protect against?', o: ['DDoS attacks', 'Accidental deletes/overwrites', 'Network latency', 'Region failures'], a: 1 }
  ],
  'AWS Lambda': [
    { q: 'What is Lambda\'s maximum execution time?', o: ['5 minutes', '15 minutes', '1 hour', 'Unlimited'], a: 1 },
    { q: 'Lambda is billed based on:', o: ['Instance hours', 'Requests + duration', 'Storage used', 'Number of functions'], a: 1 },
    { q: 'What is a "cold start" in Lambda?', o: ['A failed invocation', 'Spinning up a new container', 'A timeout error', 'Running out of memory'], a: 1 }
  ],
  'Amazon EBS': [
    { q: 'Which EBS volume type offers the highest IOPS?', o: ['gp3', 'io2 Block Express', 'st1', 'sc1'], a: 1 },
    { q: 'EBS snapshots are stored in:', o: ['EC2 instance store', 'Amazon S3', 'Amazon EFS', 'Local disk'], a: 1 },
    { q: 'True or False: EBS data persists after EC2 termination.', o: ['True', 'False'], a: 0 }
  ],
  'Amazon RDS': [
    { q: 'What is the purpose of RDS Multi-AZ?', o: ['Read scaling', 'High availability', 'Cost savings', 'Data analytics'], a: 1 },
    { q: 'Which is AWS\'s cloud-native relational database?', o: ['MySQL', 'PostgreSQL', 'Aurora', 'MariaDB'], a: 2 },
    { q: 'Read Replicas are used for:', o: ['Disaster recovery', 'Scaling read operations', 'Encrypting data', 'Backup only'], a: 1 }
  ],
  'Amazon DynamoDB': [
    { q: 'DynamoDB is what type of database?', o: ['Relational (SQL)', 'Graph', 'NoSQL (key-value/document)', 'Time-series'], a: 2 },
    { q: 'What does DAX provide for DynamoDB?', o: ['Encryption', 'In-memory caching', 'Backups', 'Schema validation'], a: 1 },
    { q: 'DynamoDB\'s free tier includes how much storage?', o: ['5 GB', '10 GB', '25 GB', '50 GB'], a: 2 }
  ],
  'Amazon VPC': [
    { q: 'Security Groups are:', o: ['Stateless', 'Stateful', 'Both', 'Neither'], a: 1 },
    { q: 'What allows private subnets to access the internet?', o: ['Internet Gateway', 'NAT Gateway', 'VPC Peering', 'Route 53'], a: 1 },
    { q: 'VPC Peering is:', o: ['Transitive', 'Non-transitive', 'Bidirectional only', 'Region-locked'], a: 1 }
  ],
  'Amazon CloudWatch': [
    { q: 'CloudWatch Alarms can trigger which actions?', o: ['Only email', 'SNS, Auto Scaling, EC2 actions', 'Only Lambda', 'Only CloudTrail'], a: 1 },
    { q: 'What is CloudWatch Logs Insights?', o: ['A backup service', 'SQL-like query engine for logs', 'A dashboard builder', 'A metrics collector'], a: 1 }
  ],
  'Amazon SNS': [
    { q: 'SNS follows which messaging pattern?', o: ['Point-to-point queue', 'Publish/Subscribe', 'Request/Response', 'Streaming'], a: 1 },
    { q: 'SQS messages are retained for up to:', o: ['1 day', '7 days', '14 days', '30 days'], a: 2 }
  ],
  'AWS KMS': [
    { q: 'KMS uses what type of encryption?', o: ['Client-side only', 'Envelope encryption', 'Symmetric only', 'SSL/TLS'], a: 1 },
    { q: 'AWS Managed Keys cost:', o: ['$1/month', '$5/month', 'Free', '$10/month'], a: 2 }
  ],
  'Shared Responsibility': [
    { q: 'Who is responsible for patching the guest OS on EC2?', o: ['AWS', 'Customer', 'Shared', 'Neither'], a: 1 },
    { q: 'Data encryption configuration is whose responsibility?', o: ['AWS always', 'Customer always', 'Depends on service', 'Neither'], a: 1 }
  ],
  'AWS WAF': [
    { q: 'AWS WAF operates at which OSI layer?', o: ['Layer 3', 'Layer 4', 'Layer 7', 'All layers'], a: 2 },
    { q: 'WAF protects against:', o: ['DDoS attacks', 'SQL injection & XSS', 'Physical intrusions', 'Power outages'], a: 1 }
  ],
  'AWS Shield': [
    { q: 'Shield Standard is:', o: ['$3000/month', 'Free for all AWS customers', 'Only for Enterprise', 'Per-request pricing'], a: 1 },
    { q: 'Shield Advanced includes:', o: ['Free EC2 instances', '24/7 DDoS Response Team', 'Free S3 storage', 'VPN connections'], a: 1 }
  ]
};

function injectMiniQuizzes() {
  document.querySelectorAll('.topic-item').forEach(item => {
    const body = item.querySelector('.topic-body-inner');
    if (!body || body.querySelector('.mini-quiz')) return;
    const h4 = item.querySelector('.topic-header h4');
    if (!h4) return;
    let title = '';
    h4.childNodes.forEach(n => { if (n.nodeType === 3) title += n.textContent; else if (n.tagName !== 'SPAN') title += n.textContent; });
    title = title.trim();

    // Match quiz by partial title
    const matchKey = Object.keys(topicQuizzes).find(k => title.includes(k));
    if (!matchKey) return;

    const qs = topicQuizzes[matchKey];
    const quizEl = document.createElement('div');
    quizEl.className = 'mini-quiz';
    quizEl.innerHTML = `<h4 style="color:var(--aws-orange);margin:24px 0 12px;display:flex;align-items:center;gap:8px">🧠 Quick Check</h4>` +
      qs.map((q, qi) => `
        <div class="mq-question" data-answer="${q.a}">
          <p class="mq-q">${qi + 1}. ${q.q}</p>
          <div class="mq-options">
            ${q.o.map((opt, oi) => `<button class="mq-opt" data-idx="${oi}" onclick="checkMiniQuiz(this)">${opt}</button>`).join('')}
          </div>
        </div>
      `).join('');
    // Insert before the mark-complete button if present
    const completeBtn = body.querySelector('.mark-complete-btn');
    if (completeBtn) body.insertBefore(quizEl, completeBtn);
    else body.appendChild(quizEl);
  });
}

function checkMiniQuiz(btn) {
  const qEl = btn.closest('.mq-question');
  if (qEl.classList.contains('answered')) return;
  qEl.classList.add('answered');
  const correct = parseInt(qEl.dataset.answer);
  const idx = parseInt(btn.dataset.idx);
  btn.classList.add(idx === correct ? 'correct' : 'wrong');
  if (idx !== correct) {
    qEl.querySelectorAll('.mq-opt')[correct].classList.add('correct');
  }
}

// ============ 3. FLASHCARDS ============
const flashcardData = [
  // Module 1
  { term: 'Cloud Computing (NIST)', def: 'On-demand network access to shared configurable computing resources that can be rapidly provisioned with minimal management effort.', module: 1 },
  { term: 'IaaS', def: 'Infrastructure as a Service — rent VMs, storage, networks. You manage OS up. Example: EC2.', module: 1 },
  { term: 'PaaS', def: 'Platform as a Service — deploy code; provider manages infrastructure. Example: Elastic Beanstalk.', module: 1 },
  { term: 'SaaS', def: 'Software as a Service — use software via browser. Provider manages everything. Example: Gmail, Salesforce.', module: 1 },
  { term: 'Availability Zone (AZ)', def: 'One or more discrete data centers within a Region, with redundant power, networking, and connectivity.', module: 1 },
  { term: 'Edge Location', def: 'A site that CloudFront uses to cache copies of content closer to end users for lower latency.', module: 1 },
  // Module 2
  { term: 'AMI', def: 'Amazon Machine Image — a template containing the OS, application server, and applications needed to launch an EC2 instance.', module: 2 },
  { term: 'Security Group', def: 'A virtual firewall for EC2 instances. Stateful — return traffic is automatically allowed. Allow rules only.', module: 2 },
  { term: 'Spot Instance', def: 'EC2 capacity at up to 90% discount. Can be interrupted by AWS with 2-minute notice. Best for fault-tolerant workloads.', module: 2 },
  { term: 'Auto Scaling', def: 'Automatically adjusts the number of EC2 instances based on demand. Define min, max, and desired count.', module: 2 },
  { term: 'EBS Snapshot', def: 'Point-in-time backup of an EBS volume, stored in S3. Incremental — only changed blocks are saved.', module: 2 },
  { term: 'S3 Bucket', def: 'A container in S3 with a globally unique name. Stores unlimited objects up to 5TB each.', module: 2 },
  { term: 'S3 Versioning', def: 'Keeps all versions of an object. Deleting adds a delete marker; previous versions are preserved.', module: 2 },
  { term: 'Lambda Cold Start', def: 'When Lambda creates a new execution environment. Happens on first invocation or after idle timeout. Adds latency.', module: 2 },
  { term: 'Envelope Encryption', def: 'KMS pattern: Data is encrypted with a Data Key, and the Data Key is encrypted with a KMS Master Key.', module: 2 },
  { term: 'DynamoDB Partition Key', def: 'The primary attribute used to distribute data across partitions. DynamoDB uses it to determine which partition stores the item.', module: 2 },
  { term: 'Aurora', def: 'AWS cloud-native relational DB. MySQL-compatible (5x faster) and PostgreSQL-compatible (3x faster). Auto-scales 10GB–128TB.', module: 2 },
  { term: 'VPC', def: 'Virtual Private Cloud — a logically isolated virtual network in AWS where you launch resources.', module: 2 },
  { term: 'NAT Gateway', def: 'Allows private subnet instances to reach the internet (outbound only). Prevents inbound connections.', module: 2 },
  { term: 'NACL vs Security Group', def: 'NACL: stateless, subnet-level, allow+deny. Security Group: stateful, instance-level, allow-only.', module: 2 },
  { term: 'SQS Dead Letter Queue', def: 'A queue that receives messages that failed processing after a configured number of retries.', module: 2 },
  { term: 'API Gateway', def: 'Fully managed service to create REST, HTTP, and WebSocket APIs. Handles auth, throttling, and monitoring.', module: 2 },
  // Module 3
  { term: 'Shared Responsibility Model', def: 'AWS secures the cloud (hardware, infra). Customer secures what\'s in the cloud (data, IAM, configs).', module: 3 },
  { term: 'Direct Connect', def: 'Dedicated private network connection from on-premises to AWS, bypassing the public internet.', module: 3 },
  { term: 'AWS Shield Standard', def: 'Free DDoS protection for all AWS customers. Protects against common Layer 3/4 attacks automatically.', module: 3 },
  { term: 'AWS WAF', def: 'Web Application Firewall operating at Layer 7. Protects against SQL injection, XSS, and bad bots.', module: 3 },
  { term: 'GuardDuty', def: 'ML-powered threat detection analyzing CloudTrail, VPC Flow Logs, and DNS logs. No rules to write.', module: 3 },
  { term: 'CloudTrail', def: 'Records every API call made in your AWS account. Provides governance, compliance, and audit trail.', module: 3 },
];

function renderFlashcards(filter) {
  const container = document.getElementById('flashcards-container');
  if (!container) return;
  let cards = flashcardData;
  if (filter && filter !== 'all') cards = cards.filter(c => c.module === parseInt(filter));
  // Shuffle
  cards = [...cards].sort(() => Math.random() - 0.5);
  container.innerHTML = cards.map((c, i) => `
    <div class="flashcard" onclick="this.classList.toggle('flipped')" style="animation-delay:${i * 0.05}s">
      <div class="flashcard-inner">
        <div class="flashcard-front"><span class="fc-badge">M${c.module}</span><h4>${c.term}</h4><p class="fc-hint">Click to reveal</p></div>
        <div class="flashcard-back"><p>${c.def}</p></div>
      </div>
    </div>
  `).join('');
}

// ============ 4. CHEAT SHEET ============
function renderCheatSheet() {
  const container = document.getElementById('cheatsheet-container');
  if (!container) return;
  container.innerHTML = `
    <div class="cheat-section">
      <h3>⚡ Compute — When to Use What</h3>
      <table class="comparison-table">
        <tr><th>Service</th><th>Type</th><th>Best For</th><th>Scaling</th><th>Pricing</th></tr>
        <tr><td><strong>EC2</strong></td><td>Virtual server</td><td>Full OS control, custom apps, GPUs</td><td>Auto Scaling Groups</td><td>Per hour/second</td></tr>
        <tr><td><strong>Lambda</strong></td><td>Serverless function</td><td>Event-driven, short tasks (&lt;15 min)</td><td>Automatic per invocation</td><td>Per request + duration</td></tr>
        <tr><td><strong>Fargate</strong></td><td>Serverless containers</td><td>Long-running containers, no server mgmt</td><td>Per task auto-scaling</td><td>Per vCPU + memory/s</td></tr>
        <tr><td><strong>ECS</strong></td><td>Container orchestration</td><td>Docker on AWS (simple setup)</td><td>Service Auto Scaling</td><td>Underlying compute</td></tr>
        <tr><td><strong>EKS</strong></td><td>Managed Kubernetes</td><td>Multi-cloud, complex microservices</td><td>HPA + Cluster Autoscaler</td><td>$0.10/hr + compute</td></tr>
        <tr><td><strong>Beanstalk</strong></td><td>PaaS</td><td>Quick web app deployment</td><td>Managed auto-scaling</td><td>Only underlying resources</td></tr>
      </table>
    </div>

    <div class="cheat-section">
      <h3>💾 Storage — Quick Comparison</h3>
      <table class="comparison-table">
        <tr><th>Service</th><th>Type</th><th>Access Pattern</th><th>Durability</th><th>Use Case</th></tr>
        <tr><td><strong>S3</strong></td><td>Object storage</td><td>HTTP API (any size, any time)</td><td>11 nines</td><td>Files, backups, data lakes, static sites</td></tr>
        <tr><td><strong>EBS</strong></td><td>Block storage</td><td>Attached to EC2 (single AZ)</td><td>Replicated in AZ</td><td>Boot volumes, databases, transactional</td></tr>
        <tr><td><strong>EFS</strong></td><td>Network file system</td><td>NFS (multi-AZ, shared)</td><td>Multi-AZ</td><td>Shared files across instances, CMS</td></tr>
        <tr><td><strong>Glacier</strong></td><td>Archive storage</td><td>Minutes to hours retrieval</td><td>11 nines</td><td>Long-term backups, compliance archives</td></tr>
        <tr><td><strong>Instance Store</strong></td><td>Ephemeral block</td><td>Physically attached to host</td><td>Lost on stop</td><td>Temp data, caches, buffers</td></tr>
      </table>
    </div>

    <div class="cheat-section">
      <h3>🗄️ Database — Which to Choose</h3>
      <table class="comparison-table">
        <tr><th>Service</th><th>Type</th><th>Best For</th><th>Scaling</th><th>Max Size</th></tr>
        <tr><td><strong>RDS</strong></td><td>Relational (SQL)</td><td>Structured data, joins, ACID</td><td>Vertical + Read Replicas</td><td>64 TB</td></tr>
        <tr><td><strong>Aurora</strong></td><td>Cloud-native SQL</td><td>High-perf relational (MySQL/PG)</td><td>Auto-scales storage</td><td>128 TB</td></tr>
        <tr><td><strong>DynamoDB</strong></td><td>NoSQL (key-value)</td><td>Low-latency at any scale, serverless</td><td>On-demand or provisioned</td><td>Unlimited</td></tr>
        <tr><td><strong>ElastiCache</strong></td><td>In-memory cache</td><td>Session stores, caching, leaderboards</td><td>Cluster mode</td><td>In-memory</td></tr>
        <tr><td><strong>Redshift</strong></td><td>Data warehouse</td><td>Analytics, OLAP, BI queries</td><td>Add nodes</td><td>Petabytes</td></tr>
      </table>
    </div>

    <div class="cheat-section">
      <h3>🔒 Security — Layer Comparison</h3>
      <table class="comparison-table">
        <tr><th>Service</th><th>Layer</th><th>Protects Against</th><th>Cost</th></tr>
        <tr><td><strong>Security Groups</strong></td><td>Instance (L4)</td><td>Unauthorized port access</td><td>Free</td></tr>
        <tr><td><strong>NACLs</strong></td><td>Subnet (L4)</td><td>Subnet-level traffic filtering</td><td>Free</td></tr>
        <tr><td><strong>AWS WAF</strong></td><td>Application (L7)</td><td>SQL injection, XSS, bad bots</td><td>Per rule + request</td></tr>
        <tr><td><strong>Shield Standard</strong></td><td>Network (L3/4)</td><td>Common DDoS attacks</td><td>Free (automatic)</td></tr>
        <tr><td><strong>Shield Advanced</strong></td><td>Network + App</td><td>Sophisticated DDoS, cost protection</td><td>$3,000/month</td></tr>
        <tr><td><strong>GuardDuty</strong></td><td>Account-wide</td><td>Compromised instances, unauthorized access</td><td>Per data volume</td></tr>
      </table>
    </div>

    <div class="cheat-section">
      <h3>🌐 Networking — Connection Options</h3>
      <table class="comparison-table">
        <tr><th>Method</th><th>Speed</th><th>Latency</th><th>Encryption</th><th>Best For</th></tr>
        <tr><td><strong>Internet (Public)</strong></td><td>Varies</td><td>High/Variable</td><td>Your responsibility</td><td>General access, web apps</td></tr>
        <tr><td><strong>Site-to-Site VPN</strong></td><td>Up to 4 Gbps</td><td>Variable</td><td>IPSec (built-in)</td><td>Quick, encrypted on-prem connection</td></tr>
        <tr><td><strong>Direct Connect</strong></td><td>1–100 Gbps</td><td>Low, consistent</td><td>MACsec optional</td><td>High-bandwidth, low-latency hybrid</td></tr>
        <tr><td><strong>VPC Peering</strong></td><td>AWS backbone</td><td>Very low</td><td>Encrypted in transit</td><td>VPC-to-VPC (non-transitive)</td></tr>
        <tr><td><strong>Transit Gateway</strong></td><td>AWS backbone</td><td>Very low</td><td>Encrypted in transit</td><td>Hub-spoke, many VPCs</td></tr>
        <tr><td><strong>PrivateLink</strong></td><td>AWS backbone</td><td>Very low</td><td>Within VPC</td><td>Private access to AWS services</td></tr>
      </table>
    </div>
  `;
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    injectProgressBars();
    injectCompletionButtons();
    injectMiniQuizzes();
  }, 300);
});

// Re-inject on navigation
document.addEventListener('click', (e) => {
  if (e.target.closest('.topic-header') || e.target.closest('.module-card') || e.target.closest('.back-btn')) {
    setTimeout(() => {
      injectCompletionButtons();
      injectMiniQuizzes();
      injectProgressBars();
    }, 200);
  }
  // Nav clicks
  if (e.target.closest('a[href="#flashcards"]')) {
    setTimeout(() => renderFlashcards('all'), 100);
  }
  if (e.target.closest('a[href="#cheatsheet"]')) {
    setTimeout(renderCheatSheet, 100);
  }
});

// Flashcard filter buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.fc-filter-btn');
  if (!btn) return;
  document.querySelectorAll('.fc-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFlashcards(btn.dataset.filter);
});

// ============ 5. ANTIGRAVITY CURSOR EFFECT ============
(function() {
  const RADIUS = 150;        // Interaction radius in px
  const STRENGTH = 25;       // Max push distance in px
  const EASE = 0.12;         // Spring-back speed (0-1)

  // --- Halo canvas ---
  const haloCanvas = document.createElement('canvas');
  haloCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99998;';
  document.body.appendChild(haloCanvas);
  const hCtx = haloCanvas.getContext('2d');
  let hW, hH;
  function resizeHalo() { hW = haloCanvas.width = window.innerWidth; hH = haloCanvas.height = window.innerHeight; }
  resizeHalo();
  window.addEventListener('resize', resizeHalo);

  // Smooth halo position (lerp)
  let haloX = -999, haloY = -999, haloAlpha = 0;

  // Elements that react to the cursor
  const SELECTORS = [
    '.info-card', '.module-card', '.topic-tag', '.pill',
    '.hero-stat', '.btn', '.flashcard', '.fc-filter-btn',
    '.scenario-card', '.mq-opt', '.nav-links a',
    '.section-badge', '.mark-complete-btn', '.quiz-option',
    '.callout', '.comparison-table td', '.comparison-table th'
  ].join(',');

  let mouseX = -9999, mouseY = -9999;
  let ticking = false;

  // Track elements and their current offsets for smooth spring-back
  const offsets = new WeakMap();

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyAntigravity);
    }
  });

  // Reset when mouse leaves
  document.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
    if (!ticking) { ticking = true; requestAnimationFrame(applyAntigravity); }
  });

  function applyAntigravity() {
    // --- Draw halo ---
    hCtx.clearRect(0, 0, hW, hH);
    const mouseVisible = mouseX !== -9999;
    const targetAlpha = mouseVisible ? 1 : 0;
    haloAlpha += (targetAlpha - haloAlpha) * 0.08;
    if (mouseVisible) {
      haloX += (mouseX - haloX) * 0.15;
      haloY += (mouseY - haloY) * 0.15;
    }
    if (haloAlpha > 0.01) {
      const pulse = 1 + Math.sin(Date.now() * 0.003) * 0.04; // subtle breathing
      const r = RADIUS * pulse;
      const a = haloAlpha;

      // Outer soft glow
      const g1 = hCtx.createRadialGradient(haloX, haloY, 0, haloX, haloY, r);
      g1.addColorStop(0, `rgba(255, 153, 0, ${0.06 * a})`);
      g1.addColorStop(0.3, `rgba(255, 170, 40, ${0.04 * a})`);
      g1.addColorStop(0.7, `rgba(255, 140, 0, ${0.015 * a})`);
      g1.addColorStop(1, 'rgba(255, 153, 0, 0)');
      hCtx.beginPath();
      hCtx.arc(haloX, haloY, r, 0, Math.PI * 2);
      hCtx.fillStyle = g1;
      hCtx.fill();

      // Subtle ring at the edge
      hCtx.beginPath();
      hCtx.arc(haloX, haloY, r * 0.95, 0, Math.PI * 2);
      hCtx.strokeStyle = `rgba(255, 153, 0, ${0.08 * a})`;
      hCtx.lineWidth = 1;
      hCtx.stroke();

      // Tiny bright core
      const g2 = hCtx.createRadialGradient(haloX, haloY, 0, haloX, haloY, 8);
      g2.addColorStop(0, `rgba(255, 200, 80, ${0.12 * a})`);
      g2.addColorStop(1, 'rgba(255, 200, 80, 0)');
      hCtx.beginPath();
      hCtx.arc(haloX, haloY, 8, 0, Math.PI * 2);
      hCtx.fillStyle = g2;
      hCtx.fill();
    }

    const elements = document.querySelectorAll(SELECTORS);

    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elCX = rect.left + rect.width / 2;
      const elCY = rect.top + rect.height / 2;

      const dx = elCX - mouseX;
      const dy = elCY - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let state = offsets.get(el);
      if (!state) { state = { tx: 0, ty: 0 }; offsets.set(el, state); }

      let targetX = 0, targetY = 0;

      if (dist < RADIUS && dist > 0) {
        // Closer = stronger push. Inverse-square-ish falloff
        const force = (1 - dist / RADIUS) ** 1.5 * STRENGTH;
        const angle = Math.atan2(dy, dx);
        targetX = Math.cos(angle) * force;
        targetY = Math.sin(angle) * force;
      }

      // Spring towards target
      state.tx += (targetX - state.tx) * EASE;
      state.ty += (targetY - state.ty) * EASE;

      // Snap to zero if close enough
      if (Math.abs(state.tx) < 0.1 && Math.abs(state.ty) < 0.1) {
        state.tx = 0; state.ty = 0;
      }

      if (state.tx !== 0 || state.ty !== 0) {
        el.style.transform = `translate(${state.tx.toFixed(1)}px, ${state.ty.toFixed(1)}px)`;
        el.style.transition = 'none';
      } else {
        el.style.transform = '';
        el.style.transition = '';
      }
    });

    // Keep animating if any offsets are non-zero
    let anyActive = false;
    offsets.forEach && elements.forEach(el => {
      const s = offsets.get(el);
      if (s && (Math.abs(s.tx) > 0.1 || Math.abs(s.ty) > 0.1)) anyActive = true;
    });

    if (anyActive || mouseX !== -9999) {
      requestAnimationFrame(applyAntigravity);
    } else {
      ticking = false;
    }
  }
})();

