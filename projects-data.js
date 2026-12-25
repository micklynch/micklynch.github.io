/* ============================================================
   Projects — shown in the Projects section of index.html.

   To add a project, copy one of the objects below and edit it.
   Order here is the order on the page.

   Fields
     id        short unique slug (used as the card's anchor: index.html#id)
     title     project name
     kind      one of: "Open source", "Research", "Product", "Experiment",
               "Talk", "Teaching"
               (the filter chips are built from these)
     summary   one or two sentences
     more      longer first-person text behind "Read more" (optional)
     tags      short keywords
     image     path under images/ (optional). With a .mp4 here it plays
               silently while on screen; set poster to a still
     imageUrl  page to open when the picture is clicked (optional)
     alt       describes the image for screen readers (optional)
     lift      gap between the image and the line under it, e.g. '14px'
               (optional; default is standing on the line)
     video     YouTube or Vimeo embed URL (optional): adds a "Watch the video"
               link that plays the video in place of the image. A Vimeo URL can
               end in #t=16m36s to start part-way through
     watch     where that link goes if the video can't play in place
               (optional; needed for Vimeo)
     still     true if the image is a frame of the video: shows a play button
               on the picture (optional). If the video's owner has turned off
               playback on other sites, leave out video and set imageUrl
     playAt    how far across the picture that button sits, e.g. '59%'
               (optional; default 74%)
     links     [{ label, url }]
   ============================================================ */

window.PROJECTS = [
    {
        id: 'healthcare-agents-collective',
        title: 'The Healthcare Agents Collective',
        kind: 'Open source',
        summary: 'A team of AI agents (orchestration, triage and FHIR) that collaborate over Google\'s A2A protocol to deliver better patient care.',
        tags: ['Multi-agent', 'A2A', 'FHIR'],
        image: 'images/team.svg',
        alt: 'Line drawing of clinicians and robots',
        lift: '-2px',
        links: [{ label: 'GitHub', url: 'https://github.com/micklynch/health-agents-collective' }]
    },
    {
        id: 'vive-2026',
        title: 'When AI Becomes a Teammate, ViVE 2026',
        kind: 'Talk',
        summary: 'On stage in Los Angeles with the UiPath healthcare team, showing how AI agents can take on medical claim denials. The video starts at my part.',
        tags: ['Agentic AI', 'Claim denials', 'UiPath'],
        image: 'images/vive-2026.jpg',
        alt: 'Michael Lynch speaking at a podium at ViVE 2026',
        still: true,
        video: 'https://player.vimeo.com/video/1172386825#t=16m36s',
        watch: 'https://hlth.com/event-recordings/vive26/sessions/agentic-automation-in-healthcare-how-work-changes-when-ai-becomes-a-teammate',
        links: [{ label: 'Session page at HLTH', url: 'https://hlth.com/event-recordings/vive26/sessions/agentic-automation-in-healthcare-how-work-changes-when-ai-becomes-a-teammate' }]
    },
    {
        id: 'beating-hearts',
        title: 'Beating Hearts',
        kind: 'Experiment',
        summary: 'I spent my PhD teaching computers to find the heart in MRI scans. Now I ask AI models to build one that beats in your browser, and keep every generation.',
        tags: ['3D', 'Three.js', 'Medical education'],
        image: 'hearts/media/gray-to-fable-5-2.mp4',
        poster: 'hearts/media/gray-498.jpg',
        imageUrl: 'hearts/',
        alt: 'A Gray\'s Anatomy engraving of the heart turning into a beating 3D model',
        links: [{ label: 'See the hearts', url: 'hearts/' }, { label: 'Original LinkedIn post', url: 'https://www.linkedin.com/posts/michaellynchphd_fable5-activity-7471010102897192960-PuD2' }]
    },
    {
        id: 'mcp-fhir',
        title: 'MCP Server for FHIR',
        kind: 'Open source',
        summary: 'Query a FHIR server in plain language, e.g. "patients called John Smith over 55 taking diphenhydramine".',
        tags: ['MCP', 'FHIR', 'NLP'],
        image: 'images/hapi-mcp.png',
        alt: 'Sequence diagram from user to FHIR API',
        links: [{ label: 'GitHub', url: 'https://github.com/micklynch/hapi-mcp' }]
    },
    {
        id: 'referwell',
        title: 'ReferWell',
        kind: 'Open source',
        summary: 'Streamlines patient referrals between family doctors and specialists, improving coordination of care.',
        tags: ['Care coordination', 'Workflow'],
        image: 'images/referwell.png',
        alt: 'Cartoon of doctors wondering which specialist to ask',
        video: 'https://www.youtube.com/embed/f30TH-g13vs',
        links: [{ label: 'Read on Medium', url: 'https://medium.com/p/b37f5a6458da' }]
    },
    {
        id: 'providence',
        title: 'AI Products at Providence',
        kind: 'Product',
        summary: 'Led AI product initiatives reaching millions of patients, reducing clinical workload and improving patient engagement.',
        tags: ['Health system', 'Product strategy'],
        image: 'images/providence.png',
        alt: 'Providence logo',
        links: [{ label: 'Providence Innovation', url: 'https://innovation.providence.org/' }]
    },
    {
        id: 'data-frontier-podcast',
        title: 'From HL7 to MCP, The Data Frontier Podcast',
        kind: 'Talk',
        summary: 'Patricia Thaine invited Sam Schifman and me to open her podcast with a simple question: what does it actually take to build AI infrastructure that works in healthcare?',
        more: 'We talked through the messy reality of clinical data, from the many ways a single COVID report can encode "negative" to why a blood pressure reading means little without context. From there we moved through HL7 transparency standards and FHIR interoperability to MCP-based agent communication, federated learning, and the shift from deterministic code to systems you teach rather than program. My favourite line from the episode still holds: healthcare moves at the speed of trust, and right now trust is the bottleneck.',
        tags: ['Season 1 Episode 1', 'October 2025'],
        image: 'images/data-frontier-podcast.jpg',
        alt: 'Episode cover featuring Michael Lynch and Sam Schifman',
        still: true,
        playAt: '59%',
        imageUrl: 'https://www.youtube.com/watch?v=deJtU5MYTMU',
        links: [{ label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=deJtU5MYTMU' }, { label: 'Listen on Apple Podcasts', url: 'https://podcasts.apple.com/ca/podcast/season-1-episode-1-from-hl7-to-mcp-the-infrastructure/id1848024976?i=1000733071811' }]
    },
    {
        id: 'agents-in-healthcare-talk',
        title: 'Opportunities for Agent-Based Applications in Healthcare',
        kind: 'Talk',
        summary: 'Lessons from building ReferWell, and where AI agents can meaningfully reduce the burden on health systems.',
        more: 'Healthcare is full of complex, high-stakes workflows, which makes it a great and hard place to build. In this talk I shared lessons from building ReferWell, a multi-agent referral assistant created during AISC\'s multi-agent cohort, and explored where AI agents can meaningfully reduce burden on health systems and improve outcomes. The short version: the mundane operational problems, referrals, discharge coordination, documentation, are where agents earn their keep first.',
        tags: ['Aggregate Intellect', 'Maven', 'May 2025'],
        image: 'images/agents-talk.svg',
        alt: 'Line drawing of a speaker beside a screen showing connected agents',
        links: [{ label: 'Watch the talk', url: 'https://maven.com/p/b7e3fc/opportunities-for-agent-based-applications-in-healthcare' }]
    },
    {
        id: 'michener-teaching',
        title: 'Managing AI in Healthcare, The Michener Institute',
        kind: 'Teaching',
        summary: 'I teach on a 13-week virtual course at The Michener Institute of Education at UHN, for healthcare professionals learning to implement AI in real clinical environments.',
        more: 'The course covers identifying where AI improves productivity, product and development management, lessons from early EHR implementations, human factors, validating and scaling solutions, and preparing staff for AI tools. My sessions include Week 11, Jobs and Skills in an AI Enabled World, on how LLM and agent workflows are changing healthcare roles and what skills are worth building next. Teaching keeps me honest: if I cannot explain an agent workflow to a room of clinicians and managers, I do not understand it well enough yet.',
        tags: ['AINT131', 'AI implementation'],
        image: 'images/teaching.svg',
        alt: 'Line drawing of a class facing a board with a chart',
        links: [{ label: 'Course page', url: 'https://michener.ca/programs-courses/managing-artificial-intelligence-implementation/' }]
    },
    {
        id: 'hospitalgpt',
        title: 'HospitalGPT',
        kind: 'Experiment',
        summary: 'AI agents (AutoGen, GPT-4, Mixtral) managing a simulated patient population, a look at what AI could do for healthcare administration.',
        tags: ['Agents', 'Simulation'],
        image: 'images/hospitalgpt.png',
        alt: 'Diagram of the HospitalGPT agents',
        lift: '64px',
        links: [{ label: 'Read on Medium', url: 'https://medium.com/@micklynch_6905/hospitalgpt-managing-a-patient-population-with-autogen-powered-by-gpt-4-mixtral-8x7b-ef9f54f275f1' }]
    },
    {
        id: 'medical-imaging',
        title: 'AI for Medical Imaging',
        kind: 'Research',
        summary: 'Co-developed FibrosisNet for predicting pulmonary fibrosis, and led deployment of COVIDNet with pharma and hospitals including Boston Children\'s.',
        tags: ['Computer vision'],
        image: 'images/fibrosisnet.png',
        alt: 'FibrosisNet architecture diagram',
        lift: '14px',
        links: [{ label: 'FibrosisNet paper', url: 'https://arxiv.org/abs/2103.04008' }]
    },
    {
        id: 'privata',
        title: 'Privata.ai & Patient Data Network',
        kind: 'Product',
        summary: 'Co-founded a startup building SaaS for internal data-breach detection, grown from my open-source Patient Data Network.',
        tags: ['Startup', 'Privacy', 'Security'],
        image: 'images/patientdatanetwork.png',
        alt: 'Diagram of the Patient Data Network',
        lift: '10px',
        links: [{ label: 'Patient Data Network', url: 'https://medium.com/@micklynch_6905/the-patient-data-network-project-ef84a3d13781' }]
    },
    {
        id: 'openmrs-sdk',
        title: 'OpenMRS Java SDK',
        kind: 'Open source',
        summary: 'An SDK connecting the open-source OpenMRS medical record to the Privata.ai platform for secure data interaction.',
        tags: ['Java', 'SDK', 'EMR'],
        image: 'images/privataai.png',
        alt: 'Privata.ai logo',
        lift: '40px',
        links: [{ label: 'GitHub', url: 'https://github.com/Privata-ai/privata-java-sdk' }]
    }
];
