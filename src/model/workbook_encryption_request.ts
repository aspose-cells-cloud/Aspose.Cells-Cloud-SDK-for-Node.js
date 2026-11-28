// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * WorkbookEncryptionRequest
 *
 * Used by workbook encryption/decryption requests.
 */
export interface WorkbookEncryptionRequestInit {
  /** Workbook encription type. */
  encryptionType?: string;
  /** Encription key length. */
  keyLength?: number;
  /** Encription password. */
  password?: string;
}

export default class WorkbookEncryptionRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    encryptionType: 'EncryptionType',
    keyLength: 'KeyLength',
    password: 'Password',
  };
  declare encryptionType?: string;
  declare keyLength?: number;
  declare password?: string;

  constructor(init: WorkbookEncryptionRequestInit = {}) {
    super();
    this.encryptionType = init.encryptionType;
    this.keyLength = init.keyLength;
    this.password = init.password;
  }
}
