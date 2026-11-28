// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Font from './font.js';
import type TextOptions from './text_options.js';

/**
 * FontSetting
 *
 * Represents a range of characters within the cell text.
 */
export interface FontSettingInit {
  /** Returns the font of this object. */
  font?: Font;
  /** Gets the length of the characters. */
  length?: number;
  /** Gets the start index of the characters. */
  startIndex?: number;
  /** Returns the text options. */
  textOptions?: TextOptions;
  /** Gets the type of text node. */
  type?: string;
}

export default class FontSetting extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    font: 'Font',
    length: 'Length',
    startIndex: 'StartIndex',
    textOptions: 'TextOptions',
    type: 'Type',
  };
  declare font?: Font;
  declare length?: number;
  declare startIndex?: number;
  declare textOptions?: TextOptions;
  declare type?: string;

  constructor(init: FontSettingInit = {}) {
    super();
    this.font = init.font;
    this.length = init.length;
    this.startIndex = init.startIndex;
    this.textOptions = init.textOptions;
    this.type = init.type;
  }
}
