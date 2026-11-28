// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * IconFilter
 *
 * Represents icon filter.
 */
export interface IconFilterInit {
  /** Gets and sets Zero-based index of an icon in an icon set. */
  iconId?: number;
  /** Gets and sets which icon set is used in the filter criteria. */
  iconSetType?: string;
}

export default class IconFilter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    iconId: 'IconId',
    iconSetType: 'IconSetType',
  };
  declare iconId?: number;
  declare iconSetType?: string;

  constructor(init: IconFilterInit = {}) {
    super();
    this.iconId = init.iconId;
    this.iconSetType = init.iconSetType;
  }
}
