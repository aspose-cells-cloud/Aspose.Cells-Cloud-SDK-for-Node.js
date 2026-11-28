// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * CheckFormulaErrorOptions
 */
export interface CheckFormulaErrorOptionsInit {
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  sheetName?: string;
  chartIndex?: number;
  names?: Array<string>;
}

export default class CheckFormulaErrorOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    sheetName: 'SheetName',
    chartIndex: 'ChartIndex',
    names: 'Names',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare sheetName?: string;
  declare chartIndex?: number;
  declare names?: Array<string>;

  constructor(init: CheckFormulaErrorOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.sheetName = init.sheetName;
    this.chartIndex = init.chartIndex;
    this.names = init.names;
  }
}
