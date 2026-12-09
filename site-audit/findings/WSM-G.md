# WSM-G findings

- **Batch**: WSM-G
- **Check**: G (Legal and trust)
- **Scope**: all 41 files under `amitdusane-site-complete/content/web-sdk-migration/` (13 steps, `_index.md`, `references.html`, `kb/_index.md` and 25 KB articles), plus the 12 screenshots they reference in `amitdusane-site-complete/static/img/guides/` and their originals in `screenshot-originals/guides/`
- **Also read**: `CLAUDE.md` (sections named in the brief), `amitdusane-site-complete/content/credits.html`
- **Checked against**: AdobeDocs `experience-platform.en` and `platform-learn.en` on GitHub. Both repos are MIT. The source images match the credits: `web-sdk-ext-identity.png`, `geolookup.png` and `analytics-config.png` are the same size as the site's copies, so they are correctly credited as uncropped. `schema-new-field-group.png` (1305x752, shown at 1305x700) and `profile-toggle.png` (1920x957, shown at 356x560) are correctly marked "cropped". I spot-checked distinctive sentences against Adobe's consent tutorial, plugin pages and the Tags docs. None was copied.
- **Number of findings**: 8 (wrong 6, rule 1, legal 1)

---

### 1
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/03-create-the-schema.html:21`
- **Quote**: `alt="... with the AEP Web SDK ExperienceEvent field group added."` (the image itself reads "AEP Web SDK ExperienceEvent Mixin")
- **Problem**: The screenshot `adobe-xdm-schema-web-sdk-field-group.webp` shows the field group under its retired name, "AEP Web SDK ExperienceEvent Mixin". "Mixin" is the old name for a field group. It is a 2021 capture, and the original also says "(Alloy)". Step 4 then tells the reader to add "AEP Web SDK ExperienceEvent", which is a different name from the one in the picture.
- **Evidence**: CLAUDE.md, "Certification is a section type of its own": "Reject a candidate image that shows an old product name, a retired SDK..."
- **Confidence**: high
- **Suggested fix**: Replace the image with a current capture that shows "AEP Web SDK ExperienceEvent", or remove the shot-box.

### 2
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/04-add-field-groups-and-create-the-dataset.html:32`
- **Quote**: "Once a schema is enabled for Profile and ingests data it <b>locks permanently</b>"
- **Problem**: The lock comes from saving, not from ingesting data. The guide's own Enable for Profile screenshot (kb/profile) says so: "Once enabled and saved, the schema can't be disabled." As written, the sentence suggests the toggle can be flipped safely before any data arrives.
- **Evidence**: AdobeDocs experience-platform.en `help/xdm/tutorials/create-schema-ui.md` ("Once a schema has been enabled for Real-Time Customer Profile and saved, it cannot be disabled") and `help/xdm/troubleshooting-guide.md:153`
- **Confidence**: high
- **Suggested fix**: "Once a schema is enabled for Profile and saved, it <b>locks permanently</b>"

### 3
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/profile.html:15` (also line 25)
- **Quote**: "The moment a Profile-enabled schema ingests data, it <b>locks</b>"
- **Problem**: This contradicts the screenshot on line 28 of the same page, which says the schema cannot be disabled once it is enabled and saved. Line 25 repeats "ingests data". Ingesting data is not the trigger; saving is.
- **Evidence**: `adobe-xdm-schema-enable-profile-warning.webp`; AdobeDocs `help/xdm/schema/best-practices.md:278`
- **Confidence**: high
- **Suggested fix**: "The moment a Profile-enabled schema is saved, it <b>locks</b>" (and the same change on line 25)

### 4
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/08-map-your-variables.html:67`
- **Quote**: "Extension AEP Web SDK, type Variable, then XDM and your schema. The data object is made the same way, choosing Data instead."
- **Problem**: In the screenshot, the data element's Name field says "Data object", yet XDM is selected. Step 0 tells the reader to name the XDM element `XDM - Global` and the Data one `Data - Analytics`. So the picture shows an XDM variable named as the data object, which is the confusion this step is trying to prevent.
- **Evidence**: `screenshot-originals/guides/adobe-tags-variable-data-element.png`, Name = "Data object", XDM radio selected
- **Confidence**: medium
- **Suggested fix**: Add to the note: "Ignore the example's name; call yours XDM - Global." Or crop the Name field out.

### 5
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/library.html:22`
- **Quote**: "This keeps requests in a first-party context, resilient to ITP and ad-blockers"
- **Problem**: This overclaims. Safari's ITP caps cookies set through CNAME-cloaked third-party responses at 7 days, and many blockers uncloak CNAMEs. A first-party edge domain helps; it does not make collection resilient to either.
- **Evidence**: WebKit, "CNAME Cloaking and Bounce Tracking Defense" (November 2020); Experience League, first-party device IDs (FPID) documentation
- **Confidence**: medium
- **Suggested fix**: "This keeps requests in a first-party context, which helps with cookie lifetime and some blockers"

### 6
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/forward.html:22`
- **Quote**: "fewer browser tags, better performance, and resilience against ad-blockers and ITP"
- **Problem**: Event Forwarding still depends on the browser's Web SDK request reaching the Edge. If that request is blocked, nothing is forwarded. Fewer client tags is true; "resilience against ad-blockers and ITP" is a misleading promise.
- **Evidence**: Same as finding 5; Event Forwarding works on events the Edge has already received
- **Confidence**: low
- **Suggested fix**: "fewer browser tags and better performance"

### 7
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/07-migrate-identity-ecid.html:44`
- **Quote**: "It defaults on and needs no Client Care ticket"
- **Problem**: "ClientCare" is Adobe's retired name for its support service, now Customer Care. The guide's own plugins page says "Customer Care".
- **Evidence**: `kb/plugins.html:24` uses "Customer Care"; Adobe's support pages
- **Confidence**: medium
- **Suggested fix**: "It defaults on and needs no Customer Care ticket"

### 8
- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/library.html:14`
- **Quote**: "A Swiss-army tool replacing a drawer full of single-purpose ones."
- **Problem**: "Swiss Army" is a registered trademark (Victorinox) and is used here as a generic descriptor. It is also a culture-specific figure of speech for the non-native reader.
- **Evidence**: CLAUDE.md, "What this site is for" (analogies only from things every human has met)
- **Confidence**: low
- **Suggested fix**: "One tool replacing a drawer full of single-purpose ones."

END OF FINDINGS
