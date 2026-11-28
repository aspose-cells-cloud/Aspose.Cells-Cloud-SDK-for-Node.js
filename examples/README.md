# Aspose.Cells Cloud Node.js SDK examples

These examples target the new-model SDK (v4.0 API) and run with Node.js 18+ with TypeScript (tsx)
(global `fetch`, ESM). They are hand-written; the generated SDK sources are
produced by `python -m pipeline generate --lang node`.

The examples live in the repository, not in the published npm package
(`package.json` `files` contains only `src`).

## Prerequisites

Set your credentials before running anything:

```bash
export CellsCloudClientId=your-client-id
export CellsCloudClientSecret=your-client-secret
# Optional; defaults to https://api.aspose.cloud
export CellsCloudApiBaseUrl=https://api.aspose.cloud
```

PowerShell:

```powershell
$env:CellsCloudClientId = "your-client-id"
$env:CellsCloudClientSecret = "your-client-secret"
```

`ProductClientId` / `ProductClientSecret` are accepted as aliases, matching the
Go examples.

## Running

Run from this directory so `./data` resolves:

```bash
cd examples
npx tsx Example_QuickStart.ts
npx tsx Example_ConvertExcel.ts
npx tsx Example_CloudStorageManagement.ts
npx tsx Example_MergeExcelFiles.ts
npx tsx Example_SplitExcelFiles.ts
npx tsx Example_TextProcessing.ts
npx tsx Example_Management.ts
npx tsx Example_Protection.ts
npx tsx Example_BatchProcessing.ts
npx tsx Example_Reporting.ts
```

`npm run example` runs `Example_QuickStart.ts` via tsx.

Generated files are written to `examples/output/` (git-ignored). Cloud examples
use the `NodeSDKExamples` folder in your Cells Cloud storage.

## Sample map

| Example | What it shows |
| --- | --- |
| `Example_QuickStart.ts` | `converter.convert` from a local file to PDF |
| `Example_ConvertExcel.ts` | Local PDF/CSV conversion; cloud workbook and worksheet export |
| `Example_CloudStorageManagement.ts` | `uploadFile`, `GetFilesListRequest`, `downloadFile`, `DeleteFileRequest` |
| `Example_MergeExcelFiles.ts` | `dataprocessing.mergeSpreadsheet`; `PostWorkbooksMergeRequest` |
| `Example_SplitExcelFiles.ts` | `dataprocessing.splitSpreadsheet` (zip) and `splitRemoteSpreadsheet` |
| `Example_TextProcessing.ts` | `searcher.replace`, `searcher.replaceWorkbook` |
| `Example_Management.ts` | `editor.createSpreadsheet`, add/rename/list worksheets |
| `Example_Protection.ts` | `PostProtectWorkbookRequest`, `DeleteUnProtectWorkbookRequest` |
| `Example_BatchProcessing.ts` | `CellsCloudClient.doBatch` with several requests |
| `Example_Reporting.ts` | `reporting.mathCalculate` |

## Notes

- Inputs and outputs use `datasource.DataSource` / `DataSink`
  (`FilePathSource`, `BytesSource`, `FilePathSink`, `BytesSink`, ...).
- The convenience namespaces (`converter`, `dataprocessing`, `editor`,
  `datacleansing`, `searcher`, `reporting`) wrap generated requests and write
  response bytes to the supplied sink.
- Raw operations use the generated request classes re-exported by the package
  root, e.g. `new GetWorksheetsRequest('Book1.xlsx', { folder })` and
  `client.do(request)`.
- In the v4.0 API, a local split returns a zip archive; a local merge merges the
  worksheets of a single workbook. Use the remote variants to merge separate
  cloud files or split into a cloud folder.
- Every example imports the SDK by its package name (`aspose-cells-cloud`);
  Node resolves it through the SDK's own `exports` map when run from a
  checkout.
