/* eslint-disable @typescript-eslint/no-explicit-any */
export const pickFields = (obj, keys) => {
    const finalObj = {};
    for (const key of keys) {
        if (obj && Object.hasOwnProperty.call(obj, key)) {
            finalObj[key] = obj[key];
        }
    }
    return finalObj;
};
export function excludeFields(user, keys) {
    return Object.fromEntries(Object.entries(user).filter(([key]) => !keys.includes(key)));
}
export const asyncForEach = async (arr, callback) => {
    if (!Array.isArray(arr)) {
        throw new Error('expected an array');
    }
    for (let i = 0; i < arr.length; i++) {
        await callback(arr[i], i, arr);
    }
};
export const stringToBoolean = (string) => {
    return string.toLowerCase() === 'true';
};
