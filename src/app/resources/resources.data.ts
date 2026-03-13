export interface Resource {
  title: string;
  desc: string;
  icon: string;
  tag: string;
  url: string;
}

export const RESOURCES = {
  design: {
    tools: [
      { title: 'Figma', desc: 'The industry-standard free design and prototyping tool. Start here.', icon: '✏️', tag: 'Design Tool', url: 'https://www.figma.com' },
      { title: 'Coolors', desc: 'Generate beautiful colour palettes in seconds. Great for branding.', icon: '🎨', tag: 'Colour', url: 'https://coolors.co' },
      { title: 'Adobe Colour Wheel', desc: 'Explore colour harmonies and build cohesive brand palettes.', icon: '🌈', tag: 'Colour', url: 'https://color.adobe.com' },
      { title: 'Adobe Firefly', desc: 'AI-powered image generation tool built right into Adobe\'s suite.', icon: '🔥', tag: 'AI for Design', url: 'https://firefly.adobe.com' },
      { title: 'Canva AI', desc: 'Design with AI-powered suggestions, image gen, and templates.', icon: '🖼️', tag: 'AI for Design', url: 'https://www.canva.com/ai-image-generator' },
    ] as Resource[],
    learning: [
      { title: 'Google Fonts', desc: 'Free, open-source fonts for every project. Pair beautifully with Figma.', icon: '🔤', tag: 'Typography', url: 'https://fonts.google.com' },
      { title: 'Nielsen Norman Group', desc: 'The gold standard for UX research articles and best practices.', icon: '📖', tag: 'UX Research', url: 'https://www.nngroup.com/articles' },
      { title: 'WCAG Accessibility Guidelines', desc: 'Learn how to make your designs accessible for everyone.', icon: '♿', tag: 'Accessibility', url: 'https://www.w3.org/WAI/standards-guidelines/wcag' },
      { title: 'Figma Text Styles Tutorial', desc: 'Master text styles and auto layout in Figma from scratch.', icon: '▶️', tag: 'Tutorial', url: 'https://www.youtube.com/watch?v=_pNVgxJOFMI' },
      { title: 'FigJam User Flow Template', desc: 'Map user journeys visually with this free Figma template.', icon: '🗺️', tag: 'Template', url: 'https://www.figma.com/templates/user-flow-template' },
    ] as Resource[],
    inspiration: [
      { title: 'Behance', desc: 'Discover world-class design portfolios and get inspired.', icon: '💼', tag: 'Portfolio', url: 'https://www.behance.net' },
      { title: 'Dribbble', desc: 'A community of designers sharing screenshots of their work.', icon: '🏀', tag: 'Inspiration', url: 'https://dribbble.com' },
    ] as Resource[],
  },
  product: {
    frameworks: [
      { title: 'AARRR Metrics Framework', desc: 'The pirate metrics framework: Acquisition, Activation, Retention, Referral, Revenue.', icon: '🏴‍☠️', tag: 'Metrics', url: 'https://www.productplan.com/glossary/aarrr-framework' },
      { title: 'RICE Prioritisation Framework', desc: 'Score features by Reach, Impact, Confidence, Effort to prioritise your roadmap.', icon: '⚖️', tag: 'Prioritisation', url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers' },
      { title: 'How to Write User Stories', desc: 'Atlassian\'s guide to writing clear, effective user stories for your team.', icon: '📝', tag: 'Agile', url: 'https://www.atlassian.com/agile/project-management/user-stories' },
      { title: 'Design Critique Framework', desc: 'Use \'I like / I wish / What if\' to give and receive great design feedback.', icon: '💬', tag: 'Feedback', url: 'https://www.designbetter.co/design-thinking/feedback' },
    ] as Resource[],
    templates: [
      { title: 'PRD Template (Notion)', desc: 'A ready-to-use Product Requirements Document template. Duplicate and go.', icon: '📄', tag: 'Template', url: 'https://www.notion.so/templates/product-requirements-document' },
      { title: 'Competitive Analysis Template', desc: 'Map your competitors side-by-side with this structured Smartsheet template.', icon: '🗂️', tag: 'Template', url: 'https://www.smartsheet.com/competitive-analysis-template' },
      { title: 'Product Case Study Template', desc: 'Structure your PM case studies professionally for interviews and portfolios.', icon: '📋', tag: 'Template', url: 'https://www.notion.so/templates/product-case-study' },
      { title: 'ProductPlan — Roadmap Tool', desc: 'Build, share, and present beautiful product roadmaps.', icon: '🗺️', tag: 'Tool', url: 'https://www.productplan.com' },
    ] as Resource[],
    learning: [
      { title: 'Lenny\'s Newsletter', desc: 'The best PM newsletter on the internet. Weekly insights from top PMs.', icon: '📬', tag: 'Newsletter', url: 'https://www.lennysnewsletter.com' },
      { title: 'Product School Free Courses', desc: 'Free PM courses, webinars, and resources from Product School.', icon: '🎓', tag: 'Course', url: 'https://productschool.com/free-product-management-resources' },
      { title: 'SimilarWeb', desc: 'Research any website\'s traffic, audience, and competitors for free.', icon: '🌐', tag: 'Market Research', url: 'https://www.similarweb.com' },
      { title: 'Linear', desc: 'The tool engineering and PM teams use to plan, track and ship products.', icon: '⚡', tag: 'Tool', url: 'https://linear.app' },
    ] as Resource[],
  },
  ai: {
    started: [
      { title: 'Elements of AI', desc: 'A free online course introducing AI basics. Perfect for complete beginners.', icon: '🧩', tag: 'Free Course', url: 'https://www.elementsofai.com' },
      { title: 'Learn Prompting', desc: 'The most comprehensive free guide to prompt engineering on the internet.', icon: '📚', tag: 'Prompting', url: 'https://learnprompting.org' },
      { title: 'Anthropic Prompt Engineering Guide', desc: 'Official guide from Anthropic on how to write great prompts for Claude.', icon: '🧠', tag: 'Prompting', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
      { title: 'There\'s An AI For That', desc: 'The largest database of AI tools — find the right tool for any job.', icon: '🔍', tag: 'AI Tools', url: 'https://theresanaiforthat.com' },
      { title: 'Claude by Anthropic', desc: 'A powerful, safe AI assistant. Use it for writing, coding, analysis, and more.', icon: '🤖', tag: 'AI Assistant', url: 'https://claude.ai' },
    ] as Resource[],
    build: [
      { title: 'Claude Code Docs', desc: 'Official docs for Claude Code — build real projects in your terminal with AI.', icon: '💻', tag: 'Claude Code', url: 'https://docs.anthropic.com/en/docs/claude-code' },
      { title: 'Anthropic API Docs', desc: 'Everything you need to start building apps powered by Claude\'s API.', icon: '🔌', tag: 'API', url: 'https://docs.anthropic.com' },
      { title: 'Make — Automation Tool', desc: 'Build no-code automations connecting your favourite apps with AI.', icon: '⚙️', tag: 'Automation', url: 'https://www.make.com' },
      { title: 'n8n — Open Source Automation', desc: 'Free, self-hostable workflow automation. Connect any tool to AI.', icon: '🔗', tag: 'Automation', url: 'https://n8n.io' },
      { title: 'Hugging Face', desc: 'Explore and use thousands of open-source AI models for free.', icon: '🤗', tag: 'AI Models', url: 'https://huggingface.co' },
      { title: 'Replit', desc: 'Build and run code in the browser. Great for AI projects without local setup.', icon: '🚀', tag: 'Build', url: 'https://replit.com' },
    ] as Resource[],
    community: [
      { title: 'Zindi — African AI Community', desc: 'Africa\'s largest data science and AI competition platform. Build and compete.', icon: '🌍', tag: 'Africa', url: 'https://zindi.africa' },
      { title: 'AI4D Africa', desc: 'AI research and projects focused on African development challenges.', icon: '🌐', tag: 'Africa', url: 'https://ai4d.ai' },
      { title: 'Anthropic AI Safety Research', desc: 'Learn how Anthropic thinks about building safe and beneficial AI.', icon: '🛡️', tag: 'AI Safety', url: 'https://www.anthropic.com/research' },
      { title: 'UNESCO AI Ethics', desc: 'Global guidelines for ethical and responsible use of AI.', icon: '⚖️', tag: 'Ethics', url: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics' },
    ] as Resource[],
  },
};

export type TrackKey = 'design' | 'product' | 'ai';
export const TRACK_COLORS: Record<TrackKey, string> = {
  design: '#6B2D8B',
  product: '#1A6B3C',
  ai: '#1A3F6B',
};
