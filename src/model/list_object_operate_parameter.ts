// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';
import type ListObject from './list_object.js';

/**
 * ListObjectOperateParameter
 *
 * Represents list object operate parameter.
 */
export interface ListObjectOperateParameterInit extends OperateParameterInit {
  /** Represents list object of operate object. */
  listObject?: ListObject;
}

export default class ListObjectOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    listObject: 'ListObject',
  };
  declare listObject?: ListObject;

  constructor(init: ListObjectOperateParameterInit = {}) {
    super(init);
    this.listObject = init.listObject;
  }
}
