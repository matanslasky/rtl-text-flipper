chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "toggle-rtl-menu",
        title: "Toggle RTL/LTR Direction",
        contexts: ["editable"]
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "toggle-rtl-menu") {
        chrome.tabs.sendMessage(tab.id, { action: "toggle_rtl" });
    }
});

chrome.commands.onCommand.addListener((command) => {
    if (command === "toggle-rtl-command") {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length > 0) {
                chrome.tabs.sendMessage(tabs[0].id, { action: "toggle_rtl" });
            }
        });
    }
});