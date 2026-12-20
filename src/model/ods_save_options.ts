// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * OdsSaveOptions
 *
 * Represents options of saving .ods file.
 */
export interface OdsSaveOptionsInit extends SaveOptionsInit {
  generatorType?: string;
  odfStrictVersion?: string;
  ignorePivotTables?: boolean;
}

export default class OdsSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    generatorType: 'GeneratorType',
    odfStrictVersion: 'OdfStrictVersion',
    ignorePivotTables: 'IgnorePivotTables',
  };
  declare generatorType?: string;
  declare odfStrictVersion?: string;
  declare ignorePivotTables?: boolean;

  constructor(init: OdsSaveOptionsInit = {}) {
    super(init);
    this.generatorType = init.generatorType;
    this.odfStrictVersion = init.odfStrictVersion;
    this.ignorePivotTables = init.ignorePivotTables;
  }
}
