// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * TxtSaveOptions
 *
 * Represents the options of saving .txt file.
 */
export interface TxtSaveOptionsInit extends SaveOptionsInit {
  quoteType?: string;
  separator?: string;
  separatorString?: string;
  alwaysQuoted?: boolean;
}

export default class TxtSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    quoteType: 'QuoteType',
    separator: 'Separator',
    separatorString: 'SeparatorString',
    alwaysQuoted: 'AlwaysQuoted',
  };
  declare quoteType?: string;
  declare separator?: string;
  declare separatorString?: string;
  declare alwaysQuoted?: boolean;

  constructor(init: TxtSaveOptionsInit = {}) {
    super(init);
    this.quoteType = init.quoteType;
    this.separator = init.separator;
    this.separatorString = init.separatorString;
    this.alwaysQuoted = init.alwaysQuoted;
  }
}
