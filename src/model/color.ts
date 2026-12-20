// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Color
 *
 * Color.
 */
export interface ColorInit {
  a?: number;
  r?: number;
  g?: number;
  b?: number;
}

export default class Color extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    a: 'A',
    r: 'R',
    g: 'G',
    b: 'B',
  };
  declare a?: number;
  declare r?: number;
  declare g?: number;
  declare b?: number;

  constructor(init: ColorInit = {}) {
    super();
    this.a = init.a;
    this.r = init.r;
    this.g = init.g;
    this.b = init.b;
  }
}
