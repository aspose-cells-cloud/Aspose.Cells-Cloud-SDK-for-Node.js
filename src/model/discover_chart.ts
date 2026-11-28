// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DiscoverChart
 *
 * Represents a chart, which is a chart created based on data analysis of a table.
 */
export interface DiscoverChartInit {
  /** Represents chart name. */
  name?: string;
  /** Represents worksheet name which is where the chart is located. */
  sheetName?: string;
  /** Represents chart title. */
  title?: string;
  /** Represents chart type. */
  type?: string;
  /** Represents chart data range. */
  dataRange?: string;
  /** Represents chart thumbnail. Base64String */
  thumbnail?: string;
}

export default class DiscoverChart extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    sheetName: 'SheetName',
    title: 'Title',
    type: 'Type',
    dataRange: 'DataRange',
    thumbnail: 'Thumbnail',
  };
  declare name?: string;
  declare sheetName?: string;
  declare title?: string;
  declare type?: string;
  declare dataRange?: string;
  declare thumbnail?: string;

  constructor(init: DiscoverChartInit = {}) {
    super();
    this.name = init.name;
    this.sheetName = init.sheetName;
    this.title = init.title;
    this.type = init.type;
    this.dataRange = init.dataRange;
    this.thumbnail = init.thumbnail;
  }
}
