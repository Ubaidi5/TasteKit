---
name: tastekit-niches
description: Use before designing a site for a specific kind of business or person — coffee shop, restaurant, hotel, wedding, event, fashion/beauty/jewelry/furniture/kids store, SaaS, AI product, dev tool, fintech, automotive, clinic, gym, real estate, law/consulting, nonprofit, edtech, architecture, photographer, designer portfolio, agency, musician. Gives a researched playbook: visitor expectations, must-have sections, real reference sites with their actual fonts and colours, layout patterns, copy voice, niche components, clichés and what converts.
---

# TasteKit Niche Playbooks

Good design starts with knowing the genre: what visitors of a café site look for (menu, hours, vibe), and what a SaaS buyer needs (proof, the product itself, pricing). It also means knowing what the clichéd, AI-generated version of that niche looks like, so you can avoid it.

## How
1. **Find the niche.** Use MCP `get_niche_playbook { niche: "<id or description>" }`, or `node ../tastekit-design/engine/cli.js niche "<description>"`, or open `references/<id>.md` directly.
2. **Use the playbook to:**
   - pick sections ("must have" plus what fits the content)
   - set the copy voice
   - add niche components (e.g. a menu with prices, a size picker, a booking widget)
   - steer away from the listed clichés
3. **Reference sites are for learning patterns.** Never copy their layout, text or images. Their fonts and palettes are factual data: use them to understand the niche's conventions, then pick your own with `tastekit-typography` and `tastekit-color`.

## Niches
See [references/index.md](references/index.md).
