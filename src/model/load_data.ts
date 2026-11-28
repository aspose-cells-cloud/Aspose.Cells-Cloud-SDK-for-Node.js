// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataQuery from './data_query.js';
import type LoadTo from './load_to.js';

/**
 * LoadData
 *
 * Loading data information.
 */
export interface LoadDataInit {
  /** Indicates begin position for loading data. */
  loadTo?: LoadTo;
  /** Indicates data query for data loading. */
  dataQuery?: DataQuery;
}

export default class LoadData extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    loadTo: 'LoadTo',
    dataQuery: 'DataQuery',
  };
  declare loadTo?: LoadTo;
  declare dataQuery?: DataQuery;

  constructor(init: LoadDataInit = {}) {
    super();
    this.loadTo = init.loadTo;
    this.dataQuery = init.dataQuery;
  }
}
