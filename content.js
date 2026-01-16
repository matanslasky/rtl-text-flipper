chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "toggle_rtl") {
        const el = document.activeElement;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
            const currentDir = el.style.direction || window.getComputedStyle(el).direction;
            if (currentDir === 'rtl') {
                el.style.direction = 'ltr';
                el.style.textAlign = 'left';
            } else {
                el.style.direction = 'rtl';
                el.style.textAlign = 'right';
            }
        } else {
            console.log("RTL Flipper: No editable text field is selected.");
        }
    }
});