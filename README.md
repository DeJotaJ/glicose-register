# Registro de Números — React + Vite + Tailwind CSS

Aplicação para registrar números inteiros por data e período, com observações opcionais e histórico agrupado por mês.

## Requisitos
- Node.js 18 ou superior
- npm

## Executar localmente
1. Extraia o ZIP e abra a pasta `registro-numeros-tailwind` no VS Code.
2. No terminal, execute:

   ```bash
   npm install
   npm run dev
   ```

3. Acesse o endereço informado pelo Vite (normalmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

## Tailwind CSS
O Tailwind CSS 3 está configurado com Vite e PostCSS. As diretivas ficam em `src/index.css`, e o escaneamento de classes está configurado em `tailwind.config.js`.

## Persistência
Os registros são salvos automaticamente no `localStorage`, na chave `registro-numeros-v1`. Os dados ficam apenas no navegador/dispositivo atual e não são sincronizados entre dispositivos.

## Funcionalidades
- Data preenchida automaticamente com o dia atual e editável.
- Registro de números inteiros.
- Seleção de manhã, tarde ou noite.
- Campo de observação opcional com expansão/recolhimento.
- Histórico agrupado por mês, do mais recente para o mais antigo.
- Exclusão de registros.
- Layout responsivo.
