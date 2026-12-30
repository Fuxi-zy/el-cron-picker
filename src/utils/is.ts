import { Cron } from "croner";

const toString = Object.prototype.toString;

/**
 * @description is 检查给定的值是否为指定的类型
 * @param {unknown} val - 要检查的值
 * @param {string} type - 期望的类型名称（例如 'Object', 'String'）
 * @returns {boolean} 如果值的类型与指定的类型匹配，则返回 true，否则返回 false
 * @example
 * is('aaa', 'string') // true
 * is(111, 'String') // false
 */
export const is = (val: unknown, type: string) => {
  return toString.call(val) === `[object ${type}]`;
};

/**
 * @description 各字段上限。croner 对 5 段(分 时 日 月 周) 与 6-7 段(秒 分 时 日 月 周 [年]) 的位置解释不同
 */
const FIELD_MAX_5 = [59, 23, 31, 12, 7];
const FIELD_MAX_6_7 = [59, 59, 23, 31, 12, 7, 9999];

/**
 * @description 将 Quartz 风格的 `N/step` 步长语法改写为 croner 接受的 `N-max/step`
 * croner 默认只接受 "星号/step" 与 "min-max/step"，而面板"从 X 开始, 每 Y 执行一次"生成的是 `X/Y`
 * 仅在交给解析器校验/计算前使用，不改变对外输出的表达式
 * @param {string} str - 原始 cron 表达式
 * @returns {string} 可被 croner 解析的表达式
 * @example
 * normalizeCronForParser('* 0/2 * * * ?') // '* 0-59/2 * * * ?'
 */
export const normalizeCronForParser = (str: string): string => {
  const parts = str.trim().split(/\s+/);
  if (parts.length < 5 || parts.length > 7) {
    return str.trim();
  }
  const maxes = parts.length === 5 ? FIELD_MAX_5 : FIELD_MAX_6_7;
  return parts
    .map((part, i) =>
      part
        .split(",")
        .map((item) => {
          const match = /^(\d+)\/(\d+)$/.exec(item);
          return match ? `${match[1]}-${maxes[i]}/${match[2]}` : item;
        })
        .join(","),
    )
    .join(" ");
};

export const isCron = (str: string): boolean => {
  try {
    new Cron(normalizeCronForParser(str));
    return true;
  } catch {
    return false;
  }
};
export function isSvg(val: string): boolean {
  return (
    (val.startsWith("<svg") && val.endsWith("</svg>")) ||
    (val.startsWith("<?xml") && val.endsWith("</svg>"))
  );
}
/**
 * @description isObject 检查给定的值是否为对象
 * @param {unknown} val - 要检查的值
 * @returns {boolean} 如果值为对象，则返回 true，否则返回 false
 * @example
 * const a = {}
 * isObject(a) // true
 * const b = 111
 * isObject(b) // false
 */
export const isObject = (val: unknown): val is Record<PropertyKey, unknown> => {
  return (
    val !== null &&
    is(val, "Object") &&
    Object.prototype.toString.call(val) === "[object Object]"
  );
};
/**
 * @description isArray 检查给定的值是否为数组
 * @param {unknown} val - 要检查的值
 * @returns {boolean} 如果值为数组，则返回 true，否则返回 false
 * @example
 * isArray([1, 2, 3]) // true
 * isArray({}) // false
 * isArray(123) // false
 */
export const isArray = (val: unknown): val is Array<unknown> => {
  return typeof val === "object" && val !== null && Array.isArray(val);
};
/**
 * @description isString 检查给定的值是否为字符串
 * @param {unknown} val - 要检查的值
 * @returns {boolean} 如果值为字符串，则返回 true，否则返回 false
 * @example
 * isString('aaa') // true
 * isString(111) // false
 */
export const isString = (val: unknown): val is string => {
  return is(val, "String");
};

/**
 * @description isEmpty 检查给定的值是否为空
 * @param {unknown} val - 要检查的值
 * @returns {boolean} 如果值为空，则返回 true，否则返回 false
 * @example
 * isEmpty([]) // true
 * isEmpty({}) // true
 * isEmpty('') // true
 * isEmpty(undefined) // true
 * isEmpty(null) // true
 * isEmpty(false) // false
 * isEmpty(1) // false
 * isEmpty([1]) // false
 * isEmpty({ a: 1 }) // false
 */
export const isEmpty = (val: unknown): boolean => {
  if (val === null || val === undefined || val === undefined) {
    return true;
  }
  if (isArray(val) || isString(val)) {
    return val.length === 0;
  }

  if (val instanceof Map || val instanceof Set) {
    return val.size === 0;
  }

  if (isObject(val)) {
    return Object.keys(val).length === 0;
  }

  return false;
};
