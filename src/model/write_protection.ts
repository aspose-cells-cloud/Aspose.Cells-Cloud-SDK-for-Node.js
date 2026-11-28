// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * WriteProtection
 *
 * Specifies write protection settings for a workbook.
 */
export interface WriteProtectionInit {
  /** Gets and sets the author. */
  author?: string;
  /** Indicates if the Read Only Recommended option is selected. */
  recommendReadOnly?: boolean;
  /** Indicates whether this workbook is write protected. */
  isWriteProtected?: boolean;
  /** Sets the protected password to modify the file. */
  password?: string;
}

export default class WriteProtection extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    author: 'Author',
    recommendReadOnly: 'RecommendReadOnly',
    isWriteProtected: 'IsWriteProtected',
    password: 'Password',
  };
  declare author?: string;
  declare recommendReadOnly?: boolean;
  declare isWriteProtected?: boolean;
  declare password?: string;

  constructor(init: WriteProtectionInit = {}) {
    super();
    this.author = init.author;
    this.recommendReadOnly = init.recommendReadOnly;
    this.isWriteProtected = init.isWriteProtected;
    this.password = init.password;
  }
}
