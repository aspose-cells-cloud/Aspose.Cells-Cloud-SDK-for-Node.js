// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';

/**
 * DataLabels
 *
 * Encapsulates a collection of all the DataLabel objects for the specified Series.
 */
export interface DataLabelsInit extends ChartFrameInit {
  /** Indicates the text is auto generated. */
  isAutoText?: boolean;
  /** A nullable boolean property "IsDeleted" indicating whether an object has been deleted. */
  isDeleted?: boolean;
  linkedSource?: string;
  /** Gets and sets the built-in number format. */
  number?: number;
  /** Represents the format string for the DataLabels object. */
  numberFormat?: string;
  /** True if the number format is linked to the cells (so that the number format changes in the labels when it changes in the cells). */
  numberFormatLinked?: boolean;
  /** Represents the position of the data label. */
  position?: string;
  rotationAngle?: number;
  /** Gets or sets the separator type used for the data labels on a chart. */
  separator?: string;
  /** Represents a specified chart's data label percentage value display behavior. True displays the percentage value. False to hide. */
  showBubbleSize?: boolean;
  /** Represents a specified chart's data label category name display behavior.True to display the category name for the data labels on a chart. False to hide. */
  showCategoryName?: boolean;
  /** Represents a specified chart's data label legend key display behavior. True if the data label legend key is visible. */
  showLegendKey?: boolean;
  /** Represents a specified chart's data label percentage value display behavior. True displays the percentage value. False to hide. */
  showPercentage?: boolean;
  /** Returns or sets a Boolean to indicate the series name display behavior for the data labels on a chart. True to show the series name. False to hide. */
  showSeriesName?: boolean;
  /** Represents a specified chart's data label values display behavior. True displays the values. False to hide. */
  showValue?: boolean;
  /** Gets or sets the text of data label. */
  text?: string;
  textDirection?: string;
  textHorizontalAlignment?: string;
  textVerticalAlignment?: string;
}

export default class DataLabels extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isAutoText: 'IsAutoText',
    isDeleted: 'IsDeleted',
    linkedSource: 'LinkedSource',
    number: 'Number',
    numberFormat: 'NumberFormat',
    numberFormatLinked: 'NumberFormatLinked',
    position: 'Position',
    rotationAngle: 'RotationAngle',
    separator: 'Separator',
    showBubbleSize: 'ShowBubbleSize',
    showCategoryName: 'ShowCategoryName',
    showLegendKey: 'ShowLegendKey',
    showPercentage: 'ShowPercentage',
    showSeriesName: 'ShowSeriesName',
    showValue: 'ShowValue',
    text: 'Text',
    textDirection: 'TextDirection',
    textHorizontalAlignment: 'TextHorizontalAlignment',
    textVerticalAlignment: 'TextVerticalAlignment',
  };
  declare isAutoText?: boolean;
  declare isDeleted?: boolean;
  declare linkedSource?: string;
  declare number?: number;
  declare numberFormat?: string;
  declare numberFormatLinked?: boolean;
  declare position?: string;
  declare rotationAngle?: number;
  declare separator?: string;
  declare showBubbleSize?: boolean;
  declare showCategoryName?: boolean;
  declare showLegendKey?: boolean;
  declare showPercentage?: boolean;
  declare showSeriesName?: boolean;
  declare showValue?: boolean;
  declare text?: string;
  declare textDirection?: string;
  declare textHorizontalAlignment?: string;
  declare textVerticalAlignment?: string;

  constructor(init: DataLabelsInit = {}) {
    super(init);
    this.isAutoText = init.isAutoText;
    this.isDeleted = init.isDeleted;
    this.linkedSource = init.linkedSource;
    this.number = init.number;
    this.numberFormat = init.numberFormat;
    this.numberFormatLinked = init.numberFormatLinked;
    this.position = init.position;
    this.rotationAngle = init.rotationAngle;
    this.separator = init.separator;
    this.showBubbleSize = init.showBubbleSize;
    this.showCategoryName = init.showCategoryName;
    this.showLegendKey = init.showLegendKey;
    this.showPercentage = init.showPercentage;
    this.showSeriesName = init.showSeriesName;
    this.showValue = init.showValue;
    this.text = init.text;
    this.textDirection = init.textDirection;
    this.textHorizontalAlignment = init.textHorizontalAlignment;
    this.textVerticalAlignment = init.textVerticalAlignment;
  }
}
