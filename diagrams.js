// ============================================
// AWS Architecture Diagrams — Animated SVGs
// ============================================

// Reusable SVG builder
function svgDiagram(w, h, inner) {
  return `<div class="arch-diagram"><svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${w}px;height:auto">${inner}</svg></div>`;
}
const C = { orange:'#FF9900', dim:'#2A3446', border:'#3A4556', text:'#F3F4F6', muted:'#9CA3AF', dark:'#111827', glow:'rgba(255,153,0,0.25)', green:'#10B981', purple:'#8B5CF6', cyan:'#06B6D4' };

function node(x,y,w,h,label,opts={}) {
  const fill = opts.fill || C.dim;
  const stroke = opts.stroke || C.border;
  const textC = opts.textC || C.text;
  const icon = opts.icon || '';
  const sub = opts.sub || '';
  const rx = opts.rx || 10;
  const cls = opts.cls || '';
  const fontSize = opts.fontSize || 13;
  return `<g class="${cls}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
    <text x="${x+w/2}" y="${y+h/2 - (sub?5:0)}" fill="${textC}" font-size="${fontSize}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${icon} ${label}</text>
    ${sub?`<text x="${x+w/2}" y="${y+h/2+12}" fill="${C.muted}" font-size="10" text-anchor="middle" dominant-baseline="middle">${sub}</text>`:''}
  </g>`;
}

function arrow(x1,y1,x2,y2,opts={}) {
  const color = opts.color || C.orange;
  const dashed = opts.dashed ? 'stroke-dasharray="6 4"' : '';
  const anim = opts.anim !== false;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" ${dashed} ${anim?'class="anim-line"':''}/>
  <polygon points="${x2},${y2} ${y2>y1?x2-4+','+( y2-8):x2+8+','+(y2-4)} ${y2>y1?x2+4+','+(y2-8):x2+8+','+(y2+4)}" fill="${color}"/>`;
}

function flowArrow(x1,y1,x2,y2,opts={}) {
  const color = opts.color || C.orange;
  const id = 'fa'+Math.random().toString(36).substr(2,5);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" stroke-dasharray="6 4">
    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.5s" repeatCount="indefinite"/>
  </line>
  <circle r="3" fill="${color}">
    <animateMotion dur="2s" repeatCount="indefinite" path="M${x1},${y1} L${x2},${y2}"/>
  </circle>`;
}

function docLink(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener" class="aws-doc-link">📄 ${label} — AWS Docs ↗</a>`;
}

// ===== DIAGRAM DEFINITIONS =====

const archDiagrams = {

  // --- Module 1 ---

  'Cloud Computing Architecture': {
    svg: svgDiagram(600, 280, `
      ${node(20,20,150,60,'👤 Front-End',{fill:'rgba(255,153,0,0.12)',stroke:C.orange,sub:'Browser, Apps'})}
      ${flowArrow(170,50,230,50)}
      ${node(230,20,140,60,'🌐 Network',{fill:'rgba(6,182,212,0.12)',stroke:C.cyan,sub:'Internet, CDN'})}
      ${flowArrow(370,50,430,50)}
      ${node(430,20,150,60,'🖥️ Back-End',{fill:'rgba(139,92,246,0.12)',stroke:C.purple,sub:'Compute, Storage'})}

      ${flowArrow(505,80,505,120)}
      ${node(330,120,150,50,'💾 Storage',{fill:'rgba(16,185,129,0.1)',stroke:C.green,sub:'S3, EBS, EFS'})}
      ${node(500,120,130,50,'🗄️ Database',{fill:'rgba(255,153,0,0.08)',stroke:C.orange,sub:'RDS, DynamoDB'})}
      ${flowArrow(430,145,480,145,{color:C.orange})}

      ${node(20,200,560,55,'☁️  AWS Cloud Infrastructure — Regions → Availability Zones → Data Centers',{fill:'rgba(255,153,0,0.06)',stroke:'rgba(255,153,0,0.15)',rx:12})}
    `),
    links: [
      docLink('https://aws.amazon.com/architecture/', 'AWS Architecture Center')
    ]
  },

  'AWS Cloud History & Global Infrastructure': {
    svg: svgDiagram(620, 260, `
      <text x="310" y="20" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">AWS Global Infrastructure</text>

      ${node(200,40,220,50,'🌍 AWS Global Infrastructure',{fill:'rgba(255,153,0,0.12)',stroke:C.orange})}

      ${flowArrow(260,90,180,130)} ${flowArrow(310,90,310,130)} ${flowArrow(360,90,440,130)}

      ${node(90,130,160,45,'📍 Regions (33+)',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'Isolated geo areas'})}
      ${node(270,130,100,45,'🏢 AZs',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'3+ per Region'})}
      ${node(390,130,160,45,'📡 Edge (450+)',{fill:'rgba(16,185,129,0.1)',stroke:C.green,sub:'CDN caching'})}

      ${flowArrow(170,175,170,200)} ${flowArrow(320,175,320,200)} ${flowArrow(470,175,470,200)}

      ${node(90,200,160,40,'🏗️ Data Centers',{fill:C.dim,stroke:C.border,sub:'Physical servers'})}
      ${node(270,200,100,40,'🔌 Fiber Links',{fill:C.dim,stroke:C.border})}
      ${node(390,200,160,40,'⚡ CloudFront',{fill:C.dim,stroke:C.border,sub:'Global delivery'})}
    `),
    links: [
      docLink('https://aws.amazon.com/about-aws/global-infrastructure/', 'AWS Global Infrastructure')
    ]
  },

  // --- Module 2 ---

  'Amazon EC2 (Elastic Compute Cloud)': {
    svg: svgDiagram(600, 280, `
      <text x="300" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">EC2 Architecture</text>

      ${node(230,30,140,45,'👤 Users',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(300,75,300,100)}

      ${node(200,100,200,45,'🌐 Internet',{fill:'rgba(6,182,212,0.08)',stroke:C.cyan})}
      ${flowArrow(300,145,300,170)}

      ${node(160,170,280,50,'⚖️ Elastic Load Balancer',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'Distributes traffic across AZs'})}
      ${flowArrow(240,220,160,245)} ${flowArrow(300,220,300,245)} ${flowArrow(360,220,440,245)}

      ${node(70,245,160,50,'🖥️ EC2 Instance',{fill:'rgba(255,153,0,0.08)',stroke:C.orange,sub:'AZ-1'})}
      <circle cx="150" cy="248" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/></circle>

      ${node(250,245,100,50,'🖥️ EC2',{fill:'rgba(255,153,0,0.08)',stroke:C.orange,sub:'AZ-2'})}
      <circle cx="300" cy="248" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="2s" begin="0.5s" repeatCount="indefinite"/></circle>

      ${node(370,245,160,50,'🖥️ EC2 Instance',{fill:'rgba(255,153,0,0.08)',stroke:C.orange,sub:'AZ-3'})}
      <circle cx="450" cy="248" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="2s" begin="1s" repeatCount="indefinite"/></circle>

      ${node(430,30,150,45,'💾 EBS Volumes',{fill:'rgba(16,185,129,0.1)',stroke:C.green,sub:'Persistent storage'})}
      <line x1="430" y1="52" x2="400" y2="52" stroke="${C.green}" stroke-width="1" stroke-dasharray="4 3"/>
    `),
    links: [
      docLink('https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html', 'EC2 Documentation'),
      docLink('https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html', 'EC2 Getting Started')
    ]
  },

  'AWS Elastic Beanstalk': {
    svg: svgDiagram(580, 240, `
      <text x="290" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">Elastic Beanstalk Architecture</text>

      ${node(30,35,120,45,'📤 Your Code',{fill:'rgba(16,185,129,0.12)',stroke:C.green})}
      ${flowArrow(150,57,185,57)}

      ${node(185,35,170,45,'🌱 Elastic Beanstalk',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'Provisions automatically'})}

      ${flowArrow(270,80,140,120)} ${flowArrow(270,80,270,120)} ${flowArrow(270,80,400,120)}

      ${node(60,120,160,40,'⚖️ Load Balancer',{fill:'rgba(139,92,246,0.08)',stroke:C.purple})}
      ${node(240,120,120,40,'📈 Auto Scaling',{fill:'rgba(6,182,212,0.08)',stroke:C.cyan})}
      ${node(380,120,140,40,'📊 CloudWatch',{fill:'rgba(16,185,129,0.08)',stroke:C.green})}

      ${flowArrow(140,160,140,185)} ${flowArrow(300,160,300,185)} ${flowArrow(450,160,450,185)}

      ${node(60,185,160,40,'🖥️ EC2 Instances',{fill:'rgba(255,153,0,0.08)',stroke:C.orange})}
      ${node(240,185,120,40,'🔒 Sec Groups',{fill:C.dim,stroke:C.border})}
      ${node(380,185,140,40,'🗄️ RDS (optional)',{fill:C.dim,stroke:C.border})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html', 'Elastic Beanstalk Docs')
    ]
  },

  'Amazon EBS (Elastic Block Store)': {
    svg: svgDiagram(520, 220, `
      <text x="260" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">EBS Architecture</text>

      ${node(180,35,160,50,'🖥️ EC2 Instance',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(260,85,260,120)}

      ${node(160,120,200,50,'💾 EBS Volume',{fill:'rgba(139,92,246,0.12)',stroke:C.purple,sub:'Block-level storage'})}
      ${flowArrow(260,170,260,195)}

      ${node(180,195,160,40,'📸 Snapshot',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Stored on S3'})}

      ${node(20,80,120,40,'gp3 / gp2',{fill:C.dim,stroke:C.border,sub:'General SSD',fontSize:11})}
      ${node(20,130,120,40,'io2 / io1',{fill:C.dim,stroke:C.border,sub:'Provisioned SSD',fontSize:11})}
      ${node(380,80,120,40,'st1',{fill:C.dim,stroke:C.border,sub:'Throughput HDD',fontSize:11})}
      ${node(380,130,120,40,'sc1',{fill:C.dim,stroke:C.border,sub:'Cold HDD',fontSize:11})}

      <line x1="140" y1="100" x2="160" y2="140" stroke="${C.border}" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="140" y1="150" x2="160" y2="145" stroke="${C.border}" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="380" y1="100" x2="360" y2="140" stroke="${C.border}" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="380" y1="150" x2="360" y2="145" stroke="${C.border}" stroke-width="1" stroke-dasharray="4 3"/>
    `),
    links: [
      docLink('https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AmazonEBS.html', 'EBS Documentation')
    ]
  },

  'Amazon S3 & Storage Classes': {
    svg: svgDiagram(600, 280, `
      <text x="300" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">S3 Storage Architecture</text>

      ${node(220,30,160,45,'👤 Clients',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(300,75,300,105)}

      ${node(190,105,220,50,'🪣 Amazon S3 Bucket',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'Objects, Keys, Metadata'})}
      ${flowArrow(300,155,300,180)}

      <text x="300" y="178" fill="${C.orange}" font-size="11" font-weight="600" text-anchor="middle">Lifecycle Policy ⬇</text>

      ${node(30,195,120,40,'S3 Standard',{fill:'rgba(16,185,129,0.12)',stroke:C.green,fontSize:11})}
      ${flowArrow(150,215,170,215,{color:C.muted})}
      ${node(170,195,120,40,'Standard-IA',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,fontSize:11})}
      ${flowArrow(290,215,310,215,{color:C.muted})}
      ${node(310,195,120,40,'Glacier',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,fontSize:11})}
      ${flowArrow(430,215,450,215,{color:C.muted})}
      ${node(450,195,130,40,'Deep Archive',{fill:'rgba(236,72,153,0.08)',stroke:'#EC4899',fontSize:11})}

      <text x="90" y="250" fill="${C.green}" font-size="10" text-anchor="middle">Frequent access</text>
      <text x="230" y="250" fill="${C.cyan}" font-size="10" text-anchor="middle">Infrequent</text>
      <text x="370" y="250" fill="${C.purple}" font-size="10" text-anchor="middle">Minutes retrieval</text>
      <text x="515" y="250" fill="#EC4899" font-size="10" text-anchor="middle">12-hour retrieval</text>

      <text x="300" y="275" fill="${C.muted}" font-size="10" text-anchor="middle">All classes: 99.999999999% (11 nines) durability</text>
    `),
    links: [
      docLink('https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html', 'S3 Documentation'),
      docLink('https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html', 'S3 Storage Classes')
    ]
  },

  'AWS Lambda (Serverless Computing)': {
    svg: svgDiagram(580, 240, `
      <text x="290" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">Lambda Serverless Architecture</text>

      ${node(20,40,120,40,'📱 Client',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(140,60,170,60)}

      ${node(170,35,150,50,'🚪 API Gateway',{fill:'rgba(6,182,212,0.12)',stroke:C.cyan,sub:'REST / WebSocket'})}
      ${flowArrow(320,60,355,60)}

      ${node(355,30,180,60,'⚡ Lambda Function',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'Auto-scale, Pay per request'})}
      <circle cx="445" cy="35" r="5" fill="${C.orange}"><animate attributeName="r" values="3;6;3" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite"/></circle>

      ${flowArrow(445,90,350,130)} ${flowArrow(445,90,445,130)} ${flowArrow(445,90,540,130)}

      ${node(280,130,140,45,'🗄️ DynamoDB',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'NoSQL database'})}
      ${node(440,130,100,45,'🪣 S3',{fill:'rgba(16,185,129,0.1)',stroke:C.green,sub:'Storage'})}
      ${node(10,130,130,45,'📨 SNS / SQS',{fill:C.dim,stroke:C.border,sub:'Messaging'})}

      ${flowArrow(80,130,80,90,{color:C.cyan})}
      <text x="105" y="117" fill="${C.muted}" font-size="9">Event triggers</text>

      ${node(170,190,240,35,'🔒 IAM Roles + VPC Access',{fill:'rgba(255,153,0,0.05)',stroke:'rgba(255,153,0,0.15)',fontSize:11})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/lambda/latest/dg/welcome.html', 'Lambda Documentation')
    ]
  },

  'AWS Fargate (Serverless Containers)': {
    svg: svgDiagram(560, 230, `
      <text x="280" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">Fargate Serverless Containers</text>

      ${node(200,30,160,40,'👤 Users',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(280,70,280,95)}

      ${node(170,95,220,45,'⚖️ Load Balancer',{fill:'rgba(139,92,246,0.1)',stroke:C.purple})}
      ${flowArrow(210,140,140,165)} ${flowArrow(280,140,280,165)} ${flowArrow(350,140,420,165)}

      ${node(60,165,160,50,'🐳 Fargate Task 1',{fill:'rgba(255,153,0,0.1)',stroke:C.orange,sub:'vCPU + Memory'})}
      <circle cx="100" cy="170" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite"/></circle>

      ${node(240,165,100,50,'🐳 Task 2',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      <circle cx="260" cy="170" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" begin="0.6s" repeatCount="indefinite"/></circle>

      ${node(360,165,140,50,'🐳 Fargate Task 3',{fill:'rgba(255,153,0,0.1)',stroke:C.orange,sub:'Auto-scales'})}
      <circle cx="400" cy="170" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" begin="1.2s" repeatCount="indefinite"/></circle>

      <text x="280" y="228" fill="${C.muted}" font-size="10" text-anchor="middle">No EC2 instances to manage — serverless containers</text>
    `),
    links: [
      docLink('https://docs.aws.amazon.com/AmazonECS/latest/userguide/AWS_Fargate.html', 'Fargate Documentation'),
      docLink('https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html', 'ECS Documentation'),
      docLink('https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html', 'EKS Documentation')
    ]
  },

  'AWS Local Zones': {
    svg: svgDiagram(500, 180, `
      <text x="250" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">Local Zones — Low-Latency Extension</text>

      ${node(160,35,180,45,'🌐 AWS Region',{fill:'rgba(255,153,0,0.12)',stroke:C.orange,sub:'Full service catalog'})}
      ${flowArrow(250,80,250,105)}

      ${node(30,105,200,50,'📍 Local Zone',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Single-digit ms latency'})}
      ${node(260,105,210,50,'👤 End Users (Metro Area)',{fill:'rgba(16,185,129,0.1)',stroke:C.green,sub:'Gaming, Streaming, AR/VR'})}
      ${flowArrow(230,130,260,130)}
    `),
    links: []
  },

  // --- Module 3 ---

  'AWS Direct Connect': {
    svg: svgDiagram(580, 200, `
      <text x="290" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">Direct Connect Architecture</text>

      ${node(20,40,160,55,'🏢 On-Premises DC',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'Your data center'})}
      ${flowArrow(180,67,230,67)}

      ${node(230,40,160,55,'🔌 Direct Connect',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'Dedicated fiber link'})}
      <circle cx="310" cy="45" r="5" fill="${C.orange}"><animate attributeName="r" values="3;7;3" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/></circle>

      ${flowArrow(390,67,430,67)}
      ${node(430,40,130,55,'☁️ AWS VPC',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Private subnets'})}

      <text x="290" y="120" fill="${C.muted}" font-size="10" text-anchor="middle">🔒 Private connection — does NOT traverse the public internet</text>

      ${node(80,140,120,35,'Public VIF',{fill:C.dim,stroke:C.border,fontSize:11})}
      ${node(230,140,120,35,'Private VIF',{fill:C.dim,stroke:C.border,fontSize:11})}
      ${node(380,140,120,35,'Transit VIF',{fill:C.dim,stroke:C.border,fontSize:11})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html', 'Direct Connect Docs')
    ]
  },

  'Shared Responsibility Model': {
    svg: svgDiagram(560, 230, `
      <text x="280" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">AWS Shared Responsibility Model</text>

      <rect x="20" y="35" width="520" height="85" rx="10" fill="rgba(255,153,0,0.06)" stroke="rgba(255,153,0,0.2)" stroke-width="1.5"/>
      <text x="280" y="52" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">🟠 AWS Responsibility — Security OF the Cloud</text>
      <text x="280" y="72" fill="${C.muted}" font-size="10" text-anchor="middle">Physical Data Centers  •  Hardware  •  Networking  •  Hypervisor</text>
      <text x="280" y="88" fill="${C.muted}" font-size="10" text-anchor="middle">Host OS  •  Global Infrastructure  •  Managed Services</text>
      <text x="280" y="107" fill="${C.orange}" font-size="9" text-anchor="middle">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</text>

      <rect x="20" y="125" width="520" height="85" rx="10" fill="rgba(139,92,246,0.06)" stroke="rgba(139,92,246,0.2)" stroke-width="1.5"/>
      <text x="280" y="142" fill="${C.purple}" font-size="12" font-weight="700" text-anchor="middle">🟣 Customer Responsibility — Security IN the Cloud</text>
      <text x="280" y="162" fill="${C.muted}" font-size="10" text-anchor="middle">Guest OS patches  •  Application software  •  Firewall / Security Groups</text>
      <text x="280" y="178" fill="${C.muted}" font-size="10" text-anchor="middle">Data Encryption  •  IAM Management  •  Network Config  •  Compliance</text>

      <text x="280" y="225" fill="${C.muted}" font-size="10" text-anchor="middle">↑ More customer control (EC2)  ━━━━━━━━  Less customer control (Lambda) ↑</text>
    `),
    links: [
      docLink('https://aws.amazon.com/compliance/shared-responsibility-model/', 'Shared Responsibility Model')
    ]
  },

  'AWS Security & Compliance': {
    svg: svgDiagram(560, 200, `
      <text x="280" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">AWS Security Architecture</text>

      ${node(190,35,180,45,'🛡️ AWS Security',{fill:'rgba(255,153,0,0.12)',stroke:C.orange})}

      ${flowArrow(200,80,100,110)} ${flowArrow(280,80,280,110)} ${flowArrow(360,80,460,110)}

      ${node(20,110,160,45,'🔐 IAM',{fill:'rgba(139,92,246,0.08)',stroke:C.purple,sub:'Users, Roles, Policies'})}
      ${node(200,110,160,45,'🔒 Encryption',{fill:'rgba(6,182,212,0.08)',stroke:C.cyan,sub:'KMS, TLS, AES-256'})}
      ${node(380,110,160,45,'📋 Compliance',{fill:'rgba(16,185,129,0.08)',stroke:C.green,sub:'SOC, ISO, HIPAA'})}

      ${node(120,170,320,25,'🛡️ VPC, Security Groups, NACLs, WAF, Shield',{fill:'rgba(255,153,0,0.04)',stroke:'rgba(255,153,0,0.12)',fontSize:11})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html', 'IAM Documentation'),
      docLink('https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html', 'IAM Roles')
    ]
  },

  'Amazon ECS (Elastic Container Service)': {
    svg: svgDiagram(580, 250, `
      <text x="290" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">ECS Container Orchestration</text>

      ${node(200,30,180,40,'👤 Users / API',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(290,70,290,90)}

      ${node(170,90,240,45,'⚖️ Application Load Balancer',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'Distributes to services'})}
      ${flowArrow(290,135,290,155)}

      ${node(130,155,320,50,'📦 ECS Cluster',{fill:'rgba(255,153,0,0.08)',stroke:C.orange,sub:'Logical grouping of tasks'})}

      ${flowArrow(200,205,120,225)} ${flowArrow(290,205,290,225)} ${flowArrow(380,205,460,225)}

      ${node(40,225,160,40,'🐳 Task (Fargate)',{fill:'rgba(6,182,212,0.08)',stroke:C.cyan})}
      <circle cx="80" cy="228" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite"/></circle>

      ${node(220,225,140,40,'🐳 Task (EC2)',{fill:'rgba(255,153,0,0.06)',stroke:C.orange})}
      <circle cx="260" cy="228" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" begin="0.6s" repeatCount="indefinite"/></circle>

      ${node(380,225,160,40,'🐳 Task (Fargate)',{fill:'rgba(6,182,212,0.08)',stroke:C.cyan})}
      <circle cx="420" cy="228" r="4" fill="${C.green}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" begin="1.2s" repeatCount="indefinite"/></circle>
    `),
    links: [
      docLink('https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html', 'ECS Documentation')
    ]
  },

  'Amazon EKS (Elastic Kubernetes Service)': {
    svg: svgDiagram(580, 250, `
      <text x="290" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">EKS Managed Kubernetes</text>

      ${node(190,30,200,45,'☸️ EKS Control Plane',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'API Server, etcd, Scheduler'})}
      <text x="290" y="38" fill="${C.orange}" font-size="9">Managed by AWS across AZs</text>

      ${flowArrow(230,75,150,105)} ${flowArrow(290,75,290,105)} ${flowArrow(350,75,430,105)}

      ${node(60,105,180,45,'🖥️ Managed Node Group',{fill:'rgba(139,92,246,0.1)',stroke:C.purple,sub:'EC2 Worker Nodes'})}
      ${node(260,105,120,45,'🐳 Fargate',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Serverless pods'})}
      ${node(400,105,140,45,'🖥️ Self-Managed',{fill:C.dim,stroke:C.border,sub:'Custom nodes'})}

      ${flowArrow(150,150,150,175)} ${flowArrow(320,150,320,175)} ${flowArrow(470,150,470,175)}

      ${node(80,175,140,40,'Pod Pod Pod',{fill:'rgba(255,153,0,0.06)',stroke:C.orange,fontSize:11})}
      ${node(250,175,140,40,'Pod Pod',{fill:'rgba(255,153,0,0.06)',stroke:C.orange,fontSize:11})}
      ${node(410,175,120,40,'Pod Pod',{fill:'rgba(255,153,0,0.06)',stroke:C.orange,fontSize:11})}

      ${node(140,225,300,20,'kubectl  •  Helm  •  ArgoCD  •  AWS Console',{fill:'rgba(255,153,0,0.03)',stroke:'rgba(255,153,0,0.1)',fontSize:10})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html', 'EKS Documentation')
    ]
  },

  'AWS KMS (Key Management Service)': {
    svg: svgDiagram(560, 220, `
      <text x="280" y="18" fill="${C.orange}" font-size="13" font-weight="700" text-anchor="middle">KMS Envelope Encryption</text>

      ${node(30,35,140,45,'📱 Your Application',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
      ${flowArrow(170,57,205,57)}

      ${node(205,35,150,45,'🔑 AWS KMS',{fill:'rgba(255,153,0,0.15)',stroke:C.orange,sub:'FIPS 140-3 HSMs'})}
      <circle cx="280" cy="40" r="5" fill="${C.orange}"><animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite"/></circle>

      ${flowArrow(355,57,400,57)}
      ${node(400,35,140,45,'🔐 Data Key',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Encrypts your data'})}

      ${flowArrow(280,80,280,110)}
      <text x="280" y="105" fill="${C.muted}" font-size="10" text-anchor="middle">Master key never leaves KMS</text>

      ${node(30,120,150,40,'📊 CloudTrail',{fill:'rgba(16,185,129,0.08)',stroke:C.green,sub:'Audit every API call'})}
      ${node(210,120,140,40,'🔄 Auto Rotation',{fill:C.dim,stroke:C.border,sub:'Yearly rotation'})}
      ${node(380,120,160,40,'🌐 Multi-Region',{fill:C.dim,stroke:C.border,sub:'Replicated keys'})}

      ${node(80,175,400,30,'Encrypts: S3 • EBS • RDS • DynamoDB • SQS • Secrets Manager • EFS',{fill:'rgba(255,153,0,0.04)',stroke:'rgba(255,153,0,0.1)',fontSize:10})}
    `),
    links: [
      docLink('https://docs.aws.amazon.com/kms/latest/developerguide/overview.html', 'KMS Documentation')
    ]
  }
};

// ===== Real-World Scenario Diagrams =====
const scenarioDiagrams = {
  'iam': svgDiagram(500, 200, `
    <text x="250" y="18" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">IAM Access Control Architecture</text>
    ${node(180,30,140,40,'👥 Organization',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
    ${flowArrow(250,70,250,95)}
    ${node(170,95,160,45,'🔑 AWS IAM',{fill:'rgba(255,153,0,0.15)',stroke:C.orange})}
    ${flowArrow(170,140,80,160)} ${flowArrow(230,140,200,160)} ${flowArrow(290,140,330,160)} ${flowArrow(330,140,430,160)}
    ${node(20,160,120,30,'Groups',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(160,160,100,30,'Roles',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(280,160,110,30,'Policies',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(400,160,90,30,'MFA',{fill:C.dim,stroke:C.border,fontSize:11})}
  `),
  'ec2': svgDiagram(500, 180, `
    <text x="250" y="16" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">EC2 Streaming Architecture</text>
    ${node(180,28,140,35,'👤 Users',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
    ${flowArrow(250,63,250,80)}
    ${node(160,80,180,35,'⚖️ ELB + Auto Scaling',{fill:'rgba(139,92,246,0.08)',stroke:C.purple})}
    ${flowArrow(200,115,120,135)} ${flowArrow(250,115,250,135)} ${flowArrow(300,115,380,135)}
    ${node(50,135,140,35,'🖥️ c5 (Encode)',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(210,135,100,35,'🖥️ t3 (Web)',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(330,135,130,35,'🖥️ p3 (ML)',{fill:C.dim,stroke:C.border,fontSize:11})}
  `),
  'apigateway': svgDiagram(480, 160, `
    <text x="240" y="16" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">Serverless Mobile Backend</text>
    ${node(10,35,100,35,'📱 Mobile App',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
    ${flowArrow(110,52,140,52)}
    ${node(140,30,130,45,'🚪 API Gateway',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'REST APIs'})}
    ${flowArrow(270,52,305,52)}
    ${node(305,30,100,45,'⚡ Lambda',{fill:'rgba(255,153,0,0.12)',stroke:C.orange})}
    ${flowArrow(405,52,430,52)}
    ${node(420,35,60,35,'🗄️ DB',{fill:'rgba(139,92,246,0.08)',stroke:C.purple,fontSize:11})}
  `),
  'cloudfront': svgDiagram(500,170,`
    <text x="250" y="16" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">CloudFront CDN Architecture</text>
    ${node(170,28,160,35,'🌍 Global Users',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
    ${flowArrow(250,63,250,80)}
    ${node(130,80,240,40,'📡 CloudFront Edge (450+)',{fill:'rgba(6,182,212,0.1)',stroke:C.cyan,sub:'Cached content'})}
    ${flowArrow(200,120,120,140)} ${flowArrow(300,120,380,140)}
    ${node(50,140,140,30,'🪣 S3 (Static)',{fill:C.dim,stroke:C.border,fontSize:11})}
    ${node(320,140,140,30,'🖥️ EC2 (Dynamic)',{fill:C.dim,stroke:C.border,fontSize:11})}
  `),
  'vpc': svgDiagram(500,170,`
    <text x="250" y="16" fill="${C.orange}" font-size="12" font-weight="700" text-anchor="middle">VPC Peering Architecture</text>
    ${node(30,40,180,45,'🏢 App VPC (10.0.0.0/16)',{fill:'rgba(255,153,0,0.1)',stroke:C.orange})}
    ${flowArrow(210,62,290,62)}
    <text x="250" y="55" fill="${C.orange}" font-size="10" font-weight="600" text-anchor="middle">Peering</text>
    ${node(290,40,180,45,'📊 Analytics VPC (172.16.x)',{fill:'rgba(139,92,246,0.1)',stroke:C.purple})}
    <text x="250" y="110" fill="${C.muted}" font-size="10" text-anchor="middle">Private IP routing over AWS backbone — no internet traversal</text>
    ${node(80,125,100,30,'Route Tables',{fill:C.dim,stroke:C.border,fontSize:10})}
    ${node(320,125,120,30,'Security Groups',{fill:C.dim,stroke:C.border,fontSize:10})}
  `)
};

// ===== INJECTION LOGIC =====

function injectDiagrams() {
  // Inject into module topics
  document.querySelectorAll('.topic-item').forEach(item => {
    const h4El = item.querySelector('.topic-header h4');
    if (!h4El) return;
    // Get text content, stripping the icon span
    let headerText = '';
    h4El.childNodes.forEach(n => {
      if (n.nodeType === 3) headerText += n.textContent;
      else if (n.tagName !== 'SPAN') headerText += n.textContent;
    });
    headerText = headerText.trim();

    // Find matching diagram
    const matchKey = Object.keys(archDiagrams).find(k => headerText.includes(k));
    if (!matchKey) return;

    const diag = archDiagrams[matchKey];
    const body = item.querySelector('.topic-body-inner');
    if (!body || body.querySelector('.arch-diagram-wrapper')) return; // already injected

    const wrapper = document.createElement('div');
    wrapper.className = 'arch-diagram-wrapper';
    wrapper.innerHTML = `
      <h4 style="color:var(--aws-orange);margin:24px 0 12px;display:flex;align-items:center;gap:8px">
        🏗️ Interactive Architecture Diagram
      </h4>
      ${diag.svg}
      ${diag.links.length ? '<div class="aws-doc-links">' + diag.links.join('') + '</div>' : ''}
    `;
    body.appendChild(wrapper);
  });
}

// Inject scenario diagrams
function getScenarioDiagramSVG(id) {
  return scenarioDiagrams[id] || '';
}

// Run immediately — DOM is already ready since this script loads after app.js
injectDiagrams();

// Also inject when topics are toggled open (lazy injection for newly rendered content)
document.addEventListener('click', (e) => {
  if (e.target.closest('.topic-header') || e.target.closest('.module-card') || e.target.closest('.back-btn')) {
    setTimeout(injectDiagrams, 150);
  }
});

// And re-inject when modules are shown
const _origShowModule = typeof showModule === 'function' ? showModule : null;
if (_origShowModule) {
  showModule = function(id) {
    _origShowModule(id);
    setTimeout(injectDiagrams, 100);
  };
}
