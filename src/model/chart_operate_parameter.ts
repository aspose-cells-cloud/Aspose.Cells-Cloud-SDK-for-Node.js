// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';

/**
 * ChartOperateParameter
 *
 * Represents chart operate parameter.
 */
export interface ChartOperateParameterInit extends OperateParameterInit {
  /** Represents chart index. */
  chartIndex?: number;
  /** Represents chart type. */
  chartType?: string;
  /** Represents upper left row index of chart. */
  upperLeftRow?: number;
  /** Represents upper left column index of chart. */
  upperLeftColumn?: number;
  /** Represents lower right row index of chart. */
  lowerRightRow?: number;
  /** Represents lower right column index of chart. */
  lowerRightColumn?: number;
  /** Represents chart area. */
  area?: string;
  /** Represents whether to plot the series from a range of cell values by row or by column. */
  isVertical?: boolean;
  /** Represents chart category data. */
  categoryData?: string;
  /** Represents whether auto get serial name. */
  isAutoGetSerialName?: boolean;
  /** Represents chart title. */
  title?: string;
}

export default class ChartOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartIndex: 'ChartIndex',
    chartType: 'ChartType',
    upperLeftRow: 'UpperLeftRow',
    upperLeftColumn: 'UpperLeftColumn',
    lowerRightRow: 'LowerRightRow',
    lowerRightColumn: 'LowerRightColumn',
    area: 'Area',
    isVertical: 'IsVertical',
    categoryData: 'CategoryData',
    isAutoGetSerialName: 'IsAutoGetSerialName',
    title: 'Title',
  };
  declare chartIndex?: number;
  declare chartType?: string;
  declare upperLeftRow?: number;
  declare upperLeftColumn?: number;
  declare lowerRightRow?: number;
  declare lowerRightColumn?: number;
  declare area?: string;
  declare isVertical?: boolean;
  declare categoryData?: string;
  declare isAutoGetSerialName?: boolean;
  declare title?: string;

  constructor(init: ChartOperateParameterInit = {}) {
    super(init);
    this.chartIndex = init.chartIndex;
    this.chartType = init.chartType;
    this.upperLeftRow = init.upperLeftRow;
    this.upperLeftColumn = init.upperLeftColumn;
    this.lowerRightRow = init.lowerRightRow;
    this.lowerRightColumn = init.lowerRightColumn;
    this.area = init.area;
    this.isVertical = init.isVertical;
    this.categoryData = init.categoryData;
    this.isAutoGetSerialName = init.isAutoGetSerialName;
    this.title = init.title;
  }
}
