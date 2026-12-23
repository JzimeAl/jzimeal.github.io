# public/models — Modelos 3D

Arquivos de modelo 3D usados pela camada de renderização. Desde 22/12/2026 (lote 10) não há mais pacotes
baixados aqui; o que ainda tem base de fora (corpo e parte das animações dos heróis) está em `CREDITOS.md`, na raiz.

- `cenario/`: árvores, pedras, paredões e ruínas da Baía (`modelos/scripts/build_cenario_baia.py`).

## Regras

- Preferir assets CC0 (domínio público); créditos em `CREDITOS.md` na raiz.
- Nomes descritivos e em minúsculas, sem espaços.
- Se um modelo faltar, a renderização usa uma forma simples e avisa no console.
- Otimizar para a qualidade "Baixa" rodar em celular médio.

## personagens/ (21/12/2026)
- `Homem_1.glb` e `Mulher_1.glb`: os heróis do jogo, com as 24 animações dentro (`modelos/scripts/lutadores`).

## chines/ (15/12/2026)
- `Casa_Chinesa_Nv1..3.glb` e `Deposito_Chines_Nv1..3.glb`: feitos pelo Jaime no Blender (pasta
  "gemini test/assets-blender/construcoes"). Base em Y = 0, frente em +Z. Pacotes .json por `npm run empacotar:modelos`.
- 15/12 (MOD.1, jaime com Claude): fortaleza chinesa do Jaime (mesma pasta "gemini test/assets-blender"):
  `Muralha_Chinesa_Segmento`, `Muralha_Chinesa_Canto_L`, `Muralha_Chinesa_Canto`, `Portao_Chines_Torre`,
  `Torre_Balesta_Chinesa` e `Torre_Arcana_Chinesa`, cada uma com `_Danificado` e `_Destruido`, mais
  `Destrocos_Estrutura.glb` e `Ruina_Escombros.glb` (efeito de destruição). Grade de 2 × 2 m, ronda em
  y = 2,2 m, frente (fora) em +Z: entram em escala 1:1 (src/render/fortress-models.ts).
