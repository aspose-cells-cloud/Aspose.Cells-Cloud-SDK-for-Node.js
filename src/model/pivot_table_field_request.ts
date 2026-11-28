// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PivotTableFieldRequest
 *
 * Indicates pivot table field request
 */
export interface PivotTableFieldRequestInit {
  /** Intdex array. */
  data?: Array<number>;
}

export default class PivotTableFieldRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    data: 'Data',
  };
  declare data?: Array<number>;

  constructor(init: PivotTableFieldRequestInit = {}) {
    super();
    this.data = init.data;
  }
}
