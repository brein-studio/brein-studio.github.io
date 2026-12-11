---
layout: default
title: Download
nav_order: 2
---
# Download BRein Studio

Choose the package for your operating system and processor architecture. Java and JavaFX are included; Maven is not required.

**BRein Studio 3.3.5** — [Release notes](https://github.com/brein-studio/brein-studio/releases/tag/v3.3.5)
{: #release-status .release-status }

| Operating system | Architecture | Package | Download |
|:--|:--|:--|:--|
| macOS | Apple Silicon (ARM64) | DMG | [Download](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/BReinStudio-3.3.5-macOS-arm64.dmg){: .brein-download } |
| macOS | Intel x64 | DMG | [Download](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/BReinStudio-3.3.5-macOS-x64.dmg){: .brein-download } |
| Windows | x64 | Portable ZIP | [Download](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/BReinStudio-3.3.5-Windows-x64.zip){: .brein-download } |
| Linux | x64 (Debian / Ubuntu) | DEB | [Download](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/BReinStudio-3.3.5-Linux-x64.deb){: .brein-download } |
| Linux | x64 | TAR.GZ | [Download](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/BReinStudio-3.3.5-Linux-x64.tar.gz){: .brein-download } |

[SHA-256 checksums](https://github.com/brein-studio/brein-studio/releases/download/v3.3.5/SHA256SUMS.txt){: #brein-checksum } · [All releases and third-party notices](https://github.com/brein-studio/brein-studio/releases){: #brein-all-releases }

Links are updated automatically when a new stable release is available. If the GitHub API is unavailable, the links above retain the published 3.3.5 distribution.

## macOS

1. Download the DMG for your Mac (Apple Silicon or Intel).
2. Open the DMG and drag BRein Studio into the Applications folder.
3. Launch BRein Studio from Applications.

The macOS distribution is not notarized by Apple. If macOS blocks the first launch, verify the origin of the downloaded DMG and its SHA-256 checksum against the published checksums before proceeding.
{: .warning }

After verification, open Terminal and run the following command once for the installed application:

```bash
xattr -dr com.apple.quarantine /Applications/BReinStudio.app
```

You can then launch BRein Studio normally from Applications, or run:

```bash
open /Applications/BReinStudio.app
```

The first command removes the quarantine attribute from BRein Studio only; it does not disable Gatekeeper globally. Alternatively, use **System Settings → Privacy & Security → Open Anyway**, if offered by macOS.

No separate Java installation is required.

## Windows

Extract the ZIP archive to a local directory and launch `BReinStudio.exe`. Keep the extracted directory intact.

## Linux

For Debian or Ubuntu, install the downloaded `.deb` package using the system package manager. Alternatively, extract the `.tar.gz` archive and launch the application from the extracted directory.

The Windows and Linux packages have been built automatically; runtime validation on those platforms is not yet complete.
{: .info }

## License and documentation

Binary distributions are provided for non-commercial academic research and education under the [Academic Use License]({{ '/license.html' | relative_url }}). BRein Studio source code and example models are not distributed with the installers.

[User guide (PDF)]({{ '/User-Guide.pdf' | relative_url }}){: .btn }

<script defer src="{{ '/assets/js/brein-release.js' | relative_url }}"></script>
