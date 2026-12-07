export function findRepeatedValues(values: ReadonlyArray<string>): ReadonlyArray<string>{
    const repeatValues:ReadonlyArray<string> = values.filter((value,index) => index !== values.indexOf(value))
    const uniqueRepeatValues:ReadonlySet<string> = new Set(repeatValues)
    return Array.from(uniqueRepeatValues);
}
