# Desafio Revvo QA — BaseUrl + ENV Fix (Cypress)

Este projeto roda em **qualquer Moodle** compatível, porque o `baseUrl` é configurável.

## Por que isso existe?
Se o host do desafio (`sandbox311.moodledemo.net`) estiver retornando **404** para `/login/index.php`, o teste não consegue iniciar.
Este pacote permite apontar o teste para outro demo (ex.: Moodle Sandbox oficial) **sem mexer em código**.

## Como rodar (opção 1 — usar o Moodle Sandbox oficial)
O Moodle Sandbox oficial publica credenciais de demo (admin / sandbox24).

```bash
npm install
npm run cy:run
```

## Como rodar (opção 2 — apontar para o sandbox311 do desafio)
```powershell
$env:MOODLE_BASEURL="https://sandbox311.moodledemo.net"
$env:MOODLE_USER="SEU_USUARIO"
$env:MOODLE_PASS="SUA_SENHA"
npm run cy:run
```

## Variáveis aceitas
- `MOODLE_BASEURL` (ou `CYPRESS_MOODLE_BASEURL`)
- `MOODLE_USER` / `MOODLE_PASS` (ou `CYPRESS_MOODLE_USER` / `CYPRESS_MOODLE_PASS`)

## Evidências
`cypress/screenshots/`
