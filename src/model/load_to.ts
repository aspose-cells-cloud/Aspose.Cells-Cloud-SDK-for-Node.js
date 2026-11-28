// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * LoadTo
 *
 * A description of the location to which the data is mounted.
 */
export interface LoadToInit {
  /** The worksheet name. */
  worksheet?: string;
  /** The begin row index of worksheet. */
  beginRowIndex?: number;
  /** The begin column index of worksheet. */
  beginColumnIndex?: number;
}

export default class LoadTo extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheet: 'Worksheet',
    beginRowIndex: 'beginRowIndex',
    beginColumnIndex: 'beginColumnIndex',
  };
  declare worksheet?: string;
  declare beginRowIndex?: number;
  declare beginColumnIndex?: number;

  constructor(init: LoadToInit = {}) {
    super();
    this.worksheet = init.worksheet;
    this.beginRowIndex = init.beginRowIndex;
    this.beginColumnIndex = init.beginColumnIndex;
  }
}
