// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * FormulaFormatCondition
 *
 * Class summary: This class covers various features related to data visualization and graphical representation of data sets.
 */
export interface FormulaFormatConditionInit {
  /** Gets and sets the value or expression associated with conditional formatting. */
  formula1?: string;
  /** Gets and sets the value or expression associated with conditional formatting. */
  formula2?: string;
  /** Gets and sets the conditional format operator type. */
  operator?: string;
}

export default class FormulaFormatCondition extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    formula1: 'Formula1',
    formula2: 'Formula2',
    operator: 'Operator',
  };
  declare formula1?: string;
  declare formula2?: string;
  declare operator?: string;

  constructor(init: FormulaFormatConditionInit = {}) {
    super();
    this.formula1 = init.formula1;
    this.formula2 = init.formula2;
    this.operator = init.operator;
  }
}
