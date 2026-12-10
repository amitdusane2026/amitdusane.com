# WEB-F findings

- **Batch**: WEB-F
- **Check**: F (Facts)
- **Scope**: every file in `amitdusane-site-complete/content/website-basics/`, body and front matter (`oneline`, `words`, `ask`, `cando`)
- **Files read**: `_index.html`, `caching-and-cdns.html`, `consent-and-blockers.html`, `cookies-and-storage.html`, `developer-tools.html`, `environments-and-releases.html`, `glossary.html`, `how-a-page-loads.html`, `html-css-and-javascript.html`, `parts-of-a-url.html`, `reading-page-code.html`, `single-page-apps.html`, `tag-manager-or-site-code.html`, `who-owns-what.html` (14 files)
- **Number of findings**: 3 (wrong: 3)

Checked and found correct (not listed below): Safari deletes or caps script-written cookies and all script-writeable storage at seven days, and caps server-set cookies in some setups (CNAME or IP cloaking); Chrome does not block third-party cookies by default but lets people block them; Safari's Link Tracking Protection strips known tracking parameters in Private Browsing; `AMCV_` and `kndctr_…_identity` as the visitor ID cookies; local storage is never sent with requests; session storage is per tab and cleared when the tab closes; the fragment is never sent to the server and is stripped from the referrer; the default cross-origin referrer is the origin only; space as `%20` or `+`; status codes 200, 301/302, 304, 404, 500; DOMContentLoaded and load as the two firing moments; F12 / Cmd+Option+I, Safari's Develop menu, Firefox's Storage tab and Persist Logs, Chrome's Disable cache, Doc filter and `{}` pretty-print; Ctrl/Cmd+Shift+R hard refresh in Chrome; network filters `b/ss`, `interact` and `collect`; 200/204 meaning only that the request arrived; `_satellite.buildInfo`, `_satellite.track`, `adobeDataLayer.push`, `alloy("sendEvent")` with `commerce.productListAdds`; Adobe Tags development, staging and production environments each with its own embed code; Tags libraries served from a CDN; AEP rejecting a string sent to a number field (streaming validation, DCVS type errors); Analysis Workspace annotations; Next.js built on React; History Change triggering before the new screen's values are ready. Every code sample is valid syntax (HTML, CSS and JavaScript in `html-css-and-javascript.html`; the object, array, function-call and listener samples in `reading-page-code.html`; the data layer push in `who-owns-what.html`).

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/website-basics/consent-and-blockers.html`, line 52
- **Quote**: "Safari's Intelligent Tracking Prevention and Firefox's Enhanced Tracking Protection shorten cookies, as described in Cookies and browser storage."
- **Problem**: Firefox does not shorten a site's own cookies. It has no expiry cap like Safari's seven days. Its tracking protection blocks or partitions cross-site cookies, and clears cookies only for domains on its tracker list. The linked page describes only Safari's cap, so a reader will blame Firefox for new-visitor inflation it does not cause.
- **Evidence**: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Redirect_tracking_protection: Firefox clears an origin only if "The origin is classified as a tracker in our Tracking Protection list", and never one the user has interacted with in the last 45 days. https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies: under Enhanced Tracking Protection, Total Cookie Protection "gives third-party cookies a separate cookie jar per site". Neither page, nor https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Firefox_tracking_protection, describes any cap on first-party cookie lifetimes.
- **Confidence**: medium
- **Suggested fix**: "Safari's Intelligent Tracking Prevention shortens cookies, as described in Cookies and browser storage. Firefox's Enhanced Tracking Protection blocks known trackers' cookies on other sites."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/website-basics/cookies-and-storage.html`, line 51
- **Quote**: "Only JavaScript on the same site can read it, and it is never sent to the server with requests."
- **Problem**: Local storage belongs to one exact origin, not to a site. `shop.example.com` cannot read what `www.example.com` stored, even though, as Parts of a URL says, it can read a cookie set for `example.com`. A reader who follows that page could ask a developer to share a value across subdomains through local storage, which will not work.
- **Evidence**: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage: `localStorage` is a storage object for "the Document's origin", and the data "is specific to the protocol of the document". An origin is scheme, host and port, so different subdomains have separate storage.
- **Confidence**: medium
- **Suggested fix**: "Only JavaScript from the exact same address can read it, so shop.example.com cannot read what www.example.com stored. It is never sent to the server."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/website-basics/developer-tools.html`, line 55
- **Quote**: "One error can stop every script that runs after it, including tracking."
- **Problem**: An uncaught error stops the rest of the script it happens in, not every later script. The browser reports the error and goes on to run the page's other scripts. A reader who tells a developer that an unrelated console error stopped the tracking script will be corrected. The real risk is tracking that depends on the failed script, such as a data layer it was meant to fill.
- **Evidence**: https://html.spec.whatwg.org/multipage/webappapis.html#run-a-classic-script: when evaluation throws, the browser must "Report an exception" for the global object, "Clean up after running script" and "Return". Processing then continues with the next script; the page's other scripts are not stopped.
- **Confidence**: medium
- **Suggested fix**: "One error stops the rest of its own script, and anything that depends on that script, including tracking, can fail with it."

END OF FINDINGS
