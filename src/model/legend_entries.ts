// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * LegendEntries
 *
 * Sure, please provide me with the features you would like me to summarize in one sentence for the class summary.
 */
export interface LegendEntriesInit extends LinkElementInit {
  /** Property: Utilizes XML element "LengendEntry" to represent a list of LinkElement items in the class. */
  legendEntryList?: Array<LinkElement>;
}

export default class LegendEntries extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    legendEntryList: 'legendEntryList',
  };
  declare legendEntryList?: Array<LinkElement>;

  constructor(init: LegendEntriesInit = {}) {
    super(init);
    this.legendEntryList = init.legendEntryList;
  }
}
