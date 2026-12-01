/* Update only the download page, preserving working 3.3.5 fallback links. */
(async () => {
  const repo = 'brein-studio/brein-studio';
  const base = `https://github.com/${repo}/releases`;
  const fallbackVersion = '3.3.5';
  const suffixes = ['macOS-arm64.dmg', 'macOS-x64.dmg', 'Windows-x64.zip', 'Linux-x64.deb', 'Linux-x64.tar.gz'];
  const status = document.getElementById('release-status');
  if (!status) return;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: {Accept:'application/vnd.github+json'} });
    if (!response.ok) return;
    const release = await response.json();
    const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(release.tag_name || '');
    if (!m || release.draft || release.prerelease) return;
    const [major, minor, patch] = m.slice(1).map(Number);
    if (major < 3 || (major === 3 && (minor < 3 || (minor === 3 && patch < 5)))) return;
    const version = m.slice(1).join('.');
    const prefix = `${base}/download/${release.tag_name}/`;
    const assets = new Map((release.assets || []).filter(a => a.state === 'uploaded' && a.size > 0 && a.browser_download_url === prefix + a.name).map(a => [a.name, a]));
    // Update the table atomically: never mix packages from different releases.
    const links = suffixes.map(s => [...document.querySelectorAll('a[href]')].find(a => a.href === `${base}/download/v${fallbackVersion}/BReinStudio-${fallbackVersion}-${s}`));
    const packages = suffixes.map(s => assets.get(`BReinStudio-${version}-${s}`));
    const checksum = assets.get('SHA256SUMS.txt');
    if (links.some(a => !a) || packages.some(a => !a) || !checksum) return;
    const checkLink = document.getElementById('brein-checksum');
    if (!checkLink) return;
    links.forEach((a,i) => { a.href = packages[i].browser_download_url; a.title = `${(packages[i].size/1048576).toFixed(1)} MiB`; });
    checkLink.href = checksum.browser_download_url;
    const strong = document.createElement('strong'); strong.textContent = `BRein Studio ${version}`;
    const releaseLink = document.createElement('a'); releaseLink.href = `${base}/tag/${release.tag_name}`; releaseLink.textContent = 'Release notes';
    status.replaceChildren(strong, document.createTextNode(' — '), releaseLink);
  } catch (_) { /* Static, published links remain available offline or under rate limits. */ }
})();
