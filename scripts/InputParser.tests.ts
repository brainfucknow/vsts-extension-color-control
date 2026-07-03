
import { expect } from 'chai';
import { InputParser, InputsDictionary } from "./InputParser";

describe("InputParser", () => {

    const bestCaseDict: InputsDictionary = {
        "FieldName": "Priority",
        "Colors": "red;orange;yellow;blue",
        "Values": "0;1;2;3",
        "Labels": "Critical;High;Medium;Low"
    };
    const bestCaseValues = ["1", "2", "3", "4"];

    it("gets the field name specified in dictionary", () => {
        expect(InputParser.getFieldName(bestCaseDict)).to.be.deep.equal("Priority");
    });

    it("defaults to the Priority field when field name not specified", () => {
        expect(InputParser.getFieldName({
            "FieldName": ""
        })).to.be.equal("Microsoft.VSTS.Common.Priority");
    });

    it("uses priority colors and labels for the Priority field when none are configured", () => {
        expect(InputParser.getOptions({
            "FieldName": "Microsoft.VSTS.Common.Priority"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "#d13438", label: "Critical" },
            { value: "2", color: "#ca5010", label: "High" },
            { value: "3", color: "#ffb900", label: "Medium" },
            { value: "4", color: "#107c10", label: "Low" }]);
    });

    it("prefers configured colors and labels over priority defaults", () => {
        expect(InputParser.getOptions({
            "FieldName": "Microsoft.VSTS.Common.Priority",
            "Colors": "red;orange;yellow;blue",
            "Labels": "Urgent;Soon;Later;Never"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Urgent" },
            { value: "2", color: "orange", label: "Soon" },
            { value: "3", color: "yellow", label: "Later" },
            { value: "4", color: "blue", label: "Never" }]);
    });

    it("does not apply priority defaults when the allowed values are customized", () => {
        expect(InputParser.getOptions({
            "FieldName": "Microsoft.VSTS.Common.Priority"
        }, ["1", "2", "3"])).to.be.deep.equal([
            { value: "1", color: "red", label: "" },
            { value: "2", color: "yellow", label: "" },
            { value: "3", color: "blue", label: "" }]);
    });

    it("does not apply priority defaults to four allowed values that are not the standard 1-4", () => {
        expect(InputParser.getOptions({
            "FieldName": "Microsoft.VSTS.Common.Priority"
        }, ["0", "1", "2", "3"])).to.be.deep.equal([
            { value: "0", color: "red", label: "" },
            { value: "1", color: "orange", label: "" },
            { value: "2", color: "yellow", label: "" },
            { value: "3", color: "blue", label: "" }]);
    });

    it("returns an array of interfaces", () => {
        expect(InputParser.getOptions(bestCaseDict, bestCaseValues)).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "orange", label: "High" },
            { value: "3", color: "yellow", label: "Medium" },
            { value: "4", color: "blue", label: "Low" }]);
    });

    it("returns 1 default color when 1 value and no colors are provided", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "",
            "Values": "1",
            "Labels": "Critical"
        }, ["1"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" }]);
    });

    it("returns options with default colors and NO labels when NO colors and NO labels provided.", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "",
            "Values": "1;2;3;4",
            "Labels": ""
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "" },
            { value: "2", color: "orange", label: "" },
            { value: "3", color: "yellow", label: "" },
            { value: "4", color: "blue", label: "" }]);
    });

    it("throws when allowed values are not specified", () => {
        expect(() => InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange;yellow;blue",
            "Values": "",
            "Labels": "Critical;High;Medium"
        }, [])).throw("The backing field does not have allowed values.");
    });

    it("returns options with empty strings as labels if less labels than values are provided", ()=>{
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange;yellow;blue",
            "Values": "1;2;3;4",
            "Labels": "High;Medium;Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "High" },
            { value: "2", color: "orange", label: "Medium" },
            { value: "3", color: "yellow", label: "Low" },
            { value: "4", color: "blue", label: "" }]);
    });

    it("returns options with default colors if less colors than values are provided", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange",
            "Values": "1;2;3;4",
            "Labels": "Critical;High;Medium;Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "orange", label: "High" },
            { value: "3", color: "yellow", label: "Medium" },
            { value: "4", color: "blue", label: "Low" }
        ]);
    });

    it("gives one label to every value, and truncates unused labels when MORE Labels THAN values are provided", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange;yellow;blue",
            "Values": "1;2;3;4",
            "Labels": "Critical;High;Medium;Low;Very Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "orange", label: "High" },
            { value: "3", color: "yellow", label: "Medium" },
            { value: "4", color: "blue", label: "Low" }]);
    });

    it("gives one color to every value, and truncates unused colors when MORE colors THAN values are provided", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange;yellow;blue;magenta;deep-blue",
            "Values": "1;2;3;4",
            "Labels": "Critical;High;Medium;Low;Very Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "orange", label: "High" },
            { value: "3", color: "yellow", label: "Medium" },
            { value: "4", color: "blue", label: "Low" }]);
    });

    it("returns custom positions of labels when label is placed between semicolons.", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;orange;yellow;blue",
            "Values": "1;2;3;4",
            "Labels": "Critical;;;Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "orange", label: "" },
            { value: "3", color: "yellow", label: "" },
            { value: "4", color: "blue", label: "Low" }]);
    });
     
    it("returns custom positions of colors when no color is placed between semicolons.", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red;;yellow;blue",
            "Values": "1;2;3;4",
            "Labels": "Critical;High;Medium;Low"
        }, ["1", "2", "3", "4"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
            { value: "2", color: "", label: "High" },
            { value: "3", color: "yellow", label: "Medium" },
            { value: "4", color: "blue", label: "Low" }]);
    });

    it("returns one option when one value,one label, and one are color provided", () => {
        expect(InputParser.getOptions({
            "FieldName": "Priority",
            "Colors": "red",
            "Values": "1",
            "Labels": "Critical"
        }, ["1"])).to.be.deep.equal([
            { value: "1", color: "red", label: "Critical" },
        ]);
    });
});  