// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type OperateObjectPosition from './operate_object_position.js';

/**
 * OperateObject
 *
 * Represents operate object.
 */
export interface OperateObjectInit {
  /** Represents operate object type. */
  operateObjectType?: string;
  /** Represents position of operate object. */
  position?: OperateObjectPosition;
}

export default class OperateObject extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    operateObjectType: 'OperateObjectType',
    position: 'Position',
  };
  declare operateObjectType?: string;
  declare position?: OperateObjectPosition;

  constructor(init: OperateObjectInit = {}) {
    super();
    this.operateObjectType = init.operateObjectType;
    this.position = init.position;
  }
}
