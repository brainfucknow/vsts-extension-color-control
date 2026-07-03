# Priority color control

Show the Priority field as a color-coded picklist on the work item form.

This is a modernized fork of the deprecated Microsoft DevLabs "Color picklist control", rebuilt on the current Azure DevOps extension SDK and focused on the Priority field: drop the control on a form and it binds to `Microsoft.VSTS.Common.Priority` with sensible colors and labels (1 Critical, 2 High, 3 Medium, 4 Low) — no configuration required.

![Work item form](img/form.png)

# Help your team identify how critical certain items are
![Priority](img/priority.png)

# Works for other picklist fields too
Point the control at any String or Integer field with allowed values and define your own colors and labels.

![Business Value](img/businessValue.png)

# How to get started

Navigate to your process customization page, pick a work item type, and add the "Priority color control" to the layout.

![Layout Customization](img/layoutCustomization.png)

Leave the field input empty to use the Priority defaults, or edit the control to use another field with custom labels and colors.

![Configuration](img/configuration.png)

# Source code

The [source](https://github.com/brainfucknow/vsts-extension-color-control) for this extension can be found on GitHub - feel free to take, fork and extend.

It is based on the original [Microsoft DevLabs extension](https://github.com/microsoft/vsts-extension-color-control), created by Alison Chow, Maria McLaughlin and Nelson Troncoso Aldas.

# Feedback

Report issues on [GitHub](https://github.com/brainfucknow/vsts-extension-color-control/issues).
