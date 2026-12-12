// HTML Elements
let elements = [
    ["h1", "Heading", "Creates a main heading."],
    ["h2", "Heading", "Creates a second level heading."],
    ["h3", "Heading", "Creates a third level heading."],
    ["p", "Text", "Used to write a paragraph."],
    ["div", "Layout", "Creates a block container."],
    ["span", "Text", "Used for small inline text."],
    ["a", "Link", "Creates a hyperlink."],
    ["img", "Media", "Displays an image."],
    ["button", "Form", "Creates a clickable button."],
    ["input", "Form", "Takes input from the user."],
    ["form", "Form", "Creates a form."],
    ["label", "Form", "Adds a label for an input."],
    ["ul", "List", "Creates an unordered list."],
    ["ol", "List", "Creates an ordered list."],
    ["li", "List", "Creates a list item."],
    ["table", "Table", "Creates a table."],
    ["tr", "Table", "Creates a table row."],
    ["td", "Table", "Creates a table cell."],
    ["th", "Table", "Creates a table heading cell."],
    ["header", "Semantic", "Defines the header of a page or section."],
    ["footer", "Semantic", "Defines the footer of a page or section."],
    ["nav", "Semantic", "Contains navigation links."],
    ["section", "Semantic", "Groups related content."],
    ["article", "Semantic", "Defines independent content."]
];

let table = document.getElementById("periodicTable");
let details = document.getElementById("details");

// Make HTML element boxes
for (let i = 0; i < elements.length; i++) {

    let box = document.createElement("div");
    box.classList.add("element");

    box.innerHTML =
        "<span class='number'>" + (i + 1) + "</span>" +
        "<span class='tag'>" + elements[i][0] + "</span>" +
        "<span class='name'>" + elements[i][1] + "</span>";

    // Show details when box is clicked
    box.onclick = function() {
        details.innerHTML =
            "<h2>" + elements[i][0] + "</h2>" +
            "<p><b>Category:</b> " + elements[i][1] + "</p>" +
            "<p><b>Purpose:</b> " + elements[i][2] + "</p>";
    };

    table.appendChild(box);
}
