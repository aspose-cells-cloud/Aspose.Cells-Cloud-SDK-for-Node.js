// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ConditionalFormattingIcon
 *
 * Represents the custom icon of conditional formatting rule.
 */
export interface ConditionalFormattingIconInit {
  /** Gets the icon set data. */
  imageData?: string;
  /** Gets and sets the icon's index in the icon set. */
  index?: number;
  /** Gets and sets the icon set type. */
  type?: string;
}

export default class ConditionalFormattingIcon extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    imageData: 'ImageData',
    index: 'Index',
    type: 'Type',
  };
  declare imageData?: string;
  declare index?: number;
  declare type?: string;

  constructor(init: ConditionalFormattingIconInit = {}) {
    super();
    this.imageData = init.imageData;
    this.index = init.index;
    this.type = init.type;
  }
}
