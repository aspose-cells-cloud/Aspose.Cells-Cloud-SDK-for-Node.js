// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PdfSecurityOptions
 *
 * Options for encrypting and access permissions for a PDF document. PDF/A does not allow security setting.
 */
export interface PdfSecurityOptionsInit {
  annotationsPermission?: boolean;
  assembleDocumentPermission?: boolean;
  extractContentPermission?: boolean;
  fillFormsPermission?: boolean;
  fullQualityPrintPermission?: boolean;
  modifyDocumentPermission?: boolean;
  ownerPassword?: string;
  printPermission?: boolean;
  userPassword?: string;
}

export default class PdfSecurityOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    annotationsPermission: 'AnnotationsPermission',
    assembleDocumentPermission: 'AssembleDocumentPermission',
    extractContentPermission: 'ExtractContentPermission',
    fillFormsPermission: 'FillFormsPermission',
    fullQualityPrintPermission: 'FullQualityPrintPermission',
    modifyDocumentPermission: 'ModifyDocumentPermission',
    ownerPassword: 'OwnerPassword',
    printPermission: 'PrintPermission',
    userPassword: 'UserPassword',
  };
  declare annotationsPermission?: boolean;
  declare assembleDocumentPermission?: boolean;
  declare extractContentPermission?: boolean;
  declare fillFormsPermission?: boolean;
  declare fullQualityPrintPermission?: boolean;
  declare modifyDocumentPermission?: boolean;
  declare ownerPassword?: string;
  declare printPermission?: boolean;
  declare userPassword?: string;

  constructor(init: PdfSecurityOptionsInit = {}) {
    super();
    this.annotationsPermission = init.annotationsPermission;
    this.assembleDocumentPermission = init.assembleDocumentPermission;
    this.extractContentPermission = init.extractContentPermission;
    this.fillFormsPermission = init.fillFormsPermission;
    this.fullQualityPrintPermission = init.fullQualityPrintPermission;
    this.modifyDocumentPermission = init.modifyDocumentPermission;
    this.ownerPassword = init.ownerPassword;
    this.printPermission = init.printPermission;
    this.userPassword = init.userPassword;
  }
}
