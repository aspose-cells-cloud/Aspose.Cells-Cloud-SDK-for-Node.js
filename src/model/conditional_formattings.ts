// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type ConditionalFormatting from './conditional_formatting.js';

/**
 * ConditionalFormattings
 *
 * Encapsulates a collection of objects.
 */
export interface ConditionalFormattingsInit extends LinkElementInit {
  /** The property "Count" is decorated with [XmlElement("count")] attribute for XML serialization. */
  count?: number;
  conditionalFormattingList?: Array<ConditionalFormatting>;
}

export default class ConditionalFormattings extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    conditionalFormattingList: 'ConditionalFormattingList',
  };
  declare count?: number;
  declare conditionalFormattingList?: Array<ConditionalFormatting>;

  constructor(init: ConditionalFormattingsInit = {}) {
    super(init);
    this.count = init.count;
    this.conditionalFormattingList = init.conditionalFormattingList;
  }
}
