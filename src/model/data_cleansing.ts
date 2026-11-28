// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataFill from './data_fill.js';
import type Range from './range.js';

/**
 * DataCleansing
 *
 * Represents data cleansing.
 */
export interface DataCleansingInit {
  /** A property named "Ranges" of type IList Range with a default value of an empty List of Range objects. */
  ranges?: Array<Range>;
  /** Represents whether the data needs to be populated. */
  needFillData?: boolean;
  /** Represents data fill. */
  dataFill?: DataFill;
}

export default class DataCleansing extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    ranges: 'Ranges',
    needFillData: 'NeedFillData',
    dataFill: 'DataFill',
  };
  declare ranges?: Array<Range>;
  declare needFillData?: boolean;
  declare dataFill?: DataFill;

  constructor(init: DataCleansingInit = {}) {
    super();
    this.ranges = init.ranges;
    this.needFillData = init.needFillData;
    this.dataFill = init.dataFill;
  }
}
