// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';

/**
 * TaskRunResult
 *
 * Represents task run result.
 */
export interface TaskRunResultInit {
  /** Represents task run result description. */
  description?: string;
  /** Represents out data file list. */
  outFileList?: Array<DataSource>;
}

export default class TaskRunResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    description: 'Description',
    outFileList: 'OutFileList',
  };
  declare description?: string;
  declare outFileList?: Array<DataSource>;

  constructor(init: TaskRunResultInit = {}) {
    super();
    this.description = init.description;
    this.outFileList = init.outFileList;
  }
}
