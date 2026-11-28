// Generated from aspose.cells.cloud.specification.json - do not edit.
import FormulaFormatCondition, { FormulaFormatConditionInit } from './formula_format_condition.js';

/**
 * TextFormatCondition
 *
 * Represents text format condition.
 */
export interface TextFormatConditionInit extends FormulaFormatConditionInit {
  /** The text value in a "text contains" conditional formatting rule. Valid only for type = containsText, notContainsText, beginsWith and endsWith. The default value is null. */
  text?: string;
}

export default class TextFormatCondition extends FormulaFormatCondition {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    text: 'Text',
  };
  declare text?: string;

  constructor(init: TextFormatConditionInit = {}) {
    super(init);
    this.text = init.text;
  }
}
