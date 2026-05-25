const webviewContainer = document.getElementById('webview-container');
const tabGrid = document.getElementById('tab-grid');
const searchInput = document.getElementById('search');
const tabSwitcher = document.getElementById('tab-switcher');

let tabs = [];
let activeTabId = null;
let tabIdCounter = 0;

const HOME_URL = 'https://macieal.github.io/WebInfinityBrowser';

addTab();

function addTab(url) {
    const id = tabIdCounter++;
    const src = url || HOME_URL;

    const webview = document.createElement('webview');
    webview.setAttribute('src', src);
    webview.setAttribute('id', 'webview-' + id);
    webview.classList.add('browser-webview');

    tabs.forEach(t => t.webview.classList.remove('active'));

    webview.classList.add('active');
    webviewContainer.appendChild(webview);

    const tab = {
        id: id,
        webview: webview,
        title: 'New Tab',
        favicon: '',
        url: src
    };
    tabs.push(tab);
    activeTabId = id;

    webview.addEventListener('did-start-loading', () => {
        updateSearchBar();
    });

    webview.addEventListener('did-stop-loading', () => {
        updateTabInfo(tab);
        updateSearchBar();
    });

    webview.addEventListener('page-title-updated', (e) => {
        tab.title = e.title || 'Untitled';
    });

    webview.addEventListener('page-favicon-updated', (e) => {
        if (e.favicons && e.favicons.length > 0) {
            tab.favicon = e.favicons[0];
        }
    });

    webview.addEventListener('did-navigate', (e) => {
        tab.url = e.url;
        updateSearchBar();
    });

    webview.addEventListener('did-navigate-in-page', (e) => {
        if (e.isMainFrame) {
            tab.url = e.url;
            updateSearchBar();
        }
    });

    updateSearchBar();
    return tab;
}

function switchToTab(id) {
    tabs.forEach(t => {
        if (t.id === id) {
            t.webview.classList.add('active');
            activeTabId = id;
        } else {
            t.webview.classList.remove('active');
        }
    });
    updateSearchBar();
}

function closeTab(id, event) {
    if (event) {
        event.stopPropagation();
    }

    if (tabs.length <= 1) {
        return;
    }

    const idx = tabs.findIndex(t => t.id === id);
    if (idx === -1) return;

    const tab = tabs[idx];
    tab.webview.remove();
    tabs.splice(idx, 1);

    if (activeTabId === id) {
        const newIdx = Math.min(idx, tabs.length - 1);
        switchToTab(tabs[newIdx].id);
    }

    renderTabGrid();
}

function updateTabInfo(tab) {
    try {
        tab.title = tab.webview.getTitle() || tab.title;
        tab.url = tab.webview.getURL() || tab.url;
    } catch (e) {}
}

function getActiveTab() {
    return tabs.find(t => t.id === activeTabId);
}

function getActiveWebview() {
    const tab = getActiveTab();
    return tab ? tab.webview : null;
}

function updateSearchBar() {
    const tab = getActiveTab();
    if (tab) {
        try {
            const url = tab.webview.getURL() || tab.url;
            searchInput.value = url;
        } catch (e) {
            searchInput.value = tab.url;
        }
    }
}

function goBack() {
    const wv = document.getElementById("webview-container");
    wv.goBack();
}

function goForward() {
    const wv = document.getElementById("webview-container");
    wv.goForward();
}

function refreshPage() {
    const wv = document.getElementById("webview-container");
    wv.reload();
}

function exitApp() {
    window.close();
}

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        let value = searchInput.value.trim();
        if (!value) return;

        const wv = getActiveWebview();
        if (!wv) return;

        if (value.match(/^https?:\/\//i) || value.match(/^[a-z0-9-]+(\.[a-z]{2,})/i)) {
            if (!value.match(/^https?:\/\//i)) {
                value = 'https://' + value;
            }
            wv.loadURL(value);
        } else {
            wv.loadURL('https://www.google.com/search?q=' + encodeURIComponent(value));
        }

        searchInput.blur();
    }
});

function toggleTabSwitcher() {
    const isHidden = tabSwitcher.classList.contains('hidden');
    if (isHidden) {
        renderTabGrid();
        tabSwitcher.classList.remove('hidden');
        requestAnimationFrame(() => {
            tabSwitcher.classList.add('visible');
        });
    } else {
        tabSwitcher.classList.remove('visible');
        setTimeout(() => {
            tabSwitcher.classList.add('hidden');
        }, 300);
    }
}

function renderTabGrid() {
    tabGrid.innerHTML = '';

    tabs.forEach((tab) => {
        updateTabInfo(tab);

        const card = document.createElement('div');
        card.className = 'tab-card' + (tab.id === activeTabId ? ' tab-card-active' : '');
        card.onclick = () => {
            switchToTab(tab.id);
            toggleTabSwitcher();
        };

        const header = document.createElement('div');
        header.className = 'tab-card-header';

        const faviconEl = document.createElement('img');
        faviconEl.className = 'tab-card-favicon';
        if (tab.favicon) {
            faviconEl.src = tab.favicon;
        } else {
            faviconEl.src = 'data:image/svg+xml,' + encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="%23888">' +
                '<circle cx="8" cy="8" r="7"/></svg>'
            );
        }
        faviconEl.onerror = function() {
            this.src = 'data:image/svg+xml,' + encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="%23888">' +
                '<circle cx="8" cy="8" r="7"/></svg>'
            );
        };

        const titleEl = document.createElement('span');
        titleEl.className = 'tab-card-title';
        titleEl.textContent = tab.title || 'New Tab';

        const closeBtn = document.createElement('div');
        closeBtn.className = 'tab-card-close';
        closeBtn.textContent = '✕';
        closeBtn.onclick = (e) => closeTab(tab.id, e);

        header.appendChild(faviconEl);
        header.appendChild(titleEl);
        if (tabs.length > 1) {
            header.appendChild(closeBtn);
        }

        const preview = document.createElement('div');
        preview.className = 'tab-card-preview';

        try {
            tab.webview.capturePage().then((image) => {
                if (image && !image.isEmpty()) {
                    const dataUrl = image.toDataURL();
                    preview.style.backgroundImage = `url(${dataUrl})`;
                    preview.style.backgroundSize = 'cover';
                    preview.style.backgroundPosition = 'top center';
                }
            }).catch(() => {
                preview.innerHTML = '<div class="tab-preview-placeholder">🌐</div>';
            });
        } catch (err) {
            preview.innerHTML = '<div class="tab-preview-placeholder">🌐</div>';
        }

        card.appendChild(header);
        card.appendChild(preview);
        tabGrid.appendChild(card);
    });
}