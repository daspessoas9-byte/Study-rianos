# StudySpace

Primeira versão do StudySpace: um PWA responsivo para organização e estudos, com identidade visual bege e navegação lateral.

## Requisitos
- Node.js 18 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra o endereço mostrado pelo Vite.

## Gerar versão de produção
```bash
npm run build
npm run preview
```
Os arquivos finais serão gerados na pasta `dist/`.

## Publicar no GitHub
1. Crie um repositório chamado `studyspace`.
2. Envie os arquivos deste projeto para a raiz do repositório.
3. Para publicar no GitHub Pages, configure o Pages com uma action de deploy do Vite ou use outro host estático.
4. Se o repositório for publicado em um subcaminho, ajuste `base` no `vite.config.js` para `'/NOME-DO-REPOSITORIO/'` e gere o build novamente.

## Instalação como aplicativo
Depois de publicar em um endereço HTTPS, abra o site no navegador compatível e escolha **Instalar app** ou **Adicionar à tela inicial**.

## O que já funciona nesta versão
- Cadastro e login demonstrativos com nome de usuário e senha.
- Dashboard com resumo de tarefas.
- Criar e concluir tarefas.
- Calendário mensal com tarefas datadas.
- Timer Pomodoro de 25 minutos.
- Criar e virar flashcards.
- Quiz demonstrativo.
- Criar e excluir anotações.
- Temas bege, sálvia, lavanda e rosé.
- Persistência local no navegador.
- Manifesto e service worker PWA.

## Importante sobre segurança e dados
Esta é uma primeira versão de interface funcional. Cadastro, senha e dados são guardados somente no `localStorage` do navegador. **Não use uma senha real ou reutilizada aqui.** Isso não é autenticação segura nem sincroniza dados entre dispositivos. Antes de usar com dados pessoais ou publicar para usuários, integre um backend de autenticação e banco de dados (por exemplo, Supabase) e implemente recuperação de senha e regras de acesso por usuário.
