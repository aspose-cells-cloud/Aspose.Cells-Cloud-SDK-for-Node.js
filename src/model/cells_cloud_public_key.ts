// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CellsCloudPublicKey
 *
 * Represents an RSA public key used for encryption in Cells Cloud operations.
 */
export interface CellsCloudPublicKeyInit {
  exponent?: string;
  modulus?: string;
}

export default class CellsCloudPublicKey extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exponent: 'Exponent',
    modulus: 'Modulus',
  };
  declare exponent?: string;
  declare modulus?: string;

  constructor(init: CellsCloudPublicKeyInit = {}) {
    super();
    this.exponent = init.exponent;
    this.modulus = init.modulus;
  }
}
