# Paulo Teixeira — Site currículo

Site pessoal com currículo, experiência e projetos. React + Vite + TypeScript, com parallax na rolagem, cubo 3D em CSS e rotas para `/` e `/projetos`.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera a pasta dist/
npm run preview    # serve o build
```

## Editar o conteúdo

Todo o texto está em `src/data/cv.ts`: perfil, stack, experiências, projetos, formação e o texto final.

- **GitHub:** preencha `profile.github` e os botões do GitHub aparecem.
- **Prints dos projetos:** ficam em `public/projects/` (1440 px de largura).
- **Matrika e Esoterika:** troque `[SEU PAPEL]`, `[ANO]` e `[STACK]`.
- **PDF do currículo:** substitua `public/cv/Curriculo_Paulo_Teixeira.pdf`.

## Subir no GitHub

```bash
git init
git add .
git commit -m "Site currículo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/paulo-teixeira-site.git
git push -u origin main
```

O workflow `CI` roda o build a cada push e pull request.

## Publicar na Vercel

**Opção A — integração Git (mais simples).** Em vercel.com, clique em *Add New › Project*, importe o repositório e confirme. A Vercel detecta o Vite pelo `vercel.json`. Cada push na `main` publica em produção e cada pull request ganha um link de preview. Nesse caso pode apagar `.github/workflows/deploy-vercel.yml`.

**Opção B — deploy pelo GitHub Actions.**
1. Instale a CLI e vincule o projeto: `npm i -g vercel && vercel link`.
2. Em `.vercel/project.json` estão `orgId` e `projectId`.
3. Crie um token em vercel.com › Account Settings › Tokens.
4. No GitHub, em *Settings › Secrets and variables › Actions*, cadastre `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`.
5. Desative o deploy automático da integração Git na Vercel, para não publicar duas vezes.

O `vercel.json` já redireciona as rotas para o `index.html`, então `/projetos` funciona ao recarregar a página.

## Acessibilidade

Com "reduzir movimento" ativado no sistema, o parallax, o giro do cubo e as inclinações 3D são desligados.
