// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';
import type Shape from './shape.js';

/**
 * ShapeOperateParameter
 *
 * Represents shape operate parameter.
 */
export interface ShapeOperateParameterInit extends OperateParameterInit {
  /** Represents shape object. */
  shape?: Shape;
}

export default class ShapeOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Shape;

  constructor(init: ShapeOperateParameterInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
