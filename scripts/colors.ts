export class Colors {

    /** Colors holds a static method called getColors. This method allows InputParser to
     * retrieve default colors when the user inputs no colors, but has at least 1 value.
     */

    // defaultColors is an array of default color arrays, allows retrieval of array by index
    private static readonly _defaultColors: string[][] = [
        ["red"],
        ["red", "blue"],
        ["red", "yellow", "blue"],
        ["red", "orange", "yellow", "blue"],
        ["red", "orange", "yellow", "blue", "darkblue"],
        ["darkred", "red", "orange", "yellow", "blue", "darkblue"],
        ["darkred", "red", "orange", "yellow", "blue", "darkblue", "purple"]
    ];

    /** Takes in the number of values available in the control and returns an array of
     * default colors equal to the number of values.
     */
    public static getColors(numberOfValues: number): string[] {
        const defaults = Colors._defaultColors;

        if (!numberOfValues || numberOfValues <= 0) {
            // Covers null, negative and undefined numberOfValues
            throw "Incorrect input and no default colors can be provided";
        }

        if (numberOfValues <= defaults.length) {
            // Supports between 1 to 7 values for default colors
            return [...defaults[numberOfValues - 1]];
        }

        // Beyond the number of default colors, the last color is repeated
        // until all values have an assigned color.
        const largest = defaults[defaults.length - 1];
        const lastColor = largest[largest.length - 1];
        return [...largest, ...new Array<string>(numberOfValues - largest.length).fill(lastColor)];
    }
}
