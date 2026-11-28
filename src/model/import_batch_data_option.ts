// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';
import type CellValue from './cell_value.js';

/**
 * ImportBatchDataOption
 *
 * I'm sorry, but it seems like you haven't provided any features for me to summarize. Could you please share the features you'd like me to summarize into a single sentence for your class?
 */
export interface ImportBatchDataOptionInit extends ImportOptionInit {
  /** The class has a property named BatchData which is a list of CellValue objects and can be both read and written. */
  batchData?: Array<CellValue>;
}

export default class ImportBatchDataOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    batchData: 'BatchData',
  };
  declare batchData?: Array<CellValue>;

  constructor(init: ImportBatchDataOptionInit = {}) {
    super(init);
    this.batchData = init.batchData;
  }
}
