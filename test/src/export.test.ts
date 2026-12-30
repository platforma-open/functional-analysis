import { ML, awaitStableState, tplTest } from "@platforma-sdk/test";
import { strictEqual } from "node:assert";

tplTest.skipIf(!process.env.PL_ADDRESS)(
  "export preserves both gene-list headers and values",
  { timeout: 360000 },
  async ({ helper, driverKit }) => {
    const result = await helper.renderTemplate(
      false,
      { type: "from-file", path: "../workflow/dist/tengo/tpl/test.export.test.plj.gz" },
      ["csv"],
      (tx) => {
        const column = tx.createStruct(
          { name: "PColumnData/Json", version: "1" },
          JSON.stringify({ keyLength: 1, data: { '["01"]': "up", '["02"]': "down" } }),
        );
        tx.lockInputs(column);
        const spec = {
          kind: "PColumn",
          name: "test/direction",
          valueType: "String",
          axesSpec: [{ name: "test/gene", type: "String" }],
        };
        return { column, spec: tx.createValue(ML.Pl.JsonObject, JSON.stringify(spec)) };
      },
    );
    const handle = await awaitStableState(
      result.computeOutput("csv", (acc, ctx) =>
        acc ? driverKit.blobDriver.getOnDemandBlob(acc.persist(), ctx).handle : undefined,
      ),
      300000,
    );
    const csv = (await driverKit.blobDriver.getContent(handle!)).toString();
    strictEqual(csv.trim(), "Ensembl Id,Regulation direction\n01,up\n02,down");
  },
);
