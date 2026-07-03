/** The Controller orchestrates InputParser, Model and View
 *  to perform the required actions of the extension.
 */
import * as SDK from "azure-devops-extension-sdk";
import {
    FieldType,
    IWorkItemFormService,
    WorkItemTrackingServiceIds
} from "azure-devops-extension-api/WorkItemTracking";
import { InputParser, InputsDictionary } from "./InputParser";
import { Model } from "./model";
import { ColorControl } from "./view";
import { ErrorView } from "./errorView";

export class Controller {

    private _fieldName: string = "";
    private _inputs: InputsDictionary = {};
    private _model: Model | undefined;
    private _view: ColorControl | undefined;

    /**
     * Store the last recorded window width to know
     * when we have been shrunk and should resize
     */
    private _windowWidth: number;
    private _minWindowWidthDelta: number = 10; // Minimum change in window width to react to
    private _resizeTimeout: ReturnType<typeof setTimeout> | undefined;

    constructor() {
        this._windowWidth = window.innerWidth;
        window.addEventListener("resize", () => {
            if (Math.abs(this._windowWidth - window.innerWidth) > this._minWindowWidthDelta) {
                if (this._resizeTimeout !== undefined) {
                    clearTimeout(this._resizeTimeout);
                }
                this._resizeTimeout = setTimeout(() => {
                    this._windowWidth = window.innerWidth;
                    this.resize();
                }, 50);
            }
        });

        this._initialize();
    }

    private async _initialize(): Promise<void> {
        try {
            this._inputs = (SDK.getConfiguration().witInputs || {}) as InputsDictionary;
            this._fieldName = InputParser.getFieldName(this._inputs);

            const service = await SDK.getService<IWorkItemFormService>(
                WorkItemTrackingServiceIds.WorkItemFormService
            );

            const [rawAllowedValues, rawCurrentValue, fields] = await Promise.all([
                service.getAllowedFieldValues(this._fieldName),
                service.getFieldValue(this._fieldName),
                service.getFields()
            ]);

            let allowedValues = (rawAllowedValues as (string | number)[]).map(String);
            // Numeric-backed fields (like Priority) should be ordered numerically.
            // String picklists keep the configured order, even when the values look numeric.
            const field = fields.find(
                (f) => f.referenceName.toLowerCase() === this._fieldName.toLowerCase()
            );
            if (field && (field.type === FieldType.Integer || field.type === FieldType.Double)) {
                allowedValues = allowedValues.sort((a, b) => Number(a) - Number(b));
            }

            const options = InputParser.getOptions(this._inputs, allowedValues);
            this._model = new Model(options, String(rawCurrentValue));
            this._view = new ColorControl(this._model, (val: string) => {
                // when value changes by clicking rows
                this._updateInternal(val);
            }, () => { // when down or right arrow is used
                this._model!.selectNextOption();
                this._updateInternal(this._model!.getSelectedValue());
            }, () => { // when up or left arrow is used
                this._model!.selectPreviousOption();
                this._updateInternal(this._model!.getSelectedValue());
            });

            this.resize();
        } catch (error) {
            this._handleError(error);
        }
    }

    private _handleError(error: unknown): void {
        new ErrorView(typeof error === "string" ? error : (error as Error).message || String(error));
    }

    private async _updateInternal(value: string | null): Promise<void> {
        if (value === null) {
            return;
        }
        try {
            const service = await SDK.getService<IWorkItemFormService>(
                WorkItemTrackingServiceIds.WorkItemFormService
            );
            await service.setFieldValue(this._fieldName, value);
            this._update(value, true);
        } catch (error) {
            this._handleError(error);
        }
    }

    private _update(value: string, focus: boolean): void {
        if (this._model && this._view) {
            this._model.setSelectedValue(value);
            this._view.update(value, focus);
        }
    }

    public updateExternal(value: string): void {
        this._update(String(value), false);
    }

    public getFieldName(): string {
        return this._fieldName;
    }

    protected resize(): void {
        SDK.resize(undefined, document.body.offsetHeight);
    }
}
