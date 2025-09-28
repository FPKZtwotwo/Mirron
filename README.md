# mihon

Repositório do app **mihon**.

## Objetivo
Este repo contém o app mihon e uma pipeline GitHub Actions chamada **prismascan** que executa scan de imagem com Prisma Cloud (Prisma Cloud Compute).

## Como funciona
- Ao dar push na branch `main` (ou executar manualmente), o workflow:
  1. constrói a imagem Docker a partir de `./app`
  2. executa `PaloAltoNetworks/prisma-cloud-scan` para analisar vulnerabilidades e compliance

## Segredos necessários (GitHub Secrets)
- `PCC_CONSOLE_URL` — URL do Prisma Cloud Compute Console
- `PCC_USER` — usuário com role CI
- `PCC_PASS` — senha do usuário CI

## Observações
- Você pode fazer upload do SARIF para o GitHub Code Scanning para visualizar resultados como alerts.
- Documentação do action: PaloAltoNetworks/prisma-cloud-scan.
