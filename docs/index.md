---
hide:
  - navigation
  - toc
title: Home
---
<h1></h1>
<p align="center" style="margin-bottom: -90px;">
    <img src="assets/images/icons/KIR_Research_Computing_Hub_layered_logo.svg" alt="kir-oxford-logo" width="300" style="opacity: 0.9;"/>
</p>

<div class="landing-page">
  <div class="hero">
    <p class="description">
      Docs, tools, and technical resources for research computing at the Kennedy Institute of Rheumatology, University of Oxford
    </p>
    <div class="hero-nav">
      <a href="#hpc-support-documentation" class="hero-nav-btn">HPC Support Docs</a>
      <a href="#training-catalogue-technical-essays" class="hero-nav-btn">Training & Technical Essays</a>
    </div>
  </div>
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
        <p class="kp-title">Setup an account &amp; Login</p>
      </div>
    </div>
    <div class="kp-body">
      <ul class="kp-topics">
        <li>How to request a BMRC HPC account</li>
        <li>Access the cluster for the first time</li>
        <li>Set up your <code>ssh</code> clients</li>
      </ul>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
        <li><code>pixi</code> in favour of </code>conda</code></li>
      </ul>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
        <li>What is Slurm and Slurm variables</li>
        <li>Using GPUs via Slurm</li>
        <li>Slurm job arrays</li>
      </ul>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
        <li>Introduction to OnDemand and it's apps</li>
        <li>Interactive computing with <code>srun</code></li>
      </ul>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
        <li>Data transfer with CLI tools such as scp,rsync</li>
        <li>How to use FileZilla</li>
        <li>Data transfer with Globus</li>
      </ul>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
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
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
    </div>
  </a>

  <a href="./status" class="kp-card kp-ep9">
    <div class="kp-header">
      <div class="kp-num">09</div>
      <div class="kp-meta">
        <div class="kp-label">Service Status</div>
        <p class="kp-title">BMRC Cluster/Data service status</p>
      </div>
    </div>
    <div class="kp-body">
        <div class="kp-status-mini" id="kp-status-ep6">
          <span class="kp-status-dot kp-dot--loading"></span>
          <span class="kp-status-dot kp-dot--loading"></span>
          <span class="kp-status-dot kp-dot--loading"></span>
          <span class="kp-status-label">Checking services…</span>
        </div>
    </div>
    <div class="kp-footer">
      <div class="kp-footer-label"></div>
      <div class="kp-footer-val"></div>
    </div>
  </a>

</div>

!!! circle-info-2 ""


<div class="section-title" markdown>
## :material-school: Training Catalogue & Technical Essays
</div>

<div style="display: flex; flex-wrap: wrap; gap: 1rem;">
<a href="https://kir-rescomp.github.io/kir-training-home/" class="kp-card kp-training" style="max-width: 480px; text-decoration: none;">
  <div class="kp-header">
    <div class="kp-num">🎓</div>
    <div class="kp-meta">
      <div class="kp-label">KIR Research Computing</div>
      <p class="kp-title">Browse the Training Catalogue →</p>
    </div>
  </div>
  <div class="kp-body">
    <ul class="kp-topics">
      <li>The KIR Research Computing team runs hands-on training workshops covering HPC, 
          bioinformatics workflows, software packaging, and scientific computing. 
          All materials are freely available and self-paced.</li>
    </ul>
  </div>
  </a>

  <a href="https://kir-rescomp.github.io/kir-researchcomp-hub/technical_essays/" class="kp-card kp-techessays" style="max-width: 480px; text-decoration: none;">
  <div class="kp-header">
    <div class="kp-num">✒️</div>
    <div class="kp-meta">
      <div class="kp-label">KIR Research Computing</div>
      <p class="kp-title">Browse Technical Essays →</p>
    </div>
  </div>
  <div class="kp-body">
    <ul class="kp-topics">
      <li>Articles on HPC, bioinformatics, containers, and scientific 
          computing from the KIR research computing team.</li>
    </ul>
  </div>
  </a>

</div>

- - - 

<div class="section-title" markdown>
## :material-nintendo-game-boy: Interactive Learning
</div>

<div style="display: flex; flex-wrap: wrap; gap: 1rem;">
<a href="./cluster-quest/index.html" class="kp-card kp-training" style="max-width: 480px; text-decoration: none;">
  <div class="kp-header">
    <div class="kp-num">🧝</div>
    <div class="kp-meta">
      <div class="kp-label">KIR Research Computing</div>
      <p class="kp-title">Cluster Quest →</p>
    </div>
  </div>
  <div class="kp-body">
    <ul class="kp-topics">
      <li>Learn to use an HPC cluster the way you actually will, by doing it, in a safe sandbox where nothing can break. 
      Each level is a real researcher's task, played out in a simulated terminal.</li>
    </ul>
  </div>
  </a>
</div>


