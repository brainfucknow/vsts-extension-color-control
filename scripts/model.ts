import { IOption } from "./IOption";

export class Model {

    /**
     * Model takes inputs of Options, an array of option objects from InputParser for each
     * value, along with its respective color and label, if present. Model also takes the
     * initialValue from View, which will be set as the selectedView to begin with.
     * This will change as click events occur within View.
     */

    constructor(options: IOption[], initialValue: string) {
        this._options = options;
        this.setSelectedValue(initialValue);
    }

    // Value selected in View
    private _selectedValue: string | null = null;

    // Option selected in View
    private _selectedOption: IOption | null = null;

    // Array of objects from InputParser (originates from the work item form service)
    private _options: IOption[] = [];

    // Checks if the selected value exists in the array of objects from InputParser.
    public setSelectedValue(value: string | undefined): void {

        if (value === undefined) {
            throw "Undefined value";
        }

        for (const option of this._options) {
            if (option.value === value) {
                this._selectedValue = value;
                this._selectedOption = option;
                return;
            }
        }
        this._selectedValue = null;
        this._selectedOption = null;
    }

    public selectPreviousOption(): void {
        const index = this._selectedOption ? this._options.indexOf(this._selectedOption) : -1;

        if (index > 0) {
            this.setSelectedValue(this._options[index - 1].value);
        } else {
            this.setSelectedValue(this._options[this._options.length - 1].value);
        }
    }

    public selectNextOption(): void {
        const index = this._selectedOption ? this._options.indexOf(this._selectedOption) : -1;

        if (index !== -1 && index < (this._options.length - 1)) {
            this.setSelectedValue(this._options[index + 1].value);
        } else {
            this.setSelectedValue(this._options[0].value);
        }
    }

    // Returns the stored selected value to compare with the field value from the form service.
    public getSelectedValue(): string | null {
        return this._selectedValue;
    }

    // Returns the stored selected option for View to update UI.
    public getSelectedOption(): IOption | null {
        return this._selectedOption;
    }

    // Returns the stored array of Options for View to update the UI.
    public getOptions(): IOption[] {
        return this._options;
    }
}
