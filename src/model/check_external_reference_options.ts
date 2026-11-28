// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * CheckExternalReferenceOptions
 */
export interface CheckExternalReferenceOptionsInit {
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  worksheet?: string;
  ranged_Table?: string;
  chartIndex?: number;
}

export default class CheckExternalReferenceOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheet: 'Worksheet',
    ranged_Table: 'Ranged_Table',
    chartIndex: 'ChartIndex',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheet?: string;
  declare ranged_Table?: string;
  declare chartIndex?: number;

  constructor(init: CheckExternalReferenceOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheet = init.worksheet;
    this.ranged_Table = init.ranged_Table;
    this.chartIndex = init.chartIndex;
  }
}
