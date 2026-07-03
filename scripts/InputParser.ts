import { IOption } from "./IOption"
import { Colors } from "./colors"

export type InputsDictionary = { [key: string]: string };

export class InputParser {

    /** The field this control targets when none is configured. */
    public static readonly DEFAULT_FIELD_NAME = "Microsoft.VSTS.Common.Priority";

    /** The standard allowed values of the Priority field. */
    public static readonly PRIORITY_VALUES = ["1", "2", "3", "4"];

    /** Default colors for the standard Priority field (values 1-4). */
    public static readonly PRIORITY_COLORS = ["#d13438", "#ca5010", "#ffb900", "#107c10"];

    /** Default labels for the standard Priority field (values 1-4). */
    public static readonly PRIORITY_LABELS = ["Critical", "High", "Medium", "Low"];

    /**
     * Parses and gets a FieldName from a dictionary.
     * @param {InputsDictionary} inputs - The dictionary has the structure:
     *   {
     *      "FieldName": "Microsoft.VSTS.Common.Priority",
     *      "Colors": "red;orange;yellow;blue",
     *      "Labels": "Critical;High;Medium;Low"
     *   }
     * @return {string} The FieldName, defaulting to Microsoft.VSTS.Common.Priority
     *         when none is configured.
     */
    public static getFieldName(inputs: InputsDictionary): string {
        if (inputs["FieldName"]) {
            return inputs["FieldName"];
        }
        return InputParser.DEFAULT_FIELD_NAME;
    }
    /**
     * Parses the inputs from a {InputsDictionary} dictionary.
     * @return an array of Interfaces of the structure: {
     *           value: values[i],
     *           color: colors[i],
     *           label: labels[i]
     *       }
     * @throws Will throw an {string} error if allowedValues are not specified.
     */
    public static getOptions(inputs: InputsDictionary, allowedValues: string[]): IOption[] {
        if (allowedValues && allowedValues.length) {
            let inputColors = InputParser._extractInputs(inputs["Colors"]);
            let inputLabels = InputParser._extractInputs(inputs["Labels"]);

            // The Priority field gets useful colors and labels out of the box.
            if (InputParser._isDefaultPriority(inputs, allowedValues)) {
                if (!inputColors.length) {
                    inputColors = InputParser.PRIORITY_COLORS;
                }
                if (!inputLabels.length) {
                    inputLabels = InputParser.PRIORITY_LABELS;
                }
            }

            const colors = InputParser._getColors(inputColors, allowedValues);
            const labels = InputParser._getLabels(inputLabels, allowedValues);

            return InputParser._buildOptions(allowedValues, colors, labels);
        } else {
            throw ("The backing field does not have allowed values.");
        }
    }
    /**
     * True when the control is backed by the standard Priority field with its
     * standard allowed values (1-4).
     * @static
     * @private
     */
    private static _isDefaultPriority(inputs: InputsDictionary, allowedValues: string[]): boolean {
        return InputParser.getFieldName(inputs) === InputParser.DEFAULT_FIELD_NAME
            && allowedValues.length === InputParser.PRIORITY_VALUES.length
            && allowedValues.every((value, i) => value === InputParser.PRIORITY_VALUES[i]);
    }
    /**
     * Parses {string} rawInput, converting the input to an array of values.
     * @param {string} rawInput - The string consists of colors or labels
     *                            separated by ";"
     * @return {string[]} inputs (either colors or labels)
     * @static
     * @private
     */
    private static _extractInputs(rawInput: string | undefined): string[] {
        if (rawInput) {
            return rawInput.split(";");
        }
        return [];
    }
    /**
     * Takes {string[]} inputColors and string{[]} values, and maps {string} colors
     * to every value. Also, it checks if the colors were correctly inputed.
     * @return {string[]} newColors - An array of {string} colors that match
     *         the number of values.
     * @static
     * @private
     */
    private static _getColors(inputColors: string[], values: string[]): string[] {
        if (inputColors.length < values.length) {
            //append default colors if we are given less colors than values
            return inputColors.concat(Colors.getColors(values.length).slice(inputColors.length));
        } else {
            return inputColors.slice(0, values.length);
        }
    }
    /**
     * Takes {string[]} inputLabels and string{[]} values, and maps {string} labels
     * to every value. If more values were provided, it ignores them. If less labels
     * than values were provided, it fills the array with empty strings ("");
     * @return {string[]} newLabels - An array of {string} labels that match
     *         the number of values.
     * @static
     * @private
     */
    private static _getLabels(inputLabels: string[], values: string[]): string[] {
        // Values length can never be 0, labels length can be 0 or more
        // Defaults to empty string if less labels than values are provided
        return values.map((v, idx) => inputLabels[idx] || "");
    }
    /**
     * Takes {string[]} values, colors and labels; and populates an array of interfaces of the
     * form {value: "string", color: "string", label: "string"}
     * @return {IOptions []} options
     * @static
     * @private
     */
    private static _buildOptions(values: string[], colors: string[], labels: string[]): IOption[] {
        const options: IOption[] = [];

        for (let i = 0; i < values.length; i++) {
            options.push({
                value: values[i],
                color: colors[i],
                label: labels[i]
            });
        }
        return options;
    }
}
