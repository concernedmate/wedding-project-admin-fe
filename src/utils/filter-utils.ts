class FilterUtils {
    static FilterTable<T extends object>(
        row: T,
        tableDataFilter: { [key: string]: string }
    ): boolean {
        const keys = Object.keys(row) as (keyof T)[]
        for (const key of keys) {
            if (tableDataFilter[key as string]) {
                const value = row[key]
                if (value != null && value != undefined) {
                    if (tableDataFilter[key as string] !== "") {
                        if (
                            value
                                .toString()
                                .toLowerCase()
                                .includes(tableDataFilter[key as string].toLowerCase()) === false
                        ) {
                            return false
                        }
                    }
                } else {
                    return false
                }
            }
        }
        return true
    }

    static SortingTable<T extends object>(
        a: T,
        b: T,
        sortChoosed: keyof T
    ): number {
        const aVal = a[sortChoosed]
        const bVal = b[sortChoosed]

        if (aVal !== undefined && bVal !== undefined) {
            if (typeof aVal === "string" && typeof bVal === "string") {
                return aVal.localeCompare(bVal)
            } else if (typeof aVal === "number" && typeof bVal === "number") {
                return aVal - bVal
            } else if (aVal instanceof Date && bVal instanceof Date) {
                return aVal.getTime() - bVal.getTime()
            }
        }
        return 0
    }

    static FastIsEmpty = (arr: unknown[]): boolean => {
        for (const _ in arr) {
            return false
        }
        return true
    }
}

export default FilterUtils
