// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Font from './font.js';

/**
 * Shape
 *
 * Represents the msodrawing object.
 */
export interface ShapeInit extends LinkElementInit {
  /** Gets and sets the name of the shape. */
  name?: string;
  /** Gets mso drawing type. */
  msoDrawingType?: string;
  /** Gets and sets the auto shape type. */
  autoShapeType?: string;
  /** Represents the way the drawing object is attached to the cells below it. The property controls the placement of an object on a worksheet. */
  placement?: string;
  /** Represents upper left corner row index. */
  upperLeftRow?: number;
  /** Represents the vertical offset of shape from its top row, in unit of pixels. */
  top?: number;
  /** Represents upper left corner column index. */
  upperLeftColumn?: number;
  /** Represents the horizontal offset of shape from its left column, in unit of pixels. */
  left?: number;
  /** Represents lower right corner row index. */
  lowerRightRow?: number;
  /** Represents the width of the shape's vertical offset from its lower bottom corner row, in unit of pixels. */
  bottom?: number;
  /** Represents lower right corner column index. */
  lowerRightColumn?: number;
  /** Represents the width of the shape's horizontal offset from its lower right corner column, in unit of pixels. */
  right?: number;
  /** Represents the width of shape, in unit of pixels. */
  width?: number;
  /** Represents the height of shape, in unit of pixel. */
  height?: number;
  /** Gets and sets the horizontal offset of shape from worksheet left border,in unit of pixels. */
  x?: number;
  /** Gets and sets the vertical offset of shape from worksheet top border,in unit of pixels. */
  y?: number;
  /** Gets and sets the rotation of the shape. */
  rotationAngle?: number;
  /** Gets and sets the html string which contains data and some formats in this textbox. */
  htmlText?: string;
  /** Represents the string in this TextBox object. */
  text?: string;
  /** Returns or sets the descriptive (alternative) text string of the object. */
  alternativeText?: string;
  /** Gets and sets the text horizontal alignment type of the shape. */
  textHorizontalAlignment?: string;
  /** Gets and sets the text horizontal overflow type of the shape which contains text. */
  textHorizontalOverflow?: string;
  /** Gets and sets the text orientation type of the shape. */
  textOrientationType?: string;
  /** Gets and sets the text vertical alignment type of the shape. */
  textVerticalAlignment?: string;
  /** Gets and sets the text vertical overflow type of the shape which contains text. */
  textVerticalOverflow?: string;
  /** Indicates whether the shape is a group. */
  isGroup?: boolean;
  /** Indicates whether the object is visible. */
  isHidden?: boolean;
  /** True means that don't allow changes in aspect ratio. */
  isLockAspectRatio?: boolean;
  /** True if the object is locked, False if the object can be modified when the sheet is protected. */
  isLocked?: boolean;
  /** True if the object is printable */
  isPrintable?: boolean;
  /** Gets and sets the text wrapped type of the shape which contains text. */
  isTextWrapped?: boolean;
  /** Indicates whether this shape is a word art. */
  isWordArt?: boolean;
  /** Gets or sets the worksheet range linked to the control's value. */
  linkedCell?: string;
  /** Returns the position of a shape in the z-order. */
  zOrderPosition?: number;
  /** Represents the font of shape. */
  font?: Font;
  /** Gets the hyperlink of the shape. */
  hyperlink?: string;
}

export default class Shape extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    msoDrawingType: 'MsoDrawingType',
    autoShapeType: 'AutoShapeType',
    placement: 'Placement',
    upperLeftRow: 'UpperLeftRow',
    top: 'Top',
    upperLeftColumn: 'UpperLeftColumn',
    left: 'Left',
    lowerRightRow: 'LowerRightRow',
    bottom: 'Bottom',
    lowerRightColumn: 'LowerRightColumn',
    right: 'Right',
    width: 'Width',
    height: 'Height',
    x: 'X',
    y: 'Y',
    rotationAngle: 'RotationAngle',
    htmlText: 'HtmlText',
    text: 'Text',
    alternativeText: 'AlternativeText',
    textHorizontalAlignment: 'TextHorizontalAlignment',
    textHorizontalOverflow: 'TextHorizontalOverflow',
    textOrientationType: 'TextOrientationType',
    textVerticalAlignment: 'TextVerticalAlignment',
    textVerticalOverflow: 'TextVerticalOverflow',
    isGroup: 'IsGroup',
    isHidden: 'IsHidden',
    isLockAspectRatio: 'IsLockAspectRatio',
    isLocked: 'IsLocked',
    isPrintable: 'IsPrintable',
    isTextWrapped: 'IsTextWrapped',
    isWordArt: 'IsWordArt',
    linkedCell: 'LinkedCell',
    zOrderPosition: 'ZOrderPosition',
    font: 'Font',
    hyperlink: 'Hyperlink',
  };
  declare name?: string;
  declare msoDrawingType?: string;
  declare autoShapeType?: string;
  declare placement?: string;
  declare upperLeftRow?: number;
  declare top?: number;
  declare upperLeftColumn?: number;
  declare left?: number;
  declare lowerRightRow?: number;
  declare bottom?: number;
  declare lowerRightColumn?: number;
  declare right?: number;
  declare width?: number;
  declare height?: number;
  declare x?: number;
  declare y?: number;
  declare rotationAngle?: number;
  declare htmlText?: string;
  declare text?: string;
  declare alternativeText?: string;
  declare textHorizontalAlignment?: string;
  declare textHorizontalOverflow?: string;
  declare textOrientationType?: string;
  declare textVerticalAlignment?: string;
  declare textVerticalOverflow?: string;
  declare isGroup?: boolean;
  declare isHidden?: boolean;
  declare isLockAspectRatio?: boolean;
  declare isLocked?: boolean;
  declare isPrintable?: boolean;
  declare isTextWrapped?: boolean;
  declare isWordArt?: boolean;
  declare linkedCell?: string;
  declare zOrderPosition?: number;
  declare font?: Font;
  declare hyperlink?: string;

  constructor(init: ShapeInit = {}) {
    super(init);
    this.name = init.name;
    this.msoDrawingType = init.msoDrawingType;
    this.autoShapeType = init.autoShapeType;
    this.placement = init.placement;
    this.upperLeftRow = init.upperLeftRow;
    this.top = init.top;
    this.upperLeftColumn = init.upperLeftColumn;
    this.left = init.left;
    this.lowerRightRow = init.lowerRightRow;
    this.bottom = init.bottom;
    this.lowerRightColumn = init.lowerRightColumn;
    this.right = init.right;
    this.width = init.width;
    this.height = init.height;
    this.x = init.x;
    this.y = init.y;
    this.rotationAngle = init.rotationAngle;
    this.htmlText = init.htmlText;
    this.text = init.text;
    this.alternativeText = init.alternativeText;
    this.textHorizontalAlignment = init.textHorizontalAlignment;
    this.textHorizontalOverflow = init.textHorizontalOverflow;
    this.textOrientationType = init.textOrientationType;
    this.textVerticalAlignment = init.textVerticalAlignment;
    this.textVerticalOverflow = init.textVerticalOverflow;
    this.isGroup = init.isGroup;
    this.isHidden = init.isHidden;
    this.isLockAspectRatio = init.isLockAspectRatio;
    this.isLocked = init.isLocked;
    this.isPrintable = init.isPrintable;
    this.isTextWrapped = init.isTextWrapped;
    this.isWordArt = init.isWordArt;
    this.linkedCell = init.linkedCell;
    this.zOrderPosition = init.zOrderPosition;
    this.font = init.font;
    this.hyperlink = init.hyperlink;
  }
}
