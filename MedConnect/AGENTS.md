## MedConnect — guia rápido para agentes (Cursor/VSCode)

- **Contexto**: este repo é um bundle de UI do MedConnect (Vite + React). O alias `@` aponta para `src/`.
- **Relatório vivo do projeto + RBAC**: `docs/RELATORIO-PROJETO-MediConnect.md` — atualize ao entregar features; novas telas devem respeitar `src/app/config/rbac.tsx`.
- **Como rodar**: `npm i` e `npm run dev`.
- **Padrões**:
  - **Reuso primeiro**: procure componentes em `src/app/components/ui/` e `src/app/components/clinic/` antes de criar algo novo.
  - **TypeScript**: evite `any`; prefira tipos/props explícitos quando adicionar APIs novas.
  - **Imports**: prefira `@/...` em vez de caminhos relativos longos.
- **Ao implementar**:
  - mantenha consistência visual com os componentes já usados (MUI/Radix/Tailwind);
  - evite refactors grandes sem necessidade; foque no objetivo da mudança.
