// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * MarkdownSaveOptions
 *
 * Represents options of saving .md file.
 */
export interface MarkdownSaveOptionsInit extends SaveOptionsInit {
  encoding?: string;
  formatStrategy?: string;
  lineSeparator?: string;
}

export default class MarkdownSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    encoding: 'Encoding',
    formatStrategy: 'FormatStrategy',
    lineSeparator: 'LineSeparator',
  };
  declare encoding?: string;
  declare formatStrategy?: string;
  declare lineSeparator?: string;

  constructor(init: MarkdownSaveOptionsInit = {}) {
    super(init);
    this.encoding = init.encoding;
    this.formatStrategy = init.formatStrategy;
    this.lineSeparator = init.lineSeparator;
  }
}
