Update and refine the existing healthcare system interface.

IMPORTANT:

Do not remove existing modules or screens.
Only refine the interface and navigation structure of the current system.

The system name must be updated to:

MediConnect

The interface language must remain Brazilian Portuguese (PT-BR).

Maintain the existing design system:
Font: Poppins
Primary CTA: #E79824
Text color: #4E4D4D
Background: #FCFCFC

Design the interface as reusable React-style components.

1 — System Name

Replace the current system title with:

MediConnect

Display the name at the top of the sidebar navigation.

2 — Sidebar Collapse Menu (Hamburger)

Add a hamburger menu button next to the MediConnect name.

Behavior:

When the menu is expanded:
• show icons and menu labels

When the menu is collapsed:
• show icons only

The sidebar should smoothly transition between expanded and compact mode.

Use React-style components such as:

Sidebar
SidebarItem
HamburgerButton

3 — Replace "Comunicação" with "Chat Interno"

Rename the module Comunicação to:

Chat Interno

When the user clicks on Chat Interno, open an internal messaging interface.

Chat screen layout:

Left panel:
List of users available for conversation:

Recepção
Administrador
Coordenação
CPD
Dra. Raquel
Dr. João

Main panel:
Chat conversation window.

Elements:

User avatar
Message bubbles
Timestamp
Input field for message

Bottom area:
Message input box
Send button

Use components such as:

ChatSidebar
ChatWindow
MessageBubble
MessageInput

4 — Add "Falar com Suporte" Menu Item

Add a new menu option:

Falar com Suporte

Use a headset icon.

Position:

Place this option above Configurações.

Separate this section from the rest of the menu using a horizontal divider line.

Menu structure example:

Dashboard
Pacientes
Agenda
Prontuário
Exames e Documentos
Laudos
Financeiro
Relatórios
Usuários

--- divider ---

Chat Interno
Falar com Suporte
Configurações

5 — Support Screen

When clicking Falar com Suporte, open a support page.

Layout:

Support card containing:

Title:
Suporte MediConnect

Fields:

Nome
Email
Mensagem

Buttons:

Enviar mensagem
Cancelar

Optional:

Show a support contact email.