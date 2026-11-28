// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ScopeItem
 *
 * Define the specific range in your Excel worksheet where you want the spreadsheet operations to be performed. This ensures that only the cells within the selected range are processed, and any operations are confined to this area.
 */
export interface ScopeItemInit {
  /** The specific worksheet of spreadsheet. */
  worksheet?: string;
  /** The specific ranges of worksheet. */
  ranges?: Array<string>;
}

export default class ScopeItem extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheet: 'Worksheet',
    ranges: 'Ranges',
  };
  declare worksheet?: string;
  declare ranges?: Array<string>;

  constructor(init: ScopeItemInit = {}) {
    super();
    this.worksheet = init.worksheet;
    this.ranges = init.ranges;
  }
}
