// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DigitalSignature from './digital_signature.js';
import type Protection from './protection.js';

/**
 * ProtectWorkbookRequest
 *
 * Indicates protect workbook request
 */
export interface ProtectWorkbookRequestInit {
  /** Indicates aways open read-only. */
  awaysOpenReadOnly?: boolean;
  /** Indicates encrypt with password. */
  encryptWithPassword?: string;
  /** Represents the various types of protection options available for a worksheet. */
  protectCurrentSheet?: Protection;
  /** Represents the various types of protection options available for all worksheets. */
  protectAllSheets?: Protection;
  /** Indicates protect workbook structure. All, Contents, Objects, Scenarios, Structure, Windows, and None. */
  protectWorkbookStructure?: string;
  /** Indicates signature in file. */
  digitalSignature?: DigitalSignature;
  /** Indicates mark as final. */
  markAsFinal?: boolean;
}

export default class ProtectWorkbookRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    awaysOpenReadOnly: 'AwaysOpenReadOnly',
    encryptWithPassword: 'EncryptWithPassword',
    protectCurrentSheet: 'ProtectCurrentSheet',
    protectAllSheets: 'ProtectAllSheets',
    protectWorkbookStructure: 'ProtectWorkbookStructure',
    digitalSignature: 'DigitalSignature',
    markAsFinal: 'MarkAsFinal',
  };
  declare awaysOpenReadOnly?: boolean;
  declare encryptWithPassword?: string;
  declare protectCurrentSheet?: Protection;
  declare protectAllSheets?: Protection;
  declare protectWorkbookStructure?: string;
  declare digitalSignature?: DigitalSignature;
  declare markAsFinal?: boolean;

  constructor(init: ProtectWorkbookRequestInit = {}) {
    super();
    this.awaysOpenReadOnly = init.awaysOpenReadOnly;
    this.encryptWithPassword = init.encryptWithPassword;
    this.protectCurrentSheet = init.protectCurrentSheet;
    this.protectAllSheets = init.protectAllSheets;
    this.protectWorkbookStructure = init.protectWorkbookStructure;
    this.digitalSignature = init.digitalSignature;
    this.markAsFinal = init.markAsFinal;
  }
}
