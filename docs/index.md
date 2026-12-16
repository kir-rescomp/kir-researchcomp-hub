---
hide:
  - navigation
  - toc
title: Home
---
<div class="kir-hero kir-hero--band">
  <div class="kir-hero__text">
    <h1>Research Computing Hub</h1>
    <p>Documentation, training and tools for research computing at the Kennedy Institute of Rheumatology, University of Oxford.</p>
    <div class="kir-hero__actions">
      <a href="./getting-started/account/" class="kir-btn kir-btn--primary">Request a BMRC account</a>
      <a href="https://kir-rescomp.github.io/kir-training-home/" class="kir-btn">Training catalogue</a>
      <a href="./technical_essays/" class="kir-btn">Technical Essays</a>
    </div>
    <ul class="kir-hero__links">
      <li><a href="./software/available_modules/">Module catalogue</a></li>
      <li><a href="./batch-computing/working_with_scheduler/">Slurm script generator</a></li>
      <li><a href="./interactive-computing/openondemand/">OnDemand</a></li>
      <li><a href="./file-system/storage_quota/">Storage quotas</a></li>
    </ul>
  </div>
  <a href="./status/" class="kir-status" id="kir-hero-status" aria-label="BMRC service status">
    <span class="kir-status__head">Checking services…</span>
  </a>
</div>

<div class="section-title" markdown>
## :material-server-network: HPC (BMRC) Support Documentation
</div>

<div class="kp-episode-grid">

  <a href="./getting-started/account" class="kp-card kp-ep1">
    <div class="kp-header">
      <div class="kp-num">01</div>
      <div class="kp-meta">
        <div class="kp-label">Getting Started</div>
        <p class="kp-title">Set up an account &amp; log in</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>How to request a BMRC HPC account</li>
        <li>Access the cluster for the first time</li>
        <li>Set up your <code>ssh</code> clients</li>
      </ul>
    </div>
  </a>

  <a href="./file-system/" class="kp-card kp-ep2">
    <div class="kp-header">
      <div class="kp-num">02</div>
      <div class="kp-meta">
        <div class="kp-label">Filesystem Layout</div>
        <p class="kp-title">Overview of BMRC Filesystem</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>Where to store your raw data</li>
        <li>Where to do your work</li>
        <li>How to share data between the group or non-KIR BMRC groups</li>
      </ul>
    </div>
  </a>

  <a href="./software/software_manage_with_modules/" class="kp-card kp-ep3">
    <div class="kp-header">
      <div class="kp-num">03</div>
      <div class="kp-meta">
        <div class="kp-label">Software</div>
        <p class="kp-title">Managing Software on BMRC</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>Search and access software with modules</li>
        <li>Notes on specific software</li>
        <li>How to create your own Python virtual environment</li>
        <li><code>pixi</code> in favour of <code>conda</code></li>
      </ul>
    </div>
  </a>

  <a href="./batch-computing/working_with_scheduler/" class="kp-card kp-ep4">
    <div class="kp-header">
      <div class="kp-num">04</div>
      <div class="kp-meta">
        <div class="kp-label">Batch Computing</div>
        <p class="kp-title">Introduction to Batch Computing & Slurm</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>What is Slurm and Slurm variables</li>
        <li>How to check job efficiency</li>
        <li>Slurm job arrays</li>
        <li>Notes on Job Priority</li>
      </ul>
    </div>
  </a>

  <a href="./gpu-computing/using_gpus/" class="kp-card kp-ep5">
    <div class="kp-header">
      <div class="kp-num">05</div>
      <div class="kp-meta">
        <div class="kp-label">GPU Computing</div>
        <p class="kp-title">Introduction to GPU Computing (BMRC and external)</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>GPU partitions and QOS on BMRC</li>
        <li>Requesting GPUs via Slurm</li>
        <li>GH200 node and Isambard-AI</li>
      </ul>
    </div>
  </a>

  <a href="./interactive-computing/openondemand/" class="kp-card kp-ep6">
    <div class="kp-header">
      <div class="kp-num">06</div>
      <div class="kp-meta">
        <div class="kp-label">Interactive Computing</div>
        <p class="kp-title">Interactive HPC with OnDemand and <code>srun</code></p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>Introduction to OnDemand and its apps</li>
        <li>Interactive computing with <code>srun</code></li>
      </ul>
    </div>
  </a>

  <a href="./data-transfer/cli_transfer" class="kp-card kp-ep7">
    <div class="kp-header">
      <div class="kp-num">07</div>
      <div class="kp-meta">
        <div class="kp-label">Data Transfer</div>
        <p class="kp-title">How to transfer data to/from BMRC filesystem</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>Data transfer with CLI tools such as <code>scp</code> and <code>rsync</code></li>
        <li>How to use FileZilla</li>
        <li>Data transfer with Globus</li>
      </ul>
    </div>
  </a>

  <a href="./parallel-computing/scaling_limits/" class="kp-card kp-ep8">
    <div class="kp-header">
      <div class="kp-num">08</div>
      <div class="kp-meta">
        <div class="kp-label">Parallel Computing</div>
        <p class="kp-title">Parallel Speedup and Scaling</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>Scaling Limits</li>
      </ul>
    </div>
  </a>

</div>


<div class="section-title" markdown>
## :material-school: Training, Essays & Interactive Learning
</div>

<div class="kp-grid-3">
  <a href="https://kir-rescomp.github.io/kir-training-home/" class="kp-card kp-training">
    <div class="kp-header">
      <div class="kp-num">🎓</div>
      <div class="kp-meta">
        <div class="kp-label">Workshops</div>
        <p class="kp-title">Training Catalogue</p>
      </div>
    </div>
    <div class="kp-body">
      <p>Hands-on workshops covering HPC, bioinformatics workflows, software packaging, and scientific computing. All materials are freely available and self-paced.</p>
    </div>
  </a>
  <a href="./technical_essays/" class="kp-card kp-techessays">
    <div class="kp-header">
      <div class="kp-num">✒️</div>
      <div class="kp-meta">
        <div class="kp-label">Articles</div>
        <p class="kp-title">Technical Essays</p>
      </div>
    </div>
    <div class="kp-body">
      <p>Articles on HPC, bioinformatics, containers, and scientific computing from the KIR research computing team.</p>
    </div>
  </a>
  <a href="./cluster-quest/index.html" class="kp-card kp-training">
    <div class="kp-header">
      <div class="kp-num">🧝</div>
      <div class="kp-meta">
        <div class="kp-label">Simulated terminal</div>
        <p class="kp-title">Cluster Quest</p>
      </div>
    </div>
    <div class="kp-body">
      <p>Learn to use an HPC cluster in a safe sandbox where nothing can break. Each level is a real researcher's task.</p>
    </div>
  </a>
</div>
