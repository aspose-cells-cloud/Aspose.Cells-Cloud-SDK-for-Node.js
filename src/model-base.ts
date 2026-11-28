// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="model-base.ts">
//   Copyright (c) 2026 Aspose.Cells Cloud
// </copyright>
// <summary>
//   Permission is hereby granted, free of charge, to any person obtaining a copy
//  of this software and associated documentation files (the "Software"), to deal
//  in the Software without restriction, including without limitation the rights
//  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
//  copies of the Software, and to permit persons to whom the Software is
//  furnished to do so, subject to the following conditions:
// 
//  The above copyright notice and this permission notice shall be included in all
//  copies or substantial portions of the Software.
// 
//  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
//  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
//  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
//  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
//  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
//  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
//  SOFTWARE.
// </summary>
// --------------------------------------------------------------------------------------------------------------------

/**
 * Common base class for every generated model (the analog of the shared
 * serialization helpers the Go SDK bakes into each model file).
 *
 * Generated models declare a static `attributeMap` holding ONLY their own
 * properties, mapping the camelCase JS property name to the PascalCase name
 * used on the wire by the specification. `fullAttributeMap()` merges the maps
 * along the constructor chain so inherited properties are included, and
 * `toJSON()` / `fromDict()` use that merged map for serialization.
 */

/**
 * Recursively converts a value into its plain JSON representation: model
 * instances go through their `toJSON()`, arrays element-wise, dates become
 * ISO strings, everything else passes through untouched.
 * @param {*} value
 * @returns {*}
 */
function serializeValue(value) {
  if (value === null || value === undefined) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(serializeValue);
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value.toJSON === 'function') {
    return value.toJSON();
  }
  return value;
}

class ModelBase {
  static attributeMap: Record<string, string> = {};

  /**
   * The merged attribute map of this class and all of its ancestors:
   * `{ camelCaseProperty: 'PascalCaseWireName' }`. Own entries win over
   * inherited ones.
   * @returns {Object<string, string>}
   */
  static fullAttributeMap() {
    const chain: Array<Record<string, string>> = [];
    let ctor = this;
    while (ctor && ctor !== Function.prototype) {
      if (Object.prototype.hasOwnProperty.call(ctor, 'attributeMap')) {
        chain.push((ctor as any).attributeMap as Record<string, string>);
      }
      ctor = Object.getPrototypeOf(ctor);
    }
    const merged: Record<string, string> = {};
    // Walk from the most distant ancestor down so child entries win.
    for (let i = chain.length - 1; i >= 0; i -= 1) {
      Object.assign(merged, chain[i]);
    }
    return merged;
  }

  /**
   * Builds an instance from a plain object keyed by wire (PascalCase) names,
   * as returned by the service or by {@link ModelBase#toJSON}. Nested values
   * stay plain objects - assign model instances where typed access is needed.
   * @param {Object<string, *>} [dict]
   * @returns {ModelBase}
   */
  static fromDict(dict?: Record<string, any>): any {
    const source: Record<string, any> = dict || {};
    const init: Record<string, any> = {};
    for (const [prop, wire] of Object.entries(this.fullAttributeMap() as Record<string, string>)) {
      if (Object.prototype.hasOwnProperty.call(source, wire)) {
        init[prop] = source[wire];
      }
    }
    return new (this as any)(init);
  }

  /**
   * Plain JSON object keyed by wire (PascalCase) names. `undefined` and
   * `null` properties are omitted; nested model instances and arrays are
   * serialized recursively. Called automatically by `JSON.stringify`.
   * @returns {Object<string, *>}
   */
  toJSON(): Record<string, any> {
    const out: Record<string, any> = {};
    for (const [prop, wire] of Object.entries((this.constructor as any).fullAttributeMap() as Record<string, string>)) {
      const value = serializeValue((this as any)[prop]);
      if (value !== undefined && value !== null) {
        out[wire] = value;
      }
    }
    return out;
  }

  /**
   * Alias of {@link ModelBase#toJSON}, mirroring the toDict/fromDict helper
   * pair used by the other language SDKs.
   * @returns {Object<string, *>}
   */
  toDict() {
    return this.toJSON();
  }
}

export { serializeValue };
export default ModelBase;
