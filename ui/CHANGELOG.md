# @platforma-open/milaboratories.functional-analysis.ui

## 2.5.2

### Patch Changes

- 9c5d81a: - The enrichment analysis asks for 8 GiB of memory instead of the 32 GiB queue default, so runs start sooner on busy or smaller machines
  - On supported queues, enrichment retries up to twice after running out of memory, doubling the request each time
  - Small bug fixes and improvements
- Updated dependencies [9c5d81a]
  - @platforma-open/milaboratories.functional-analysis.model@2.5.2

## 2.4.1

### Patch Changes

- 5d192b7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [5d192b7]
  - @platforma-open/milaboratories.functional-analysis.model@2.5.1

## 2.4.0

### Minor Changes

- 94ea73e: Migrate the block onto the structurer (block-tools 2.16.13) with a full SDK upgrade: model and ui-vue 1.84.20, workflow-tengo 6.15.0, tengo-builder 4.1.11, test 1.84.20. Adopts the tool-managed layout, the slim facade, and the mandatory `kind/` package. Its init-params contract is `{ geneListRef?, pathwayCollection?, geneSubset? }`.

  Move the model to BlockModelV3, because the 1.84 SDK no longer ships the V1 `BlockModel`. Existing projects are upgraded once by `.upgradeLegacy`, and the args keep the V1 keys, so opening a project does not make it stale. Run stays blocked until a gene list, a pathway collection and at least one gene subset are chosen, and the UI now shows the reason.

  Give every data conversion an explicit 16 GiB / 1 CPU budget. The exchange with the R tool stays CSV, because its R environment has no Parquet reader. Results are unchanged.

### Patch Changes

- Updated dependencies [94ea73e]
  - @platforma-open/milaboratories.functional-analysis.model@2.5.0

## 2.3.4

### Patch Changes

- Updated dependencies [b30e41b]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.4

## 2.3.3

### Patch Changes

- 3a93570: technical release
- 5046183: technical release
- 1019512: technical release
- 5a0b864: technical release
- Updated dependencies [3a93570]
- Updated dependencies [5046183]
- Updated dependencies [1019512]
- Updated dependencies [5a0b864]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.3

## 2.3.2

### Patch Changes

- Updated dependencies [5505b06]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.2

## 2.3.1

### Patch Changes

- 1dcc1e4: Added dynamic block title
- Updated dependencies [1dcc1e4]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.1

## 2.3.0

### Minor Changes

- 9692a00: Make block work with cluster-markers block, SDK update, improve table and plots presentation

### Patch Changes

- Updated dependencies [9692a00]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.0

## 2.2.1

### Patch Changes

- Updated dependencies [f7102ee]
  - @platforma-open/milaboratories.functional-analysis.model@2.3.0

## 2.2.0

### Minor Changes

- de6fec7: Fix dependency warning

## 2.1.0

### Minor Changes

- d124204: multiple DEG and new R env
- 2c1dd56: Changeset after merge issues

### Patch Changes

- Updated dependencies [d124204]
- Updated dependencies [2c1dd56]
  - @platforma-open/milaboratories.functional-analysis.model@2.2.0

## 2.0.1

### Patch Changes

- Updated dependencies [818d935]
  - @platforma-open/milaboratories.functional-analysis.model@2.1.0

## 2.0.0

### Major Changes

- 3b2e9af: Get gene FC trend Pcolumn and run enrichment separately

### Patch Changes

- Updated dependencies [3b2e9af]
  - @platforma-open/milaboratories.functional-analysis.model@2.0.0

## 1.1.1

### Patch Changes

- Updated dependencies [0ca97b2]
  - @platforma-open/milaboratories.functional-analysis.model@1.2.0

## 1.1.0

### Minor Changes

- 8ee5d36: Improved barplot visualization

### Patch Changes

- Updated dependencies [8ee5d36]
  - @platforma-open/milaboratories.functional-analysis.model@1.1.0
