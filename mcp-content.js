// The MCP pilot pairs a familiar connection with the actual software roles.
// These are prepared teaching examples, not live tool calls.
export const mcpPilot = {
  title: 'MCP: a shared plug for AI tools',
  lead: 'See what MCP connects, then tell it apart from an API and an SDK.',
  analogy: 'Imagine a laptop with a USB-C port. A compatible monitor, drive, or charger can use the same kind of plug. MCP plays a similar role for an AI assistant: compatible tools can use one shared connection method, instead of needing a different custom connection for every assistant.',
  mappings: [
    { everyday: 'Laptop', ai: 'AI assistant, such as Codex or Claude Code' },
    { everyday: 'USB-C connection', ai: 'MCP connection' },
    { everyday: 'Connected devices', ai: 'Tools, files, and other information' }
  ],
  steps: [
    {
      title: 'One familiar connection',
      text: 'A laptop can connect to different compatible devices through USB-C. The devices do different jobs, but they use the same kind of connection.'
    },
    {
      title: 'The same idea for AI',
      text: 'Replace the laptop with an AI assistant and the devices with software tools. MCP gives them shared connection rules, so the assistant can find what each connected tool offers.'
    },
    {
      title: 'Ask a tool, get a result',
      text: 'The assistant sends “Read my notes” to an allowed notes tool through MCP. The tool sends the notes back. MCP defines how that request and result are exchanged.'
    }
  ],
  distinctions: [
    {
      id: 'api',
      title: 'API',
      analogy: 'A restaurant’s menu and ordering rules.',
      meaning: 'An API tells a program what it can ask another program to do, and how to ask. A task-list tool might use a task service’s API to fetch your tasks.'
    },
    {
      id: 'mcp',
      title: 'MCP',
      analogy: 'A USB-C connection for compatible devices.',
      meaning: 'MCP gives compatible AI assistants a shared way to find tools, ask them to act, and receive results. A connected tool may use an API to do its job.'
    },
    {
      id: 'sdk',
      title: 'SDK',
      analogy: 'A toolbox with ready-made parts and instructions.',
      meaning: 'An SDK gives developers ready-made code for building something. An MCP SDK helps them build a tool connection that follows MCP’s shared rules.'
    }
  ],
  boundary: 'Both sides must support MCP, and the connection must be set up. Permission settings still control what may be read or changed.',
  takeaway: 'MCP is the shared way an AI assistant connects to tools. The tools do the actual work.',
  sources: [
    { title: 'MCP explained', url: 'https://modelcontextprotocol.io/docs/getting-started/intro' },
    { title: 'How MCP connections work', url: 'https://modelcontextprotocol.io/docs/learn/architecture' },
    { title: 'An official MCP SDK', url: 'https://github.com/modelcontextprotocol/typescript-sdk' },
    { title: 'What an API is', url: 'https://developer.mozilla.org/en-US/docs/Glossary/API' }
  ]
};

// Same contract as the lesson questions in course.js.
export const mcpQuestions = [
  {
    prompt: 'Your team wants Codex and Claude Code to use the same task-list tool. What does adding MCP support give them?',
    options: [
      'The task service’s own rules for reading or saving tasks',
      'A shared way for both assistants to find and use the tool',
      'A toolkit of ready-made code for building the tool'
    ],
    answer: 1,
    explanation: 'MCP supplies shared connection rules, so compatible assistants can find and call the same tool after setup.',
    optionFeedback: [
      'Those are the task service’s API rules. An MCP tool can use that API, but MCP describes the assistant-to-tool connection.',
      'MCP supplies shared connection rules, so compatible assistants can find and call the same tool after setup.',
      'That describes an SDK. A developer may use an SDK to build an MCP connection, but the toolkit and the connection rules have different jobs.'
    ]
  },
  {
    prompt: 'Codex is helping you build an MCP tool connection. You download ready-made code and examples that handle MCP messages. What have you downloaded?',
    options: [
      'An API: rules for requesting a service’s actions',
      'MCP itself: the shared rules the connection follows',
      'An SDK: a toolkit that helps you build the connection'
    ],
    answer: 2,
    explanation: 'An SDK supplies reusable code and examples. An MCP SDK helps developers build software that follows MCP’s shared rules.',
    optionFeedback: [
      'An API describes how software can be used. The downloaded toolkit that helps you build the connection is an SDK.',
      'MCP is the standard the connection follows. Ready-made code that helps implement those rules is part of an SDK.',
      'An SDK supplies reusable code and examples. An MCP SDK helps developers build software that follows MCP’s shared rules.'
    ]
  }
];

export const mcpExam = {
  prompt: 'Claude Code reads tasks through an MCP tool. The tool calls a task service’s API, and its developer used an SDK. Which description matches their roles?',
  options: [
    'MCP connects assistant and tool; the API defines requests to the service; the SDK helped the developer build the connection.',
    'MCP provides the ready-made code; the API connects assistant and tool; the SDK handles requests to the service.',
    'MCP handles the service’s task requests; the API provides the ready-made code; the SDK is the shared AI connection standard.'
  ],
  answer: 0,
  explanation: 'These pieces work together: MCP is the common AI-tool connection, the API is how the tool asks the service for tasks, and the SDK helps developers write the software.',
  optionFeedback: [
    'These pieces work together: MCP is the common AI-tool connection, the API is how the tool asks the service for tasks, and the SDK helps developers write the software.',
    'The ready-made code comes from an SDK. In this example MCP connects the assistant to the tool, while the API describes requests to the task service.',
    'The service’s API describes its task requests. The SDK supplies ready-made code. MCP supplies the shared rules for the AI-to-tool connection.'
  ]
};
