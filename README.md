# 🚀 DevTech Academy - Sistema de Gerenciamento de Alunos

Este é um projeto de estudo para criar um sistema CRUD (Create, Read, Update, Delete) para gerenciar alunos de uma escola de programação, conforme especificado no documento `EC01 - Alunos.pdf`.

O sistema foi desenvolvido com HTML, CSS e JavaScript puro (Vanilla JS), e todo o ambiente de desenvolvimento é containerizado com Docker.

## ✨ Funcionalidades

- [x] **Cadastro de Alunos**: Adicionar novos alunos através de um formulário.
- [x] **Listagem de Alunos**: Exibir todos os alunos cadastrados em uma tabela.
- [x] **Edição de Alunos**: Atualizar as informações de um aluno existente.
- [x] **Exclusão de Alunos**: Remover um aluno da lista.
- [x] **Relatórios Dinâmicos**: Gerar relatórios como lista de aprovados, médias de notas/idades e contagem de alunos por curso.

## 🛠️ Tecnologias Utilizadas

- **Front-end**: HTML5, CSS3, JavaScript (ES6+)
- **Ambiente**: Docker, Nginx

## ⚙️ Como Executar o Projeto

Graças ao Docker, para rodar este projeto você só precisa ter o Git e o Docker instalados.

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/guilhermegcdc/devtech-academy-crud.git](https://github.com/guilhermegcdc/devtech-academy-crud.git)
    ```

2.  **Acesse a pasta do projeto:**
    ```bash
    cd devtech-academy-crud
    ```

3.  **Inicie o ambiente com Docker:**
    ```bash
    docker compose up -d
    ```

4.  **Acesse a aplicação:**
    Abra seu navegador e acesse `http://localhost:8080`

---
_Desenvolvido como parte do Estudo de Caso de Gerenciamento de Alunos._
