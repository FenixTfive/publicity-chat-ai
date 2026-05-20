# AdSpace Prime AI

A modern, secure, and domain-driven AI Chatbot assistant integrated with an advertising showcase catalog for physical billboard spaces. The application is built entirely in **TypeScript** across a decoupled **NestJS (backend)** and **Vite + React (frontend)** architecture.

The chatbot reads inventory pricing, dimensions, and availability from an Excel spreadsheet database while strictly guaranteeing the security and confidentiality of internal client contracts, notes, and private contact lines.

---

## 🚀 Key Features

*   💬 **Robust Real-Time Chat**: Driven by **WebSockets (Socket.io)** with automatic resilience routing that falls back to **HTTP REST POST** queries if sockets are offline.
*   🛡️ **Double-Layer Data Security**: 
    1.  **Service Pruning**: Raw records are filtered in-memory, discarding confidential columns (`ClientName`, `ContactPhone`, `ContractValue`, `InternalNotes`).
    2.  **DTO Serialization**: NestJS `ClassSerializerInterceptor` strictly serializes and white-lists properties using `class-transformer` decorators, ensuring data safety.
*   🧠 **Provider-Agnostic LLM Adapters**: Toggle between **Google Gemini**, **OpenAI GPT**, and **Anthropic Claude** seamlessly via environment variables at runtime.
*   📚 **Interactive Swagger API Docs**: Explore schemas, endpoints, and test requests live at `/api/docs`.
*   📦 **Domain-Driven Design**: Highly clean code layout separating domains (`chat`, `inventory`, `common`) on both client and server codebases.

---

## 📁 Repository Directory Structure

```text
publicity-chat/
├── server/                         # NestJS Backend (Independent Node/TS Project)
│   ├── package.json
│   ├── src/
│   │   ├── common/                 # Logging middleware domain
│   │   ├── inventory/              # Excel parser and inventory database domain
│   │   │   ├── dto/
│   │   │   │   └── billboard-public.dto.ts
│   │   │   ├── inventory.controller.ts
│   │   │   ├── inventory.service.ts
│   │   ├── chat/                   # AI completions and websocket gateway domain
│   │   │   ├── llm/                # Google Gemini, OpenAI, Claude adapters
│   │   │   ├── dto/                # Chat validations (incoming/outgoing)
│   │   │   │   ├── chat-message.dto.ts
│   │   │   │   └── chat-response.dto.ts
│   │   │   ├── chat.controller.ts
│   │   │   ├── chat.gateway.ts
│   │   │   ├── chat.service.ts
│   │   ├── shared/                 # Local backend type contracts
│   │   │   └── types.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── inventory.xlsx              # Mock Database (Excel sheet)
└── client/                         # Vite + React Frontend (Independent Node/TS Project)
    ├── package.json
    ├── src/
    │   ├── features/
    │   │   ├── inventory/          # Showcase catalogs and card components
    │   │   │   └── components/
    │   │   │       ├── BillboardCard.tsx
    │   │   │       └── BillboardCatalog.tsx
    │   │   ├── chat/               # Floating chat UI bubble and socket hooks
    │   │   │   ├── hooks/
    │   │   │   │   └── useChatSocket.ts
    │   │   │   └── components/
    │   │   │       ├── Chatbot.tsx
    │   │   │       └── Chatbot.css
    │   ├── types.ts                # Local client type contracts
    │   ├── App.tsx
    │   └── index.css
```

---

## 🛠️ Technology Stack

*   **Backend**: [NestJS](https://nestjs.com/) (v10), [Socket.io](https://socket.io/), [XLSX Sheets](https://github.com/SheetJS/sheetjs), [@nestjs/swagger](https://docs.nestjs.com/openapi/introduction)
*   **Frontend**: [React](https://react.dev/) (v18), [Vite](https://vitejs.dev/), [Socket.io-client](https://socket.io/docs/v4/client-api/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/) (Enforced Strict Typing on both ends)
*   **Styling**: Pure CSS3 variables, glassmorphism UI overlays, fluid floating animations.

---

## ⚡ Quick Start

### Prerequisites
*   Node.js (v18 or higher)
*   An API Key for your choice of AI Provider (Gemini, OpenAI, or Claude)

### 1. Backend Setup
1. Navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `server/` directory:
   ```env
   PORT=3001
   AI_PROVIDER=gemini # Toggle: 'gemini', 'openai', or 'claude'

   GEMINI_API_KEY=your_gemini_api_key
   OPENAI_API_KEY=your_openai_api_key
   ANTHROPIC_API_KEY=your_anthropic_api_key
   ```
4. Spin up the dev server:
   ```bash
   npm run start:dev
   ```
   *The server runs on `http://localhost:3001`.*
   *View the interactive API Docs: **`http://localhost:3001/api/docs`***

### 2. Frontend Setup
1. Open a new terminal tab and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `client/` directory:
   ```env
   VITE_BACKEND_URL=http://localhost:3001
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```
   *The browser app launches on `http://localhost:3000`.*

---

## 🧪 Testing and Verification
Unit tests are fully implemented on the backend to audit parsing, security filtering, and logging middlewares:
```bash
cd server
npm run test
```

---

## 🔒 Security Design
The physical Excel spreadsheet (`server/inventory.xlsx`) includes internal metrics like `ClientName`, `ContactPhone`, `ContractValue`, and `InternalNotes` to mock a live enterprise setup.

1.  **In-Memory Sanitization**: Inside `InventoryService`, the parser manually maps properties to a secure public structure (`BillboardPublic`) skipping private fields entirely.
2.  **Context-Only LLM Feeding**: The LLM prompt is injected *only* with the sanitized public string context; it has no network paths or variables leading to private data rows.
3.  **ClassSerializer Enforcements**: Any requests calling `/api/inventory` are processed by ClassSerializer which filters responses using `BillboardPublicDto`, providing absolute protection against data leaks.
