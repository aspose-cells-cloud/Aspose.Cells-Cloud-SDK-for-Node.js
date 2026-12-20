// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * XlsSaveOptions
 *
 * Represents the options of saving .xls file.
 */
export interface XlsSaveOptionsInit extends SaveOptionsInit {
  matchColor?: boolean;
  wpsCompatibility?: boolean;
}

export default class XlsSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    matchColor: 'MatchColor',
    wpsCompatibility: 'WpsCompatibility',
  };
  declare matchColor?: boolean;
  declare wpsCompatibility?: boolean;

  constructor(init: XlsSaveOptionsInit = {}) {
    super(init);
    this.matchColor = init.matchColor;
    this.wpsCompatibility = init.wpsCompatibility;
  }
}
