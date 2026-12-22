/* ============================================================
   Projects — shown in the Projects section of index.html.

   To add a project, copy one of the objects below and edit it.
   Order here is the order on the page.

   Fields
     id        short unique slug (used as the card's anchor: index.html#id)
     title     project name
     kind      one of: "Open source", "Research", "Product", "Experiment"
               (the filter chips are built from these)
     summary   one or two sentences
     tags      short keywords
     image     path under images/ (optional)
     alt       describes the image for screen readers (optional)
     lift      gap between the image and the line under it, e.g. '14px'
               (optional; default is standing on the line)
     video     YouTube embed URL (optional): adds a "Watch the video" link
               that plays the video in place of the image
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
