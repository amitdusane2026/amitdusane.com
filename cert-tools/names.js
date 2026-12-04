// Naming data for certifications-map.html. [lessonNo, title, slug, seotitle, description]
module.exports = {
section: {
  root: '/certifications/', name: 'Certification Guides', fullname: 'Certification Guides',
  title: 'Certification Guides',
  seotitle: 'Certification Guides: Adobe CJA Exam Study Guides',
  desc: 'Study guides for certification exams: one lesson per exam objective, read in order like a book, with the real screens and questions to check yourself.'
},
credits: {
  slug: 'credits', title: 'Screenshot credits and license',
  seotitle: 'Screenshot Credits and License: Certification Guides',
  desc: 'Where the Adobe screenshots in these guides come from, the MIT license they are published under, and a plain statement that this site is independent of Adobe.'
},
exams: [
{
  code: 'AD0-E608', slug: 'cja-business-practitioner',
  official: 'Adobe Customer Journey Analytics Business Practitioner Professional',
  title: 'CJA Business Practitioner Professional (AD0-E608)',
  seotitle: 'AD0-E608 Study Guide: CJA Business Practitioner Professional',
  desc: 'A complete study guide for the AD0-E608 exam: 28 lessons that turn business questions into CJA reports, segments, visualizations and shared projects.',
  facts: '50 questions · 100 minutes · pass at 36',
  // As the app records Adobe's exam guide. Checked against the guide before launch.
  examfacts: { level: 'Professional, 0 to 12 months of experience', questions: '50', minutes: '100', pass: '36 of 50', delivery: 'Online proctored, with camera access', language: 'English', cost: 'US$125, or US$95 in India', audience: 'Business analysts, business consultants, data, web, digital and marketing analysts, product owners and managers, and conversion specialists' },
  support: {
    glossary: ['Glossary', 'AD0-E608 Glossary: CJA Business Practitioner Terms', 'Every term the AD0-E608 exam expects you to know, from People and Sessions to sequential segments, attribution and audiences, explained in one or two lines.'],
    numbers: ['Numbers to know', 'AD0-E608 Numbers to Know: CJA Limits and Defaults', 'The limits, defaults and exam facts worth memorizing for AD0-E608: segment and date range rules, table and export limits, attribution windows and more.'],
    pairs: ['Commonly confused', 'AD0-E608 Commonly Confused CJA Features and Terms', 'Event, Session or Person container? Segment or audience? Pairs of CJA features that look alike in AD0-E608 answer options, and the one test that separates them.'],
    eve: ['Exam day', 'AD0-E608 Exam Day: How to Read Questions, and the Traps', 'How to read an AD0-E608 question, how to use your 100 minutes, and the traps that cost candidates marks, gathered on one page to read the night before.']
  },
  lessons: [
  ['1.1','From business question to components','business-question-to-components','Business Questions to CJA Components: AD0-E608','Split any business question into a metric, a dimension, a segment and a date range, then read the small words that call for a calculated metric.'],
  ['1.2','Finding and reading components: left rail, info cards, Data Dictionary','finding-and-reading-components','Finding CJA Components and the Data Dictionary: AD0-E608','Where to find a component in Workspace, what its info card tells you, and how the Data Dictionary helps you decide whether to trust it.'],
  ['1.3','Segments: containers, rules and the Segment builder','segments-containers-and-rules','CJA Segments, Containers and Rules: AD0-E608','A segment is a rule plus a container. How the Event, Session and Person containers change what a segment keeps, in the Segment builder step by step.'],
  ['1.4','Sequential segments','sequential-segments','Sequential Segments in CJA: AD0-E608','How Then turns a segment into a sequence, what After and Within control, and how Include Everyone, Only Before and Only After change the result.'],
  ['1.5','Quick segments, and applying segments to panels, tables and columns','quick-segments-and-where-to-apply','Quick Segments and Where to Apply Them: AD0-E608','Where you apply a segment decides how much of a report it changes, and where you create it decides who can see it. Panels, tables, columns, quick segments.'],
  ['1.6','Calculated metrics: the builder, segmented metrics, metric types','calculated-metrics-builder','CJA Calculated Metrics and the Builder: AD0-E608','How to build a calculated metric, add a segment inside it, and choose its type and format, so the number shows what the business question asks for.'],
  ['1.7','Calculated metric functions','calculated-metric-functions','Calculated Metric Functions in CJA: AD0-E608','Table functions give one answer for a whole column, row functions give one per row. The functions the exam tests, and how to tell which one a question needs.'],
  ['1.8','Annotations, and managing the components you build','annotations-and-component-management','CJA Annotations and Component Management: AD0-E608','How annotations explain a date on a chart, and how sharing, approval, tags and the component manager keep the segments and metrics you build trustworthy.'],
  ['2.1','Where the data comes from: sandboxes, connections, dataset types, identities','where-the-data-comes-from','Where CJA Data Comes From: AD0-E608','Sandboxes, connections, dataset types and the Person ID, explained for analysts: what the connection decides before you ever open a Workspace project.'],
  ['2.2','Data views: what they decide, and which one to pick','choosing-a-data-view','Choosing the Right CJA Data View: AD0-E608','Same connection, different data view, different numbers. What a data view decides about sessions, components and dates, and how to pick the right one.'],
  ['2.3','Workspace projects and panels','workspace-projects-and-panels','CJA Workspace Projects and Panels: AD0-E608','A project holds panels and a panel holds visualizations. What each level owns, from data view and date range to segments, and how the pieces fit together.'],
  ['2.4','The freeform table in depth','freeform-table','The CJA Freeform Table in Depth: AD0-E608','Dimension items in rows, metrics in columns, and everything else dropped onto a row or set behind a gear: breakdowns, sorting, totals and column settings.'],
  ['2.5','Charts and summary visualizations','charts-and-summary-visualizations','CJA Charts and Summary Visualizations: AD0-E608','Every chart reads a table. How to pick a line, bar, donut, summary number or key metric summary by the shape of the question, and how to link it to its table.'],
  ['2.6','Journey visualizations: Flow, Fallout, Journey canvas, Cohort table','journey-visualizations','Flow, Fallout, Journey Canvas, Cohorts: AD0-E608','Fallout checks a path you define, Flow finds paths you did not, Journey canvas maps many paths, and the Cohort table checks whether people come back.'],
  ['2.7','Date ranges: panel calendar, components, rolling dates','date-ranges','CJA Date Ranges and Rolling Dates: AD0-E608','The panel calendar sets the default dates, and a date range component placed inside the panel overrides it. Fixed, rolling and custom ranges explained.'],
  ['2.8','Comparing periods: time comparison and time dimensions','comparing-periods','Comparing Time Periods in CJA: AD0-E608','Time dimensions put periods in rows, time comparison puts them in columns. When to use each, and how to compare this month with last month or last year.'],
  ['3.1','Sharing projects: people, roles, links, view-only projects','sharing-projects','Sharing CJA Projects, Roles and Links: AD0-E608','Share a project by role with Edit original, Edit copy or Read only, or by link with anyone. What each choice lets the other person do, and what it does not.'],
  ['3.2','Downloading, sending and scheduling','downloading-sending-scheduling','Downloading and Scheduling CJA Reports: AD0-E608','Copy or download for yourself, send or schedule a CSV or PDF for others, and use full table export for large data. Which option fits which request.'],
  ['3.3','Report Builder for CJA','report-builder','Report Builder for CJA: AD0-E608','The Excel add-in that fills cells with CJA data through data blocks, refreshes them and emails the workbook on a schedule, step by step.'],
  ['3.4','Curating project data','curating-project-data','Curating CJA Project Data: AD0-E608','Curation limits which components a recipient sees in one shared project. How it works, and why product profiles and the data view decide first.'],
  ['3.5','Mobile scorecards in the Analytics dashboards app','mobile-scorecards','CJA Mobile Scorecards and the Dashboards App: AD0-E608','How a curator builds a mobile scorecard in Workspace and shares it, and what executives see when they open it in the Analytics dashboards app.'],
  ['3.6','Organizing projects: folders, tags, favorites, table of contents','organizing-projects','Organizing CJA Projects: Folders, Tags: AD0-E608','Favorites and tags find projects, folders arrange them, approval marks the trusted ones, and a table of contents moves the reader around inside one.'],
  ['4.1','Exploratory analysis: breakdowns, Quick insights, Next or previous item','exploratory-analysis','Exploratory Analysis in CJA Workspace: AD0-E608','Explore by narrowing: break down the row that moved, then the row inside it, until one group explains the change. Breakdowns, Quick insights and more.'],
  ['4.2','Outliers and anomalies: anomaly detection, forecasting, alerts, captions','outliers-and-anomalies','CJA Anomaly Detection, Forecasts, Alerts: AD0-E608','An anomaly is a value outside the range CJA expects from history. Anomaly detection, forecasting, alerts and captions, and how to read each one.'],
  ['4.3','Attribution models and lookback windows','attribution-models','CJA Attribution Models and Lookback Windows: AD0-E608','The model splits the credit, while the container and lookback window decide which touch points the model can see. Every model the exam tests, compared.'],
  ['4.4','Attribution in reports: Attribution panel, table columns, calculated metrics','attribution-in-reports','Attribution in CJA Reports and Panels: AD0-E608','The data view sets the default model. A table column, a breakdown, a calculated metric or the Attribution panel can each apply a different one.'],
  ['4.5','Choosing the correct component','choosing-the-correct-component','Choosing the Correct CJA Component: AD0-E608','One schema field can become several components, and the data view settings decide what each one counts. How to read them before you pick one.'],
  ['4.6','Audiences: evaluate, publish, use in Experience Platform','audiences','CJA Audiences in Experience Platform: AD0-E608','A segment narrows data in CJA; an audience is a list of people published to Real-Time Customer Profile. How to evaluate, publish and use one.']
  ]
},
{
  code: 'AD0-E610', slug: 'cja-developer-professional',
  official: 'Adobe Customer Journey Analytics Developer Professional',
  title: 'CJA Developer Professional (AD0-E610)',
  seotitle: 'AD0-E610 Study Guide: CJA Developer Professional',
  desc: 'A complete study guide for the AD0-E610 exam: 23 lessons on connections, data views, data quality checks, reporting and Experience Platform administration.',
  facts: '50 questions · 100 minutes · pass at 36',
  // The E610 app records none of these. Questions, minutes, level, delivery and cost follow
  // Adobe's Professional exams, as E608. The pass mark (36) and the audience line are
  // UNVERIFIED: Adobe's guide sits behind a sign-in. Check both before launch.
  examfacts: { level: 'Professional, 0 to 12 months of experience', questions: '50', minutes: '100', pass: '36 of 50', delivery: 'Online proctored, with camera access', language: 'English', cost: 'US$125, or US$95 in India', audience: 'Analysts, product owners, developers, data architects and data engineers' },
  support: {
    glossary: ['Glossary', 'AD0-E610 Glossary: CJA Developer Professional Terms', 'Every term the AD0-E610 exam expects you to know, from sandboxes and dataset types to persistence, derived fields and DULE labels, in one or two lines.'],
    numbers: ['Numbers to know', 'AD0-E610 Numbers to Know: CJA Limits and Latency', 'The limits, latencies and defaults worth memorizing for AD0-E610: ingestion times, backfill, stitching windows, persistence, derived fields and more.'],
    pairs: ['Commonly confused', 'AD0-E610 Commonly Confused CJA Features and Terms', 'Profile or lookup dataset? Persistence or attribution? Pairs of CJA features that look alike in AD0-E610 answer options, and the test that separates them.'],
    eve: ['Exam day', 'AD0-E610 Exam Day: How to Read Questions, and the Traps', 'How to read an AD0-E610 question, how to use your 100 minutes, and the traps that cost candidates marks, gathered on one page to read the night before.']
  },
  lessons: [
  ['1.1','What a connection needs','what-a-connection-needs','What a CJA Connection Needs: AD0-E610','A connection is one sandbox plus a set of datasets, and each dataset type brings its own required settings. Event, profile, lookup and summary data explained.'],
  ['1.2','Ingestion methods: how data reaches AEP','ingestion-methods','How Data Reaches Experience Platform: AD0-E610','Web SDK, Mobile SDK, the Edge Network Server API, source connectors, batch and streaming. Every road ends in a dataset; here is how to pick the road.'],
  ['1.3','Latency and data availability','latency-and-data-availability','CJA Latency and Data Availability: AD0-E610','New events reach CJA within about 90 minutes of landing in Experience Platform, and history arrives as backfill. What to expect, and when to worry.'],
  ['1.4','Persistent and transient IDs, and stitching','ids-and-stitching','Persistent and Transient IDs, Stitching: AD0-E610','A persistent ID is on every row, a transient ID only on some. How stitching copies the person ID onto the rest of the device, field-based and graph-based.'],
  ['1.5','Building a connection, step by step','building-a-connection','Building a CJA Connection Step by Step: AD0-E610','Experience Platform data, connection settings, datasets and their settings, save, check, then the data view: the full build in the order the screens ask.'],
  ['2.1','Your first data view','your-first-data-view','Your First CJA Data View: AD0-E610','The connection decides what data CJA can see; the data view decides how to read it. The Configure, Components and Settings tabs walked through in order.'],
  ['2.2','Turning fields into components','fields-into-components','Turning Schema Fields into CJA Components: AD0-E610','A schema field is raw material and a component is a field plus instructions. How to add dimensions and metrics to a data view, and what the Component ID is.'],
  ['2.3','Persistence: how long a value remembers','persistence','CJA Persistence and Allocation Settings: AD0-E610','Persistence lets a dimension value stay on the events that follow it. Allocation, expiration and binding explained with examples you can follow row by row.'],
  ['2.4','Attribution: who gets the credit','attribution','CJA Attribution Settings in the Data View: AD0-E610','Attribution decides how a metric shares credit among the dimension values it finds. Same order of events, different model, different winner.'],
  ['2.5','The other component settings','other-component-settings','CJA Component Settings in the Data View: AD0-E610','Format, behavior, value bucketing, no-value options, include and exclude values: the settings each kind of component gets, and what each one changes.'],
  ['2.6','Derived fields: new fields built from rules','derived-fields','CJA Derived Fields and Their Functions: AD0-E610','A derived field is a chain of rules, one function each, where the last rule is the answer. The functions the exam tests, with worked examples.'],
  ['2.7','Where to configure what','where-to-configure-what','Where to Configure What in CJA: AD0-E610','Schema, connection, data view or Workspace: four layers, and the higher the layer, the more people and products a change affects. Where each setting belongs.'],
  ['3.1','Simple queries to check data quality','queries-for-data-quality','Query Service Checks for CJA Data Quality: AD0-E610','Every dataset is a table, and a handful of simple SQL patterns answer most data quality questions before they reach a CJA report.'],
  ['3.2','Spotting ingestion anomalies','ingestion-anomalies','Spotting CJA Ingestion Anomalies: AD0-E610','Three places, three levels: Experience Platform shows batches, CJA connection details show rows, Query Service shows values. Where to look for what.'],
  ['3.3','Previewing data before ingestion','previewing-data','Previewing Data Before Ingestion: AD0-E610','Look at the source sample, map and validate with Data Prep, decide how errors are handled, and only then ingest. The checks that prevent bad data.'],
  ['4.1','Applying dimensions and metrics in Workspace','dimensions-and-metrics-in-workspace','Dimensions and Metrics in CJA Workspace: AD0-E610','The question decides the visualization, and the visualization decides where dimensions, metrics and segments go. Worked through for the common requests.'],
  ['4.2','Segments and calculated metrics across data sources','segments-across-data-sources','CJA Segments Across Data Sources: AD0-E610','A segment written on one dataset can keep rows from every dataset, and the container decides how many. Calculated metrics across sources follow the same rule.'],
  ['4.3','From business question to components','business-question-to-components','Business Questions to CJA Components: AD0-E610','Split the question into metric, dimension, segment and time, then let words like per session, per person or per order pick the denominator.'],
  ['5.1','DULE labels and policies','dule-labels-and-policies','DULE Labels and Policies for CJA: AD0-E610','A label says what the data is, and a policy says what may not be done with it. How labels and policies work, and why nothing is enforced until a policy is on.'],
  ['5.2','Finding a component\'s labels','finding-component-labels','Finding a CJA Component\'s Data Labels: AD0-E610','Four places to see labels in the data view and three in Experience Platform: the schema, the dataset and Policies. Which one answers which question.'],
  ['5.3','Datasets and schema paths','datasets-and-schema-paths','Datasets and Schema Paths in AEP: AD0-E610','The class decides the dataset type and the path decides the meaning. Same field name, different path, different field, and why that matters in CJA.'],
  ['5.4','Where schemas and datasets live in AEP','where-schemas-and-datasets-live','Where Schemas and Datasets Live in AEP: AD0-E610','Schemas and datasets under Data management, identities and profiles under Customer, policies under Privacy, sources under Connections: the AEP map.'],
  ['5.5','The vocabulary of AEP and CJA','vocabulary-of-aep-and-cja','The Vocabulary of AEP and CJA: AD0-E610','Experience Platform stores, the connection selects, the data view interprets and Workspace analyzes. The words that hold the two products together.']
  ]
},
{
  code: 'AD0-E604', slug: 'cja-developer-expert',
  official: 'Adobe Customer Journey Analytics Developer Expert',
  title: 'CJA Developer Expert (AD0-E604)',
  seotitle: 'AD0-E604 Study Guide: CJA Developer Expert',
  desc: 'A complete study guide for the AD0-E604 exam: 27 lessons on connections, data views, diagnosing wrong numbers, usage and licensing, and reporting.',
  facts: '50 questions · 100 minutes · pass at 33',
  // From Adobe's public AD0-E604 page, read 4 December 2026.
  examfacts: { level: 'Expert, 1 to 3 years of experience', questions: '50', minutes: '100', pass: '33 of 50', delivery: 'Online proctored, with camera access', language: 'English', cost: 'US$225, or US$150 in India', audience: 'Technical architects, technical managers, data analysts, data architects and engineers, solution architects, enterprise architects, implementation experts and marketing technology leads' },
  support: {
    glossary: ['Glossary', 'AD0-E604 Glossary: CJA Developer Expert Terms', 'Every term the AD0-E604 exam expects you to know, from stitching and backfill to reportable rows, derived fields and audiences, in one or two lines.'],
    numbers: ['Numbers to know', 'AD0-E604 Numbers to Know: CJA Limits and Latency', 'The limits, latencies and defaults worth memorizing for AD0-E604: retention, backfill, end-to-end latency, stitching, licensing rows and more.'],
    pairs: ['Commonly confused', 'AD0-E604 Commonly Confused CJA Features and Terms', 'Profile or lookup dataset? Skipped or deleted rows? Pairs of CJA features that look alike in AD0-E604 answer options, and the test that separates them.'],
    eve: ['Exam day', 'AD0-E604 Exam Day: How to Read Questions, and the Traps', 'How to read an AD0-E604 question, how to use your 100 minutes, and the traps that cost candidates marks, gathered on one page to read the night before.']
  },
  lessons: [
  ['1.1','Experience Platform foundations: sandboxes, schemas, identities','platform-foundations','AEP Foundations for CJA Developers: AD0-E604','Sandbox, schema, dataset, identity. Every road in ends in a dataset, and CJA only reads datasets. The Experience Platform ground floor, step by step.'],
  ['1.2','Dataset types and how CJA combines them','dataset-types','CJA Dataset Types and How They Combine: AD0-E604','The class decides the dataset type, the path decides the meaning, and the Person ID decides who is one person. Event, profile, lookup and summary data.'],
  ['1.3','Creating a connection','creating-a-connection','Creating a CJA Connection: AD0-E604','Sandbox first, then datasets, then the settings for each dataset, then save and check. Every screen of the connection builder, and the choices that stick.'],
  ['1.4','Retention, backfill and latency','retention-backfill-latency','CJA Retention, Backfill and Latency: AD0-E604','Live data takes two hops, and you add them up. End-to-end latency by source, how backfill works, and how long a connection keeps its data.'],
  ['1.5','Stitching: field-based and graph-based','stitching','CJA Stitching, Field-Based and Graph-Based: AD0-E604','A persistent ID is on every row, a transient ID only on some. How stitching fills the gaps, how field-based and graph-based differ, and what replay does.'],
  ['1.6','Permissions and access control','permissions-and-access','CJA Permissions and Access Control: AD0-E604','Three CJA roles in Admin Console, Experience Platform roles for admins, and the data view to narrow rows and values. Who can do what, and where it is set.'],
  ['2.1','What a data view is: Configure and Containers','what-a-data-view-is','What a CJA Data View Is: AD0-E604','The connection decides what data CJA can see, and the data view decides how to read it. The Configure and Containers tabs and what each setting changes.'],
  ['2.2','The Components tab and the Component ID','components-tab-and-component-id','The CJA Components Tab and Component ID: AD0-E604','A schema field is raw material and a component is a field plus instructions. How to add, duplicate and name components, and why the Component ID matters.'],
  ['2.3','Component settings','component-settings','CJA Component Settings: AD0-E604','The right panel shows only the settings that fit the component. What a string dimension, a numeric dimension and a metric each get, and what they change.'],
  ['2.4','Transforming data: Substring and derived fields','substring-and-derived-fields','CJA Substring and Derived Fields: AD0-E604','A derived field is a chain of rules, one function each, where the last rule is the answer. Substring and the derived field functions the exam tests.'],
  ['2.5','Persistence and binding','persistence-and-binding','CJA Persistence and Binding: AD0-E604','Persistence lets a dimension value stay on the events that follow it. Allocation, expiration and binding dimensions, worked through row by row.'],
  ['2.6','Attribution in the data view','attribution-in-the-data-view','Attribution in the CJA Data View: AD0-E604','Attribution decides how a metric shares credit among the dimension values it finds. Every model and lookback window, and where each one is set.'],
  ['2.7','Sessions, data view segments and labels','sessions-segments-and-labels','CJA Sessions, Data View Segments, Labels: AD0-E604','The Settings tab shapes every report on a data view: session timeout, data view segments, and the labels and policies that decide which fields may be used.'],
  ['2.8','Changing and deleting safely','changing-and-deleting-safely','Changing and Deleting CJA Settings Safely: AD0-E604','Four layers, and the higher the layer, the more people and products a change affects. What breaks when you edit or delete a connection or a data view.'],
  ['3.1','The diagnosis method','diagnosis-method','A Method for Diagnosing CJA Data: AD0-E604','A number passes five layers: source, Experience Platform, connection, data view and Workspace. Find the first layer where it is already wrong.'],
  ['3.2','Query Service and QA/QC scripts','query-service-qa-scripts','Query Service QA Scripts for CJA: AD0-E604','Every dataset is a table in Query Service, and a few simple queries mirror CJA rules, so they predict what CJA will skip, merge or miss.'],
  ['3.3','Data missing, skipped or deleted','missing-skipped-deleted-data','Missing, Skipped or Deleted CJA Data: AD0-E604','A missing row never reached Experience Platform, was skipped by CJA, was deleted later, or has not arrived yet. How to tell which, and what to do.'],
  ['3.4','People and session counts are wrong','wrong-people-and-session-counts','Wrong People or Session Counts in CJA: AD0-E604','People come from the Person ID in the connection, and Sessions come from the data view settings. How to find which one is making a count wrong.'],
  ['3.5','A component shows nothing','component-shows-nothing','When a CJA Component Shows Nothing: AD0-E604','When the data exists but the component is empty, a rule stands between them: a join, a setting, a label or a visibility choice. How to find it.'],
  ['3.6','Credit lands in the wrong place','credit-in-the-wrong-place','When CJA Credit Lands in the Wrong Place: AD0-E604','Persistence lives on the dimension and attribution on the metric. How to tell which one is giving credit to the wrong value, and how to fix it.'],
  ['3.7','Comparing with Adobe Analytics','comparing-with-adobe-analytics','Comparing CJA with Adobe Analytics Data: AD0-E604','Compare the settings first, then the raw record counts. If the settings differ the numbers will differ, and that is normal. The comparison, step by step.'],
  ['3.8','Usage and licensing','usage-and-licensing','CJA Usage and Licensing: AD0-E604','Billing follows reportable rows: ingested rows minus skipped and deleted rows, split by the age of the event. How to read the usage screens and what they count.'],
  ['4.1','Workspace basics: projects, panels, tables, date ranges','workspace-basics','CJA Workspace Basics for Developers: AD0-E604','Projects, panels, freeform tables and date ranges, and how to split a business question into metric, dimension, segment and time.'],
  ['4.2','Journey visualizations: Flow, Fallout, Journey canvas','journey-visualizations','Flow, Fallout and Journey Canvas in CJA: AD0-E604','The question decides the visualization: Flow for open paths, Fallout for defined steps, Journey canvas for designed journeys, plus Cohort, Histogram and Venn.'],
  ['4.3','Segments across datasets','segments-across-datasets','CJA Segments Across Datasets: AD0-E604','A segment written on one dataset can keep rows from every dataset, and the container decides how many. Worked examples across web, app and call center data.'],
  ['4.4','Calculated metrics','calculated-metrics','CJA Calculated Metrics for Developers: AD0-E604','A calculated metric is a formula tied to one data view, and every metric inside it can carry its own segment, metric type and attribution model.'],
  ['4.5','Publishing audiences to Real-Time CDP','publishing-audiences','Publishing CJA Audiences to Real-Time CDP: AD0-E604','Segment, audience builder, publish, Real-Time Customer Profile. How a CJA audience is built and published, and which identity goes over with each person.']
  ]
}],
mock: {
  root: '/mock-tests/', name: 'Mock Tests',
  title: 'Mock tests', seotitle: 'Adobe Certification Mock Tests: Timed CJA Practice Exams',
  desc: 'Timed mock exams for the three Customer Journey Analytics certifications, under the official question count, time and pass mark, with a full answer review.',
  exams: [
   ['AD0-E608','cja-business-practitioner','AD0-E608 mock test','AD0-E608 Practice Test: CJA Business Practitioner Mock Exam','A timed AD0-E608 mock exam: 50 questions in 100 minutes, weighted like the real exam, with a section score and a full review of every answer at the end.'],
   ['AD0-E610','cja-developer-professional','AD0-E610 mock test','AD0-E610 Practice Test: CJA Developer Professional Mock Exam','A timed AD0-E610 mock exam: 50 questions in 100 minutes, weighted like the real exam, with a section score and a full review of every answer at the end.'],
   ['AD0-E604','cja-developer-expert','AD0-E604 mock test','AD0-E604 Practice Test: CJA Developer Expert Mock Exam','A timed AD0-E604 mock exam: 50 questions in 100 minutes, weighted like the real exam, with a section score and a full review of every answer at the end.']
  ],
  test: ['test','Mock test','Mock Test in Progress'],
  result: ['result','Mock test result','Mock Test Result']
}
};
