---
title: "How to check a WordPress site for accessibility"
date: "2026-12-04"
excerpt: "A practical way to check a WordPress site for accessibility: what to test by hand in ten minutes, what a free scanner can find, and what to fix first."
author: "Ozan"
tags: ["WordPress", "Accessibility"]
coverImage: "/access-audit/inspector.jpg"
draft: false
---

You can find many accessibility problems on a WordPress site in an afternoon, without being an expert. Start with a few checks by hand, run a scanner over the whole site, then fix the problems that stop people from using it.

## Check one page by hand

Choose an important page, such as your contact page or a product page. These checks take about ten minutes.

1. **Put the mouse away.** Press Tab to move through the page. Can you always see where you are? Can you open the menu, fill in the form and send it?
2. **Zoom to 200%.** Press Ctrl and + (Cmd and + on a Mac). Text should still fit, and nothing should overlap or disappear.
3. **Read only the headings.** They should describe the page in order, without jumping from a main heading to a small one.
4. **Read only the links.** "Click here" says nothing on its own. "See our opening hours" does.
5. **Look at pale text.** Normal text needs a contrast of at least 4.5 to 1 against its background. Grey on white and white on pastel buttons often fail.

## Scan the rest of the site

Checking every page by hand takes too long, so let software find the repeated mistakes. I built [Neatve Access Audit](/app/neatve-access-audit) for this. It's a free WordPress plugin that checks posts, pages and the theme for more than 35 common problems in WCAG 2.2, the main international accessibility standard.

1. In WordPress, go to **Plugins → Add New** and search for **Neatve Access Audit**.
2. Install and activate it.
3. Open **Access Audit** and choose **Scan my site**.
4. Visit an important page and choose **Check this page** in the toolbar. This also checks the menu, footer and colours from your theme.

Other good tools include [WAVE](https://wave.webaim.org/), which checks one page at a time in your browser.

## Fix these first

**Problems that stop people.** A form field without a label, a button without a name or a menu that doesn't work with the keyboard can stop someone from contacting you or buying something.

**Problems on every page.** A pale colour in your theme or an unnamed search button appears everywhere. One fix in the theme clears many results.

**Missing alt text.** Describe what the image tells the reader. For a product photo, that might be "Blue ceramic mug with a wooden handle". If an image is only decoration, leave the alt text empty.

**Headings and links.** Correct these whenever you edit a page.

## What a scanner can't tell you

A scanner can see that an image has alt text, but not whether the text is right. It can't tell you whether your instructions make sense or how your page sounds in a screen reader.

Try a screen reader yourself. VoiceOver is built into Macs and iPhones, and [NVDA](https://www.nvaccess.org/) is free for Windows. Better still, ask people with disabilities to use your site and tell you what got in the way.

Be careful with any product that promises full legal compliance from one scan or one line of code. No automated tool can check everything.

## Keep it that way

New content brings new mistakes. Scan once a week, look at the result before you publish a page, and repeat the keyboard check whenever you change your theme.
