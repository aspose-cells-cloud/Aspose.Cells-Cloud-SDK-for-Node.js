// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type DataLabels from './data_labels.js';

/**
 * DataLabelsResponse
 *
 * Represents the DataLabels Response.
 */
export interface DataLabelsResponseInit extends CellsCloudResponseInit {
  /** This class has a property named DataLabels of type DataLabels that can be accessed and modified. */
  dataLabels?: DataLabels;
}

export default class DataLabelsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataLabels: 'DataLabels',
  };
  declare dataLabels?: DataLabels;

  constructor(init: DataLabelsResponseInit = {}) {
    super(init);
    this.dataLabels = init.dataLabels;
  }
}
