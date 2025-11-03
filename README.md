# Análise e Visualização de Grafos Metro

Este projeto fornece uma visualização interativa de grafos usando Cytoscape.js.

## Estrutura do Projeto

```
graphsAnalysisMetro/
├── index-new.html          # Arquivo HTML principal reorganizado
├── assets/
│   └── css/
│       └── styles.css      # Estilos CSS da aplicação
├── config/
│   ├── graphStyles.js      # Configurações de estilo do Cytoscape
│   └── layoutOptions.js    # Configurações de layout do grafo
├── data/
│   └── graphData.js        # Dados do grafo (matriz de adjacência)
├── src/
│   ├── app.js              # Aplicação principal
│   └── graphUtils.js       # Utilitários para criação de elementos
└── README.md               # Este arquivo
```

## Como Usar

1. Abra o arquivo `index-new.html` em um navegador web
2. O grafo será renderizado automaticamente baseado na matriz de adjacência
3. Você pode clicar nos nós para interagir (logs no console)

## Recursos

- ✅ Visualização de grafos direcionados
- ✅ Suporte a laços (self-loops)
- ✅ Relações bidirecionais
- ✅ Layout automático com animação
- ✅ Código organizado e modular
- ✅ Fácil manutenção e extensão

## Personalizações

### Alterando os Dados

Edite o arquivo `data/graphData.js` para modificar a matriz de adjacência.

### Alterando Estilos

Modifique `config/graphStyles.js` para personalizar cores, tamanhos e formas.

### Alterando Layout

Ajuste `config/layoutOptions.js` para modificar como o grafo é posicionado.

## Dependências

- Cytoscape.js (carregado via CDN)

## Próximos Passos

Para melhorar ainda mais a organização, considere:

- Implementar módulos ES6 (import/export)
- Adicionar um bundler como Webpack ou Vite
- Implementar testes unitários
- Adicionar TypeScript para tipagem estática
