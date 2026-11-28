// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';
import type OperateObject from './operate_object.js';
import type OperateParameter from './operate_parameter.js';

/**
 * CellsObjectOperateTaskParameter
 *
 * Represents cells object operate task parameter.
 */
export interface CellsObjectOperateTaskParameterInit extends TaskParameterInit {
  /** Represents object operate. */
  operateObject?: OperateObject;
  /** Represents operate parameter. */
  operateParameter?: OperateParameter;
  /** Represents destination data source. */
  destinationDataSource?: DataSource;
  /** Represents destination data source. */
  destinationWorkbook?: FileSource;
}

export default class CellsObjectOperateTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    operateObject: 'OperateObject',
    operateParameter: 'OperateParameter',
    destinationDataSource: 'DestinationDataSource',
    destinationWorkbook: 'DestinationWorkbook',
  };
  declare operateObject?: OperateObject;
  declare operateParameter?: OperateParameter;
  declare destinationDataSource?: DataSource;
  declare destinationWorkbook?: FileSource;

  constructor(init: CellsObjectOperateTaskParameterInit = {}) {
    super(init);
    this.operateObject = init.operateObject;
    this.operateParameter = init.operateParameter;
    this.destinationDataSource = init.destinationDataSource;
    this.destinationWorkbook = init.destinationWorkbook;
  }
}
