// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * WorkbookProtectionRequest
 *
 * Used by workbook protection requests.
 */
export interface WorkbookProtectionRequestInit {
  /** Protection type. Can be ALL, CONTENTS, NONE, OBJECTS, SCENARIOS, STRUCTURE, WINDOWS */
  protectionType?: string;
  /** Encription password. */
  password?: string;
}

export default class WorkbookProtectionRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    protectionType: 'ProtectionType',
    password: 'Password',
  };
  declare protectionType?: string;
  declare password?: string;

  constructor(init: WorkbookProtectionRequestInit = {}) {
    super();
    this.protectionType = init.protectionType;
    this.password = init.password;
  }
}
