# Relatório do projeto MediConnect

> **Documento vivo:** atualize este arquivo sempre que houver decisões de produto, mudanças de arquitetura ou novas funcionalidades. Última revisão: **2026-03-28**.

---

## 1. Sumário executivo

O MediConnect é uma aplicação web de gestão clínica (frontend **React + Vite + TypeScript**) integrada a um **backend CRUD em Java/Spring Boot** com **H2** (console habilitada). O acesso é organizado por **perfis (RBAC)**. Identificadores internos numéricos por tipo de usuário (token) são gerados no servidor e **não são expostos** nas APIs de resposta ao cliente.

---

## 2. Histórico do que foi combinado (conversa → entregas)

| Tema | O que foi feito |
|------|-----------------|
| Regras Cursor/VSCode no projeto MedConnect | `.cursor/rules/`, `AGENTS.md`, `.vscode/settings.json` |
| Backend CRUD Paciente | Spring Boot + JPA + H2; token paciente **11 dígitos**; CRUD por email nas rotas públicas (sem expor token) |
| Médico e Secretária | Mesmo padrão: **7** e **6** dígitos; `/api/doctors`, `/api/secretaries` |
| CORS / proxy | `CorsConfig` no backend; `vite.config.ts` proxy `/api` → `8081` |
| Frontend cadastros | `fetch` + `medconnectApi.ts`; modais/listas ligados ao backend |
| Login | `POST /api/auth/login` (email + tipo); sessão em `localStorage` |
| Cadastro simples na tela de login | Nome + email + tipo; cria no backend e entra |
| Cadastro complementar (paciente) | Rota `/cadastro-complementar`; perfil extra em `localStorage`; sync parcial (telefone/data) no backend |
| Prontuário com dados do logado | Paciente: nome/email + perfil complementar + API; evolução contínua |
| **RBAC alinhado ao documento de perfis** | Médico, Secretária, Gestor, Paciente: `config/rbac.tsx` + rotas; área **`/paciente/*`** (início, exames, laudos, consultas, perfil); prontuário/laudos clínicos só **Médico/Gestor**; **Gestor** no backend (`/api/managers`, token 8 dígitos) |

---

## 3. Stack e repositório

| Camada | Tecnologia |
|--------|------------|
| Frontend | React 18, Vite 6, TypeScript, Tailwind, componentes clinic/ui |
| Backend | Java 17, Spring Boot 3.4, Spring Data JPA, H2 |
| Banco (dev) | H2 in-memory; console em `/h2-console` |

Pastas principais:

- `MedConnect/` — frontend
- `backend-medconnect-crud/` — API REST

---

## 4. Modelo de identificadores (tokens)

| Perfil | Tamanho do token (dígitos) | Observação |
|--------|----------------------------|------------|
| Paciente | 11 | PK string; não retorna no JSON |
| Médico | 7 | Idem |
| Secretária | 6 | Idem |
| Gestor / Administrador | 8 | Idem |

Login atual no front usa **email + tipo**; o token permanece apenas no banco (LGPD / segurança).

---

## 5. RBAC — referência de produto (fonte da verdade)

### 5.1 Médico

**Pode:** agenda pessoal, lista de pacientes, prontuário eletrônico, laudos, anexar/compartilhar exames (a implementar), histórico clínico, assistente IA, chat interno.  
**Não pode:** configurações do sistema, financeiro geral, cadastro de usuários (gestão), relatórios administrativos.

### 5.2 Secretária / Recepção

**Pode:** agenda geral, agendar/cancelar/confirmar (UI existente parcial), cadastro/atualização de pacientes, ver agenda dos médicos, chat interno.  
**Não pode:** prontuário clínico completo, laudos médicos, financeiro avançado, configurações do sistema.

### 5.3 Gestor / Administrador

**Pode:** tudo o que for administrativo — dashboard, agenda, pacientes, financeiro, relatórios, usuários (evolução), configurações, permissões (evolução), auditoria (evolução).

### 5.4 Paciente

**Visão alvo (fluxo completo):** entrada após convite/compartilhamento de exame → primeiro acesso (senha) → área restrita: meus exames, laudos, consultas, dados pessoais, chat opcional.  
**Não pode:** ver outros pacientes, agenda geral, financeiro, configurações da clínica.

**Estado atual no código:** área **`/paciente/*`** (dashboard, exames, laudos, consultas, perfil) + cadastro complementar; login direto ainda usado para desenvolvimento — **substituir no futuro** pelo fluxo convite + primeiro acesso + senha.

---

## 6. Rotas e arquivos relevantes (frontend)

| Área | Rotas / arquivos |
|------|------------------|
| Auth | `/login` — `pages/Login.tsx`; `auth/AuthContext.tsx` |
| RBAC | `config/rbac.tsx` (regras de menu; estender para rotas) |
| Paciente | `/paciente/inicio`, `/paciente/exames`, `/paciente/laudos`, `/paciente/consultas`, `/paciente/perfil` |
| Clínica (staff) | `/prontuario` (médico/gestor), `/laudos` (médico/gestor), `/pacientes`, calendário, etc. |
| Onboarding paciente | `/cadastro-complementar` — `RequirePatientOnboarded` |

---

## 7. API (backend) — endpoints principais

- `POST /api/auth/login` — body: `email`, `userType` (`PACIENTE`, `MEDICO`, `SECRETARIA`, `GESTOR`)
- `GET/POST /api/patients`, `PUT/DELETE .../by-email/{email}`
- `GET/POST /api/doctors`, idem por email
- `GET/POST /api/secretaries`, idem por email
- `GET/POST /api/managers` (gestores), idem por email

---

## 8. Backlog sugerido (próximas entregas)

1. **Fluxo paciente real:** compartilhar exame → e-mail com link → tela primeiro acesso (senha) → login email/senha.
2. **Entidade Exame/Laudo** no backend com **ID único** e **ACL por paciente**.
3. **Notificações** (e-mail, in-app) ao compartilhar.
4. **Gestão de usuários e permissões** na UI para o Gestor.
5. **Auditoria** de alterações (Gestor).
6. **Prontuário médico:** seleção explícita de paciente (lista) em vez de demo.

---

## 9. Como atualizar este relatório

Ao fechar uma tarefa, acrescente:

1. Uma linha na tabela do **§2** (se for feature visível ao usuário).
2. Ajustes em **§5–7** se mudar permissão, rota ou contrato de API.
3. Itens novos no **§8** se surgir escopo futuro.

---

*Este relatório substitui anotações dispersas e deve ser a primeira leitura para alinhar novas funcionalidades ao RBAC descrito no §5.*
