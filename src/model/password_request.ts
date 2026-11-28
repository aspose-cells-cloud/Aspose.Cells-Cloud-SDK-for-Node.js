// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PasswordRequest
 *
 * Used for password data transfer.
 */
export interface PasswordRequestInit {
  /** Password. */
  password?: string;
}

export default class PasswordRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    password: 'Password',
  };
  declare password?: string;

  constructor(init: PasswordRequestInit = {}) {
    super();
    this.password = init.password;
  }
}
