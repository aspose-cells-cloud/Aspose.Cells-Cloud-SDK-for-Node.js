// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CustomFilter
 *
 * Represents the custom filter.
 */
export interface CustomFilterInit {
  /** Gets and sets the criteria. */
  criteria?: Record<string, any>;
  /** Gets and sets the filter operator type. */
  filterOperatorType?: string;
}

export default class CustomFilter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    criteria: 'Criteria',
    filterOperatorType: 'FilterOperatorType',
  };
  declare criteria?: Record<string, any>;
  declare filterOperatorType?: string;

  constructor(init: CustomFilterInit = {}) {
    super();
    this.criteria = init.criteria;
    this.filterOperatorType = init.filterOperatorType;
  }
}
