// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';

/**
 * OperateObjectPosition
 *
 * Represents operate object position.
 */
export interface OperateObjectPositionInit {
  /** Represents data source of operate object. */
  dataSource?: DataSource;
  /** Represents data source of operate object. */
  workbook?: FileSource;
  /** Represents worksheet name of operate object. */
  sheetName?: string;
  /** Represents chart index of operate object. */
  chartIndex?: number;
  /** Represents shape index of operate object. */
  shapeIndex?: number;
  /** Represents cell name of operate object. */
  cellName?: string;
  /** Represents list object index of operate object. */
  listObjectIndex?: number;
}

export default class OperateObjectPosition extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    workbook: 'Workbook',
    sheetName: 'SheetName',
    chartIndex: 'ChartIndex',
    shapeIndex: 'ShapeIndex',
    cellName: 'CellName',
    listObjectIndex: 'ListObjectIndex',
  };
  declare dataSource?: DataSource;
  declare workbook?: FileSource;
  declare sheetName?: string;
  declare chartIndex?: number;
  declare shapeIndex?: number;
  declare cellName?: string;
  declare listObjectIndex?: number;

  constructor(init: OperateObjectPositionInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.workbook = init.workbook;
    this.sheetName = init.sheetName;
    this.chartIndex = init.chartIndex;
    this.shapeIndex = init.shapeIndex;
    this.cellName = init.cellName;
    this.listObjectIndex = init.listObjectIndex;
  }
}
