// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CellsCloudPublicKey from './cells_cloud_public_key.js';

/**
 * CellsCloudPublicKeyResponse
 *
 * Represents the response containing the CellsCloud public key used for encryption operations.
 */
export interface CellsCloudPublicKeyResponseInit extends CellsCloudResponseInit {
  cellsCloudPublicKey?: CellsCloudPublicKey;
}

export default class CellsCloudPublicKeyResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cellsCloudPublicKey: 'CellsCloudPublicKey',
  };
  declare cellsCloudPublicKey?: CellsCloudPublicKey;

  constructor(init: CellsCloudPublicKeyResponseInit = {}) {
    super(init);
    this.cellsCloudPublicKey = init.cellsCloudPublicKey;
  }
}
