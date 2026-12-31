## 1.0.0

## 2.5.2

### Patch Changes

- 9c5d81a: - The enrichment analysis asks for 8 GiB of memory instead of the 32 GiB queue default, so runs start sooner on busy or smaller machines
  - On supported queues, enrichment retries up to twice after running out of memory, doubling the request each time
  - Small bug fixes and improvements

## 1.3.1

### Patch Changes

- 5d192b7: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 1.3.0

### Minor Changes

- 94ea73e: Migrate the block onto the structurer (block-tools 2.16.13) with a full SDK upgrade: model and ui-vue 1.84.20, workflow-tengo 6.15.0, tengo-builder 4.1.11, test 1.84.20. Adopts the tool-managed layout, the slim facade, and the mandatory `kind/` package. Its init-params contract is `{ geneListRef?, pathwayCollection?, geneSubset? }`.

  Move the model to BlockModelV3, because the 1.84 SDK no longer ships the V1 `BlockModel`. Existing projects are upgraded once by `.upgradeLegacy`, and the args keep the V1 keys, so opening a project does not make it stale. Run stays blocked until a gene list, a pathway collection and at least one gene subset are chosen, and the UI now shows the reason.

  Give every data conversion an explicit 16 GiB / 1 CPU budget. The exchange with the R tool stays CSV, because its R environment has no Parquet reader. Results are unchanged.

## 1.2.13

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@2.3.2

## 1.2.12

### Patch Changes

- 6380609: Bump package-builder to 3.11.4
- 55ac209: Adds dash system dependency

## 1.2.11

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@2.3.1

## 1.2.10

### Patch Changes

- Updated dependencies [ff391b2]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.3.0

## 1.2.9

### Patch Changes

- b30e41b: Improved UI and updated metadata
- Updated dependencies [b30e41b]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.2.4
  - @platforma-open/milaboratories.functional-analysis.model@2.4.4
  - @platforma-open/milaboratories.functional-analysis.ui@2.3.4

## 1.2.8

### Patch Changes

- Updated dependencies [d610ee6]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.2.3

## 1.2.7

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
  - @platforma-open/milaboratories.functional-analysis.ui@2.3.3
  - @platforma-open/milaboratories.functional-analysis.workflow@2.2.2

## 1.2.6

### Patch Changes

- Updated dependencies [5505b06]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.2
  - @platforma-open/milaboratories.functional-analysis.workflow@2.2.1
  - @platforma-open/milaboratories.functional-analysis.ui@2.3.2

## 1.2.5

### Patch Changes

- Updated dependencies [1dcc1e4]
  - @platforma-open/milaboratories.functional-analysis.model@2.4.1
  - @platforma-open/milaboratories.functional-analysis.ui@2.3.1

## 1.2.4

### Patch Changes

- Updated dependencies [9692a00]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.2.0
  - @platforma-open/milaboratories.functional-analysis.model@2.4.0
  - @platforma-open/milaboratories.functional-analysis.ui@2.3.0

## 1.2.3

### Patch Changes

- Updated dependencies [c1082ad]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.1.1

## 1.2.2

### Patch Changes

- Updated dependencies [f7102ee]
  - @platforma-open/milaboratories.functional-analysis.model@2.3.0
  - @platforma-open/milaboratories.functional-analysis.ui@2.2.1

## 1.2.1

### Patch Changes

- Updated dependencies [de6fec7]
  - @platforma-open/milaboratories.functional-analysis.ui@2.2.0

## 1.2.0

### Minor Changes

- d124204: multiple DEG and new R env
- 2c1dd56: Changeset after merge issues

### Patch Changes

- Updated dependencies [d124204]
- Updated dependencies [2c1dd56]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.1.0
  - @platforma-open/milaboratories.functional-analysis.model@2.2.0
  - @platforma-open/milaboratories.functional-analysis.ui@2.1.0

## 1.1.2

### Patch Changes

- 9501ba0: Updated tags and ranking

## 1.1.1

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@2.0.2

## 1.1.0

### Minor Changes

- 8b2a81b: Updated metadata

## 1.0.14

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@2.0.1

## 1.0.13

### Patch Changes

- Updated dependencies [818d935]
  - @platforma-open/milaboratories.functional-analysis.model@2.1.0
  - @platforma-open/milaboratories.functional-analysis.ui@2.0.1

## 1.0.12

### Patch Changes

- Updated dependencies [3b2e9af]
  - @platforma-open/milaboratories.functional-analysis.workflow@2.0.0
  - @platforma-open/milaboratories.functional-analysis.model@2.0.0
  - @platforma-open/milaboratories.functional-analysis.ui@2.0.0

## 1.0.11

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.7

## 1.0.10

### Patch Changes

- Updated dependencies [0ca97b2]
  - @platforma-open/milaboratories.functional-analysis.model@1.2.0
  - @platforma-open/milaboratories.functional-analysis.ui@1.1.1

## 1.0.9

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.6

## 1.0.8

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.5

## 1.0.7

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.4

## 1.0.6

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.3

## 1.0.5

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.2

## 1.0.4

### Patch Changes

- @platforma-open/milaboratories.functional-analysis.workflow@1.1.1

## 1.0.3

### Patch Changes

- Updated dependencies [8ee5d36]
  - @platforma-open/milaboratories.functional-analysis.workflow@1.1.0
  - @platforma-open/milaboratories.functional-analysis.model@1.1.0
  - @platforma-open/milaboratories.functional-analysis.ui@1.1.0

## 1.0.2

### Patch Changes

- 1f1eec4: chore: add additional cmds for block

## 1.0.1

### Patch Changes

- 584c660: chore: bump version

Initial release.
