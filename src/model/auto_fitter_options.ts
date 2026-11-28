// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AutoFitterOptions
 *
 * Represents all auto fitter options.
 */
export interface AutoFitterOptionsInit {
  /** Gets and set the type of auto fitting row height of merged cells. */
  autoFitMergedCellsType?: string;
  /** Ignores the hidden rows/columns. */
  ignoreHidden?: boolean;
  /** Indicates whether only fit the rows which height are not customed. */
  onlyAuto?: boolean;
  /** Gets or sets default edit language. */
  defaultEditLanguage?: string;
  /** Gets and sets the max row height(in unit of Point) when autofitting rows. */
  maxRowHeight?: number;
  /** Gets and sets the type of auto fitting wrapped text. */
  autoFitWrappedTextType?: string;
  /** Gets and sets the formatted strategy. */
  formatStrategy?: string;
  /** Indicates whether fit for rendering purpose. */
  forRendering?: boolean;
}

export default class AutoFitterOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoFitMergedCellsType: 'AutoFitMergedCellsType',
    ignoreHidden: 'IgnoreHidden',
    onlyAuto: 'OnlyAuto',
    defaultEditLanguage: 'DefaultEditLanguage',
    maxRowHeight: 'MaxRowHeight',
    autoFitWrappedTextType: 'AutoFitWrappedTextType',
    formatStrategy: 'FormatStrategy',
    forRendering: 'ForRendering',
  };
  declare autoFitMergedCellsType?: string;
  declare ignoreHidden?: boolean;
  declare onlyAuto?: boolean;
  declare defaultEditLanguage?: string;
  declare maxRowHeight?: number;
  declare autoFitWrappedTextType?: string;
  declare formatStrategy?: string;
  declare forRendering?: boolean;

  constructor(init: AutoFitterOptionsInit = {}) {
    super();
    this.autoFitMergedCellsType = init.autoFitMergedCellsType;
    this.ignoreHidden = init.ignoreHidden;
    this.onlyAuto = init.onlyAuto;
    this.defaultEditLanguage = init.defaultEditLanguage;
    this.maxRowHeight = init.maxRowHeight;
    this.autoFitWrappedTextType = init.autoFitWrappedTextType;
    this.formatStrategy = init.formatStrategy;
    this.forRendering = init.forRendering;
  }
}
