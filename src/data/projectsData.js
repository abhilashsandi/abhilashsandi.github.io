import one from '../assets/svg/projects/one.svg'
import two from '../assets/svg/projects/two.svg'
import three from '../assets/svg/projects/three.svg'
import four from '../assets/svg/projects/four.svg'
import five from '../assets/svg/projects/five.svg'
import six from '../assets/svg/projects/six.svg'
import seven from '../assets/svg/projects/seven.svg'
import eight from '../assets/svg/projects/eight.svg'
import nine from '../assets/svg/projects/nine.svg'
import ten from '../assets/svg/projects/ten.svg'
import eleven from '../assets/svg/projects/eleven.svg'
import twelve from '../assets/svg/projects/twelve.svg'
import thirteen from '../assets/svg/projects/thirteen.svg'

const gh = (repo) => `https://github.com/abhilashsandi/${repo}`

export const projectsData = [
    {
        id: 1,
        projectName: 'Verizon (Frontier) Marketing Platform',
        projectDesc: `Leading the move of marketing landing pages and lead forms from Salesforce
        Marketing Cloud to Next.js 16, React 19 and TypeScript: a configuration-driven form platform
        on Next.js API routes and MongoDB, shipped with Docker, Terraform and GitHub Actions to Azure.`,
        tags: ['Next.js 16', 'React 19', 'MongoDB', 'Azure'],
        code: '',
        demo: '',
        image: five
    },
    {
        id: 2,
        projectName: 'Garage Platform (server-driven UI)',
        projectDesc: `Server-driven UI with team-owned slices: a platform team owns how screens are
        stored, checked and drawn, and the vehicles and upkeep teams own their screens and data.
        Web, an Expo app and a studio.`,
        tags: ['Next.js', 'Expo', 'GraphQL', 'DynamoDB'],
        code: gh('garage-platform'),
        demo: '',
        image: six
    },
    {
        id: 3,
        projectName: 'Goosehead Insurance Quoting Platform',
        projectDesc: `Agent and customer portals for home and auto insurance quote-to-bind workflows,
        built on a Node.js/Express backend with a configuration-based carrier system and a
        React/Next.js frontend in an Nx monorepo.`,
        tags: ['React', 'Next.js', 'Node.js', 'TypeScript'],
        code: '',
        demo: 'https://quote.goosehead.com/',
        image: three
    },
    {
        id: 4,
        projectName: 'Walmart Canada & Mexico Search',
        projectDesc: `Led the phased migration of the Canada and Mexico search codebases into a unified
        US platform, and built React/TypeScript frontend features alongside Node.js/GraphQL backend
        services for search, coupons, and subscriptions.`,
        tags: ['React', 'TypeScript', 'GraphQL', 'Node.js'],
        code: '',
        demo: 'https://www.walmart.ca/en',
        image: four
    },
    {
        id: 5,
        projectName: 'Weather SDUI',
        projectDesc: `Stored json-render layouts plus live data, drawn by Next.js 16 and an Expo app
        from the same JSON. Hono BFF, GraphQL Federation, a DynamoDB screen registry, and a studio
        with publish, rollback and AI-proposed layout changes.`,
        tags: ['Next.js 16', 'Expo', 'Hono', 'json-render'],
        code: gh('weather-sdui'),
        demo: '',
        image: seven
    },
    {
        id: 6,
        projectName: 'MCP Gateway',
        projectDesc: `NestJS gateway for MCP servers with JWT auth, per-tool permissions, Redis rate
        limits and an audit log, plus a Next.js 16 console with TanStack Table, Radix and a
        Claude "ask the logs" panel.`,
        tags: ['NestJS', 'MCP', 'Next.js 16', 'Claude'],
        code: gh('mcp-gateway'),
        demo: '',
        image: eight
    },
    {
        id: 7,
        projectName: 'EvalDeck',
        projectDesc: `Eval suites for a RAG pipeline: pgvector retrieval, a Claude judge, regression
        diffs between runs and a CI gate.`,
        tags: ['Next.js 16', 'pgvector', 'Prisma', 'LLM evals'],
        code: gh('evaldeck'),
        demo: '',
        image: nine
    },
    {
        id: 8,
        projectName: 'FormPilot',
        projectDesc: `Describe a form, get an accessible one: TanStack Start, Form and Table, Radix,
        Zod and Drizzle on Postgres, with Claude structured output.`,
        tags: ['TanStack Start', 'Radix', 'Zod', 'Claude'],
        code: gh('formpilot'),
        demo: '',
        image: ten
    },
    {
        id: 9,
        projectName: 'API Studio',
        projectDesc: `OpenAPI spec in, developer portal out: React 19 streaming, governance scoring
        and a Claude tool-use assistant that writes typed TanStack Query hooks.`,
        tags: ['Next.js 16', 'OpenAPI', 'TanStack Query', 'Claude'],
        code: gh('api-studio'),
        demo: '',
        image: eleven
    },
    {
        id: 10,
        projectName: 'SpecDrift',
        projectDesc: `Checks a pull request against its OpenSpec and OpenAPI specs; every finding cites
        a spec line and a diff hunk.`,
        tags: ['Fastify', 'Next.js 16', 'Prisma', 'Claude'],
        code: gh('specdrift'),
        demo: '',
        image: twelve
    },
    {
        id: 11,
        projectName: 'HomeScribe',
        projectDesc: `Plain-English Home Assistant automations, checked against your real entities and
        saved only after you approve.`,
        tags: ['Next.js 16', 'TanStack Query', 'Radix', 'Claude'],
        code: gh('homescribe'),
        demo: '',
        image: thirteen
    },
    {
        id: 12,
        projectName: 'Website Builder',
        projectDesc: `Website builder tool allows users to design and create websites
        without having to edit code. Users can do everything, without designers and
        developers. Website Builder is built to make creating websites as easy as possible`,
        tags: ['React', 'Redux', 'Node.js'],
        code: 'https://github.com/orgs/One-com/teams/developers/repositories',
        demo: 'https://www.one.com/en/websitebuilder',
        image: one
    },
    {
        id: 13,
        projectName: 'wavemaker',
        projectDesc: `WaveMaker Platform combines rapid application Development (RAD)
        with PAAS (Platform As A Service) for customers wanting speedy creation of custom
        Apps that are browser delivered (responsive web) or device installed (hybrid mobile
        apps).`,
        tags: ['Angular', 'jQuery', 'Bootstrap'],
        code: 'https://github.com/wavemaker/wavemaker-app-runtime',
        demo: 'https://www.wavemaker.com/',
        image: two
    }
]


// Do not remove any fields.
// Leave it blank instead as shown below

/* 
{
    id: 1,
    projectName: 'Car Pooling System',
    projectDesc: '',
    tags: ['Flutter', 'React'],
    code: '',
    demo: '',
    image: ''
}, 
*/