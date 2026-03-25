Refine the "Falar com Suporte" feature in the MediConnect system.

IMPORTANT:

Do not create a full screen page for support.

When the user clicks Falar com Suporte in the sidebar, a floating support widget must appear in the bottom-right corner of the interface.

The rest of the system must remain visible and usable.

The interface must remain Brazilian Portuguese (PT-BR).

Maintain the existing design system:

Font: Poppins
Primary CTA: #E79824
Text color: #4E4D4D
Background: #FCFCFC

Design using reusable React-style components.

Floating Support Widget

Position:
Bottom-right corner of the screen.

Size:
Small floating chat window (approx. 320px width).

Rounded corners with subtle shadow.

Chat Header

Title:

Suporte MediConnect

Subtitle:

Escolha uma forma de atendimento

Support Options

Inside the widget display two options:

Atendimento humano

Description:

Atendimento humanizado

Segunda a Sexta
08h - 18h

Sábado
08h - 13h

Button:

"Iniciar atendimento"

Atendimento 24h com IA

Description:

Converse com nosso assistente virtual Medi para tirar dúvidas rápidas sobre o sistema.

Button:

"Falar com Medi"

Medi AI Chat Interface

When the user clicks Falar com Medi, the widget should transform into a chat interface.

Header:

Medi — Assistente Virtual

Message area:

Chat bubbles for conversation.

First automatic message from Medi:

"Olá! Eu sou o Medi 🤖
Estou disponível 24 horas para ajudar com dúvidas sobre o MediConnect."

Input field:

Placeholder text:

"Digite sua pergunta..."

Send button.

Human Support Chat

If the user selects Iniciar atendimento, open a similar chat interface but with the label:

Atendimento MediConnect

Include support agent avatar.

Components to Create

SupportWidget
SupportOptionCard
MediChatWindow
HumanSupportChat
ChatMessage
ChatInput

Design Goal

The support widget should feel modern and lightweight, similar to support chat used in professional SaaS platforms.

Maintain visual consistency with the MediConnect interface.