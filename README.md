# zkarmor-cli

A unified CLI interface for multiple AI assistants (Gemini, Copilot, Claude, Codex).

## Overview

zkarmor-cli acts as a single command-line interface that integrates multiple AI assistant CLIs, similar to how Docker provides a unified interface for container management. Instead of managing separate CLI tools for Gemini, GitHub Copilot, Claude, and Codex, zkarmor provides a consistent interface with commands like:

- `zkarmor session list` - List all AI chat sessions
- `zkarmor session resume <ID>` - Resume a specific session
- `zkarmor chat` - Start a new interactive chat
- And more...

## Features

- 🚀 **Unified Interface**: Single CLI for multiple AI providers
- 📝 **Session Management**: Create, list, resume, and delete sessions
- 🎯 **Provider Support**: Gemini, GitHub Copilot, Claude, and Codex
- ⚙️ **Configuration**: Customize default providers and settings
- 💾 **Persistent Sessions**: Sessions are saved and can be resumed later
- 🎨 **Colorful Output**: Beautiful terminal output with chalk

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/ramgeart/zkarmor-cli.git
cd zkarmor-cli

# Install dependencies
npm install

# Build the project
npm run build

# Link the CLI globally (optional)
npm link
```

### Using npm (when published)

```bash
npm install -g zkarmor-cli
```

## Usage

### Starting a Chat Session

```bash
# Start a new interactive chat (will prompt for provider selection)
zkarmor chat

# Start a chat with a specific provider
zkarmor chat -p gemini
zkarmor chat -p copilot
zkarmor chat -p claude
zkarmor chat -p codex

# Start a chat with a custom title
zkarmor chat -p gemini -t "My Project Discussion"
```

### Managing Sessions

```bash
# List all active sessions
zkarmor session list
zkarmor session ls

# List all sessions including completed ones
zkarmor session list -a

# Filter sessions by provider
zkarmor session list -p gemini

# Show detailed information about a session
zkarmor session show <session-id>

# Resume a session
zkarmor session resume <session-id>

# Delete a session
zkarmor session delete <session-id>
zkarmor session rm <session-id>
```

### Configuration

```bash
# Show current configuration
zkarmor config show

# Set default provider
zkarmor config set-default gemini
zkarmor config set-default copilot
```

### Help

```bash
# Show general help
zkarmor --help

# Show command-specific help
zkarmor session --help
zkarmor chat --help
zkarmor config --help
```

## Supported Providers

- **Gemini** - Google's Gemini AI
- **GitHub Copilot** - GitHub's AI pair programmer
- **Claude** - Anthropic's Claude AI
- **Codex** - OpenAI's Codex

*Note: Currently using mock implementations. Actual provider integrations will be implemented in future versions.*

## Architecture

The CLI is built with TypeScript and follows a modular architecture:

```
src/
├── index.ts              # Main CLI entry point
├── types.ts              # Type definitions
├── commands/             # Command implementations
│   ├── chat.ts          # Chat command
│   ├── session.ts       # Session management commands
│   └── config.ts        # Configuration commands
├── providers/           # AI provider implementations
│   ├── base-provider.ts # Base provider class
│   └── index.ts         # Provider factory
└── utils/               # Utility modules
    ├── session-manager.ts  # Session storage and management
    └── config-manager.ts   # Configuration management
```

## Development

### Prerequisites

- Node.js >= 16.0.0
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode
npm run dev

# Watch mode for development
npm run watch
```

### Project Structure

- `src/` - TypeScript source files
- `dist/` - Compiled JavaScript output
- `.zkarmor/` - User configuration and session data (in home directory)

## Data Storage

zkarmor-cli stores configuration and session data in your home directory:

- **Configuration**: `~/.zkarmor/config.json`
- **Sessions**: `~/.zkarmor/sessions.json`

## Roadmap

- [ ] Implement actual provider integrations
- [ ] Add interactive chat mode with REPL
- [ ] Support for streaming responses
- [ ] Session export/import functionality
- [ ] Multi-provider conversations
- [ ] Plugin system for custom providers
- [ ] Configuration profiles
- [ ] Session search and filtering
- [ ] Analytics and usage statistics

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Author

Created as part of the zkarmor project.

## Acknowledgments

Inspired by Docker CLI and various AI assistant tools.
