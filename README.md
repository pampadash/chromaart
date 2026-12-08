# CHROMAART — IDENTIDADE VISUAL

Candidato 1.0.0, prévia de lançamento. Compositor local de manuais de identidade visual e marca. Identidade oficial: CHROMAART — IDENTIDADE VISUAL. Slogan: “Dê forma à essência de uma marca!”. Símbolo SVG original fornecido pelo responsável. Narrativa com parâmetros V11 do CRONOSSOM, adaptada ao tema.

## Executar no Windows

Requisitos: Node.js 24+ e npm. Na raiz extraída:

```powershell
npm install --no-audit --no-fund
npm run validate:full
npm run dev
```

Abra o endereço exibido pelo Vite. Não publique a pasta `dist`: a versão é uma prévia não indexável. O primeiro `npm install` cria o lockfile, que deverá ser preservado. A geração de PDF usa pdfmake carregado sob demanda. A CI manual e o gate de produção estão preparados; a execução remota, revisão jurídica, hospedagem e aprovação do lançamento continuam pendentes.

## O que existe

- Editor com identificação, conceito, posicionamento, tom de voz, paleta, famílias tipográficas, imagens e normas de uso.
- Cores HEX, RGB, CMYK aproximado e contraste contra branco/preto. Referência Pantone opcional informada pelo designer; com HEX de referência, cálculo local ΔE76 (Lab D65) entre cores digitais. Não há catálogo Pantone, conversão ICC ou certificação de acessibilidade. Consulte cartela física/fornecedor para impressão.
- Imagens PNG/JPEG de até 1 MiB e 4096 × 4096 pixels; até 6 por manual. SVG simples de até 512 KiB é reconstruído com uma lista restrita de formas e convertido localmente em PNG transparente de até 1600 px no lado maior (reduzido se necessário). Gradientes, referências e efeitos não suportados devem ser convertidos externamente. Preserve o SVG original; o manual não armazena o vetor. Importação de PDF ainda não disponível. Os arquivos são lidos localmente; verificação de assinatura e dimensões não equivale à análise completa de imagem.
- Prévia visual responsiva; exportação PDF A4 com identificação de revisão, fundo de apresentação, paleta e paginação. Fontes indicadas são referências, não instaladas, renderizadas automaticamente ou incorporadas. O documento não comprova autoria nem registro.
- Salvar rascunho explicitamente, registrar revisões independentes, restaurar/excluir grupos da lixeira, exportar e restaurar backup JSON. Máximo: 10 grupos ativos, 10 na lixeira, 10 versões por grupo, 20 cores, 10 famílias e 4 MiB para o espaço todo (imagens repetidas em revisões também contam). Rascunho não salvo pode ser perdido se recarregar ou fechar a página. Backups e PDFs não criptografados. O banco IndexedDB é exclusivo do CHROMAART.

- Manual individual JSON exportável e importável como cópia independente, sem substituir histórico e lixeira. Campos opcionais de público-alvo, valores, conceito da assinatura e orientações por aplicação; compatibilidade de backup preservada.

## Histórico de validação

A versão 0.2.0 passou em 17 testes e build integral no Windows. A 0.3.0 passou em 21 testes do núcleo em Node 22.16 e verificação de tipos do núcleo; a transpilação isolada dos componentes passou. SVG simples rasterizado e seis construções incompatíveis rejeitadas no Chromium isolado; símbolo oficial aceito pelo sanitizador. Dois PDFs de teste gerados com o motor pdfmake compilado de versão 0.3.15 reaproveitado do CLAUSARIS: 3 e 7 páginas. Build integral, inventário de dependências instaladas e funcionamento na origem real ainda exigem homologação Windows. Minutas jurídicas não vigentes; sem repositório ou hospedagem nessa etapa.


Em 07/12/2026, o responsável confirmou 21/21 testes, build, dois PDFs e inventário de licenças sem pendências da 0.3.0 no Windows. Candidato 1.0.0 acrescenta gate técnico, OG, CI manual e minutas institucionais. Nenhuma dependência nova. Ver `docs/PUBLICACAO.md`.
