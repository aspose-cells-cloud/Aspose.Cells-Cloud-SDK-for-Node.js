// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * WorksheetDataStatistics
 *
 * Represents worksheet data statistics.
 */
export interface WorksheetDataStatisticsInit {
  /** Represents worksheet name. */
  name?: string;
  /** Represents chart number. */
  chartsCount?: number;
  /** Represents list object number. */
  tablesCount?: number;
  /** Represents pivot table number. */
  pivotTablesCount?: number;
  /** Represents shape number. */
  shapesCount?: number;
  /** Represents shape number. */
  hyperlinksCount?: number;
  /** Represents hyperlink number. */
  queryTablesCount?: number;
  /** Represents query table number. */
  cellsCount?: number;
  /** Represents cell number. */
  cellsCountInTable?: number;
  /** Represents formula number. */
  cellsCountIsFormula?: number;
}

export default class WorksheetDataStatistics extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    chartsCount: 'ChartsCount',
    tablesCount: 'TablesCount',
    pivotTablesCount: 'PivotTablesCount',
    shapesCount: 'ShapesCount',
    hyperlinksCount: 'HyperlinksCount',
    queryTablesCount: 'QueryTablesCount',
    cellsCount: 'CellsCount',
    cellsCountInTable: 'CellsCountInTable',
    cellsCountIsFormula: 'CellsCountIsFormula',
  };
  declare name?: string;
  declare chartsCount?: number;
  declare tablesCount?: number;
  declare pivotTablesCount?: number;
  declare shapesCount?: number;
  declare hyperlinksCount?: number;
  declare queryTablesCount?: number;
  declare cellsCount?: number;
  declare cellsCountInTable?: number;
  declare cellsCountIsFormula?: number;

  constructor(init: WorksheetDataStatisticsInit = {}) {
    super();
    this.name = init.name;
    this.chartsCount = init.chartsCount;
    this.tablesCount = init.tablesCount;
    this.pivotTablesCount = init.pivotTablesCount;
    this.shapesCount = init.shapesCount;
    this.hyperlinksCount = init.hyperlinksCount;
    this.queryTablesCount = init.queryTablesCount;
    this.cellsCount = init.cellsCount;
    this.cellsCountInTable = init.cellsCountInTable;
    this.cellsCountIsFormula = init.cellsCountIsFormula;
  }
}
