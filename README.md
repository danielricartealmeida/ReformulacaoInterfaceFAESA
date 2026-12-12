# AVA FAESA • Proposta de interface

Protótipo acadêmico independente de Daniel Ricarte Almeida. A ideia é reduzir o caminho até as tarefas mais frequentes do ambiente virtual de aprendizagem, com uma entrada por perfil e seis atalhos no painel.

A marca FAESA foi extraída do rascunho do projeto no Canva e pertence à instituição. Este projeto não é um serviço oficial e não acessa sistemas da faculdade.

## 📸 Demonstração da interface

### Seleção de perfil

![Seleção de perfil](screenshots/seleção.png)

### Tela de login

| Educador | Estudante |
|:---:|:---:|
| ![Login Educador](screenshots/loginEducador.png) | ![Login Estudante](screenshots/loginEstudante.png) |

### Página inicial

| Educador | Estudante |
|:---:|:---:|
| ![Home Educador](screenshots/homeEducador.png) | ![Home Estudante](screenshots/homeEstudante.png) |

## Como executar

Extraia o ZIP e abra `index.html` no navegador. Funciona offline, sem instalar pacotes. Os campos de acesso são ilustrativos e não aceitam credenciais reais.

## Roteiro para apresentar

1. Entre como **Educador**. Abra **Atividades**, escreva uma proposta e clique em **Criar atividade**. O exemplo usa a disciplina Redes de Computadores e prazo fixo em 18/12/2026.
2. Feche a janela e use o ícone **Sair** no canto superior direito. Entre como **Universitário** na mesma aba.
3. Abra **Calendário** para verificar a data. Em **Atividades**, marque a nova tarefa como concluída.
4. Confira o progresso em **Disciplinas**. Complete as pendências para liberar a conquista **Tudo em dia**.
5. Experimente enviar uma mensagem e trocar de perfil. Em **Configurações**, alterne o tema.

A conversa, os avisos, as tarefas e o tema existem só na memória da aba. Recarregar restaura o cenário inicial. Não há autenticação, sincronização entre dispositivos ou envio de dados.

## Organização

- `index.html` contém a estrutura principal e a janela de detalhes.
- `style.css` define os temas, a composição geométrica e o layout responsivo.
- `app.js` concentra os exemplos, a navegação e os eventos.
- `assets/` guarda a marca e as ilustrações vetoriais dos perfis.

## GitHub Pages

Coloque os arquivos extraídos na raiz do repositório, mantendo a pasta `assets`. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch com o projeto e a pasta **/(root)**. Salve e aguarde a implantação.

