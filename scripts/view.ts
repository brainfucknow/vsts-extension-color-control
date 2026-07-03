import { Model } from "./model";

/**
 * Class ColorRow renders the view of a single value, given the parameters
 * allowedValue, color and label.
 */
export class ColorRow {

    private _row: HTMLDivElement;

    constructor(public allowedValue: string, public color: string, public label: string) {
        this._row = document.createElement("div");
    }

    // creates the row
    public create(): HTMLDivElement {

        // row div
        this._row.setAttribute("role", "radio");
        this._row.dataset.value = this.allowedValue;
        this._row.classList.add("row");

        // color div
        const valueColor = document.createElement("div");
        valueColor.classList.add("valueColor");
        valueColor.style.backgroundColor = this.color;
        this._row.appendChild(valueColor);

        // label div
        const valueLabel = document.createElement("div");
        valueLabel.classList.add("valueLabel");
        valueLabel.title = this.label;
        valueLabel.textContent = this.label
            ? `${this.allowedValue} - ${this.label}`
            : this.allowedValue;
        this._row.appendChild(valueLabel);

        // return the entire row to the control
        return this._row;
    }

    public select(focus: boolean): void {
        this._row.classList.add("selected");
        this._row.setAttribute("aria-checked", "true");
        this._row.tabIndex = 0;
        if (focus) {
            this._row.focus();
        }
    }

    public unselect(): void {
        this._row.classList.remove("selected");
        this._row.setAttribute("aria-checked", "false");
        this._row.tabIndex = -1;
    }

    public element(): HTMLDivElement {
        return this._row;
    }
}

/**
 * Class ColorControl renders a container with each row, highlights the selected
 * value, and lets the user change the selected value by mouse or keyboard.
 */
export class ColorControl {

    public rows: ColorRow[] = [];
    private _container: HTMLDivElement;

    constructor(
        private model: Model,
        private onItemClicked: (value: string) => void,
        private onNextItem: () => void,
        private onPreviousItem: () => void
    ) {
        this._container = document.createElement("div");
        this.init();
    }

    // creates the container
    public init(): void {

        this._container.setAttribute("role", "radiogroup");
        this._container.classList.add("container");
        this._container.tabIndex = 0;

        for (const option of this.model.getOptions()) {
            const row = new ColorRow(option.value, option.color, option.label);
            this.rows.push(row);
            this._container.appendChild(row.create());
            // checks if the row is selected and displays accordingly
            if (String(option.value) === this.model.getSelectedValue()) {
                row.select(true);
            } else {
                row.unselect();
            }
        }

        // allows user to click or use arrow keys to change the selected value.
        document.addEventListener("click", (evt) => {
            this._click(evt);
        });
        document.addEventListener("keydown", (evt) => {
            if (evt.key === "ArrowDown" || evt.key === "ArrowRight") {
                // According to ARIA accessibility guide, both down and right arrows should be used.
                this.onNextItem();
                evt.preventDefault();
            } else if (evt.key === "ArrowUp" || evt.key === "ArrowLeft") {
                // According to ARIA accessibility guide, both up and left arrows should be used.
                this.onPreviousItem();
                evt.preventDefault();
            }
        });

        document.body.replaceChildren(this._container);
        this._scroll();
    }

    public update(value: string, focus: boolean): void {
        for (const row of this.rows) {
            if (row.allowedValue === value) {
                row.select(focus);
            } else {
                row.unselect();
            }
        }
        this._scroll();
    }

    private _scroll(): void {
        const selected = this._container.querySelector<HTMLElement>("div.row.selected");
        if (selected) {
            selected.scrollIntoView({ block: "nearest" });
        }
    }

    private _click(evt: MouseEvent): void {
        const row = (evt.target as HTMLElement).closest<HTMLElement>(".row");
        const itemClicked = row?.dataset.value;
        if (itemClicked != null) {
            this.onItemClicked(itemClicked);
        }
    }
}
