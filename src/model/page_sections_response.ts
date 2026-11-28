// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PageSection from './page_section.js';

/**
 * PageSectionsResponse
 *
 * Represents the PageSections Response.
 */
export interface PageSectionsResponseInit extends CellsCloudResponseInit {
  /** A property named PageSections of type List PageSection to store a collection of PageSection objects. */
  pageSections?: Array<PageSection>;
}

export default class PageSectionsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pageSections: 'PageSections',
  };
  declare pageSections?: Array<PageSection>;

  constructor(init: PageSectionsResponseInit = {}) {
    super(init);
    this.pageSections = init.pageSections;
  }
}
