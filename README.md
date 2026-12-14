# AVA FAESA • Proposta de interface

Sou o Daniel Ricarte Almeida e a ideia desse projeto veio de uma pergunta que me fiz usando o AVA da faculdade. **Quantos cliques eu preciso dar só pra descobrir o que tenho pra entregar?**

Rascunhei uma versão no Canva e resolvi testar a ideia com HTML, CSS e JavaScript puro. Coloquei as próximas entregas e o último aviso logo na página inicial. Também dá pra trocar entre os perfis de educador e universitário e ver a mesma atividade dos dois lados.

É um projeto acadêmico independente. A marca FAESA pertence à instituição. A demonstração usa contas fictícias e não acessa o portal oficial.

## Antes e depois

O protótipo reúne próximas entregas, avisos e atalhos no painel do estudante.

### Painel do estudante

| AVA atual | Redesign proposto |
|:---:|:---:|
| ![Painel atual do estudante no AVA](screenshots/homeEstudanteAntiga.png) | ![Painel do estudante no protótipo](screenshots/homeEstudante.png) |

### Tela de login

| AVA atual | Redesign proposto |
|:---:|:---:|
| ![Tela de login atual do AVA](screenshots/loginAntigo.png) | ![Tela de entrada do estudante no protótipo](screenshots/loginEstudante.png) |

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

## Como rodar

Clone o repositório ou extraia o ZIP completo e abra `index.html` no navegador. A demo funciona offline e não precisa instalar nada. Só o link pro GitHub precisa de internet.

## Um teste que vale a pena fazer

1. Entre como **Educador**, abra **Atividades** e crie uma tarefa de Redes de Computadores. Deixei o prazo fixo em 18/12/2026.
2. Clique em **Sair** e entre como **Universitário** na mesma aba.
3. Confira a tarefa em **Próximas entregas** ou no **Calendário**. Abra **Atividades** e marque a entrega como concluída.
4. Veja o que mudou em **Disciplinas**. Se concluir todas as pendências, você libera a conquista **Tudo em dia**.

Só não aperta F5 no meio do teste kkkkk. As tarefas, mensagens, anotações e preferências ficam na memória da aba. Recarregar a página reinicia a demonstração.

## Onde mexer no código

- `index.html` reúne a estrutura da página, o rodapé e a janela de detalhes.
- `style.css` controla os temas, o layout e as transições. Pra testar outra velocidade no menu, procure por `--rail-time` e `--fold-time`.
- `app.js` cuida da escolha de perfil, das atividades, dos avisos e das mensagens.
- `portal.js` monta o painel, filtra o menu lateral e controla a navegação entre as páginas.
- `assets/` guarda a marca e as ilustrações.
- `screenshots/` guarda as capturas usadas neste README.

## GitHub Pages

Coloque os arquivos extraídos na raiz do repositório, mantendo a pasta `assets`. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch com o projeto e a pasta **/(root)**. Salve e aguarde a implantação.

---

[Confira meus outros projetos no GitHub ↗](https://github.com/danielricartealmeida)
