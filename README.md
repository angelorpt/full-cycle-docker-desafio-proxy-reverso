# Full Cycle Docker Course

## Desafio 2

Criar um container de um reverso utilizando nginx, na porta 80, em um container Docker que redirecione para uma aplicação Node Express na porta 3000.

## Para executar utilize:

```bash
docker compose up -d --build
```

## Acessar a aplicação:

A cada nova atualização da página adiciona um nome aleatório no banco, e consequentemente na tela.

```
http://localhost:8080
```

## Limpar nomes da lista:

Embora não seja adequado aos padrões REST, foi criado um endpoint para limpar os nomes da lista, apenas acessando uma URI.
Desta forma se torna mais simples a limpeza dos dados para novos testes.

```
http://localhost:8080/clear
```
