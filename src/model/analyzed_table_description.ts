// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AnalyzedColumnDescription from './analyzed_column_description.js';
import type DiscoverChart from './discover_chart.js';
import type DiscoverPivotTable from './discover_pivot_table.js';

/**
 * AnalyzedTableDescription
 *
 * Represents analyzed table description.
 */
export interface AnalyzedTableDescriptionInit {
  /** Represents table name. */
  name?: string;
  /** Represents worksheet name which is where the table is located. */
  sheetName?: string;
  /** Represents analyzed description about table columns. */
  columns?: Array<AnalyzedColumnDescription>;
  /** Represents date columns list. */
  dateColumns?: Array<number>;
  /** Represents number columns list. */
  numberColumns?: Array<number>;
  /** Represents string columns list. */
  textColumns?: Array<number>;
  /** Represents exception columns list. */
  exceptionColumns?: Array<number>;
  /** Represents there is a table header in the table. */
  hasTableHeaderRow?: boolean;
  /** Represents there is a total row in the table. */
  hasTableTotalRow?: boolean;
  /** Represents the column index as the start data column. */
  startDataColumnIndex?: number;
  /** Represents the column index as the end data column. */
  endDataColumnIndex?: number;
  /** Represents the row index as the start data row. */
  startDataRowIndex?: number;
  /** Represents the row index as the end data row. */
  endDataRowIndex?: number;
  /** Represents table thumbnail. Base64String */
  thumbnail?: string;
  /** Represents a collection of charts, which is a collection of charts created based on data analysis of a table. */
  discoverCharts?: Array<DiscoverChart>;
  /** Represents a collection of pivot tables, which is a collection of pivot tables created based on data analysis of a table. */
  discoverPivotTables?: Array<DiscoverPivotTable>;
}

export default class AnalyzedTableDescription extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    sheetName: 'SheetName',
    columns: 'Columns',
    dateColumns: 'DateColumns',
    numberColumns: 'NumberColumns',
    textColumns: 'TextColumns',
    exceptionColumns: 'ExceptionColumns',
    hasTableHeaderRow: 'HasTableHeaderRow',
    hasTableTotalRow: 'HasTableTotalRow',
    startDataColumnIndex: 'StartDataColumnIndex',
    endDataColumnIndex: 'EndDataColumnIndex',
    startDataRowIndex: 'StartDataRowIndex',
    endDataRowIndex: 'EndDataRowIndex',
    thumbnail: 'Thumbnail',
    discoverCharts: 'DiscoverCharts',
    discoverPivotTables: 'DiscoverPivotTables',
  };
  declare name?: string;
  declare sheetName?: string;
  declare columns?: Array<AnalyzedColumnDescription>;
  declare dateColumns?: Array<number>;
  declare numberColumns?: Array<number>;
  declare textColumns?: Array<number>;
  declare exceptionColumns?: Array<number>;
  declare hasTableHeaderRow?: boolean;
  declare hasTableTotalRow?: boolean;
  declare startDataColumnIndex?: number;
  declare endDataColumnIndex?: number;
  declare startDataRowIndex?: number;
  declare endDataRowIndex?: number;
  declare thumbnail?: string;
  declare discoverCharts?: Array<DiscoverChart>;
  declare discoverPivotTables?: Array<DiscoverPivotTable>;

  constructor(init: AnalyzedTableDescriptionInit = {}) {
    super();
    this.name = init.name;
    this.sheetName = init.sheetName;
    this.columns = init.columns;
    this.dateColumns = init.dateColumns;
    this.numberColumns = init.numberColumns;
    this.textColumns = init.textColumns;
    this.exceptionColumns = init.exceptionColumns;
    this.hasTableHeaderRow = init.hasTableHeaderRow;
    this.hasTableTotalRow = init.hasTableTotalRow;
    this.startDataColumnIndex = init.startDataColumnIndex;
    this.endDataColumnIndex = init.endDataColumnIndex;
    this.startDataRowIndex = init.startDataRowIndex;
    this.endDataRowIndex = init.endDataRowIndex;
    this.thumbnail = init.thumbnail;
    this.discoverCharts = init.discoverCharts;
    this.discoverPivotTables = init.discoverPivotTables;
  }
}
