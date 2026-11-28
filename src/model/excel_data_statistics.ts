// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type WorksheetDataStatistics from './worksheet_data_statistics.js';

/**
 * ExcelDataStatistics
 *
 * Represents Excel data statistics.
 */
export interface ExcelDataStatisticsInit {
  /** Represents worksheet data statistics list. */
  worksheetDataStatistics?: Array<WorksheetDataStatistics>;
}

export default class ExcelDataStatistics extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheetDataStatistics: 'WorksheetDataStatistics',
  };
  declare worksheetDataStatistics?: Array<WorksheetDataStatistics>;

  constructor(init: ExcelDataStatisticsInit = {}) {
    super();
    this.worksheetDataStatistics = init.worksheetDataStatistics;
  }
}
