// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSorter from './data_sorter.js';
import type Range from './range.js';

/**
 * RangeSortRequest
 *
 * Indicates range sort request
 */
export interface RangeSortRequestInit {
  /** Summary description for DataSorter. */
  dataSorter?: DataSorter;
  /** Encapsulates the object that represents a range of cells within a spreadsheet. */
  cellArea?: Range;
}

export default class RangeSortRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSorter: 'DataSorter',
    cellArea: 'CellArea',
  };
  declare dataSorter?: DataSorter;
  declare cellArea?: Range;

  constructor(init: RangeSortRequestInit = {}) {
    super();
    this.dataSorter = init.dataSorter;
    this.cellArea = init.cellArea;
  }
}
