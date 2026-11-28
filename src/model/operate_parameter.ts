// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * OperateParameter
 *
 * Represents operate parameter.
 */
export interface OperateParameterInit {
  /** Represents task operate type. */
  operateType?: string;
}

export default class OperateParameter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    operateType: 'OperateType',
  };
  declare operateType?: string;

  constructor(init: OperateParameterInit = {}) {
    super();
    this.operateType = init.operateType;
  }
}
