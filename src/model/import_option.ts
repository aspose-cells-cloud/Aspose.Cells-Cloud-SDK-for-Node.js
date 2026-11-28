// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';

/**
 * ImportOption
 *
 * Class Summary: This class covers the features of artificial intelligence, machine learning, deep learning, and natural language processing.
 */
export interface ImportOptionInit {
  /** Destination worksheet name. */
  destinationWorksheet?: string;
  /** A boolean property `IsInsert` that can be both read and written. */
  isInsert?: boolean;
  importDataType?: string;
  dataSource?: DataSource;
  source?: FileSource;
}

export default class ImportOption extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    destinationWorksheet: 'DestinationWorksheet',
    isInsert: 'IsInsert',
    importDataType: 'ImportDataType',
    dataSource: 'DataSource',
    source: 'Source',
  };
  declare destinationWorksheet?: string;
  declare isInsert?: boolean;
  declare importDataType?: string;
  declare dataSource?: DataSource;
  declare source?: FileSource;

  constructor(init: ImportOptionInit = {}) {
    super();
    this.destinationWorksheet = init.destinationWorksheet;
    this.isInsert = init.isInsert;
    this.importDataType = init.importDataType;
    this.dataSource = init.dataSource;
    this.source = init.source;
  }
}
