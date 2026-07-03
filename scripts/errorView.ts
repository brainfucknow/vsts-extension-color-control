/***************************************************************************
Purpose: Renders errors from the input parser or the work item form
            services inside the control container.
***************************************************************************/

// shows the errors in the control container rather than the control.
export class ErrorView {

    constructor(error: string) {
        // container div
        const errorContainer = document.createElement("div");
        errorContainer.classList.add("errorContainer");

        const rdiv = document.createElement("div");
        rdiv.classList.add("rightDiv");
        const icon = document.createElement("span");
        icon.classList.add("errorIcon");
        icon.textContent = "⚠";
        rdiv.appendChild(icon);

        const ldiv = document.createElement("div");

        const warning = document.createElement("span");
        warning.textContent = error;
        warning.title = error;

        const help = document.createElement("span");
        help.textContent = "For more information click ";

        const link = document.createElement("a");
        link.href = "https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/customize-process";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "here.";
        help.appendChild(link);

        ldiv.appendChild(warning);
        ldiv.appendChild(document.createElement("br"));
        ldiv.appendChild(help);

        errorContainer.appendChild(rdiv);
        errorContainer.appendChild(ldiv);

        document.body.replaceChildren(errorContainer);
    }
}
