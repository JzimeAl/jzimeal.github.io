# public/models — Modelos 3D

Arquivos de modelo 3D usados pela camada de renderização. Cada pacote mantém o
seu `License.txt` original; o resumo dos créditos está em `CREDITOS.md`, na raiz.

## Subpastas

- `graveyard/` — **Graveyard Kit (5.0)**, de **Kenney** (www.kenney.nl), **CC0**.
  Kit de cemitério em **GLB**: lápides, cruzes, criptas, cercas, muros, pilares,
  lanternas, velas, caixões, abóboras, pinheiros, pedras, troncos, além dos
  personagens (`character-ghost.glb`, `character-keeper.glb`,
  `character-skeleton.glb`, `character-vampire.glb`, `character-zombie.glb`).
  Todos os modelos compartilham a textura `graveyard/Textures/colormap.png`.
- `survive/` — **Survival Pack**, de **Quaternius** (@Quaternius), **CC0**.
  Pacote em **glTF** com árvores, pinheiros, pedras, troncos e caixas, e
  construções em níveis/eras (casas, fazendas, mercados, portos, templos,
  torres, muralhas, quartéis, armazéns, moinhos e maravilhas).

## Regras

- Preferir assets CC0 (domínio público); créditos em `CREDITOS.md` na raiz.
- Nomes descritivos e em minúsculas, sem espaços.
- Se um modelo faltar, a renderização usa uma forma simples e avisa no console.
- Otimizar para a qualidade "Baixa" rodar em celular médio.

## sabios/ (15/12/2026)
- `Sabio_Chines_Jovem.glb` e `Sabio_Chines_Vermelho.glb`: feitos pelo Jaime com o gerador de personagens
  (pasta "gemini test"), modificando os heróis KayKit Adventurers (CC0, Kay Lousberg). Mesmo esqueleto
  Rig_Medium, então usam as animações do KayKit. Pacotes .json gerados por `npm run empacotar:modelos`.

## chines/ (15/12/2026)
- `Casa_Chinesa_Nv1..3.glb` e `Deposito_Chines_Nv1..3.glb`: feitos pelo Jaime no Blender (pasta
  "gemini test/assets-blender/construcoes"). Base em Y = 0, frente em +Z. Pacotes .json por `npm run empacotar:modelos`.
