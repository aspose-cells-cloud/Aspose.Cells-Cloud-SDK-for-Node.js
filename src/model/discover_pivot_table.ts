// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DiscoverPivotTable
 *
 * Represents a pivot table, which is a pivot table created based on data analysis of a table.
 */
export interface DiscoverPivotTableInit {
  /** Represents pivot table name. */
  name?: string;
  /** Represents pivot table title. */
  title?: string;
  /** Represents pivot table data range. */
  dataRange?: string;
  /** Represents row fields in a PivotTable report. */
  pivotFieldRows?: Array<number>;
  /** Represents column fields in a PivotTable report. */
  pivotFieldColumns?: Array<number>;
  /** Represents data fields in a PivotTable report. */
  pivotFieldData?: Array<number>;
  /** Represents pivot table thumbnail. Base64String */
  thumbnail?: string;
}

export default class DiscoverPivotTable extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    title: 'Title',
    dataRange: 'DataRange',
    pivotFieldRows: 'PivotFieldRows',
    pivotFieldColumns: 'PivotFieldColumns',
    pivotFieldData: 'PivotFieldData',
    thumbnail: 'Thumbnail',
  };
  declare name?: string;
  declare title?: string;
  declare dataRange?: string;
  declare pivotFieldRows?: Array<number>;
  declare pivotFieldColumns?: Array<number>;
  declare pivotFieldData?: Array<number>;
  declare thumbnail?: string;

  constructor(init: DiscoverPivotTableInit = {}) {
    super();
    this.name = init.name;
    this.title = init.title;
    this.dataRange = init.dataRange;
    this.pivotFieldRows = init.pivotFieldRows;
    this.pivotFieldColumns = init.pivotFieldColumns;
    this.pivotFieldData = init.pivotFieldData;
    this.thumbnail = init.thumbnail;
  }
}
