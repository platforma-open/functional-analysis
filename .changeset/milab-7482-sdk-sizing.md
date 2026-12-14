---
"@platforma-open/milaboratories.functional-analysis": patch
"@platforma-open/milaboratories.functional-analysis.workflow": patch
"@platforma-open/milaboratories.functional-analysis.model": patch
"@platforma-open/milaboratories.functional-analysis.ui": patch
"@platforma-open/milaboratories.functional-analysis.kind": patch
---

- The enrichment analysis asks for 8 GiB of memory instead of the 32 GiB queue default, so runs start sooner on busy or smaller machines
- If the enrichment analysis runs out of memory, it now retries up to twice, each time with double the memory
- Small bug fixes and improvements
