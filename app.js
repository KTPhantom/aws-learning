// ============================================
// AWS Cloud Learning Site - Application Logic
// ============================================

// --- Module Content Data ---
const moduleData = {
  1: [
    {
      title: "History of Cloud Computing",
      icon: "📜",
      content: `
        <div class="timeline">
          <div class="timeline-item"><h5>1950–1960</h5><p>Time-sharing introduced — multiple users share access to data and CPU time, lowering maintenance costs of large computers.</p></div>
          <div class="timeline-item"><h5>1960–1970</h5><p>ARPANET (Advanced Research Projects Agency Network) introduced — the basis of the internet, enabling data access from any location.</p></div>
          <div class="timeline-item"><h5>1970–1980</h5><p>IBM introduced the Virtual Machine OS, enabling multiple virtual machines on a single physical node.</p></div>
          <div class="timeline-item"><h5>1980–1990</h5><p>Emergence of Internet Service Providers (ISPs) and Application Service Providers (ASPs), breaking the realm of desktops.</p></div>
          <div class="timeline-item"><h5>1990–2000</h5><p>Internet became prevalent. Virtualized connections grew. Grid computing gained popularity along with web services.</p></div>
          <div class="timeline-item"><h5>After 2000</h5><p>Tremendous cloud growth — IBM, Oracle, and Amazon lead the market with enterprise cloud solutions.</p></div>
        </div>`
    },
    {
      title: "What is Cloud Computing? (NIST Definition)",
      icon: "☁️",
      content: `
        <div class="callout"><p><strong>NIST Definition:</strong> "A model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications) that can be rapidly provisioned and released with minimal management effort or service provider interaction."</p></div>
        <p style="margin:16px 0">Cloud computing stores and processes data in remote data centers, accessible from any device over the internet.</p>
        <h4 style="margin:20px 0 12px;color:var(--aws-orange)">5 Essential Characteristics</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔄 On-Demand Self-Service</h5><p>Provision computing capabilities like server time and storage without human interaction with providers.</p></div>
          <div class="info-card"><h5>🌐 Broad Network Access</h5><p>Capabilities available over the network via standard mechanisms — accessible from laptops, phones, tablets.</p></div>
          <div class="info-card"><h5>🏊 Resource Pooling</h5><p>Provider resources are pooled using a multi-tenant model, dynamically assigned based on demand.</p></div>
          <div class="info-card"><h5>📈 Rapid Elasticity</h5><p>Capabilities can be elastically provisioned and released to scale rapidly. Resources appear unlimited.</p></div>
          <div class="info-card"><h5>📊 Measured Service</h5><p>Cloud systems automatically monitor, control, and report resource usage — transparency for provider and consumer.</p></div>
        </div>`
    },
    {
      title: "Advantages & Disadvantages of Cloud",
      icon: "⚖️",
      content: `
        <div class="info-grid">
          <div class="info-card" style="border-color:rgba(16,185,129,0.2)">
            <h5 style="color:var(--green)">✅ Advantages</h5>
            <ul><li>Lower computer costs</li><li>Improved performance</li><li>Reduced software cost</li><li>Instant software updates</li><li>Unlimited storage capacity</li><li>Increased data reliability</li><li>Universal document access</li><li>Device independence</li><li>Better agility</li></ul>
          </div>
          <div class="info-card" style="border-color:rgba(239,68,68,0.2)">
            <h5 style="color:var(--red)">❌ Disadvantages</h5>
            <ul><li>Requires constant internet</li><li>Doesn't work well with low-speed connections</li><li>Stored data can be lost</li><li>Stored data might not be secure</li></ul>
            <h5 style="color:var(--red);margin-top:12px">⚠️ Challenges</h5>
            <ul><li>Keeping up with security</li><li>Obtaining right expertise</li><li>Choosing the right vendor</li><li>Data interoperability</li><li>Budgeting difficulties</li></ul>
          </div>
        </div>`
    },
    {
      title: "Cloud Service Models (SaaS, PaaS, IaaS)",
      icon: "🧩",
      content: `
        <div class="info-grid">
          <div class="info-card"><h5>📧 SaaS — Software as a Service</h5><p>Access provider's applications running in the cloud via a web browser. No control over underlying infrastructure.</p>
            <div class="feature-pills"><span class="pill green">Cost-Effective</span><span class="pill green">No Installation</span><span class="pill green">Auto Updates</span><span class="pill green">Accessible Anywhere</span></div>
            <p style="margin-top:8px"><strong>Examples:</strong> Google Workspace, Microsoft 365, Salesforce</p></div>
          <div class="info-card"><h5>🛠️ PaaS — Platform as a Service</h5><p>Provides hardware, OS, database and middleware for developers to build custom applications. Manage apps, not infrastructure.</p>
            <div class="feature-pills"><span class="pill purple">Dev Tools</span><span class="pill purple">Full Lifecycle</span><span class="pill purple">Efficient</span><span class="pill purple">Cost-Effective</span></div>
            <p style="margin-top:8px"><strong>Examples:</strong> AWS Elastic Beanstalk, Google App Engine, Heroku</p></div>
          <div class="info-card"><h5>🖥️ IaaS — Infrastructure as a Service</h5><p>Provision processing, storage, networks. Deploy OS and applications. Full control over OS layer, not underlying cloud infra.</p>
            <div class="feature-pills"><span class="pill cyan">Full Control</span><span class="pill cyan">Website Hosting</span><span class="pill cyan">Security</span><span class="pill cyan">No Maintenance</span></div>
            <p style="margin-top:8px"><strong>Examples:</strong> AWS EC2, Microsoft Azure VMs, Google Compute Engine</p></div>
        </div>
        <h4 style="margin:24px 0 12px;color:var(--aws-orange)">Comparison Table</h4>
        <table class="comparison-table">
          <tr><th>Aspect</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
          <tr><td>Used by</td><td>Network architects</td><td>Developers</td><td>End users</td></tr>
          <tr><td>You manage</td><td>OS, Apps, Data</td><td>Apps & Data only</td><td>Nothing (just use it)</td></tr>
          <tr><td>Provider manages</td><td>Hardware, Networking</td><td>Hardware, OS, Runtime</td><td>Everything</td></tr>
          <tr><td>Technical knowledge</td><td>High</td><td>Medium</td><td>Low</td></tr>
          <tr><td>Example</td><td>AWS EC2, Azure VMs</td><td>Elastic Beanstalk</td><td>Gmail, Office 365</td></tr>
        </table>`
    },
    {
      title: "Cloud Deployment Models",
      icon: "🏗️",
      content: `
        <div class="info-grid">
          <div class="info-card"><h5>🌍 Public Cloud</h5><p>Open to all via the internet using pay-per-use. Managed by Cloud Service Provider (CSP).</p>
            <div class="feature-pills"><span class="pill green">Low Cost</span><span class="pill green">Scalable</span><span class="pill">Location Independent</span></div>
            <p style="margin-top:8px;font-size:0.85rem;color:var(--text-muted)"><strong>Cons:</strong> Less secure, performance depends on internet, less customizable.</p>
            <p style="margin-top:4px"><strong>Examples:</strong> AWS, Azure, Google Cloud</p></div>
          <div class="info-card"><h5>🔐 Private Cloud</h5><p>Also called internal/corporate cloud. Provides services to a private internal network. High security via firewalls.</p>
            <div class="feature-pills"><span class="pill purple">More Control</span><span class="pill purple">High Security</span><span class="pill purple">Better Performance</span></div>
            <p style="margin-top:8px;font-size:0.85rem;color:var(--text-muted)"><strong>Cons:</strong> High cost, limited area, limited scalability, needs skilled staff.</p>
            <p style="margin-top:4px"><strong>Examples:</strong> HP Data Centers, Microsoft Private Cloud</p></div>
          <div class="info-card"><h5>🔀 Hybrid Cloud</h5><p>Combination of public + private cloud. Non-critical activities on public cloud, critical on private.</p>
            <div class="feature-pills"><span class="pill cyan">Flexible</span><span class="pill cyan">Cost-Effective</span><span class="pill cyan">Secure</span><span class="pill cyan">Risk Management</span></div>
            <p style="margin-top:4px"><strong>Used in:</strong> Finance, Healthcare, Universities</p></div>
          <div class="info-card"><h5>👥 Community Cloud</h5><p>Infrastructure shared by a group of organizations with common concerns. Owned/managed by one or more community members.</p>
            <div class="feature-pills"><span class="pill pink">Shared Cost</span><span class="pill pink">Flexible</span><span class="pill pink">Shared Infra</span></div>
            <p style="margin-top:8px;font-size:0.85rem;color:var(--text-muted)"><strong>Cons:</strong> Fixed bandwidth shared, costlier than public, slow data adoption.</p></div>
        </div>`
    },
    {
      title: "Cloud Computing Architecture",
      icon: "🏛️",
      content: `
        <div class="diagram-box">
          <div class="flow">
            <div class="flow-item">👤 Front-End<br><small>Client devices, browsers, APIs</small></div>
            <div class="flow-arrow">⟷</div>
            <div class="flow-item">🌐 Network<br><small>Internet, CDN, Gateways</small></div>
            <div class="flow-arrow">⟷</div>
            <div class="flow-item">🖥️ Back-End<br><small>Servers, Storage, Databases</small></div>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-card"><h5>1. Front-End (Client-Side)</h5><p>Web browsers, mobile apps, APIs that users interact with. Example: AWS Management Console.</p></div>
          <div class="info-card"><h5>2. Back-End (Cloud-Side)</h5><p><strong>Compute:</strong> EC2, ECS, Kubernetes<br><strong>Storage:</strong> S3, EBS, RDS, DynamoDB<br><strong>Networking:</strong> VPC, Route 53<br><strong>Security:</strong> IAM, encryption</p></div>
          <div class="info-card"><h5>3. Cloud Resources</h5><p>Data centers (physical infrastructure), virtualization (hypervisors), middleware for application integration.</p></div>
          <div class="info-card"><h5>4. Networking & Storage</h5><p>CDNs (CloudFront), gateways, high-speed protocols. Storage types: Object (S3), Block (EBS), File (EFS).</p></div>
        </div>`
    },
    {
      title: "AWS Cloud History & Global Infrastructure",
      icon: "🌍",
      content: `
        <h4 style="color:var(--aws-orange);margin-bottom:12px">AWS History Timeline</h4>
        <div class="timeline">
          <div class="timeline-item"><h5>2004–2006: Launch</h5><p>AWS launched with S3 (object storage), EC2 (virtual servers), and SQS (messaging).</p></div>
          <div class="timeline-item"><h5>2007–2010: Growth</h5><p>Added Amazon RDS (databases) and CloudFront (CDN). Early enterprise adoption began.</p></div>
          <div class="timeline-item"><h5>2011–2014: Enterprise</h5><p>DynamoDB (NoSQL), Elastic Beanstalk (PaaS), Redshift (data warehousing).</p></div>
          <div class="timeline-item"><h5>2015–2018: Innovation</h5><p>AWS Lambda (serverless), SageMaker (ML), AWS IoT introduced.</p></div>
          <div class="timeline-item"><h5>2019–2023: Dominance</h5><p>AI/ML services (Rekognition, Lex), Hybrid cloud with AWS Outposts.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:24px 0 12px">Global Infrastructure Components</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 Regions</h5><p>Physical locations with multiple data centers. Each region is isolated for fault tolerance. Examples: <code>us-east-1</code> (N. Virginia), <code>ap-south-1</code> (Mumbai).</p></div>
          <div class="info-card"><h5>🏢 Availability Zones (AZs)</h5><p>Discrete data centers within a Region with independent power, cooling, networking. Typically 3+ AZs per Region, connected via low-latency fiber.</p></div>
          <div class="info-card"><h5>📡 Edge Locations</h5><p>450+ globally. Cache content close to users via CloudFront CDN. Support Global Accelerator and Route 53.</p></div>
          <div class="info-card"><h5>🏗️ Data Centers</h5><p>Physical facilities with servers, storage, networking. AWS data centers feature 24/7 surveillance, biometrics, multiple AZs per region, and renewable energy.</p></div>
        </div>`
    }
  ],
  2: [
    {
      title: "Amazon EC2 (Elastic Compute Cloud)",
      icon: "🖥️",
      content: `
        <div class="callout"><p><strong>Amazon EC2</strong> provides resizable virtual servers (instances) in the cloud. You choose the instance type, operating system, and configure networking and security. Instances can be launched, stopped, and terminated on demand — you pay only for what you use.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How EC2 Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>1️⃣ Choose an AMI</h5><p><strong>Amazon Machine Image</strong> — a pre-configured template containing the OS (Linux, Windows), application server, and applications. AWS provides many AMIs; you can also create custom ones.</p></div>
          <div class="info-card"><h5>2️⃣ Select Instance Type</h5><p>Instance types determine the CPU, memory, storage, and networking capacity. Choose from families like <code>t3.micro</code> (free tier), <code>c5.xlarge</code> (compute), or <code>p4d</code> (GPU).</p></div>
          <div class="info-card"><h5>3️⃣ Configure & Launch</h5><p>Set VPC, subnets, security groups, IAM roles, storage (EBS), and key pairs for SSH access. EC2 auto-assigns a public IP (optional) and private IP.</p></div>
          <div class="info-card"><h5>4️⃣ Connect & Manage</h5><p>SSH into Linux instances or RDP into Windows. Monitor via CloudWatch. Use Elastic IPs for static public addresses.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">EC2 Instance Families</h4>
        <table class="comparison-table">
          <tr><th>Family</th><th>Optimized For</th><th>Use Cases</th><th>Examples</th></tr>
          <tr><td><strong>General Purpose</strong></td><td>Balanced compute, memory, networking</td><td>Web servers, app servers, dev environments</td><td>t2, t3, m5, m6g</td></tr>
          <tr><td><strong>Compute Optimized</strong></td><td>High-performance processors</td><td>HPC, ML inference, batch processing, gaming</td><td>c5, c6g, c7g</td></tr>
          <tr><td><strong>Memory Optimized</strong></td><td>High memory-to-CPU ratio</td><td>In-memory databases, caching, real-time analytics</td><td>r5, r6g, x2idn</td></tr>
          <tr><td><strong>Accelerated Computing</strong></td><td>GPUs / FPGAs</td><td>ML training, deep learning, video processing</td><td>p3, p4, g4, g5</td></tr>
          <tr><td><strong>Storage Optimized</strong></td><td>High disk throughput & IOPS</td><td>Data warehousing, distributed file systems</td><td>i3, i4i, d2, d3</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">EC2 Pricing Models</h4>
        <table class="comparison-table">
          <tr><th>Model</th><th>Discount</th><th>Best For</th><th>Commitment</th></tr>
          <tr><td><strong>On-Demand</strong></td><td>None (full price)</td><td>Short-term, unpredictable workloads</td><td>None — pay per hour/second</td></tr>
          <tr><td><strong>Reserved Instances</strong></td><td>Up to 72%</td><td>Steady-state, predictable usage</td><td>1 or 3 year term</td></tr>
          <tr><td><strong>Spot Instances</strong></td><td>Up to 90%</td><td>Fault-tolerant, flexible workloads</td><td>None — can be interrupted</td></tr>
          <tr><td><strong>Savings Plans</strong></td><td>Up to 72%</td><td>Flexible across instance families</td><td>1 or 3 year $/hour commitment</td></tr>
          <tr><td><strong>Dedicated Hosts</strong></td><td>Varies</td><td>Regulatory / licensing requirements</td><td>Physical server reserved for you</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key EC2 Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📈 Auto Scaling</h5><p>Automatically adjust the number of EC2 instances based on demand. Define min, max, and desired capacity. Integrates with CloudWatch metrics for scaling triggers like CPU > 70%.</p></div>
          <div class="info-card"><h5>⚖️ Elastic Load Balancing (ELB)</h5><p>Distributes incoming traffic across multiple instances. Three types: <strong>Application LB</strong> (HTTP/S, Layer 7), <strong>Network LB</strong> (TCP, Layer 4, ultra-low latency), <strong>Gateway LB</strong> (third-party appliances).</p></div>
          <div class="info-card"><h5>🔒 Security Groups</h5><p>Virtual firewalls that control inbound and outbound traffic to instances. Rules are stateful — if you allow inbound traffic, responses are automatically allowed out.</p></div>
          <div class="info-card"><h5>🔑 Key Pairs</h5><p>Public/private key pairs for SSH authentication. AWS stores the public key; you download the private key (.pem file). Lost keys cannot be recovered — create new ones.</p></div>
        </div>`
    },
    {
      title: "AWS Elastic Beanstalk",
      icon: "🌱",
      content: `
        <div class="callout"><p><strong>Elastic Beanstalk</strong> is a fully managed PaaS that automatically handles capacity provisioning, load balancing, auto-scaling, health monitoring, and application deployment. You retain full control of the underlying AWS resources and can access them at any time.</p></div>
        <div class="feature-pills"><span class="pill green">Java</span><span class="pill green">Python</span><span class="pill green">.NET</span><span class="pill green">Node.js</span><span class="pill green">Ruby</span><span class="pill green">PHP</span><span class="pill green">Go</span><span class="pill green">Docker</span></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How It Works</h4>
        <div class="diagram-box">
          <div class="flow">
            <div class="flow-item">📤 Upload Code</div><div class="flow-arrow">→</div>
            <div class="flow-item">⚙️ EB Provisions Infra</div><div class="flow-arrow">→</div>
            <div class="flow-item">🚀 Deploy</div><div class="flow-arrow">→</div>
            <div class="flow-item">📊 Monitor & Scale</div>
          </div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Environment Tiers</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 Web Server Tier</h5><p>Handles HTTP/S requests via an Elastic Load Balancer (ELB). Runs web servers (Apache, Nginx, IIS). Auto-scales EC2 instances behind the load balancer based on incoming request volume.</p>
            <p style="margin-top:8px;font-size:0.85rem"><strong>Use cases:</strong> Web applications, REST APIs, static/dynamic content serving</p></div>
          <div class="info-card"><h5>⚙️ Worker Tier</h5><p>Processes background tasks pulled from an Amazon SQS queue. A daemon on each instance polls SQS and sends HTTP requests to the local application. No direct user-facing traffic.</p>
            <p style="margin-top:8px;font-size:0.85rem"><strong>Use cases:</strong> Email sending, image/video processing, report generation, data transformation</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">What Beanstalk Manages For You</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🖥️ EC2 Instances</h5><p>Provisions and configures EC2 instances with your chosen platform. Handles patching and updates to the platform runtime.</p></div>
          <div class="info-card"><h5>⚖️ Load Balancer</h5><p>Creates and configures an ELB to distribute traffic. Supports health checks to route traffic only to healthy instances.</p></div>
          <div class="info-card"><h5>📈 Auto Scaling Group</h5><p>Sets up auto-scaling rules tied to CloudWatch metrics. Automatically adds/removes instances based on CPU utilization, network I/O, or latency.</p></div>
          <div class="info-card"><h5>📊 Monitoring & Logs</h5><p>Integrated with CloudWatch for metrics, alarms, and log aggregation. Health dashboard shows environment status (Green/Yellow/Red).</p></div>
        </div>
        <div class="callout blue"><p>💡 <strong>Key benefit:</strong> Beanstalk is free to use — you only pay for the underlying AWS resources (EC2, ELB, S3, etc.) that it provisions.</p></div>`
    },
    {
      title: "AWS Local Zones",
      icon: "📍",
      content: `
        <div class="callout"><p><strong>AWS Local Zones</strong> are extensions of AWS Regions placed in large population centers, enabling single-digit millisecond latency for applications running in those metro areas. They provide a subset of AWS services locally while connecting back to the parent Region for full service access.</p></div>
        <div class="info-grid">
          <div class="info-card"><h5>📍 Proximity to Users</h5><p>Deployed in major metro areas (e.g., Los Angeles, Boston, Houston, Miami). End users connect to AWS infrastructure nearby rather than routing to a distant Region, reducing round-trip latency from 50–100ms down to &lt;10ms.</p></div>
          <div class="info-card"><h5>⚡ Ultra-Low Latency</h5><p>Critical for applications where even 10ms of additional latency impacts user experience — real-time gaming, live video streaming, AR/VR rendering, media content creation, and interactive applications.</p></div>
          <div class="info-card"><h5>🔗 Seamless Integration</h5><p>Local Zones are extensions of the parent AWS Region — same VPC, same APIs, same deployment tools. Resources in a Local Zone appear as another subnet in your VPC. IAM, CloudFormation, and CLI work identically.</p></div>
          <div class="info-card"><h5>📋 Data Residency</h5><p>Helps meet data sovereignty and compliance requirements by keeping data processed and stored within a specific metropolitan area. Useful for industries like healthcare, finance, and government.</p></div>
        </div>
        <div class="callout blue"><p><strong>Available services:</strong> EC2, EBS, ECS, EKS, Direct Connect, VPC, Elastic Load Balancing, Amazon FSx, ElastiCache</p></div>`
    },
    {
      title: "Amazon EBS (Elastic Block Store)",
      icon: "💾",
      content: `
        <div class="callout"><p><strong>Amazon EBS</strong> provides persistent, high-performance block-level storage volumes for EC2 instances. Volumes are automatically replicated within their Availability Zone to protect against hardware failure. Data persists independently from the life of an instance.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">EBS Volume Types</h4>
        <table class="comparison-table">
          <tr><th>Type</th><th>Technology</th><th>Max IOPS</th><th>Throughput</th><th>Use Case</th></tr>
          <tr><td><strong>gp3 / gp2</strong> (General Purpose SSD)</td><td>SSD</td><td>16,000</td><td>1,000 MB/s</td><td>Boot volumes, dev/test, low-latency interactive apps</td></tr>
          <tr><td><strong>io2 Block Express / io1</strong> (Provisioned IOPS SSD)</td><td>SSD</td><td>256,000</td><td>4,000 MB/s</td><td>Mission-critical databases (Oracle, SAP HANA, SQL Server)</td></tr>
          <tr><td><strong>st1</strong> (Throughput Optimized HDD)</td><td>HDD</td><td>500</td><td>500 MB/s</td><td>Big data, data warehouses, log processing, streaming</td></tr>
          <tr><td><strong>sc1</strong> (Cold HDD)</td><td>HDD</td><td>250</td><td>250 MB/s</td><td>Infrequently accessed large datasets, lowest cost</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📸 Snapshots</h5><p>Point-in-time backups stored in Amazon S3. <strong>Incremental</strong> — only changed blocks since the last snapshot are saved, reducing cost. Snapshots can be shared across accounts and copied to other Regions for disaster recovery.</p></div>
          <div class="info-card"><h5>🔐 Encryption</h5><p>AES-256 encryption using AWS KMS keys. Encryption is applied to data at rest, data in transit between EC2 and EBS, all snapshots, and all volumes created from encrypted snapshots. Enable at creation — cannot be changed after.</p></div>
          <div class="info-card"><h5>💰 Pricing</h5><p>Charged per GB-month of provisioned storage plus IOPS provisioned (for io1/io2). <strong>gp3</strong> allows independent IOPS and throughput provisioning at lower cost than gp2. Snapshots are billed per GB stored.</p></div>
          <div class="info-card"><h5>📏 Multi-Attach & Scalability</h5><p><strong>io2 volumes</strong> support Multi-Attach — attach a single volume to up to 16 Nitro-based instances simultaneously. Elastic Volumes lets you dynamically resize, change type, and adjust IOPS without downtime.</p></div>
        </div>
        <div class="callout blue"><p>💡 <strong>EBS vs Instance Store:</strong> EBS is persistent (survives stop/terminate), network-attached, and supports snapshots. Instance Store is ephemeral (lost on stop), physically attached to the host, but offers higher I/O for temporary data like caches.</p></div>`
    },
    {
      title: "Amazon S3 & Storage Classes",
      icon: "🪣",
      content: `
        <div class="callout"><p><strong>Amazon S3</strong> (Simple Storage Service) is an object storage service offering industry-leading scalability, availability (11 nines durability), security, and performance. Store and retrieve any amount of data from anywhere — web apps, data lakes, backups, ML training data, and static websites.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Core Concepts</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🪣 Buckets</h5><p>Top-level containers with globally unique names. Each bucket stores unlimited objects and lives in a specific Region. Configure bucket policies, CORS, access logging, and website hosting per bucket. Default limit: 100 buckets per account (expandable to 1,000).</p></div>
          <div class="info-card"><h5>📦 Objects</h5><p>Fundamental entities with: <strong>Key</strong> (full path), <strong>Value</strong> (data, up to 5TB), <strong>Version ID</strong>, <strong>Metadata</strong> (system + user-defined), <strong>Tags</strong> (key-value for lifecycle/billing), and <strong>ACL/Ownership</strong>. Use multipart upload for objects > 100MB.</p></div>
          <div class="info-card"><h5>🔄 Versioning</h5><p>Keeps all versions of an object (including deletes). When enabled, deleting adds a "delete marker" — previous versions are preserved. Essential for data protection and rollback. Once enabled, can only be suspended (not disabled).</p></div>
          <div class="info-card"><h5>🔒 Security</h5><p><strong>Bucket Policies</strong> (JSON, resource-based), <strong>IAM Policies</strong> (identity-based), <strong>ACLs</strong> (legacy per-object), <strong>S3 Block Public Access</strong> (account-wide override). Server-side encryption: SSE-S3 (default), SSE-KMS, SSE-C. Client-side encryption also supported.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Advanced Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔄 Lifecycle Policies</h5><p>Automatically transition objects between storage classes or delete them after a defined period. Example: Move to Standard-IA after 30 days → Glacier after 90 days → Delete after 365 days. Reduces cost without manual intervention.</p></div>
          <div class="info-card"><h5>🌐 Cross-Region Replication (CRR)</h5><p>Automatically replicate objects across AWS Regions for compliance, lower latency, and disaster recovery. Requires versioning enabled on both source and destination buckets. Same-Region Replication (SRR) also available.</p></div>
          <div class="info-card"><h5>🌍 Static Website Hosting</h5><p>Host static websites directly from S3. Configure an index document and error document. Use CloudFront in front for HTTPS support and global CDN distribution.</p></div>
          <div class="info-card"><h5>📊 S3 Analytics & Inventory</h5><p>S3 Storage Lens provides organization-wide visibility into storage usage and activity. S3 Inventory generates daily/weekly CSV reports of objects and metadata. S3 Analytics recommends optimal storage class transitions.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:24px 0 12px">S3 Storage Classes</h4>
        <table class="comparison-table">
          <tr><th>Class</th><th>Use Case</th><th>Retrieval</th><th>Availability</th><th>Min Storage</th></tr>
          <tr><td><strong>S3 Standard</strong></td><td>Frequently accessed data</td><td>Instant</td><td>99.99%</td><td>None</td></tr>
          <tr><td><strong>S3 Intelligent-Tiering</strong></td><td>Unknown/changing access patterns</td><td>Instant</td><td>99.9%</td><td>None</td></tr>
          <tr><td><strong>S3 Standard-IA</strong></td><td>Infrequent access, rapid retrieval needed</td><td>Instant</td><td>99.9%</td><td>30 days</td></tr>
          <tr><td><strong>S3 One Zone-IA</strong></td><td>Re-creatable infrequent data (1 AZ only)</td><td>Instant</td><td>99.5%</td><td>30 days</td></tr>
          <tr><td><strong>S3 Glacier Instant</strong></td><td>Long-lived archive with instant access</td><td>Milliseconds</td><td>99.9%</td><td>90 days</td></tr>
          <tr><td><strong>S3 Glacier Flexible</strong></td><td>Backup & disaster recovery</td><td>1–5 min to 12 hrs</td><td>99.99%</td><td>90 days</td></tr>
          <tr><td><strong>S3 Glacier Deep Archive</strong></td><td>Regulatory/long-term archival (cheapest)</td><td>Within 12 hours</td><td>99.99%</td><td>180 days</td></tr>
        </table>
        <div class="callout green"><p>💡 <strong>All S3 classes</strong> provide 99.999999999% (11 nines) durability — designed to sustain the loss of data in 2 facilities simultaneously.</p></div>`
    },
    {
      title: "AWS Lambda (Serverless Computing)",
      icon: "⚡",
      content: `
        <div class="callout"><p><strong>AWS Lambda</strong> lets you run code without provisioning or managing servers. Upload your code as a function, and Lambda executes it in response to events, automatically scaling from a few requests per day to thousands per second. You pay only for the compute time consumed — zero charge when code is not running.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How Lambda Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>1️⃣ Write Your Function</h5><p>Write code in Python, Node.js, Java, C#, Go, Ruby, or use a container image with a custom runtime. Each function has a handler method that Lambda calls when triggered.</p></div>
          <div class="info-card"><h5>2️⃣ Configure Triggers</h5><p>Connect event sources: S3 (file upload), API Gateway (HTTP request), DynamoDB Streams (data change), SQS (message), CloudWatch Events (scheduled), SNS (notification), or Kinesis (streaming data).</p></div>
          <div class="info-card"><h5>3️⃣ Lambda Executes</h5><p>Lambda creates an execution environment, loads your code, and runs the handler. It reuses "warm" containers for subsequent invocations (called "warm start") to reduce latency. Cold starts happen when new containers are spun up.</p></div>
          <div class="info-card"><h5>4️⃣ Auto-Scale & Pay</h5><p>Each event triggers an independent invocation. Lambda scales horizontally — running as many concurrent executions as needed (default: 1,000 concurrent, expandable). Billed per 1ms of execution time × memory allocated.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Lambda Limits & Configuration</h4>
        <table class="comparison-table">
          <tr><th>Parameter</th><th>Limit</th><th>Notes</th></tr>
          <tr><td><strong>Max execution time</strong></td><td>15 minutes</td><td>Use Step Functions for longer workflows</td></tr>
          <tr><td><strong>Memory</strong></td><td>128 MB – 10,240 MB</td><td>CPU scales proportionally with memory</td></tr>
          <tr><td><strong>Deployment package</strong></td><td>50 MB (zipped) / 250 MB (unzipped)</td><td>Use Lambda Layers for shared libraries</td></tr>
          <tr><td><strong>Concurrent executions</strong></td><td>1,000 (default, expandable)</td><td>Per Region; reserve capacity per function</td></tr>
          <tr><td><strong>Ephemeral storage (/tmp)</strong></td><td>512 MB – 10,240 MB</td><td>Temporary storage within the execution environment</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Common Lambda Patterns</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 Serverless APIs</h5><p>API Gateway → Lambda → DynamoDB. Build fully serverless REST or GraphQL APIs. Pay per request, no idle server costs. Scales automatically to any traffic volume.</p></div>
          <div class="info-card"><h5>📷 File Processing</h5><p>S3 event triggers Lambda when a file is uploaded. Generate thumbnails, transcode video, parse CSV data, run virus scans, or extract metadata — all without provisioning servers.</p></div>
          <div class="info-card"><h5>🔔 Real-Time Streaming</h5><p>Process Kinesis or DynamoDB streams in real time. Transform, filter, and route data to destinations like Elasticsearch, Redshift, or S3. Useful for IoT data, clickstream analytics, and log processing.</p></div>
          <div class="info-card"><h5>⏰ Scheduled Tasks</h5><p>Use CloudWatch Events (EventBridge) to trigger Lambda on a cron schedule. Run nightly ETL jobs, database cleanups, report generation, or infrastructure health checks.</p></div>
        </div>
        <div class="callout blue"><p>💡 <strong>Free tier:</strong> 1 million requests and 400,000 GB-seconds of compute time per month — enough for most small-to-medium applications to run entirely free.</p></div>`
    },
    {
      title: "AWS Fargate (Serverless Containers)",
      icon: "🐳",
      content: `
        <div class="callout"><p><strong>AWS Fargate</strong> is a serverless compute engine for containers that works with both Amazon ECS and Amazon EKS. You define your container requirements (CPU, memory), and Fargate provisions the right amount of compute — no EC2 instances to manage, patch, or scale.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How Fargate Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>1️⃣ Define Task</h5><p>Create a task definition specifying the container image (from ECR or Docker Hub), CPU/memory requirements, environment variables, logging configuration, and IAM task role.</p></div>
          <div class="info-card"><h5>2️⃣ Run on Fargate</h5><p>Set launch type to "Fargate" in your ECS service or EKS pod. Fargate provisions isolated compute resources and attaches an Elastic Network Interface (ENI) with a private IP to each task.</p></div>
          <div class="info-card"><h5>3️⃣ Scale Automatically</h5><p>ECS Service Auto Scaling adjusts the desired task count based on CloudWatch metrics (CPU, memory, request count). No cluster capacity planning needed.</p></div>
          <div class="info-card"><h5>4️⃣ Pay Per Task</h5><p>Billed based on the vCPU and memory resources that your containerized application requests, from the time the container image is pulled until the task terminates (per-second billing).</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:24px 0 12px">Fargate vs EC2 Launch Type vs Lambda</h4>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Fargate</th><th>EC2 Launch Type</th><th>Lambda</th></tr>
          <tr><td>Server Management</td><td>None (serverless)</td><td>You manage EC2 fleet</td><td>None (serverless)</td></tr>
          <tr><td>Best For</td><td>Long-running containers</td><td>Full OS/instance control</td><td>Short event-driven functions</td></tr>
          <tr><td>Scaling</td><td>Auto (per task)</td><td>Manual or Auto Scaling Group</td><td>Auto (per invocation)</td></tr>
          <tr><td>Max Runtime</td><td>Unlimited</td><td>Unlimited</td><td>15 minutes</td></tr>
          <tr><td>Pricing</td><td>Per vCPU + Memory/second</td><td>Per EC2 instance hour</td><td>Per request + ms duration</td></tr>
          <tr><td>GPU Support</td><td>No</td><td>Yes (p3, g4 instances)</td><td>No</td></tr>
        </table>
        <div class="callout green"><p>💡 <strong>When to use Fargate:</strong> Choose Fargate when you want container benefits (packaging, portability, microservices) without the overhead of managing infrastructure. Use EC2 launch type when you need GPU instances, specific instance types, or high-volume cost optimization.</p></div>`
    },
    {
      title: "Amazon ECS (Elastic Container Service)",
      icon: "📦",
      content: `
        <div class="callout"><p><strong>Amazon ECS</strong> is a fully managed container orchestration service that helps you deploy, manage, and scale containerized applications. It runs Docker containers across a managed cluster of EC2 instances or serverlessly with AWS Fargate.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">ECS Architecture Layers</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📋 Task Definition</h5><p>The blueprint for your app. Specifies which Docker images to use, CPU/memory requirements, networking mode, volumes, environment variables, logging driver, and IAM roles. Think of it as a docker-compose file for AWS.</p></div>
          <div class="info-card"><h5>🔄 Service</h5><p>A long-running configuration that maintains a desired number of task instances. Services integrate with Elastic Load Balancing (ELB) to distribute traffic and automatically replace unhealthy tasks. Supports rolling deployments and blue/green via CodeDeploy.</p></div>
          <div class="info-card"><h5>🖥️ Cluster</h5><p>A logical grouping of EC2 instances or Fargate capacity on which tasks and services run. Clusters can span multiple AZs for high availability. One account can have multiple clusters for different environments (dev, staging, prod).</p></div>
          <div class="info-card"><h5>📦 Container Agent</h5><p>A process running on each EC2 instance in the cluster that sends information about running tasks and resource utilization to ECS. Makes API calls on your behalf. Pre-installed on ECS-optimized AMIs.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Capacity Options</h4>
        <table class="comparison-table">
          <tr><th>Option</th><th>How It Works</th><th>You Manage</th><th>Best For</th></tr>
          <tr><td><strong>AWS Fargate</strong></td><td>Serverless — no instances to manage</td><td>Nothing (just task definitions)</td><td>Teams wanting zero infra overhead</td></tr>
          <tr><td><strong>EC2 Instances</strong></td><td>You register EC2 instances to the cluster</td><td>Instance type, count, AMI, patching</td><td>GPU workloads, cost control, custom config</td></tr>
          <tr><td><strong>ECS Managed Instances</strong></td><td>AWS provisions and manages EC2 for you</td><td>Minimal — AWS handles patching/scaling</td><td>Need EC2 features without full management</td></tr>
          <tr><td><strong>ECS Anywhere</strong></td><td>Register on-premises servers to ECS</td><td>On-prem hardware and networking</td><td>Hybrid cloud, data sovereignty</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🐳 ECR Integration</h5><p>Amazon Elastic Container Registry (ECR) is a fully managed Docker registry integrated with ECS. Push, store, and pull container images securely. Supports image scanning for vulnerabilities and lifecycle policies for image cleanup.</p></div>
          <div class="info-card"><h5>🔒 Task IAM Roles</h5><p>Assign unique IAM roles to each task, following the principle of least privilege. A web server task can access S3, while a worker task can access SQS — each with its own permissions, not node-level access.</p></div>
          <div class="info-card"><h5>📊 Service Auto Scaling</h5><p>Adjust the desired count of tasks based on CloudWatch metrics or Application Auto Scaling target tracking. Scale based on CPU, memory, ALB request count, or custom metrics from your application.</p></div>
          <div class="info-card"><h5>🌐 Service Discovery</h5><p>AWS Cloud Map integration provides DNS-based service discovery. Services register themselves and are discoverable by name (e.g., <code>backend.local</code>), enabling microservice-to-microservice communication without hardcoded IPs.</p></div>
        </div>`
    },
    {
      title: "Amazon EKS (Elastic Kubernetes Service)",
      icon: "☸️",
      content: `
        <div class="callout"><p><strong>Amazon EKS</strong> is a fully managed Kubernetes service that makes it easy to run Kubernetes on AWS without needing to install, operate, and maintain your own Kubernetes control plane. EKS is certified Kubernetes-conformant, so existing K8s tools and plugins work without modification.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How EKS Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>1️⃣ Create Cluster</h5><p>EKS provisions the Kubernetes <strong>control plane</strong> — API server, etcd (state store), scheduler, and controller manager — across multiple AZs for high availability. You never manage control plane nodes.</p></div>
          <div class="info-card"><h5>2️⃣ Add Worker Nodes</h5><p>Worker nodes are EC2 instances (or Fargate pods) that run your containers. Use <strong>Managed Node Groups</strong> (AWS handles provisioning, patching, updates) or <strong>Self-Managed</strong> nodes for full control.</p></div>
          <div class="info-card"><h5>3️⃣ Deploy Workloads</h5><p>Use standard Kubernetes tools: <code>kubectl</code>, Helm, ArgoCD, or CI/CD pipelines. Deploy Pods, Services, Deployments, StatefulSets, DaemonSets — all standard K8s resources.</p></div>
          <div class="info-card"><h5>4️⃣ Scale & Monitor</h5><p>Kubernetes Horizontal Pod Autoscaler (HPA) scales pods. Cluster Autoscaler or Karpenter scales nodes. Monitor with CloudWatch Container Insights, Prometheus, and Grafana.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">EKS Modes</h4>
        <table class="comparison-table">
          <tr><th>Mode</th><th>AWS Manages</th><th>You Manage</th><th>Best For</th></tr>
          <tr><td><strong>EKS Standard</strong></td><td>Control plane only</td><td>Worker nodes, scaling, patching</td><td>Teams with K8s expertise wanting control</td></tr>
          <tr><td><strong>EKS Auto Mode</strong></td><td>Control plane + data plane (nodes)</td><td>Just workload definitions</td><td>Teams wanting minimal ops overhead</td></tr>
          <tr><td><strong>EKS + Fargate</strong></td><td>Control plane + serverless pods</td><td>Pod definitions only</td><td>Per-pod serverless containers</td></tr>
          <tr><td><strong>EKS Anywhere</strong></td><td>Tooling and support</td><td>Everything (on-prem)</td><td>Hybrid/on-prem Kubernetes</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔒 IAM + RBAC</h5><p>EKS maps AWS IAM identities to Kubernetes RBAC. Use IAM roles for service accounts (IRSA) to give pods fine-grained permissions to AWS services — no need for access keys inside containers.</p></div>
          <div class="info-card"><h5>🌐 VPC Networking</h5><p>EKS uses the Amazon VPC CNI plugin — each pod gets a real VPC IP address. This enables direct connectivity between pods and other AWS services without NAT or overlays.</p></div>
          <div class="info-card"><h5>💾 Storage (CSI)</h5><p>EKS supports Container Storage Interface drivers for EBS (block), EFS (file), and FSx (high-performance file). Auto Mode creates default storage classes automatically.</p></div>
          <div class="info-card"><h5>📊 Observability</h5><p>CloudWatch Container Insights provides metrics and logs at the cluster, node, pod, and container level. Integrates with Prometheus, Grafana, AWS X-Ray, and OpenTelemetry.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">ECS vs EKS — When to Choose</h4>
        <table class="comparison-table">
          <tr><th>Aspect</th><th>Amazon ECS</th><th>Amazon EKS</th></tr>
          <tr><td>Orchestrator</td><td>AWS-native (proprietary)</td><td>Kubernetes (open source)</td></tr>
          <tr><td>Learning Curve</td><td>Lower — AWS-native concepts</td><td>Steeper — requires K8s knowledge</td></tr>
          <tr><td>Portability</td><td>AWS-specific</td><td>Multi-cloud, on-prem compatible</td></tr>
          <tr><td>Ecosystem</td><td>AWS integrations</td><td>Huge K8s ecosystem (Helm, Istio, Argo, etc.)</td></tr>
          <tr><td>Best For</td><td>AWS-focused teams, simpler setups</td><td>Multi-cloud strategy, complex microservices</td></tr>
        </table>`
    },
    {
      title: "AWS KMS (Key Management Service)",
      icon: "🔑",
      content: `
        <div class="callout"><p><strong>AWS KMS</strong> makes it easy to create, manage, and control cryptographic keys used to encrypt and digitally sign your data. KMS keys are protected by <strong>FIPS 140-3 Level 3 validated hardware security modules (HSMs)</strong> and never leave AWS KMS unencrypted.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Why Encryption Matters</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔐 Data at Rest</h5><p>Encrypts stored data — S3 objects, EBS volumes, RDS databases, DynamoDB tables, Redshift clusters, and more. Even if physical hardware is stolen, data is unreadable without the KMS key.</p></div>
          <div class="info-card"><h5>🌐 Data in Transit</h5><p>TLS/SSL certificates protect data moving between services. KMS can manage the master keys that protect TLS certificate signing. AWS Certificate Manager (ACM) integrates with KMS.</p></div>
          <div class="info-card"><h5>📋 Compliance</h5><p>Many regulations (HIPAA, PCI DSS, GDPR, SOC 2) require encryption of sensitive data. KMS provides the audit trail (via CloudTrail) to prove encryption key usage and access patterns.</p></div>
          <div class="info-card"><h5>🛡️ Zero Trust</h5><p>Even AWS administrators cannot access your KMS keys. Key policies control exactly which IAM identities can use, manage, or delegate access to each key. Separation of duties enforced.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">KMS Key Types</h4>
        <table class="comparison-table">
          <tr><th>Key Type</th><th>Created By</th><th>Managed By</th><th>Cost</th><th>Use Case</th></tr>
          <tr><td><strong>AWS Managed Keys</strong></td><td>AWS service (auto)</td><td>AWS (you can't rotate/delete)</td><td>Free</td><td>Default encryption for S3, EBS, RDS, etc.</td></tr>
          <tr><td><strong>Customer Managed Keys (CMK)</strong></td><td>You (via KMS console/API)</td><td>You (full control)</td><td>$1/month + API calls</td><td>Custom encryption with key policies, rotation, aliases</td></tr>
          <tr><td><strong>AWS Owned Keys</strong></td><td>AWS</td><td>AWS (shared across accounts)</td><td>Free</td><td>Some services use internally; you don't see them</td></tr>
          <tr><td><strong>Imported Key Material</strong></td><td>You (external HSM)</td><td>You</td><td>$1/month + API calls</td><td>Bring your own key (BYOK) for regulatory compliance</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How KMS Encryption Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔑 Envelope Encryption</h5><p>KMS uses <strong>envelope encryption</strong>: your data is encrypted with a Data Key, and the Data Key itself is encrypted with a KMS Key (master key). This means only the small Data Key needs to travel to KMS — your actual data never leaves your service.</p></div>
          <div class="info-card"><h5>🔄 Key Rotation</h5><p>AWS Managed Keys rotate automatically every year. Customer Managed Keys support automatic annual rotation (opt-in) or on-demand rotation. Old key material is preserved to decrypt data encrypted with previous versions.</p></div>
          <div class="info-card"><h5>📊 Auditing with CloudTrail</h5><p>Every KMS API call — <code>Encrypt</code>, <code>Decrypt</code>, <code>GenerateDataKey</code>, <code>CreateKey</code> — is logged in AWS CloudTrail. Provides a complete audit trail of who used which key, when, and from where.</p></div>
          <div class="info-card"><h5>🌐 Multi-Region Keys</h5><p>Replicate KMS keys to multiple AWS Regions for low-latency access and disaster recovery. Multi-Region keys share the same key ID and key material, enabling encrypted data to be decrypted in any Region.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">KMS Integration with AWS Services</h4>
        <div class="feature-pills">
          <span class="pill">S3</span><span class="pill">EBS</span><span class="pill">RDS</span><span class="pill">DynamoDB</span><span class="pill purple">Lambda</span><span class="pill purple">SQS</span><span class="pill purple">SNS</span><span class="pill purple">Secrets Manager</span><span class="pill cyan">Redshift</span><span class="pill cyan">CloudTrail</span><span class="pill cyan">EFS</span><span class="pill cyan">Kinesis</span>
        </div>
        <div class="callout blue"><p>💡 <strong>Exam tip:</strong> When a question mentions "encryption at rest" for any AWS service, KMS is almost always the answer. Remember: AWS Managed Keys = automatic, free, limited control. Customer Managed Keys = full control, key policies, rotation, costs $1/month.</p></div>`
    },
    {
      title: "Amazon RDS (Relational Database Service)",
      icon: "🗄️",
      content: `
        <div class="callout"><p><strong>Amazon RDS</strong> makes it easy to set up, operate, and scale a relational database in the cloud. It automates time-consuming administration tasks such as hardware provisioning, database setup, patching, and backups, freeing you to focus on your applications.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Supported Database Engines</h4>
        <div class="feature-pills">
          <span class="pill">MySQL</span><span class="pill">PostgreSQL</span><span class="pill">MariaDB</span>
          <span class="pill purple">Oracle</span><span class="pill purple">SQL Server</span><span class="pill cyan">Amazon Aurora</span>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔄 Automated Backups</h5><p>Automatic daily snapshots with point-in-time recovery (up to 35 days). Manual snapshots persist until you delete them. Backups stored in S3 at no extra storage cost for the provisioned DB size.</p></div>
          <div class="info-card"><h5>📈 Multi-AZ Deployment</h5><p>Synchronous standby replica in a different AZ. Automatic failover in ~60 seconds if the primary fails. <strong>For high availability, not read scaling</strong> — the standby is not accessible for reads.</p></div>
          <div class="info-card"><h5>📖 Read Replicas</h5><p>Asynchronous copies for read-heavy workloads. Up to 15 read replicas per instance. Can be in the same Region, cross-Region, or promoted to standalone databases. <strong>For read scaling, not HA.</strong></p></div>
          <div class="info-card"><h5>🔐 Security</h5><p>Encryption at rest (KMS) and in transit (SSL/TLS). Runs inside your VPC with security groups. IAM authentication supported for MySQL and PostgreSQL. Database audit logging available.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Amazon Aurora</h4>
        <div class="callout green"><p>🌟 <strong>Aurora</strong> is AWS's cloud-native relational DB, compatible with MySQL (5x faster) and PostgreSQL (3x faster). Auto-scales storage from 10GB to 128TB. 6-way replication across 3 AZs. Aurora Serverless automatically adjusts capacity based on load — perfect for unpredictable workloads.</p></div>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Standard RDS</th><th>Aurora</th></tr>
          <tr><td>Performance</td><td>Standard engine performance</td><td>Up to 5x MySQL / 3x PostgreSQL</td></tr>
          <tr><td>Storage</td><td>Provisioned (up to 64TB)</td><td>Auto-scales (10GB–128TB)</td></tr>
          <tr><td>Replication</td><td>Single standby (Multi-AZ)</td><td>6 copies across 3 AZs</td></tr>
          <tr><td>Read Replicas</td><td>Up to 5 (15 for Aurora)</td><td>Up to 15 with ms replication lag</td></tr>
          <tr><td>Serverless Option</td><td>No</td><td>Yes (Aurora Serverless v2)</td></tr>
        </table>`
    },
    {
      title: "Amazon DynamoDB (NoSQL Database)",
      icon: "⚡",
      content: `
        <div class="callout"><p><strong>Amazon DynamoDB</strong> is a fully managed, serverless NoSQL database that delivers single-digit millisecond performance at any scale. It handles more than 10 trillion requests per day and supports peaks of more than 20 million requests per second.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Core Concepts</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📋 Tables</h5><p>Data organized in tables. Each table requires a <strong>Primary Key</strong>: either a <strong>Partition Key</strong> (single attribute) or <strong>Partition Key + Sort Key</strong> (composite). No fixed schema — each item can have different attributes.</p></div>
          <div class="info-card"><h5>📦 Items & Attributes</h5><p>Items are rows (max 400KB). Attributes are columns. Supports strings, numbers, binary, booleans, lists, maps, and sets. Flexible schema — different items can have different attributes.</p></div>
          <div class="info-card"><h5>🔍 Queries & Scans</h5><p><strong>Query</strong>: Efficient lookup using primary key (or GSI). Returns items matching the partition key. <strong>Scan</strong>: Reads every item in the table — expensive and slow. Always prefer queries over scans.</p></div>
          <div class="info-card"><h5>📊 Indexes</h5><p><strong>GSI</strong> (Global Secondary Index): Query on any attribute. Has its own partition key. Up to 20 per table. <strong>LSI</strong> (Local Secondary Index): Same partition key, different sort key. Must be created at table creation. Up to 5 per table.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Capacity Modes</h4>
        <table class="comparison-table">
          <tr><th>Mode</th><th>How It Works</th><th>Best For</th><th>Pricing</th></tr>
          <tr><td><strong>On-Demand</strong></td><td>Auto-scales instantly to any traffic level</td><td>Unpredictable workloads, new tables</td><td>Pay per read/write request</td></tr>
          <tr><td><strong>Provisioned</strong></td><td>You set Read/Write Capacity Units (RCU/WCU)</td><td>Predictable, steady traffic</td><td>Cheaper at scale, auto-scaling optional</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Advanced Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 Global Tables</h5><p>Multi-Region, fully replicated tables for globally distributed applications. Active-active replication — read and write in any Region. Sub-second replication latency.</p></div>
          <div class="info-card"><h5>🔄 DynamoDB Streams</h5><p>Capture item-level changes (insert, update, delete) in real-time. Feed changes to Lambda functions for event-driven architectures, data replication, or analytics pipelines.</p></div>
          <div class="info-card"><h5>⚡ DAX (Accelerator)</h5><p>In-memory cache for DynamoDB. Reduces response times from ms to microseconds. Fully managed, highly available. API-compatible — no code changes needed.</p></div>
          <div class="info-card"><h5>💰 Free Tier</h5><p>25 GB storage, 25 RCU, 25 WCU — always free (not just 12 months). Enough to handle up to 200M requests/month.</p></div>
        </div>`
    },
    {
      title: "Amazon VPC (Virtual Private Cloud)",
      icon: "🏗️",
      content: `
        <div class="callout"><p><strong>Amazon VPC</strong> lets you provision a logically isolated virtual network in the AWS cloud. You have complete control over your virtual networking environment — IP address ranges, subnets, route tables, and network gateways.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">VPC Components</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 Subnets</h5><p><strong>Public subnets</strong> have a route to an Internet Gateway (IGW) — resources get public IPs. <strong>Private subnets</strong> have no direct internet route — use a NAT Gateway for outbound-only internet access. Best practice: put web servers in public, databases in private.</p></div>
          <div class="info-card"><h5>🚪 Internet Gateway (IGW)</h5><p>Enables internet access for your VPC. Horizontally scaled, redundant, and highly available. Attach one IGW per VPC. Public subnet route tables point 0.0.0.0/0 to the IGW.</p></div>
          <div class="info-card"><h5>🔄 NAT Gateway</h5><p>Allows private subnet instances to access the internet (for updates, API calls) while preventing inbound connections from the internet. Managed by AWS, scales automatically. Charged per hour + per GB processed.</p></div>
          <div class="info-card"><h5>🛣️ Route Tables</h5><p>Each subnet is associated with a route table that controls traffic routing. The main route table auto-applies to subnets without explicit association. Custom routes direct traffic to IGW, NAT, VPN, peering, or endpoints.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Security Layers</h4>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Security Groups</th><th>Network ACLs (NACLs)</th></tr>
          <tr><td>Operates at</td><td>Instance / ENI level</td><td>Subnet level</td></tr>
          <tr><td>State</td><td>Stateful (return traffic auto-allowed)</td><td>Stateless (must allow both directions)</td></tr>
          <tr><td>Rules</td><td>Allow rules only</td><td>Allow AND Deny rules</td></tr>
          <tr><td>Evaluation</td><td>All rules evaluated together</td><td>Rules evaluated in numbered order</td></tr>
          <tr><td>Default</td><td>Denies all inbound, allows all outbound</td><td>Allows all inbound and outbound</td></tr>
        </table>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Connectivity Options</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔗 VPC Peering</h5><p>Private connection between two VPCs using AWS backbone. Works across accounts and Regions. Non-transitive — if A peers with B and B with C, A cannot reach C through B.</p></div>
          <div class="info-card"><h5>🚇 VPC Endpoints</h5><p><strong>Gateway Endpoints</strong> (free): S3 and DynamoDB. <strong>Interface Endpoints</strong> (powered by PrivateLink): All other AWS services. Keeps traffic within the AWS network — no internet traversal.</p></div>
          <div class="info-card"><h5>🌐 Transit Gateway</h5><p>Central hub connecting multiple VPCs, VPN, and Direct Connect. Simplifies network architecture — instead of N×(N-1)/2 peering connections, everything connects through one hub.</p></div>
          <div class="info-card"><h5>📝 Flow Logs</h5><p>Capture IP traffic information for network interfaces in your VPC. Send to CloudWatch Logs or S3 for analysis. Useful for troubleshooting connectivity issues and security monitoring.</p></div>
        </div>`
    },
    {
      title: "Amazon CloudWatch (Monitoring)",
      icon: "📊",
      content: `
        <div class="callout"><p><strong>Amazon CloudWatch</strong> is a monitoring and observability service that collects metrics, logs, and events from AWS resources and applications. It provides a unified view of operational health and lets you set alarms, visualize data, and take automated actions.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Core Components</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📈 Metrics</h5><p>Numerical data points over time. AWS services publish metrics automatically: EC2 CPU utilization, RDS connections, S3 bucket size, Lambda duration. Custom metrics let you publish application-specific data (e.g., active users, order count).</p></div>
          <div class="info-card"><h5>🔔 Alarms</h5><p>Watch a single metric and trigger actions when thresholds are breached. States: <strong>OK</strong> → <strong>ALARM</strong> → <strong>INSUFFICIENT_DATA</strong>. Actions: SNS notification, Auto Scaling policy, EC2 action (stop/terminate/reboot).</p></div>
          <div class="info-card"><h5>📋 Logs</h5><p>Collect, monitor, and analyze log data from EC2, Lambda, CloudTrail, Route 53, and custom sources. <strong>Log Groups</strong> contain <strong>Log Streams</strong>. Set retention (1 day to indefinite). Use <strong>Logs Insights</strong> for SQL-like queries across logs.</p></div>
          <div class="info-card"><h5>📊 Dashboards</h5><p>Customizable visualization of metrics and alarms. Global — can include metrics from any Region. Auto-refresh intervals. Add text widgets, query results, and alarm status. Share with team members.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🎯 EventBridge (Events)</h5><p>Formerly CloudWatch Events. React to state changes in AWS resources. Schedule cron expressions. Route events to Lambda, SQS, SNS, Step Functions, and 20+ targets. Build event-driven architectures.</p></div>
          <div class="info-card"><h5>📐 Anomaly Detection</h5><p>ML-powered detection of unusual metric behavior. Creates a band of expected values. Flags when metrics fall outside the band. No ML expertise needed — enabled per metric.</p></div>
          <div class="info-card"><h5>🔍 Container Insights</h5><p>Collect, aggregate, and summarize metrics and logs from containerized applications (ECS, EKS, Kubernetes). See CPU, memory, disk, and network at the cluster, node, pod, and container level.</p></div>
          <div class="info-card"><h5>💰 Free Tier</h5><p>10 custom metrics, 10 alarms, 1M API requests, 5 GB log ingestion, 3 dashboards with up to 50 metrics each. Basic monitoring (5-min intervals) is free; detailed monitoring (1-min) costs extra.</p></div>
        </div>`
    },
    {
      title: "Amazon SNS & SQS (Messaging)",
      icon: "📬",
      content: `
        <div class="callout"><p><strong>SNS</strong> (Simple Notification Service) and <strong>SQS</strong> (Simple Queue Service) are the two core messaging services in AWS. SNS pushes messages to subscribers (pub/sub), while SQS queues messages for consumers to poll (decoupling).</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Amazon SNS (Pub/Sub)</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📢 Topics</h5><p>A communication channel. Publishers send messages to a topic. All subscribers receive the message (fan-out pattern). Supports <strong>Standard</strong> (best-effort ordering) and <strong>FIFO</strong> (strict ordering, deduplication) topics.</p></div>
          <div class="info-card"><h5>📱 Subscriber Types</h5><p>SQS queues, Lambda functions, HTTP/S endpoints, email, SMS, mobile push notifications. One message can fan out to millions of subscribers simultaneously.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Amazon SQS (Message Queue)</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📥 Queue Types</h5><p><strong>Standard Queue:</strong> Unlimited throughput, at-least-once delivery, best-effort ordering. <strong>FIFO Queue:</strong> Exactly-once processing, strict ordering, 300 msg/s (3,000 with batching). Choose based on your needs.</p></div>
          <div class="info-card"><h5>⏳ Key Settings</h5><p><strong>Visibility Timeout:</strong> How long a message is hidden after being read (default 30s). <strong>Retention Period:</strong> How long messages stay in queue (default 4 days, max 14 days). <strong>Dead Letter Queue (DLQ):</strong> Failed messages sent here after max retries.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">SNS vs SQS</h4>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Amazon SNS</th><th>Amazon SQS</th></tr>
          <tr><td>Pattern</td><td>Pub/Sub (push)</td><td>Queue (pull/poll)</td></tr>
          <tr><td>Delivery</td><td>Push to all subscribers</td><td>Consumer polls & processes</td></tr>
          <tr><td>Persistence</td><td>No persistence (fire & forget)</td><td>Messages retained up to 14 days</td></tr>
          <tr><td>Consumers</td><td>Multiple (fan-out)</td><td>One consumer per message</td></tr>
          <tr><td>Use Case</td><td>Notifications, alerts, fan-out</td><td>Decoupling, work queues, buffering</td></tr>
        </table>
        <div class="callout blue"><p>💡 <strong>Common pattern:</strong> SNS + SQS fan-out. SNS topic sends to multiple SQS queues. Each queue is processed independently by different services. Combines the benefits of both — broadcast delivery with reliable processing.</p></div>`
    },
    {
      title: "Amazon API Gateway",
      icon: "🚪",
      content: `
        <div class="callout"><p><strong>Amazon API Gateway</strong> is a fully managed service for creating, publishing, maintaining, and securing REST, HTTP, and WebSocket APIs at any scale. It handles traffic management, authorization, throttling, monitoring, and API versioning.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">API Types</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🌐 REST API</h5><p>Feature-rich: API keys, usage plans, request/response transformation, caching, WAF integration, resource policies. Supports edge-optimized (CloudFront), regional, and private endpoints. Higher cost but most features.</p></div>
          <div class="info-card"><h5>⚡ HTTP API</h5><p>Simplified, lower-cost REST alternative. Built for Lambda and HTTP backends. Up to 71% cheaper than REST APIs. Supports OIDC/OAuth 2.0 auth. Best for simple proxies and Lambda integrations.</p></div>
          <div class="info-card"><h5>🔌 WebSocket API</h5><p>Persistent two-way connections for real-time apps: chat, gaming, dashboards, streaming. Routes messages based on content. Integrates with Lambda, DynamoDB, and HTTP backends.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔐 Authorization</h5><p><strong>IAM</strong>, <strong>Lambda Authorizers</strong> (custom token validation), <strong>Cognito User Pools</strong> (JWT tokens). API keys for usage tracking (not security). Resource policies for cross-account access.</p></div>
          <div class="info-card"><h5>🚦 Throttling & Quotas</h5><p>Default: 10,000 requests/second, 5,000 burst. Configurable per stage, method, and API key. <strong>Usage Plans</strong> set rate limits and quotas per API key — monetize your APIs with tiered plans.</p></div>
          <div class="info-card"><h5>📊 Monitoring</h5><p>CloudWatch metrics: latency, 4XX/5XX errors, request count. Access logging to CloudWatch Logs. X-Ray tracing for end-to-end request visualization. Execution logging for debugging.</p></div>
          <div class="info-card"><h5>🏗️ Stages & Deployments</h5><p>Deploy to stages (dev, staging, prod). Stage variables for environment-specific configuration. Canary deployments for gradual rollout. SDK generation for JavaScript, iOS, Android, and Java.</p></div>
        </div>
        <div class="callout green"><p>💡 <strong>Serverless Stack:</strong> API Gateway + Lambda + DynamoDB = fully serverless, auto-scaling, pay-per-request API. Zero servers to manage. The most common serverless architecture pattern on AWS.</p></div>`
    }
  ],
  3: [
    {
      title: "AWS Direct Connect",
      icon: "🔌",
      content: `
        <div class="callout"><p><strong>AWS Direct Connect</strong> establishes a dedicated, private network connection from your on-premises data center to AWS, bypassing the public internet entirely. This provides more consistent network performance, lower latency, and greater bandwidth throughput compared to internet-based connections.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Virtual Interfaces (VIFs)</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📡 Public VIF</h5><p>Access AWS public services (S3, DynamoDB, SQS) over a dedicated connection instead of the internet. Traffic stays on the AWS backbone but reaches public endpoints. Useful for large data transfers to S3.</p></div>
          <div class="info-card"><h5>🔒 Private VIF</h5><p>Connect directly to resources inside your VPC using private IP addresses. Traffic never touches the public internet. Your on-prem servers can communicate with EC2, RDS, and other VPC resources as if they were on the same network.</p></div>
          <div class="info-card"><h5>🌐 Transit VIF</h5><p>Connect to one or more AWS Transit Gateways, which act as a central hub for connecting multiple VPCs and on-premises networks. Simplifies large-scale multi-VPC architectures across Regions.</p></div>
          <div class="info-card"><h5>🔗 Connection Types</h5>
            <ul><li><strong>Dedicated Connection</strong> — Physical ethernet port (1/10/100 Gbps), exclusive to you, provisioned at AWS Direct Connect locations</li><li><strong>Hosted Connection</strong> — Provisioned by an AWS Partner (50 Mbps – 10 Gbps), shared physical connection, faster to set up</li></ul></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Direct Connect vs VPN</h4>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Direct Connect</th><th>Site-to-Site VPN</th></tr>
          <tr><td>Connection</td><td>Dedicated fiber (private)</td><td>Over public internet (encrypted)</td></tr>
          <tr><td>Bandwidth</td><td>1–100 Gbps</td><td>Up to 4 Gbps (per tunnel)</td></tr>
          <tr><td>Latency</td><td>Consistent, low</td><td>Variable (internet dependent)</td></tr>
          <tr><td>Setup Time</td><td>Weeks to months</td><td>Minutes</td></tr>
          <tr><td>Cost</td><td>Higher (port + data transfer)</td><td>Lower (hourly VPN charges)</td></tr>
          <tr><td>Encryption</td><td>Not by default (add MACsec)</td><td>IPSec encrypted by default</td></tr>
        </table>
        <div class="callout blue"><p>💡 <strong>Best practice:</strong> Use Direct Connect as the primary connection for production workloads, with a Site-to-Site VPN as a backup failover path. This provides both performance and redundancy.</p></div>`
    },
    {
      title: "AWS Security & Compliance",
      icon: "🛡️",
      content: `
        <div class="callout"><p>Cloud security at AWS is the <strong>highest priority</strong>. AWS builds security into every layer of its infrastructure — physical, network, host, and application — and offers over 200 security, compliance, and governance services and features.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Security Layers</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🔑 Identity & Access (IAM)</h5><p>Control who can access what. Users, groups, roles, and policies. Enforce MFA, password policies, and least-privilege access. Use IAM Access Analyzer to identify overly permissive policies across your organization.</p></div>
          <div class="info-card"><h5>🔐 Encryption (KMS)</h5><p>Encrypt data at rest (S3, EBS, RDS via KMS) and in transit (TLS/SSL for all AWS API calls). AWS Certificate Manager provides free TLS certificates. Secrets Manager rotates database credentials automatically.</p></div>
          <div class="info-card"><h5>🌐 Network Security</h5><p><strong>VPC</strong> isolates your network. <strong>Security Groups</strong> (stateful firewall per instance), <strong>NACLs</strong> (stateless, subnet level), <strong>AWS WAF</strong> (web application firewall), <strong>AWS Shield</strong> (DDoS protection), <strong>AWS Firewall Manager</strong> (centralized management).</p></div>
          <div class="info-card"><h5>📊 Detection & Monitoring</h5><p><strong>CloudTrail</strong> logs every API call. <strong>GuardDuty</strong> uses ML for intelligent threat detection. <strong>AWS Config</strong> tracks resource configuration changes. <strong>Security Hub</strong> aggregates findings from all services into a single pane of glass.</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:24px 0 12px">Compliance Programs</h4>
        <div class="feature-pills">
          <span class="pill">SOC 1/2/3</span><span class="pill">FISMA</span><span class="pill">FedRAMP</span>
          <span class="pill">PCI DSS Level 1</span><span class="pill purple">ISO 27001</span><span class="pill purple">ISO 27017</span>
          <span class="pill purple">ISO 27018</span><span class="pill purple">ISO 9001</span><span class="pill cyan">HIPAA</span><span class="pill cyan">GDPR</span><span class="pill green">CSA STAR</span><span class="pill green">MTCS</span>
        </div>
        <div class="callout green"><p>💡 <strong>AWS Artifact</strong> provides on-demand access to AWS compliance reports (SOC, PCI, ISO) and agreements (BAA for HIPAA). Available directly from the AWS Console.</p></div>`
    },
    {
      title: "Shared Responsibility Model",
      icon: "🤝",
      content: `
        <div class="callout"><p>Security and compliance are <strong>shared</strong> between AWS and the customer. AWS manages the cloud infrastructure; customers manage what they put IN the cloud. Understanding which responsibilities belong to AWS vs. the customer is critical for both security and the exam.</p></div>
        <div class="responsibility-split">
          <div class="responsibility-col aws">
            <h4>🟠 AWS Responsibility — "Security OF the Cloud"</h4>
            <ul>
              <li>Physical data center security (24/7 surveillance, biometrics, guards)</li>
              <li>Hardware & networking infrastructure (servers, switches, routers)</li>
              <li>Hypervisor / virtualization layer</li>
              <li>Host operating system and patching</li>
              <li>Global infrastructure (Regions, AZs, Edge Locations)</li>
              <li>Managed service infrastructure (RDS engine, Lambda runtime)</li>
              <li>Environmental controls (power, cooling, fire suppression)</li>
            </ul>
          </div>
          <div class="responsibility-col customer">
            <h4>🟣 Customer Responsibility — "Security IN the Cloud"</h4>
            <ul>
              <li>Guest operating system patches and updates</li>
              <li>Application code, libraries, and configuration</li>
              <li>Security group and NACL rules</li>
              <li>Data encryption (choosing to enable KMS, configuring keys)</li>
              <li>IAM users, roles, policies, and MFA enforcement</li>
              <li>VPC configuration (subnets, routing, NAT)</li>
              <li>Data classification and compliance with regulations</li>
            </ul>
          </div>
        </div>
        <h4 style="color:var(--aws-orange);margin:24px 0 12px">How Responsibility Shifts by Service Model</h4>
        <table class="comparison-table">
          <tr><th>Layer</th><th>IaaS (EC2)</th><th>PaaS (Beanstalk / RDS)</th><th>SaaS (S3 / Lambda)</th></tr>
          <tr><td>Application</td><td>👤 Customer</td><td>👤 Customer</td><td>🟠 AWS (runtime)</td></tr>
          <tr><td>OS / Patching</td><td>👤 Customer</td><td>🟠 AWS</td><td>🟠 AWS</td></tr>
          <tr><td>Networking Config</td><td>👤 Customer</td><td>Shared</td><td>🟠 AWS</td></tr>
          <tr><td>Infrastructure</td><td>🟠 AWS</td><td>🟠 AWS</td><td>🟠 AWS</td></tr>
          <tr><td>Data & Encryption</td><td>👤 Customer</td><td>👤 Customer</td><td>👤 Customer</td></tr>
          <tr><td>IAM / Access</td><td>👤 Customer</td><td>👤 Customer</td><td>👤 Customer</td></tr>
        </table>
        <div class="callout blue"><p>💡 <strong>Key insight:</strong> No matter the service model, <strong>data classification and IAM are always the customer's responsibility</strong>. The more managed the service (IaaS → PaaS → SaaS), the more AWS manages — but you always own your data and who can access it.</p></div>`
    },
    {
      title: "AWS WAF (Web Application Firewall)",
      icon: "🛡️",
      content: `
        <div class="callout"><p><strong>AWS WAF</strong> protects web applications from common web exploits and bots that may affect availability, compromise security, or consume excessive resources. It gives you fine-grained control over HTTP/S requests reaching your application.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">How WAF Works</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📋 Web ACLs</h5><p>Web Access Control Lists contain rules that inspect incoming requests. Each rule can <strong>allow</strong>, <strong>block</strong>, or <strong>count</strong> requests. Rules are evaluated in priority order. Default action applies to non-matching requests.</p></div>
          <div class="info-card"><h5>🔍 Rule Types</h5><p><strong>Rate-based rules:</strong> Block IPs exceeding request thresholds. <strong>IP Set rules:</strong> Allow/block specific IPs. <strong>Regex rules:</strong> Match patterns in headers, URI, body. <strong>Managed Rule Groups:</strong> Pre-built rules by AWS and marketplace sellers.</p></div>
          <div class="info-card"><h5>🛡️ Managed Rules</h5><p>AWS Managed Rules provide protection against OWASP Top 10 threats: SQL injection, XSS, bad bots, known bad inputs. Updated automatically by AWS. One-click enable — no rule writing needed.</p></div>
          <div class="info-card"><h5>🔗 Integration</h5><p>Deploy on <strong>CloudFront</strong> (global edge), <strong>ALB</strong> (regional), <strong>API Gateway</strong>, or <strong>AppSync</strong>. Logs to CloudWatch, S3, or Kinesis Firehose. Use AWS Firewall Manager for centralized WAF management across accounts.</p></div>
        </div>
        <div class="callout green"><p>💡 <strong>Exam tip:</strong> WAF operates at <strong>Layer 7</strong> (HTTP). It cannot protect against Layer 3/4 attacks (volumetric DDoS) — that's what AWS Shield is for. Think: WAF = application-level, Shield = network-level.</p></div>`
    },
    {
      title: "AWS Shield (DDoS Protection)",
      icon: "🔰",
      content: `
        <div class="callout"><p><strong>AWS Shield</strong> is a managed DDoS (Distributed Denial of Service) protection service that safeguards applications running on AWS against the most common and frequently occurring infrastructure attacks.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Shield Tiers</h4>
        <table class="comparison-table">
          <tr><th>Feature</th><th>Shield Standard</th><th>Shield Advanced</th></tr>
          <tr><td>Cost</td><td>Free (automatic)</td><td>$3,000/month + usage</td></tr>
          <tr><td>Protection</td><td>Layer 3/4 (network/transport)</td><td>Layer 3/4/7 (+ application layer)</td></tr>
          <tr><td>Detection</td><td>Automatic inline mitigation</td><td>Enhanced detection + near real-time visibility</td></tr>
          <tr><td>Response Team</td><td>Not included</td><td>24/7 AWS Shield Response Team (SRT)</td></tr>
          <tr><td>Cost Protection</td><td>None</td><td>DDoS cost protection — AWS credits scaling charges</td></tr>
          <tr><td>WAF Integration</td><td>Not included</td><td>Free WAF for Shield-protected resources</td></tr>
          <tr><td>Health Checks</td><td>Basic</td><td>Route 53 health-based detection</td></tr>
        </table>
        <div class="callout blue"><p>💡 <strong>Key point:</strong> Shield Standard is automatically enabled for ALL AWS customers at no cost. It defends against most common DDoS attacks. Shield Advanced is for mission-critical applications needing dedicated response teams, financial protection, and advanced metrics.</p></div>`
    },
    {
      title: "Amazon GuardDuty (Threat Detection)",
      icon: "🔍",
      content: `
        <div class="callout"><p><strong>Amazon GuardDuty</strong> is an intelligent threat detection service that continuously monitors your AWS accounts, workloads, and data for malicious activity. It uses machine learning, anomaly detection, and integrated threat intelligence to identify threats.</p></div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Data Sources Analyzed</h4>
        <div class="info-grid">
          <div class="info-card"><h5>📋 CloudTrail Events</h5><p>Monitors API calls for suspicious activity: unusual console logins, API calls from anomalous IPs or regions, disabled security controls, unauthorized IAM policy changes.</p></div>
          <div class="info-card"><h5>🌐 VPC Flow Logs</h5><p>Analyzes network traffic patterns: unusual outbound connections, port scanning, communication with known C2 servers, data exfiltration attempts from EC2 instances.</p></div>
          <div class="info-card"><h5>📡 DNS Logs</h5><p>Examines DNS queries from EC2 instances: connections to crypto-mining domains, DNS tunneling for data exfiltration, communication with known malicious domains.</p></div>
          <div class="info-card"><h5>🔍 Additional Sources</h5><p><strong>S3 data events</strong> (suspicious access patterns), <strong>EKS audit logs</strong> (container threats), <strong>RDS login activity</strong> (anomalous DB access), <strong>Lambda network activity</strong> (malicious function behavior).</p></div>
        </div>
        <h4 style="color:var(--aws-orange);margin:20px 0 12px">Key Features</h4>
        <div class="info-grid">
          <div class="info-card"><h5>🤖 ML-Powered</h5><p>No rules to write or maintain. GuardDuty baselines normal behavior and flags deviations. Continuously learns from your account's unique patterns. Reduces false positives over time.</p></div>
          <div class="info-card"><h5>🔔 Findings & Alerts</h5><p>Findings categorized by severity (Low/Medium/High) and type (Recon, UnauthorizedAccess, Trojan, Policy). Each finding includes details, affected resources, and recommended remediation actions.</p></div>
          <div class="info-card"><h5>🔗 Integration</h5><p>Send findings to EventBridge → trigger Lambda for auto-remediation (e.g., isolate compromised EC2, rotate exposed keys). Export to Security Hub for centralized view. Aggregate across accounts with Organizations.</p></div>
          <div class="info-card"><h5>💰 Pricing</h5><p>30-day free trial. Pay only for the volume of data analyzed (CloudTrail events, Flow Logs, DNS queries). No infrastructure to deploy — enable with one click. Can be disabled anytime.</p></div>
        </div>`
    }
  ]
};

// --- Quiz Data ---
const quizData = [
  { q:"What does NIST define cloud computing as?", o:["A type of hardware","A model for on-demand network access to shared configurable resources","A programming language","A database system"], a:1, e:"NIST defines cloud computing as a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources." },
  { q:"Which is NOT an essential characteristic of cloud computing?", o:["On-demand self-service","Broad network access","Fixed pricing","Measured service"], a:2, e:"The 5 essential characteristics are: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service." },
  { q:"In which cloud service model does the user have no control over infrastructure?", o:["IaaS","PaaS","SaaS","All of the above"], a:2, e:"In SaaS, users access applications via browser. They cannot access or manage the cloud infrastructure that hosts the applications." },
  { q:"Which deployment model combines public and private clouds?", o:["Community Cloud","Public Cloud","Hybrid Cloud","Multi Cloud"], a:2, e:"Hybrid Cloud = Public Cloud + Private Cloud. Critical activities use private; non-critical use public cloud." },
  { q:"What year was AWS officially launched?", o:["2002","2004-2006","2010","2000"], a:1, e:"AWS officially launched between 2004-2006 with S3, EC2, and SQS as its core services." },
  { q:"How many Availability Zones does a typical AWS Region have?", o:["1","2","3 or more","Exactly 10"], a:2, e:"Typically each Region has 3 or more AZs (some may have up to 6), connected via low-latency private fiber links." },
  { q:"What are AWS Edge Locations primarily used for?", o:["Running EC2 instances","Caching content closer to users","Storing databases","Managing IAM"], a:1, e:"Edge Locations are used for caching static content via CloudFront CDN, reducing latency for end users." },
  { q:"Which EC2 instance family is best for machine learning training?", o:["General Purpose (t3)","Compute Optimized (c5)","Accelerated Computing (p3)","Storage Optimized (i3)"], a:2, e:"Accelerated Computing instances (P Series: p3, p4) have GPUs optimized for ML training and deep learning." },
  { q:"What does AWS Elastic Beanstalk automatically provision?", o:["Only EC2 instances","EC2, ELB, Auto Scaling, Security Groups","Only Lambda functions","Only S3 buckets"], a:1, e:"Elastic Beanstalk automatically creates EC2 instances, Elastic Load Balancer, Auto Scaling Group, Security Groups, and optionally RDS." },
  { q:"In which Elastic Beanstalk tier are background jobs processed?", o:["Web Server Tier","Worker Tier","Database Tier","Network Tier"], a:1, e:"The Worker Tier processes background jobs from an SQS queue — no direct user interaction." },
  { q:"What is the maximum object size in Amazon S3?", o:["1 GB","5 GB","5 TB","Unlimited"], a:2, e:"The maximum size of an individual S3 object is 5TB." },
  { q:"Which S3 storage class is cheapest for long-term archival?", o:["S3 Standard","S3 Glacier Flexible","S3 Glacier Deep Archive","S3 One Zone-IA"], a:2, e:"S3 Glacier Deep Archive provides the lowest cost for long-term archival with retrieval within 12 hours." },
  { q:"What encryption algorithm does EBS use?", o:["RSA-1024","AES-128","AES-256","SHA-512"], a:2, e:"EBS uses AES-256 algorithm for encryption, managed through AWS Key Management Service (KMS)." },
  { q:"EBS snapshots are stored on which service?", o:["EC2","DynamoDB","Amazon S3","EFS"], a:2, e:"EBS snapshots are stored on Amazon S3 and charged according to S3 storage rates. They are incremental." },
  { q:"What is a key feature of AWS Lambda?", o:["You manage servers","Runs code without provisioning servers","Requires EC2 instances","Only supports Python"], a:1, e:"AWS Lambda is serverless — you run code without provisioning or managing servers. It supports Python, Java, Node.js, and more." },
  { q:"What is the maximum execution time for an AWS Lambda function?", o:["1 minute","5 minutes","15 minutes","Unlimited"], a:2, e:"AWS Lambda functions have a maximum execution timeout of 15 minutes." },
  { q:"AWS Fargate is integrated with which services?", o:["Only EC2","ECS and EKS","Only Lambda","Only S3"], a:1, e:"AWS Fargate is tightly integrated with Amazon ECS (Elastic Container Service) and Amazon EKS (Elastic Kubernetes Service)." },
  { q:"What type of connection does AWS Direct Connect provide?", o:["Public internet VPN","Dedicated private network connection","Satellite connection","Wireless connection"], a:1, e:"AWS Direct Connect establishes a dedicated private network connection from on-premises to AWS, bypassing the public internet." },
  { q:"In the Shared Responsibility Model, who manages the physical data center?", o:["Customer","AWS","Both equally","Third-party vendor"], a:1, e:"AWS is responsible for 'Security OF the Cloud' — physical infrastructure, hardware, networking, and data center security." },
  { q:"Which is a customer responsibility in the Shared Responsibility Model?", o:["Physical data center security","Hypervisor management","IAM user access management","Global infrastructure"], a:2, e:"Customers are responsible for 'Security IN the Cloud' — IAM, data encryption, firewall config, guest OS management." }
];

// --- Render Module Content ---
function renderAccordions() {
  for (const [moduleNum, topics] of Object.entries(moduleData)) {
    const container = document.getElementById(`accordion${moduleNum}`);
    if (!container) continue;
    container.innerHTML = topics.map((topic, i) => `
      <div class="topic-item animate-on-scroll" data-index="${i}">
        <div class="topic-header" onclick="toggleTopic(this)">
          <h4><span class="topic-icon">${topic.icon}</span> ${topic.title}</h4>
          <span class="chevron">▼</span>
        </div>
        <div class="topic-body"><div class="topic-body-inner">${topic.content}</div></div>
      </div>
    `).join('');
  }
}

function toggleTopic(header) {
  const item = header.parentElement;
  const wasActive = item.classList.contains('active');
  // Close siblings
  item.parentElement.querySelectorAll('.topic-item.active').forEach(el => el.classList.remove('active'));
  if (!wasActive) item.classList.add('active');
}

// --- Module Navigation ---
function showModule(num) {
  document.getElementById('modules').style.display = 'none';
  document.getElementById(`module${num}`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Re-observe animations
  setTimeout(() => observeAnimations(), 100);
}

function hideModule() {
  document.querySelectorAll('.module-content').forEach(el => el.classList.remove('active'));
  document.getElementById('modules').style.display = '';
  document.getElementById('modules').scrollIntoView({ behavior: 'smooth' });
}

// --- Quiz Engine ---
let quizState = { current: 0, score: 0, answers: [], started: false };

function startQuiz() {
  quizState = { current: 0, score: 0, answers: new Array(quizData.length).fill(-1), started: true };
  document.getElementById('quizStart').style.display = 'none';
  document.getElementById('quizResults').style.display = 'none';
  const active = document.getElementById('quizActive');
  active.style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  const q = quizData[quizState.current];
  const i = quizState.current;
  const total = quizData.length;
  const pct = ((i) / total * 100).toFixed(0);
  const answered = quizState.answers[i] !== -1;

  document.getElementById('quizActive').innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
      <div class="quiz-progress-text">${i + 1} / ${total}</div>
    </div>
    <div class="quiz-card">
      <div class="quiz-question">
        <span class="q-number">Question ${i + 1}</span>
        ${q.q}
      </div>
      <div class="quiz-options">
        ${q.o.map((opt, oi) => {
          let cls = '';
          if (answered) {
            cls = 'disabled';
            if (oi === q.a) cls += ' correct';
            else if (oi === quizState.answers[i] && oi !== q.a) cls += ' wrong';
          } else if (quizState.answers[i] === oi) {
            cls = 'selected';
          }
          return `<div class="quiz-option ${cls}" onclick="selectAnswer(${oi})">
            <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
            <span>${opt}</span>
          </div>`;
        }).join('')}
      </div>
      <div class="quiz-explanation ${answered ? 'show' : ''}" id="quizExplanation">
        💡 ${q.e}
      </div>
      <div class="quiz-nav">
        <button class="btn btn-secondary" onclick="prevQuestion()" ${i === 0 ? 'disabled style="opacity:0.4"' : ''}>← Previous</button>
        ${i < total - 1
          ? `<button class="btn btn-primary" onclick="nextQuestion()" ${!answered ? 'disabled style="opacity:0.4"' : ''}>Next →</button>`
          : `<button class="btn btn-primary" onclick="showResults()" ${!answered ? 'disabled style="opacity:0.4"' : ''}>See Results</button>`
        }
      </div>
    </div>`;
}

function selectAnswer(oi) {
  if (quizState.answers[quizState.current] !== -1) return;
  quizState.answers[quizState.current] = oi;
  if (oi === quizData[quizState.current].a) quizState.score++;
  renderQuestion();
}

function nextQuestion() {
  if (quizState.current < quizData.length - 1) { quizState.current++; renderQuestion(); }
}
function prevQuestion() {
  if (quizState.current > 0) { quizState.current--; renderQuestion(); }
}

function showResults() {
  document.getElementById('quizActive').style.display = 'none';
  const results = document.getElementById('quizResults');
  results.style.display = 'block';
  const total = quizData.length;
  const pct = Math.round((quizState.score / total) * 100);
  let msg = pct >= 80 ? '🎉 Excellent!' : pct >= 60 ? '👍 Good Job!' : pct >= 40 ? '📚 Keep Studying!' : '💪 Don\'t Give Up!';

  results.innerHTML = `
    <div class="quiz-card quiz-results">
      <div class="score-circle" style="animation: glow 2s infinite">
        <div class="score-value">${pct}%</div>
        <div class="score-label">Score</div>
      </div>
      <h3>${msg}</h3>
      <p>You scored ${quizState.score} out of ${total} questions correctly.</p>
      <div class="score-details">
        <div class="score-detail"><div class="sd-value green">${quizState.score}</div><div class="sd-label">Correct</div></div>
        <div class="score-detail"><div class="sd-value red">${total - quizState.score}</div><div class="sd-label">Wrong</div></div>
      </div>
      <div class="btn-group" style="margin-top:28px">
        <button class="btn btn-primary" onclick="startQuiz()">Retake Quiz</button>
        <a href="#modules" class="btn btn-secondary" onclick="resetQuizView()">Review Modules</a>
      </div>
    </div>`;
}

function resetQuizView() {
  document.getElementById('quizStart').style.display = '';
  document.getElementById('quizActive').style.display = 'none';
  document.getElementById('quizResults').style.display = 'none';
}

// --- Real-World Scenarios Data ---
const scenarioData = [
  {
    id: 'iam', icon: '🏅', industry: 'Sports & Events', category: 'Security',
    title: 'Winter Olympics IAM Access Control',
    desc: 'A company hosting Winter Olympics digital infrastructure needs different access levels for IT admins, venue operations, broadcasters, analytics partners, and temporary volunteers.',
    services: ['IAM', 'Groups', 'Roles', 'Policies'],
    archNodes: ['Organization Users', 'AWS IAM', '├ IAM Groups', '├ IAM Roles', '└ IAM Policies'],
    steps: [
      { name: 'Create IAM Users', detail: 'Create individual users for employees and volunteers with unique credentials.' },
      { name: 'Assign IAM Groups', detail: 'IT Admins → Full AWS access | Venue Ops → Limited EC2 + monitoring | Broadcasters → Read-only S3 | Volunteers → Restricted dashboard' },
      { name: 'Define IAM Policies', detail: 'Least-privilege policies. Example: Allow s3:GetObject on OlympicsMediaBucket for broadcasters.' },
      { name: 'Configure IAM Roles', detail: 'Analytics partners assume an EC2 role with no SSH access for secure workload execution.' },
      { name: 'Temporary Access', detail: 'Volunteers receive credentials with 30-day expiration. Auto-revoked after the event.' }
    ],
    justification: [
      ['Role-based access', 'IAM Groups'],
      ['Temporary access', 'Expiring credentials'],
      ['Least privilege', 'IAM policies per group'],
      ['Secure automation', 'IAM roles (no long-term keys)']
    ],
    examTip: '⚠️ Never use the root account for daily operations. Always enforce MFA for privileged users.'
  },
  {
    id: 'ec2', icon: '🎬', industry: 'Media & Streaming', category: 'Compute',
    title: 'Video Streaming Platform on EC2',
    desc: 'A startup launches a video streaming platform needing scalable compute for video processing, application servers, and ML-powered recommendations with flexible pricing.',
    services: ['EC2', 'Auto Scaling', 'ELB', 'S3', 'Spot'],
    archNodes: ['Users', 'Internet', 'Load Balancer (ELB)', 'EC2 Auto Scaling Group', 'Application Servers', 'S3 Storage (Videos)'],
    steps: [
      { name: 'Choose Instance Types', detail: 'Video encoding → Compute Optimized (c5) | Web servers → General Purpose (t3) | ML recommendations → GPU Instances (p3)' },
      { name: 'Select Pricing Models', detail: 'On-Demand for unpredictable traffic | Reserved for steady base load | Spot Instances for batch video processing (up to 90% savings)' },
      { name: 'Enable Auto Scaling', detail: 'Automatically add/remove EC2 instances based on CPU utilization and incoming request count.' },
      { name: 'Load Balancing', detail: 'Application Load Balancer distributes traffic across instances for high availability.' }
    ],
    justification: [
      ['Scalability', 'EC2 Auto Scaling'],
      ['High availability', 'Multi-AZ + Load Balancer'],
      ['Cost optimization', 'Spot Instances for batch jobs'],
      ['ML workloads', 'GPU instances (p3/g5)']
    ],
    examTip: '💡 Mix pricing models: Reserved for baseline, On-Demand for spikes, Spot for fault-tolerant batch processing.'
  },
  {
    id: 'beanstalk', icon: '🚀', industry: 'Startups', category: 'Compute',
    title: 'Rapid Web App Deployment with Beanstalk',
    desc: 'A startup wants to launch a web application quickly without managing infrastructure — just deploy code and let AWS handle the rest.',
    services: ['Elastic Beanstalk', 'Elastic IP', 'EC2', 'ELB', 'Auto Scaling'],
    archNodes: ['Users', 'Internet', 'Elastic IP (Static)', 'Elastic Load Balancer', 'Elastic Beanstalk Environment', 'EC2 Instances'],
    steps: [
      { name: 'Upload Application Code', detail: 'Deploy via AWS Console, CLI, or IDE plugin. Supports Node.js, Python, Java, .NET, Docker, and more.' },
      { name: 'Beanstalk Provisions Everything', detail: 'Automatically creates EC2 instances, Load Balancer, Auto Scaling Group, Security Groups, and optionally RDS.' },
      { name: 'Assign Elastic IP', detail: 'Provides a static public IP address so users always reach the same endpoint, even after instance replacements.' },
      { name: 'Zero-Downtime Updates', detail: 'Rolling updates deploy new versions gradually without taking the application offline.' }
    ],
    justification: [
      ['Easy deployment', 'Elastic Beanstalk PaaS'],
      ['Static endpoint', 'Elastic IP'],
      ['Auto scaling', 'Built-in scaling policies'],
      ['Zero ops overhead', 'Managed infrastructure']
    ],
    examTip: '💡 Beanstalk is ideal when you want full control over your code but zero infrastructure management.'
  },
  {
    id: 'containers', icon: '🏦', industry: 'FinTech', category: 'Compute',
    title: 'Microservices with ECS / Fargate / EKS',
    desc: 'A fintech company deploys microservices using containers with minimal infrastructure management. Each service scales independently.',
    services: ['ECS', 'Fargate', 'EKS', 'API Gateway', 'ELB'],
    archNodes: ['Users', 'API Gateway', 'Load Balancer'],
    archBranch: ['ECS Cluster', 'Fargate Tasks', 'EKS (Kubernetes)'],
    steps: [
      { name: 'ECS for Orchestration', detail: 'Amazon ECS manages container lifecycle, placement, and scaling. Deep AWS integration.' },
      { name: 'Fargate for Serverless', detail: 'Run containers without managing servers. Pay only for vCPU + memory consumed per task.' },
      { name: 'EKS for Kubernetes', detail: 'Use when Kubernetes compatibility is required — portable across clouds and on-premises.' }
    ],
    justification: [
      ['Simple container workloads', 'Amazon ECS'],
      ['Serverless containers', 'AWS Fargate (no server management)'],
      ['Kubernetes ecosystem', 'Amazon EKS'],
      ['API routing', 'API Gateway + Load Balancer']
    ],
    examTip: '💡 Choose ECS for AWS-native simplicity, Fargate when you want zero server management, and EKS when Kubernetes portability matters.'
  },
  {
    id: 's3', icon: '📸', industry: 'Media & Entertainment', category: 'Storage',
    title: 'Media Storage with S3 Lifecycle Policies',
    desc: 'A media company stores millions of photos and videos. They need high durability, low cost for older content, and automatic archival of aging assets.',
    services: ['S3', 'S3 Glacier', 'Lifecycle Policies', 'Deep Archive'],
    archNodes: ['Users Upload Media', 'Amazon S3 Bucket', 'S3 Lifecycle Policy'],
    archBranch: ['S3 Standard', 'Standard-IA', 'Glacier', 'Deep Archive'],
    steps: [
      { name: '0–30 Days: S3 Standard', detail: 'Frequently accessed new uploads. High performance, instant retrieval, 99.99% availability.' },
      { name: '30–90 Days: Standard-IA', detail: 'Infrequent access tier. Same durability, lower cost. Ideal for content past its viral window.' },
      { name: '90+ Days: S3 Glacier', detail: 'Archive storage. Retrieval in minutes. Perfect for compliance and older content libraries.' },
      { name: '1+ Year: Deep Archive', detail: 'Cheapest storage at $0.00099/GB/month. Retrieval within 12 hours. Long-term retention.' }
    ],
    justification: [
      ['11-nines durability', 'S3 (99.999999999%)'],
      ['Cost reduction', 'Lifecycle rules auto-transition'],
      ['Archive storage', 'Glacier + Deep Archive'],
      ['Compliance', 'Long-term retention policies']
    ],
    examTip: '💡 S3 Lifecycle policies automate cost optimization — data moves to cheaper tiers automatically based on age.'
  },
  {
    id: 'storage', icon: '🏦', industry: 'Financial Services', category: 'Storage',
    title: 'Multi-Tier Storage: EBS + EFS + Glacier',
    desc: 'A financial company needs fast application storage, shared file systems across multiple servers, and long-term backup archival for regulatory compliance.',
    services: ['EBS', 'EFS', 'Glacier', 'EC2'],
    archNodes: ['EC2 Instances'],
    archBranch: ['EBS (Block Storage)', 'EFS (Shared Files)', 'Glacier (Archival)'],
    steps: [
      { name: 'EBS for Application Data', detail: 'Block storage attached to EC2. High IOPS for databases and transactions. Provisioned IOPS SSD (io2) for mission-critical workloads.' },
      { name: 'EFS for Shared Files', detail: 'Network file system accessible by multiple EC2 instances simultaneously. Auto-scales. Perfect for shared configs, reports, and logs.' },
      { name: 'Glacier for Backups', detail: 'Long-term archival at fraction of the cost. Meets regulatory data retention requirements (7+ years). Encrypted at rest.' }
    ],
    justification: [
      ['Fast disk I/O', 'EBS (block storage)'],
      ['Multi-instance sharing', 'EFS (NFS protocol)'],
      ['Cheap archival', 'Glacier (pennies per GB)'],
      ['Regulatory compliance', 'Encrypted, long-term retention']
    ],
    examTip: '💡 EBS = single-instance block storage, EFS = multi-instance shared files, Glacier = cheapest long-term archival.'
  },
  {
    id: 'apigateway', icon: '📱', industry: 'Mobile Apps', category: 'Serverless',
    title: 'Serverless Mobile Backend with API Gateway',
    desc: 'A company builds a serverless mobile backend with REST APIs, scalable compute, and a NoSQL database — all without managing any servers.',
    services: ['API Gateway', 'Lambda', 'DynamoDB'],
    archNodes: ['Mobile App', 'Amazon API Gateway', 'AWS Lambda Functions', 'Amazon DynamoDB'],
    steps: [
      { name: 'Create REST APIs', detail: 'API Gateway handles routing, throttling, caching, authentication, and API versioning. Supports REST and WebSocket APIs.' },
      { name: 'Trigger Lambda Functions', detail: 'Each API endpoint triggers a Lambda function. Pay per request, auto-scales to millions of concurrent executions.' },
      { name: 'Store Data in DynamoDB', detail: 'Fully managed NoSQL database with single-digit millisecond latency. Auto-scales capacity based on traffic.' }
    ],
    justification: [
      ['Serverless backend', 'Lambda (zero servers)'],
      ['API management', 'API Gateway (auth, throttling)'],
      ['Scalable database', 'DynamoDB (NoSQL, auto-scale)'],
      ['Cost efficiency', 'Pay only per request']
    ],
    examTip: '💡 This is the most common serverless architecture pattern. API Gateway + Lambda + DynamoDB = fully managed, infinitely scalable.'
  },
  {
    id: 'cloudfront', icon: '🎓', industry: 'Education', category: 'Networking',
    title: 'Global Video Delivery with CloudFront',
    desc: 'A global education platform streams videos to students worldwide. They need low latency, high availability, and reduced origin server load.',
    services: ['CloudFront', 'S3', 'EC2', 'Edge Locations'],
    archNodes: ['Students (Global Users)', 'Internet', 'CloudFront Edge Locations (450+)'],
    archBranch: ['S3 (Video Files)', 'EC2 (Dynamic Content)'],
    steps: [
      { name: 'Configure CloudFront Distribution', detail: 'Create a CDN distribution pointing to S3 (static videos) and EC2 (dynamic content like quizzes) as origins.' },
      { name: 'Edge Location Caching', detail: '450+ edge locations worldwide cache content. Students access the nearest edge, reducing latency from seconds to milliseconds.' },
      { name: 'Cache Policies', detail: 'Set TTLs for different content types. Videos cached for days, API responses cached for minutes.' }
    ],
    justification: [
      ['Low latency', 'Edge locations near users'],
      ['Global delivery', 'CloudFront CDN (450+ PoPs)'],
      ['Reduced server load', 'Edge caching reduces origin hits'],
      ['Cost savings', 'Less bandwidth from origin servers']
    ],
    examTip: '💡 CloudFront + S3 is the go-to pattern for serving static content globally with minimal latency.'
  },
  {
    id: 'vpc', icon: '🏢', industry: 'Enterprise', category: 'Networking',
    title: 'Secure VPC Peering for Cross-Team Communication',
    desc: 'A company runs application servers in one VPC and a data analytics platform in another. They need secure private communication without traversing the public internet.',
    services: ['VPC', 'VPC Peering', 'Route Tables', 'Security Groups'],
    archNodes: ['Application VPC (10.0.0.0/16)', '↕ VPC Peering Connection ↕', 'Analytics VPC (172.16.0.0/16)'],
    steps: [
      { name: 'Create Two VPCs', detail: 'Application VPC (10.0.0.0/16) with public/private subnets. Analytics VPC (172.16.0.0/16) with private subnets only.' },
      { name: 'Establish VPC Peering', detail: 'Create a peering connection between the two VPCs. No overlapping CIDR blocks allowed.' },
      { name: 'Update Route Tables', detail: 'Add routes: App VPC routes 172.16.0.0/16 → Peering Connection. Analytics VPC routes 10.0.0.0/16 → Peering Connection.' },
      { name: 'Configure Security Groups', detail: 'Allow specific ports/protocols between VPCs. Example: Analytics can access App DB on port 5432 only.' }
    ],
    justification: [
      ['Private communication', 'VPC Peering (no internet)'],
      ['Network security', 'Private IP routing only'],
      ['Low latency', 'AWS backbone network'],
      ['Fine-grained control', 'Security groups + NACLs']
    ],
    examTip: '💡 VPC Peering is 1:1. For connecting many VPCs, consider AWS Transit Gateway instead.'
  }
];

const scenarioCategories = ['All', 'Security', 'Compute', 'Storage', 'Serverless', 'Networking'];

function renderScenarios() {
  // Render filter tabs
  const filtersEl = document.getElementById('scenarioFilters');
  filtersEl.innerHTML = scenarioCategories.map((cat, i) =>
    `<button class="scenario-filter-btn ${i === 0 ? 'active' : ''}" onclick="filterScenarios('${cat}', this)">${cat}</button>`
  ).join('');

  renderScenarioCards(scenarioData);
}

function renderScenarioCards(data) {
  const grid = document.getElementById('scenarioGrid');
  grid.innerHTML = data.map((s, i) => `
    <div class="scenario-card animate-on-scroll" onclick="showScenarioDetail('${s.id}')" style="animation-delay:${i * 0.07}s">
      <div class="sc-header">
        <div class="sc-icon">${s.icon}</div>
        <div><div class="sc-industry">${s.industry}</div><div class="sc-title">${s.title}</div></div>
      </div>
      <div class="sc-desc">${s.desc}</div>
      <div class="sc-services">${s.services.map(sv => `<span class="sc-service">${sv}</span>`).join('')}</div>
      <div class="sc-cta">Explore Architecture →</div>
    </div>
  `).join('');
  setTimeout(() => observeAnimations(), 50);
}

function filterScenarios(category, btn) {
  document.querySelectorAll('.scenario-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = category === 'All' ? scenarioData : scenarioData.filter(s => s.category === category);
  renderScenarioCards(filtered);
}

function showScenarioDetail(id) {
  const s = scenarioData.find(x => x.id === id);
  if (!s) return;
  document.getElementById('scenarioGrid').style.display = 'none';
  document.getElementById('scenarioFilters').style.display = 'none';
  const detail = document.getElementById('scenarioDetail');
  detail.style.display = 'block';

  // Build architecture diagram
  let archHTML = '';
  if (s.archBranch) {
    const mainNodes = s.archNodes.map(n => `<div class="arch-node">${n}</div><div class="arch-arrow">↓</div>`).join('');
    const branchNodes = s.archBranch.map(n => `<div class="arch-node">${n}</div>`).join('');
    archHTML = mainNodes + `<div class="arch-branch">${branchNodes}</div>`;
  } else {
    archHTML = s.archNodes.map((n, i) =>
      `<div class="arch-node${i === Math.floor(s.archNodes.length/2) ? ' highlight-node' : ''}">${n}</div>${i < s.archNodes.length - 1 ? '<div class="arch-arrow">↓</div>' : ''}`
    ).join('');
  }

  detail.innerHTML = `
    <button class="sd-back" onclick="hideScenarioDetail()">← Back to Scenarios</button>
    <div class="sd-hero">
      <div class="sd-industry">${s.icon} ${s.industry}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div style="margin-top:14px">${s.services.map(sv => `<span class="pill">${sv}</span>`).join(' ')}</div>
    </div>

    <div class="sd-arch">
      <h4>🏗️ Architecture Diagram</h4>
      <div class="arch-flow">${archHTML}</div>
    </div>

    <div class="sd-section">
      <h4>⚙️ Implementation Steps</h4>
      <div class="topic-accordion">
        ${s.steps.map((step, i) => `
          <div class="topic-item" data-index="${i}">
            <div class="topic-header" onclick="toggleTopic(this)">
              <h4><span class="topic-icon">${i + 1}</span> ${step.name}</h4>
              <span class="chevron">▼</span>
            </div>
            <div class="topic-body"><div class="topic-body-inner"><p>${step.detail}</p></div></div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="sd-section">
      <h4>✅ Why This Architecture Works</h4>
      <table class="comparison-table">
        <tr><th>Requirement</th><th>AWS Solution</th></tr>
        ${s.justification.map(j => `<tr><td>${j[0]}</td><td><strong>${j[1]}</strong></td></tr>`).join('')}
      </table>
    </div>

    <div class="callout">
      <p><strong>📝 Exam Tip:</strong> ${s.examTip}</p>
    </div>
  `;
  window.scrollTo({ top: document.getElementById('realworld').offsetTop - 80, behavior: 'smooth' });
}

function hideScenarioDetail() {
  document.getElementById('scenarioDetail').style.display = 'none';
  document.getElementById('scenarioGrid').style.display = '';
  document.getElementById('scenarioFilters').style.display = '';
}

// --- Scroll Animations ---
function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// --- Navbar ---
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    const sections = ['home', 'modules', 'realworld', 'quiz'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.toggle('active', rect.top <= 100 && rect.bottom > 100);
    });
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  renderAccordions();
  renderScenarios();
  observeAnimations();
  initNavbar();
  initCardGlow();
});

// --- Interactive Card Glow (mouse tracking) ---
function initCardGlow() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.info-card').forEach(card => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width * 100).toFixed(0);
      const y = ((e.clientY - r.top) / r.height * 100).toFixed(0);
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
}
