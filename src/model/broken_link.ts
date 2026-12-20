// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * BrokenLink
 *
 * Represents a broken hyperlink found within a spreadsheet, including its location and target address.
 */
export interface BrokenLinkInit {
  filename?: string;
  worksheet?: string;
  position?: string;
  linkAddress?: string;
}

export default class BrokenLink extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filename: 'Filename',
    worksheet: 'Worksheet',
    position: 'Position',
    linkAddress: 'LinkAddress',
  };
  declare filename?: string;
  declare worksheet?: string;
  declare position?: string;
  declare linkAddress?: string;

  constructor(init: BrokenLinkInit = {}) {
    super();
    this.filename = init.filename;
    this.worksheet = init.worksheet;
    this.position = init.position;
    this.linkAddress = init.linkAddress;
  }
}
