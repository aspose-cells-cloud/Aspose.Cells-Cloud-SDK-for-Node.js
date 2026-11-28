// --------------------------------------------------------------------------------------------------------------------
// <copyright company="Aspose" file="options.ts">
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
 * Functional options shared by the convenience facade packages.
 *
 * An option is a function `(request) => void` that mutates a generated
 * request in place.  The generic helpers here map a wire-name parameter to
 * the request's generated camelCase property (the Node analog of Python's
 * snake_case attributes) and fall back to the request's extra-query support
 * when the operation has no dedicated slot for that parameter.
 *
 * Validation/error policy for the facades:
 * - missing or malformed facade arguments throw `TypeError`;
 * - unsupported parameter names throw `TypeError`;
 * - non-2xx HTTP responses throw `SDKError` (see `sdkutil.doChecked`).
 */

/**
 * Converts a wire parameter name to the camelCase property used by the
 * generated Node requests.
 *
 * - `FontsLocation` -> `fontsLocation`
 * - `fonts_location` -> `fontsLocation`
 * - `autoRowsFit`   -> `autoRowsFit`
 * - `startcell`     -> `startcell`
 * @param {string} name
 * @returns {string}
 */
export function toCamelCase(name) {
  if (typeof name !== 'string' || name.length === 0) {
    throw new TypeError('option parameter name must be a non-empty string');
  }
  if (name.includes('_') || name.includes('-')) {
    return name.replace(/[_-]+(.)/g, (_, ch) => ch.toUpperCase());
  }
  return name.charAt(0).toLowerCase() + name.slice(1);
}

/**
 * Sets a spec-defined optional parameter on a generated request.
 *
 * The parameter is matched against the request's generated camelCase
 * properties; parameters without a dedicated slot are appended as extra
 * query parameters under their original wire name.
 * @param {string} name  Wire name, e.g. `fontsLocation`, `FontsLocation`.
 * @param {*} value
 * @returns {(request: Object) => void}
 */
export function commonParameter(name, value) {
  return (request) => {
    if (request === null || typeof request !== 'object') {
      throw new TypeError('request is required');
    }
    const property = toCamelCase(name);
    if (property in request) {
      request[property] = value;
      return;
    }
    if (typeof request.addQueryParameter === 'function') {
      request.addQueryParameter(name, value);
      return;
    }
    throw new TypeError(`request does not accept parameter "${name}"`);
  };
}

/**
 * Appends an implicit query parameter to the request URL.
 * @param {string} name
 * @param {*} value
 * @returns {(request: Object) => void}
 */
export function queryParameter(name, value) {
  return (request) => {
    if (!request || typeof request.addQueryParameter !== 'function') {
      throw new TypeError('request does not support extra query parameters');
    }
    request.addQueryParameter(name, value);
  };
}

/**
 * Appends several implicit query parameters.
 * @param {Object<string, *>} params
 * @returns {(request: Object) => void}
 */
export function queryParameters(params) {
  return (request) => {
    for (const [name, value] of Object.entries(params || {})) {
      queryParameter(name, value)(request);
    }
  };
}

/**
 * Combines several options into one.
 * @param {...((request: Object) => void)} options
 * @returns {(request: Object) => void}
 */
export function raw(...options) {
  return (request) => {
    applyOptions(request, options);
  };
}

/**
 * Applies options to `request`.
 *
 * Accepted forms, mirroring Python's callables while fitting Node:
 * - a single option function;
 * - an array/iterable of option functions;
 * - a plain object whose entries are applied through {@link commonParameter}
 *   (a convenient literal form, e.g. `{ password: 'secret' }`).
 * @param {Object} request
 * @param {*} options
 */
export function applyOptions(request, options) {
  if (options === null || options === undefined) {
    return;
  }
  if (typeof options === 'function') {
    options(request);
    return;
  }
  if (Array.isArray(options)) {
    for (const option of options) {
      applyOptions(request, option);
    }
    return;
  }
  if (typeof options === 'object') {
    for (const [name, value] of Object.entries(options)) {
      commonParameter(name, value)(request);
    }
    return;
  }
  throw new TypeError('options must be a function, an array, or an object');
}

/**
 * Serializes a SaveOptions model/dict into the `SaveOptions` query parameter.
 * Generated model instances serialize through their `toJSON()` (wire names).
 * @param {*} value
 * @returns {(request: Object) => void}
 */
export function saveOptions(value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return queryParameter('SaveOptions', text);
}
