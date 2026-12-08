/* ============================================================
   Projects — the single source of truth for the site.

   To add a project, copy one of the objects below and edit it.
   It appears on projects.html automatically, and on the home
   page too if `featured: true`.

   Fields
     id        short unique slug (used in the URL: projects.html#id)
     title     project name
     kind      one of: "Open source", "Research", "Product", "Experiment"
               (the filter chips on projects.html are built from these)
     summary   one or two sentences for the card
     details   optional longer paragraph(s) shown in the detail view
     tags      short keywords
     image     path under images/ (optional)
     video     YouTube embed URL (optional, shown in the detail view)
     links     [{ label, url }]
     featured  true to show on the home page
   ============================================================ */

window.PROJECTS = [
    {
        id: 'healthcare-agents-collective',
        title: 'The Healthcare Agents Collective',
        kind: 'Open source',
        summary: 'A team of AI agents (orchestration, triage and FHIR) that collaborate over Google\'s A2A protocol to deliver better patient care.',
        details: 'Each agent has a narrow job and talks to the others over the open Agent-to-Agent protocol. An orchestrator routes the request, a triage agent reasons about urgency, and a FHIR agent pulls real clinical context, so the collective behaves like a small care team rather than a single chatbot.',
        tags: ['Multi-agent', 'A2A', 'FHIR'],
        image: 'images/thac_image.png',
        links: [{ label: 'GitHub', url: 'https://github.com/micklynch/health-agents-collective' }],
        featured: true
    },
    {
        id: 'mcp-fhir',
        title: 'MCP Server for FHIR',
        kind: 'Open source',
        summary: 'Query a FHIR server in plain language, e.g. "patients called John Smith over 55 taking diphenhydramine".',
        details: 'A Model Context Protocol server that exposes a HAPI FHIR endpoint as tools an LLM can call. Clinicians and analysts can ask questions in plain English instead of writing FHIR search syntax.',
        tags: ['MCP', 'FHIR', 'NLP'],
        image: 'images/hapi-mcp.png',
        links: [{ label: 'GitHub', url: 'https://github.com/micklynch/hapi-mcp' }],
        featured: true
    },
    {
        id: 'referwell',
        title: 'ReferWell',
        kind: 'Open source',
        summary: 'Streamlines patient referrals between family doctors and specialists, improving coordination of care.',
        tags: ['Care coordination', 'Workflow'],
        image: 'images/referwell.png',
        video: 'https://www.youtube.com/embed/f30TH-g13vs',
        links: [{ label: 'Read on Medium', url: 'https://medium.com/p/b37f5a6458da' }],
        featured: true
    },
    {
        id: 'providence',
        title: 'AI Products at Providence',
        kind: 'Product',
        summary: 'Led AI product initiatives reaching millions of patients, reducing clinical workload and improving patient engagement.',
        details: 'Owned the roadmap for AI products inside a large health system, taking initiatives from pilot to production, driving adoption across care teams, and operationalising product strategy.',
        tags: ['Health system', 'Product strategy'],
        image: 'images/providence.png',
        links: [{ label: 'Providence Innovation', url: 'https://innovation.providence.org/' }],
        featured: true
    },
    {
        id: 'hospitalgpt',
        title: 'HospitalGPT',
        kind: 'Experiment',
        summary: 'AI agents (AutoGen, GPT-4, Mixtral) managing a simulated patient population, a look at what AI could do for healthcare administration.',
        tags: ['Agents', 'Simulation'],
        image: 'images/hospitalgpt.png',
        links: [{ label: 'Read on Medium', url: 'https://medium.com/@micklynch_6905/hospitalgpt-managing-a-patient-population-with-autogen-powered-by-gpt-4-mixtral-8x7b-ef9f54f275f1' }]
    },
    {
        id: 'medical-imaging',
        title: 'AI for Medical Imaging',
        kind: 'Research',
        summary: 'Co-developed FibrosisNet for predicting pulmonary fibrosis, and led deployment of COVIDNet with pharma and hospitals including Boston Children\'s.',
        tags: ['Research', 'Computer vision'],
        image: 'images/fibrosisnet.png',
        links: [{ label: 'FibrosisNet paper', url: 'https://arxiv.org/abs/2103.04008' }]
    },
    {
        id: 'privata',
        title: 'Privata.ai & Patient Data Network',
        kind: 'Product',
        summary: 'Co-founded a startup building SaaS for internal data-breach detection, grown from my open-source Patient Data Network.',
        tags: ['Startup', 'Privacy', 'Security'],
        image: 'images/patientdatanetwork.png',
        links: [{ label: 'Patient Data Network', url: 'https://medium.com/@micklynch_6905/the-patient-data-network-project-ef84a3d13781' }]
    },
    {
        id: 'openmrs-sdk',
        title: 'OpenMRS Java SDK',
        kind: 'Open source',
        summary: 'An SDK connecting the open-source OpenMRS medical record to the Privata.ai platform for secure data interaction.',
        tags: ['Java', 'SDK', 'EMR'],
        image: 'images/privataai.png',
        links: [{ label: 'GitHub', url: 'https://github.com/Privata-ai/privata-java-sdk' }]
    }
];
