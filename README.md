# Fusion Starter Template

A React TypeScript starter template configured for [Builder Fusion](https://www.builder.io/fusion) - the AI-powered visual development platform that lets you code visually at any scale.

## 🚀 Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn package manager
- Git

### Setup and Installation

1. **Clone or fork this repository:**
   ```bash
   # Clone
   git clone https://github.com/hgillispie/fusion-starter-template.git
   cd fusion-starter-template

   # Or fork via GitHub UI and clone your fork
   git clone https://github.com/hgillispie/your-fork.git
   cd your-fork
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will run on **http://localhost:5173** (Vite default port)

### Available Scripts

- `npm run dev` - Start development server on port 5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Setting Up Your Design System

### Option 1: Private Design System Library

If your organization has a private npm package for your design system:

```bash
# Configure npm for private registry (if needed)
npm config set @yourorg:registry https://your-registry-url.com

# Install your private design system
npm install @yourorg/design-system

# Or with authentication token
npm install @yourorg/design-system --registry https://your-registry-url.com --auth-token YOUR_TOKEN
```

### Option 2: Public Component Libraries

For publicly available design systems:

```bash
# Material-UI
npm install @mui/material @emotion/react @emotion/styled

# Ant Design
npm install antd

# Chakra UI
npm install @chakra-ui/react @emotion/react @emotion/styled

# Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Option 3: Link Additional Repositories (Workspace/Monorepo)

For teams using separate repositories for their design system or Storybook, you can set up a multi-repository workspace. This gives Builder Fusion's AI visibility across multiple codebases:

1. **Create a workspace configuration:**
   Create a `workspace.json` file in your project root:
   ```json
   {
     "folders": [
       {
         "path": ".",
         "name": "main-app"
       },
       {
         "path": "../your-design-system",
         "name": "design-system"
       },
       {
         "path": "../your-storybook",
         "name": "storybook"
       }
     ]
   }
   ```

2. **In Builder Fusion UI:**
   - Go to your [Project Settings](https://www.builder.io/c/docs/projects-git-providers#add-additional-repositories)
   - Click "Add Repository" to connect your design system or Storybook repo
   - This gives the AI context about your components across repositories


   ```

## 🤖 Creating Custom AI Instructions

Builder Fusion uses several configuration files to provide context and instructions to the AI. Here's how to set them up:

### 1. AGENTS.md File

Create an `AGENTS.md` file in your project root to provide high-level context about your project:

```markdown
# Project Overview
This is a React TypeScript application built with Vite and React Router.


## Coding Standards
- Where the AI should import your components from
- Which packages to use for what components
- Design token information
- Any other specific instructions on how to use your design system 
- Examples of good and bad usage


## Project Structure
- `/src/components` - Reusable UI components
- `/src/pages` - Page components for routing
- `/src/utils` - Utility functions
- `/src/styles` - Global styles and themes
```

### 3. .builderrules Directory

Create more granular rules for specific aspects of your codebase:

```bash
mkdir -p .builder/rules
```

Add rule files (`.md` format) for different concerns i.e:


**.builder/rules/testing.md:**
```markdown
# Testing Requirements
- Write unit tests for utility functions
- Use React Testing Library for component tests
- Maintain 80% code coverage
- Run tests before committing
```



Learn more about [AI instructions](https://www.builder.io/blog/agents-md) and [configuration files](https://www.builder.io/c/docs/projects-configuration-files).

## 📚 Indexing Your Components

Component indexing helps Builder Fusion's AI understand your design system and generate code that follows your patterns:

### Component Indexing (Enterprise)

Follow instructions listed here [component indexing](https://www.builder.io/c/docs/component-indexing).

## 🏗️ Creating a Starter Template in Fusion

To use this repository as a starter template in Builder Fusion:

### Method 1: Direct Repository Connection

1. Push your customized version to GitHub/GitLab/Bitbucket
2. Go to [Builder Fusion](https://www.builder.io/fusion)
3. Click "New Project"
4. Connect your Git provider
5. Select your starter template repository
6. Configure build settings:
   - **Setup command:** `npm install`
   - **Dev command:** `npm run dev`
   - **Port:** `5173`

### Method 2: Template Registration

For teams wanting to share this as an official template:

1. **Prepare your template:**
   - Ensure all dependencies are in `package.json`
   - Include clear documentation
   - Add example components and pages
   - Configure AGENTS.md with template-specific instructions

2. **Register as a template:**
   - Follow the [official guide](https://www.builder.io/c/docs/starter-templates#create-a-starter-template)
   - Submit your template for review
   - Once approved, it will appear in the template gallery

3. **Template structure requirements:**
   ```
   your-template/
   ├── src/
   ├── public/
   ├── package.json
   ├── README.md
   ├── AGENTS.md
   ├── .builder/
   │   └── rules/
   └── .claude/
       └── commands/
   ```

Watch the [video tutorial](https://www.youtube.com/watch?v=KEK_WcSTiuE&t=1s) for a complete walkthrough.

## 📖 Additional Resources

- [Builder Fusion Documentation](https://www.builder.io/c/docs/fusion)
- [Getting Started with Fusion](https://www.builder.io/c/docs/get-started-fusion)
- [Creating Starter Templates](https://www.builder.io/c/docs/create-a-starter-template)
- [Connecting Git Providers](https://www.builder.io/c/docs/projects-git-providers)
- [Configuration Files Guide](https://www.builder.io/c/docs/projects-configuration-files)
- [AGENTS.md Best Practices](https://www.builder.io/blog/agents-md)
- [Component Indexing](https://www.builder.io/c/docs/component-indexing)
- [Video Tutorial: Creating Templates](https://www.youtube.com/watch?v=KEK_WcSTiuE&t=1s)

## 🤝 Contributing

Feel free to fork this template and customize it for your team's needs. If you have improvements that could benefit others, please submit a pull request!

## 📝 License

MIT License - feel free to use this starter template for any project.

---

Built with ❤️ for [Builder Fusion](https://www.builder.io/fusion) developers
