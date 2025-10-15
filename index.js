'use strict';

{
    const searchInput = document.getElementById("search");
    const replaceInput = document.getElementById("replace");
    const replaceFirstBtn = document.getElementById("replaceFirstOccurencebtn");
    const replaceAllBtn = document.getElementById("replaceAllbtn");
    const content = document.getElementById("content");

    let currentText = content.innerText; 

    // initialisation
    const init = () => {
        searchInput.addEventListener("input", () => {
            search(searchInput.value);
        });

        replaceFirstBtn.addEventListener("click", () => {
            replace(searchInput.value, replaceInput.value, false);
        });

        replaceAllBtn.addEventListener("click", () => {
            replace(searchInput.value, replaceInput.value, true);
        });
    };

    // search function
    const search = (term) => {
        removeHighlights();
        if (term !== "") {
            highlightMatches(term);
        }
    };

    // replace function
    const replace = (searchTerm, replaceTerm, replaceAll) => {
        if (!searchTerm) return;

        const flags = replaceAll ? "gi" : "i";
        const regex = new RegExp(escapeRegExp(searchTerm), flags);

        currentText = currentText.replace(regex, replaceTerm);
        content.innerText = currentText;

        search(searchInput.value); // re-apply highlights
    };

    // helper functions
    const removeHighlights = () => {
        content.innerText = currentText;
    };

    const highlightMatches = (term) => {
        const regex = new RegExp(`(${escapeRegExp(term)})`, "gi");
        content.innerHTML = content.innerText.replace(
        regex,
        `<span class="highlight">$1</span>`
        );
    };

    const escapeRegExp = (string) =>
        string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // start the application
    init();

}