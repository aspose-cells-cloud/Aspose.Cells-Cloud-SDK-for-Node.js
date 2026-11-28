// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * TableTotalRequest
 *
 * Indicates table total request
 */
export interface TableTotalRequestInit {
  /** Indicates list column index. */
  listColumnIndex?: number;
  /** Indicates totals calculation. */
  totalsCalculation?: string;
  /** Indicates custom formula. */
  customFormula?: string;
}

export default class TableTotalRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    listColumnIndex: 'ListColumnIndex',
    totalsCalculation: 'TotalsCalculation',
    customFormula: 'CustomFormula',
  };
  declare listColumnIndex?: number;
  declare totalsCalculation?: string;
  declare customFormula?: string;

  constructor(init: TableTotalRequestInit = {}) {
    super();
    this.listColumnIndex = init.listColumnIndex;
    this.totalsCalculation = init.totalsCalculation;
    this.customFormula = init.customFormula;
  }
}
