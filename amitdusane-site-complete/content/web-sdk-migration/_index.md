---
lastmod: 2026-12-10
outputs: ["HTML","JSON","RSS"]
aliases: ["/appmeasurement-to-web-sdk-guide-offline.html"]
title: "AppMeasurement → Web SDK Migration"
shorttitle: "Web SDK Migration"
seotitle: "AppMeasurement to Adobe Web SDK Migration Guide"
description: "Move from AppMeasurement to the Adobe Experience Platform Web SDK, sending every event to an Experience Platform dataset and to Adobe Analytics."
arch:
  title: "Who does what, from the first step to the first report"
  phases:
    - who: dev
      name: "Keep the data layer"
      where: "In the site's code"
      tasks:
        - t: "Page, product and customer values on every page"
        - t: "Usually already there for AppMeasurement"
        - t: "Removes AppMeasurement at go-live"
          s: "13"
      steps: "Checked in step 2"
      href: "/web-sdk-migration/take-inventory/"
    - who: you
      name: "Build it in Adobe"
      where: "Experience Platform and Tags"
      badge: "Most of your work"
      tasks:
        - t: "Schema and dataset"
          s: "3–4"
        - t: "Datastream"
          s: "5"
        - t: "Web SDK extension, identity"
          s: "6–7"
        - t: "Data elements and the rule"
          s: "8–9"
        - t: "Consent"
          s: "10"
      steps: "Steps 3 to 10"
      href: "/web-sdk-migration/create-the-schema/"
    - who: auto
      name: "Edge Network"
      where: "Adobe's servers"
      tasks:
        - t: "Receives every event"
        - t: "Adds location, reads identity and consent"
        - t: "Sends it to the dataset and to Analytics"
      none: "Nothing for you to do here."
    - who: you
      name: "Test, then go live"
      where: "Debugger, the dataset, Analytics"
      tasks:
        - t: "The request is right"
          s: "11"
        - t: "Rows arrive in the dataset"
          s: "11"
        - t: "Analytics matches the old numbers"
          s: "12"
        - t: "Switch over"
          s: "13"
      steps: "Steps 11 to 13"
      href: "/web-sdk-migration/validate-the-payload/"
    - who: cja
      name: "Report in CJA"
      where: "Customer Journey Analytics"
      badge: "CJA only"
      tasks:
        - t: "Connection to the dataset"
        - t: "Data View: dimensions and metrics"
        - t: "Check the numbers in Workspace"
      steps: "After this guide"
  caption: "Most of the work is yours, in Adobe's screens. The developer supplies the values, and the Edge Network needs nothing from anyone."
basics:
  href: "/website-basics/"
  ask: "New to how websites are built?"
  what: "how a page loads, cookies, tag managers and the network tab"
sibling:
  href: "/aep-web-sdk/"
  ask: "No Adobe tracking on the site yet?"
  what: "a fresh implementation, from the measurement plan to go-live"
premise: "This guide starts where most teams are today: Adobe Analytics, collected by AppMeasurement. You move collection to the Web SDK and the Edge Network, and every event then goes to two places: an Adobe Experience Platform dataset, which becomes the main record, and Adobe Analytics, which keeps running throughout. The dataset needs an Experience Platform or CJA license. Without one, the same steps send to Analytics alone."
---
A guide to moving an Adobe Analytics implementation from AppMeasurement to the Adobe Experience Platform Web SDK, with every event sent to an Experience Platform dataset and to Adobe Analytics. It covers the XDM schema, the dataset, the datastream, identity, variable mapping, consent, validation and cutover, with the reasoning behind every step.
