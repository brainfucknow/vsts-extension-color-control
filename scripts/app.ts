import * as SDK from "azure-devops-extension-sdk";
import {
    IWorkItemFieldChangedArgs,
    IWorkItemFormService,
    IWorkItemLoadedArgs,
    IWorkItemNotificationListener,
    WorkItemTrackingServiceIds
} from "azure-devops-extension-api/WorkItemTracking";
import { Controller } from "./control";

// Save the work item on ctrl/cmd + s while the control has focus.
window.addEventListener("keydown", (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        SDK.getService<IWorkItemFormService>(WorkItemTrackingServiceIds.WorkItemFormService)
            .then((service) => service.save())
            .catch(() => {
                // Ignore save errors triggered from the shortcut; the form surfaces them.
            });
    }
});

SDK.init({ loaded: false, applyTheme: true });

SDK.ready().then(() => {
    let controller: Controller | undefined;

    const listener: Partial<IWorkItemNotificationListener> = {
        onLoaded: (_args: IWorkItemLoadedArgs) => {
            controller = new Controller();
        },
        onFieldChanged: (args: IWorkItemFieldChangedArgs) => {
            if (!controller) {
                return;
            }
            const changedValue = args.changedFields[controller.getFieldName()];
            if (changedValue !== undefined) {
                // null means the field was cleared; clear the selection too.
                controller.updateExternal(changedValue === null ? "" : String(changedValue));
            }
        }
    };

    SDK.register(SDK.getContributionId(), listener);
    SDK.notifyLoadSucceeded();
});
