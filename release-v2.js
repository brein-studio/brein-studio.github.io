/* Resolve only published releases of the new binary distribution. No token. */
(async () => {
  const status = document.getElementById('release-status');
  const repo = 'brein-studio/brein-studio';
  const base = `https://github.com/${repo}/releases`;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {headers:{Accept:'application/vnd.github+json'}});
    if (!response.ok) throw new Error('Release lookup failed');
    const release = await response.json();
    const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(release.tag_name || '');
    if (!m || release.draft || release.prerelease) throw new Error('No stable release');
    const [major,minor,patch] = m.slice(1).map(Number);
    if (major < 3 || (major === 3 && (minor < 3 || (minor === 3 && patch < 5)))) {
      status.textContent = 'New distribution not yet published'; return;
    }
    const version = m.slice(1).join('.');
    const prefix = `${base}/download/${release.tag_name}/`;
    const assets = new Map((release.assets || []).filter(a=>a.state==='uploaded' && a.size>0 && a.browser_download_url===prefix+a.name).map(a=>[a.name,a]));
    const rows = [...document.querySelectorAll('[data-platform]')];
    for (const link of rows) {
      const a = assets.get(`BReinStudio-${version}-${link.dataset.platform}`);
      if (a) { link.href=a.browser_download_url; link.textContent='Download ↓'; link.removeAttribute('aria-disabled'); const size=document.querySelector('[data-size="'+link.dataset.platform+'"]'); if(size) size.textContent=Math.round(a.size/1048576)+' MiB'; }
    }
    status.textContent = `Version ${version} · Latest stable release`; if(rows.every(r=>r.hasAttribute('href'))) status.parentElement.classList.add('ready');
    const notes=document.getElementById('release-link'); notes.href=`${base}/tag/${release.tag_name}`; notes.hidden=false;
    const check=assets.get('SHA256SUMS.txt'); if(check){const el=document.getElementById('checksum');el.href=check.browser_download_url;el.hidden=false;}
  } catch(e) { status.textContent='Release availability could not be verified'; const notes=document.getElementById('release-link');notes.href=`${base}/tag/v3.3.5`;notes.textContent='Check release 3.3.5 ↗';notes.hidden=false; }
})();
