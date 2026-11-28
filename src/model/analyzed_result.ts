// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AnalyzedTableDescription from './analyzed_table_description.js';
import type ExcelDataStatistics from './excel_data_statistics.js';

/**
 * AnalyzedResult
 *
 * Represents results of analyzed data.
 */
export interface AnalyzedResultInit {
  /** Represents the file name of data file. */
  filename?: string;
  /** Represents summary about results of analyzed data. */
  description?: string;
  /** Represents Excel data statistics. */
  basicStatistics?: ExcelDataStatistics;
  /** Represents analyzed table description. */
  results?: Array<AnalyzedTableDescription>;
  /** base64String Excel file */
  suggestedFile?: string;
}

export default class AnalyzedResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filename: 'Filename',
    description: 'Description',
    basicStatistics: 'BasicStatistics',
    results: 'Results',
    suggestedFile: 'SuggestedFile',
  };
  declare filename?: string;
  declare description?: string;
  declare basicStatistics?: ExcelDataStatistics;
  declare results?: Array<AnalyzedTableDescription>;
  declare suggestedFile?: string;

  constructor(init: AnalyzedResultInit = {}) {
    super();
    this.filename = init.filename;
    this.description = init.description;
    this.basicStatistics = init.basicStatistics;
    this.results = init.results;
    this.suggestedFile = init.suggestedFile;
  }
}
