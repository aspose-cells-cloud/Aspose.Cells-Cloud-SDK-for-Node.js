// Generated from aspose.cells.cloud.specification.json - do not edit.
import FormatCondition, { FormatConditionInit } from './format_condition.js';
import type Link from './link.js';

/**
 * StyleFormatCondition
 *
 * Represents style format condition.
 */
export interface StyleFormatConditionInit extends FormatConditionInit {
  link?: Link;
}

export default class StyleFormatCondition extends FormatCondition {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: StyleFormatConditionInit = {}) {
    super(init);
    this.link = init.link;
  }
}
