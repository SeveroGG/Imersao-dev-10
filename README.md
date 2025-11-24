# 🚀 Base de Conhecimento de Tecnologias

## 📝 Descrição

Este é um projeto de uma página web simples e elegante que funciona como uma "Base de Conhecimento" para tecnologias de programação. Ele permite que os usuários visualizem uma lista de tecnologias e pesquisem por nomes específicos. A página carrega os dados de um arquivo JSON local, exibe-os em formato de "cards" e oferece uma funcionalidade de busca dinâmica.

## ✨ Funcionalidades

-   **Visualização de Cards:** Exibe informações sobre diversas tecnologias (linguagens, frameworks, etc.) em um layout de cards.
-   **Busca Dinâmica:** Permite que o usuário pesquise em tempo real por uma tecnologia específica pelo nome.
-   **Design Responsivo:** A interface se adapta a diferentes tamanhos de tela, como desktops, tablets e celulares.
-   **Dados Externalizados:** As informações das tecnologias são carregadas a partir de um arquivo `data.json`, facilitando a atualização e manutenção do conteúdo.

## 🛠️ Tecnologias Utilizadas

-   **HTML5:** Para a estrutura semântica da página.
-   **CSS3:** Para a estilização, layout (Flexbox) e responsividade.
-   **JavaScript (ES6+):** Para a interatividade, manipulação do DOM, e a lógica de busca e carregamento de dados (usando `fetch` API e funções assíncronas).
-   **JSON:** Como formato para armazenar os dados das tecnologias.

## 📂 Estrutura dos Arquivos

O projeto é composto pelos seguintes arquivos:

-   `index.html`: A estrutura principal da página web. Contém o cabeçalho com o campo de busca, a área principal onde os cards são inseridos e o rodapé.
-   `style.css`: A folha de estilos que define toda a aparência visual da aplicação, incluindo o tema escuro, a tipografia, o layout dos cards e a responsividade.
-   `script.js`: O cérebro da aplicação. É responsável por carregar os dados do `data.json`, renderizar os cards na tela e filtrar os resultados com base na busca do usuário.
-   `data.json`: Funciona como um banco de dados local, armazenando um array de objetos, onde cada objeto representa uma tecnologia com seu nome, descrição, data de criação e um link para mais informações.

## ⚙️ Como Executar

Como este é um projeto web estático, você pode executá-lo de duas maneiras:

1.  **Abrindo o `index.html` diretamente:**
    -   Na maioria dos navegadores modernos, você pode simplesmente abrir o arquivo `index.html` diretamente.

2.  **Usando um servidor local (Recomendado):**
    -   Alguns navegadores podem bloquear a requisição `fetch` para um arquivo local por razões de segurança (política de CORS). Para garantir que tudo funcione corretamente, é recomendado usar um servidor local.
    -   Se você tem o Node.js instalado, pode usar o pacote `live-server`:
        ```bash
        # Instale o live-server globalmente (se ainda não tiver)
        npm install -g live-server

        # Navegue até a pasta do projeto e execute o servidor
        cd caminho/para/base-de-conhecimento
        live-server
        ```
    -   Isso iniciará um servidor e abrirá a página automaticamente no seu navegador.

## 🎨 Personalização

Para adicionar, remover ou modificar as tecnologias exibidas, basta editar o arquivo `data.json`. Não é necessário alterar o código HTML ou JavaScript.

```

<!--
[PROMPT_SUGGESTION]Como posso adicionar uma animação de "fade-in" para os cards quando eles aparecem?[/PROMPT_SUGGESTION]
[PROMPT_SUGGESTION]Adicione uma funcionalidade para filtrar as tecnologias por tags no `data.json`.[/PROMPT_SUGGESTION]
