---
outputs: ["HTML","JSON","RSS"]
title: "AppMeasurement → Web SDK Migration"
shorttitle: "Web SDK Migration"
seotitle: "AppMeasurement to Adobe Web SDK Migration Guide"
description: "Move from AppMeasurement to the Adobe Experience Platform Web SDK, sending every event to an Experience Platform dataset and to Adobe Analytics."
premise: "This guide starts where most teams are today: Adobe Analytics, collected by AppMeasurement. You move collection to the Web SDK and the Edge Network, and every event then goes to two places: an Adobe Experience Platform dataset, which becomes the main record, and Adobe Analytics, which keeps running throughout. The dataset needs an Experience Platform or CJA licence. Without one, the same steps send to Analytics alone."
---
A guide to moving an Adobe Analytics implementation from AppMeasurement to the Adobe Experience Platform Web SDK, with every event sent to an Experience Platform dataset and to Adobe Analytics. It covers the XDM schema, the dataset, the datastream, identity, variable mapping, consent, validation and cutover, with the reasoning behind every step.
