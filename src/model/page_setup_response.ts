// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PageSetup from './page_setup.js';

/**
 * PageSetupResponse
 *
 * Represents the PageSetup Response.
 */
export interface PageSetupResponseInit extends CellsCloudResponseInit {
  /** Property Summary: The class has a public property named PageSetup of type PageSetup that can be accessed and modified. */
  pageSetup?: PageSetup;
}

export default class PageSetupResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pageSetup: 'PageSetup',
  };
  declare pageSetup?: PageSetup;

  constructor(init: PageSetupResponseInit = {}) {
    super(init);
    this.pageSetup = init.pageSetup;
  }
}
