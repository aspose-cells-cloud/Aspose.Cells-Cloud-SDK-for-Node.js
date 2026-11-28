// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type FormatCondition from './format_condition.js';

/**
 * ConditionalFormatting
 *
 * I'm here to help! Please provide me with the features that need to be summarized.
 */
export interface ConditionalFormattingInit extends LinkElementInit {
  /** A public property called "sqref" of type string with a getter and a setter is defined in the class. */
  sqref?: string;
  formatConditions?: Array<FormatCondition>;
}

export default class ConditionalFormatting extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sqref: 'sqref',
    formatConditions: 'FormatConditions',
  };
  declare sqref?: string;
  declare formatConditions?: Array<FormatCondition>;

  constructor(init: ConditionalFormattingInit = {}) {
    super(init);
    this.sqref = init.sqref;
    this.formatConditions = init.formatConditions;
  }
}
