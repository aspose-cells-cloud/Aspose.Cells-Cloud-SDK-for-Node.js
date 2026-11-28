// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';
import type WorksheetMovingRequest from './worksheet_moving_request.js';

/**
 * WorksheetOperateParameter
 *
 * Represents worksheet operate parameter.
 */
export interface WorksheetOperateParameterInit extends OperateParameterInit {
  /** Represents worksheet name. */
  name?: string;
  /** Represents worksheet type. */
  sheetType?: string;
  /** rename worksheet name */
  newName?: string;
  /** Represents move position. */
  movingRequest?: WorksheetMovingRequest;
}

export default class WorksheetOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    sheetType: 'SheetType',
    newName: 'NewName',
    movingRequest: 'MovingRequest',
  };
  declare name?: string;
  declare sheetType?: string;
  declare newName?: string;
  declare movingRequest?: WorksheetMovingRequest;

  constructor(init: WorksheetOperateParameterInit = {}) {
    super(init);
    this.name = init.name;
    this.sheetType = init.sheetType;
    this.newName = init.newName;
    this.movingRequest = init.movingRequest;
  }
}
