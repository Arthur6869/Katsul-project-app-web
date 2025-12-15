
  # Katsul Lamem

  Este repositório contém o projeto web "Katsul Lamem" — um sistema de cardápio online com área administrativa.

  O design original está no Figma: https://www.figma.com/design/1bVb2qe7jwKgCEaZgigsAn/Katsul-Lamem

  **Tecnologias principais**
  - Vite + React (TSX)
  - TypeScript
  - Supabase (funções e armazenamento presentes em `src/supabase`)

  **Principais funcionalidades**
  - Catálogo / cardápio de produtos (`src/components/MenuPage.tsx`, `ProductCard.tsx`)
  - Seleção de localização / restaurante (`LocationSelector.tsx`, `ChangeLocationModal.tsx`)
  - Área administrativa (login e painel): `AdminLoginModal.tsx`, `AdminDashboard.tsx`, `AdminButton.tsx`
  - Fluxo de pagamento e modal de checkout (`PaymentModal.tsx`)
  - Geração de PDF e funções de servidor (ex.: `supabase/functions/server/pdf-generator.tsx`)
  - Buscas, filtros por categoria e abas de categorias (`SearchHeader.tsx`, `CategoryTabs.tsx`)

  ---

  ## Como iniciar (desenvolvimento)

  1. Clone o repositório (ou use o que já está local):

  ```bash
  git clone https://github.com/Arthur6869/Katsul-project-app-web.git
  cd Katsul-project-app-web
  ```

  2. Instale dependências:

  ```bash
  npm install
  ```

  3. Variáveis de ambiente

  Crie um arquivo `.env` na raiz (não comitar chaves sensíveis). Exemplo das variáveis usadas pelo projeto (ajuste conforme sua instância Supabase):

  ```
  VITE_SUPABASE_URL=https://xxxx.supabase.co
  VITE_SUPABASE_ANON_KEY=your-public-anon-key
  VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # apenas se necessário para funções server
  ```

  4. Rodar em modo dev:

  ```bash
  npm run dev
  ```

  5. Build para produção:

  ```bash
  npm run build
  npm run preview   # opcional para testar build localmente
  ```

  ---

  ## Como o sistema funciona (visão geral)

  - Usuário: navega pelo cardápio, escolhe localização/restaurante, adiciona itens ao pedido e finaliza via modal de pagamento.
  - Administrador: entra pela interface de admin para gerenciar o cardápio, visualizar pedidos e gerar documentos (PDFs) quando aplicável.
  - O projeto separa componentes de UI em `src/components` e utilitários em `src/utils`.
  - Integrações com backend (Supabase) estão em `src/supabase`, incluindo funções serverless para lógicas específicas (ex.: geração de PDF).

  ---

  ## Estrutura relevante do repositório

  - `src/` — código fonte React/TSX
  - `src/components/` — componentes reutilizáveis (Admin, Menu, UI)
  - `src/supabase/functions/server/` — funções de servidor (PDF, etc.)
  - `package.json` — scripts e dependências

  ---

  ## Boas práticas e recomendações

  - Não comite chaves e arquivos sensíveis: verifique `.gitignore` (ex.: `node_modules/`, `.env`).
  - Use chaves de teste em desenvolvimento e variáveis ambientes seguras em produção.
  - Para deploy, considere serviços como Vercel, Netlify ou um backend com suporte às funções do Supabase.

  ---

  ## Contato / Suporte

  Se precisar de ajuda instalando ou configurando o Supabase, ou quiser que eu adicione um `README` mais detalhado com instruções de deploy/CI, me avise.

  ---

  _Arquivo atualizado localmente e commit/push realizado no repositório remoto._
  