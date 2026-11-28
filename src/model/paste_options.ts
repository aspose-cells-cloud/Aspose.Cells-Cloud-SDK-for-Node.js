// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PasteOptions
 *
 * Represents the paste special options.
 */
export interface PasteOptionsInit {
  /** True means only copying visible cells. */
  onlyVisibleCells?: boolean;
  /** The paste special type. */
  pasteType?: string;
  /** Indicates whether skips blank cells. */
  skipBlanks?: boolean;
  /** True to transpose rows and columns when the range is pasted. The default value is False. */
  transpose?: boolean;
}

export default class PasteOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    onlyVisibleCells: 'OnlyVisibleCells',
    pasteType: 'PasteType',
    skipBlanks: 'SkipBlanks',
    transpose: 'Transpose',
  };
  declare onlyVisibleCells?: boolean;
  declare pasteType?: string;
  declare skipBlanks?: boolean;
  declare transpose?: boolean;

  constructor(init: PasteOptionsInit = {}) {
    super();
    this.onlyVisibleCells = init.onlyVisibleCells;
    this.pasteType = init.pasteType;
    this.skipBlanks = init.skipBlanks;
    this.transpose = init.transpose;
  }
}
