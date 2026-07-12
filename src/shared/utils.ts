/* eslint-disable @typescript-eslint/no-explicit-any */

export const pickFields = <
  T extends Record<string, unknown>,
  k extends keyof T,
>(
  obj: T,
  keys: k[],
): Partial<T> => {
  const finalObj: Partial<T> = {};

  for (const key of keys) {
    if (obj && Object.hasOwnProperty.call(obj, key)) {
      finalObj[key] = obj[key];
    }
  }
  return finalObj;
};

export function excludeFields<T, Key extends keyof T>(
  user: T,
  keys: Key[],
): Omit<T, Key> | { [k: string]: unknown } {
  return Object.fromEntries(
    Object.entries(user as any).filter(([key]) => !keys.includes(key as Key)),
  );
}

export const asyncForEach = async (arr: any[], callback: any) => {
  if (!Array.isArray(arr)) {
    throw new Error('expected an array');
  }
  for (let i = 0; i < arr.length; i++) {
    await callback(arr[i], i, arr);
  }
};

export const stringToBoolean = (string: 'true' | 'false'): boolean => {
  return string.toLowerCase() === 'true';
};
