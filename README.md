# Resource Allocation Graph (RAG) Simulator

A graphical simulator for demonstrating deadlock detection in operating systems using Resource Allocation Graphs (RAG). Built with React, TypeScript, and modern web technologies.

## Overview

This interactive tool allows users to visualize and understand how deadlocks occur in operating systems through the Resource Allocation Graph model. Users can create processes and resources, establish allocation and request edges, and detect deadlocks using cycle detection algorithms.

## Features

- **Interactive Graph Creation**: Add processes and resources with drag-and-drop functionality
- **Edge Management**: Create allocation (resource to process) and request (process to resource) edges
- **Deadlock Detection**: Automatic cycle detection to identify deadlocks
- **Visual Feedback**: Color-coded nodes and edges with real-time status updates
- **Keyboard Shortcuts**: Efficient navigation and editing
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React hooks with custom state management
- **Package Manager**: Bun
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher) or Bun
- npm, yarn, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RAG-simulation
```

2. Install dependencies:
```bash
bun install
# or
npm install
```

3. Start the development server:
```bash
bun run dev
# or
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
bun run build
# or
npm run build
```

## Usage

### Basic Operations

1. **Add Processes**: Press `P` or use the toolbar to add process nodes
2. **Add Resources**: Press `R` or use the toolbar to add resource nodes
3. **Connect Nodes**: Press `C` to enter connect mode, then click on nodes to create edges
4. **Delete Elements**: Press `D` to enter delete mode, then click on nodes or edges to remove them
5. **Select Mode**: Press `V` or `Escape` to enter selection mode for dragging nodes

### Edge Types

- **Allocation Edge** (Resource → Process): Solid line indicating a resource is allocated to a process
- **Request Edge** (Process → Resource): Dashed line indicating a process is requesting a resource

### Deadlock Detection

- Press `Enter` or click the "Detect Deadlock" button to run cycle detection
- Deadlocked processes and edges are highlighted in red
- Status bar shows detection results and graph statistics

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `P` | Add Process mode |
| `R` | Add Resource mode |
| `C` | Connect mode |
| `D` | Delete mode |
| `V` / `Escape` | Select mode |
| `Enter` | Detect deadlock |

## Project Structure

```
src/
├── components/
│   ├── DeadlockSimulator.tsx    # Main simulator component
│   ├── deadlock/                # Deadlock-specific components
│   │   ├── Canvas.tsx          # Main canvas for graph rendering
│   │   ├── Toolbar.tsx         # Control toolbar
│   │   ├── StatusBar.tsx       # Status and information display
│   │   ├── Legend.tsx          # Graph legend
│   │   ├── ProcessNode.tsx     # Process node component
│   │   ├── ResourceNode.tsx    # Resource node component
│   │   └── EdgesSVG.tsx        # Edge rendering component
│   └── ui/                     # Reusable UI components (shadcn/ui)
├── hooks/
│   └── useDeadlockSimulator.ts # Main simulation logic hook
├── types/
│   └── deadlock.ts             # TypeScript type definitions
├── pages/
│   ├── Index.tsx               # Main page
│   └── NotFound.tsx            # 404 page
└── lib/
    └── utils.ts                # Utility functions
```

## Algorithm

The deadlock detection uses a cycle detection algorithm on the Resource Allocation Graph:

1. **Graph Construction**: Processes and resources form nodes, edges represent allocation/request relationships
2. **Cycle Detection**: Uses DFS (Depth-First Search) to identify cycles in the graph
3. **Deadlock Identification**: Any cycle in the graph indicates a potential deadlock

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -am 'Add new feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

**Divyansh Jaiswal**

## Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/) components
- Icons provided by [Lucide React](https://lucide.dev/)
- Operating Systems concepts and Resource Allocation Graph theory