# MOSMO — Make IT Easy

<p align="center">
  <img src="assets/images/Logo_Mosmopen.png" alt="MOSMO logo" width="120" height="120">
</p>

```
                    ██
                   ████
              ██  ██▓▓██
             ████▓▓▓▓▓▓██
            ██▓▓▓▓▓▓▓▓██
             ██▓▓▓▓▓▓██          leaf
              ██▓▓▓▓██
                 ██
        ████████████████████
      ██░░░░░░░░░░░░░░░░░░██
    ██░░░░  ████████  ░░░░░░██
   ██░░░  ██        ██  ░░░░░██
  ██░░░ ██            ██ ░░░░░██
  ██░░ ██              ██ ░░░░██     fruit
  ██░░ ██              ██ ░░░░██
  ██░░░ ██            ██ ░░░░░██
   ██░░░  ██        ██  ░░░░░██
    ██░░░░  ████████  ░░░░░░██
      ██░░░░░░░░░░░░░░░░░░██
        ████████████████████
```

<p align="center">
  <strong>Open-source learning. Readable notes. YouTube Shorts. Zero paywalls.</strong>
</p>

<p align="center">
  <a href="https://developerx-coder.github.io/"><img src="https://img.shields.io/badge/live-site-e08920?style=flat-square" alt="Live site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPLv3-2d8a5e?style=flat-square" alt="License"></a>
  <a href="https://www.youtube.com/@mosmopen"><img src="https://img.shields.io/badge/YouTube-@mosmopen-ff0000?style=flat-square&logo=youtube&logoColor=white" alt="YouTube"></a>
  <a href="https://www.instagram.com/mosmopen/"><img src="https://img.shields.io/badge/Instagram-@mosmopen-E4405F?style=flat-square&logo=instagram&logoColor=white" alt="Instagram"></a>
  <a href="https://leetcode.com/u/sachin_rayal/"><img src="https://img.shields.io/badge/LeetCode-sachin__rayal-FFA116?style=flat-square&logo=leetcode&logoColor=black" alt="LeetCode"></a>
</p>

---

## Why this exists

Learning should not be locked behind subscriptions, scattered tabs, or “join my paid batch” walls.

**MOSMO** is open source so anyone can:

- **Read** clear problem write-ups and C++ solutions  
- **Watch** the matching YouTube Short beside the notes  
- **Fork** the site, fix a typo, or add their own problems  
- **Learn without restrictions** — free forever, on your own pace  

If a solution helps you, share it. If something is wrong, open a PR. That is the whole idea.

> **Make IT Easy** — not “make it exclusive.”

---

## What’s here

| Section | What you get |
|--------|----------------|
| **[LeetCode](https://developerx-coder.github.io/leetcode/)** | Problem text, examples, code, and embedded Short |
| **[Roadmaps](https://developerx-coder.github.io/roadmaps.html)** | Structured paths (growing) |
| **[About](https://developerx-coder.github.io/about.html)** | Links, story, optional UPI support |

**Stack:** plain HTML, CSS, and JS — no build step, deploys as a GitHub Pages site.

Features:

- Minimal light UI + **dark mode** (saved preference)  
- MOSMO branding (logo + YouTube-size banner)  
- Search & difficulty filters on the problem list  
- Copy-to-clipboard for solution code  
- Open-source data in `assets/data/problems.json`

---

## Quick start (local)

```bash
# clone
git clone https://github.com/DEVELOPERX-coder/DEVELOPERX-coder.github.io.git
cd DEVELOPERX-coder.github.io

# serve (any static server)
# Python
python -m http.server 8080

# or Node
npx serve .
```

Open `http://localhost:8080`.

---

## Add a problem

1. Copy an entry from `assets/data/problems.json` (or use `assets/data/problem-template.json`).  
2. Fill in `id`, `number`, `title`, `difficulty`, `tags`, `leetcodeUrl`, `youtubeId`, write-up, and `code.solution`.  
3. Optional: `instagramUrl` (defaults can point at [@mosmopen](https://www.instagram.com/mosmopen/)).  
4. Push — GitHub Pages updates the live site.

Problem URL shape:

```text
/leetcode/problem.html?id=your-problem-id
```

---

## Project layout

```text
├── index.html              # Home
├── about.html              # About + donate
├── roadmaps.html
├── leetcode/
│   ├── index.html          # Problem list
│   └── problem.html        # Notes + video viewer
├── assets/
│   ├── css/styles.css
│   ├── js/                 # app, list, problem pages
│   ├── data/problems.json  # All solutions live here
│   └── images/             # Logo, banner, UPI QR
├── scripts/build_problems.py
└── LICENSE                 # GPLv3
```

---

## Links

| | |
|--|--|
| **Site** | [developerx-coder.github.io](https://developerx-coder.github.io/) |
| **YouTube** | [@mosmopen](https://www.youtube.com/@mosmopen) |
| **Instagram** | [@mosmopen](https://www.instagram.com/mosmopen/) |
| **LeetCode** | [sachin_rayal](https://leetcode.com/u/sachin_rayal/) |
| **Support** | [About → Donate](https://developerx-coder.github.io/about.html#donate) (UPI) |

---

## Contributing

Issues and pull requests are welcome — especially:

- Clearer explanations  
- Missing edge cases  
- New problem write-ups with video IDs  
- Accessibility and UI polish  

No gatekeeping. If you learned something here, you already belong in this repo.

---

## License

This project is free software under the **[GNU GPLv3](LICENSE)**.

You can run it, study it, share it, and improve it — so more people can learn **without restrictions**.

---

<p align="center">
  <img src="assets/images/Banner_Mosmopen.png" alt="MOSMO banner — Make IT Easy" width="720">
</p>

<p align="center">
  <sub>Built with ♥ by <a href="https://leetcode.com/u/sachin_rayal/">Sachin Rayal</a> · MOSMO · Make IT Easy</sub>
</p>
