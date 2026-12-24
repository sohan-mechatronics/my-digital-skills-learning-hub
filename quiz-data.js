/* ==========================================
   MY DIGITAL SKILLS LEARNING HUB
   INTERVIEW QUESTION BANK
========================================== */

window.quizQuestionBank = {

    html: [

        // TOPIC 1: HTML FUNDAMENTALS

        {
            topic: "HTML Fundamentals",
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: 0,
            explanation: "HTML stands for HyperText Markup Language."
        },

        {
            topic: "HTML Fundamentals",
            question: "What is the primary purpose of HTML?",
            options: [
                "To style web pages",
                "To structure web content",
                "To manage databases",
                "To create operating systems"
            ],
            answer: 1,
            explanation: "HTML provides the structure and content of web pages."
        },

        {
            topic: "HTML Fundamentals",
            question: "Which language is primarily responsible for styling web pages?",
            options: ["HTML", "Python", "CSS", "SQL"],
            answer: 2,
            explanation: "CSS controls the visual presentation and layout of web pages."
        },

        {
            topic: "HTML Fundamentals",
            question: "Which language is commonly used to add interactivity to web pages?",
            options: ["HTML", "JavaScript", "SQL", "XML"],
            answer: 1,
            explanation: "JavaScript enables dynamic behaviour and interaction."
        },

        {
            topic: "HTML Fundamentals",
            question: "Which declaration identifies an HTML5 document?",
            options: [
                "<html5>",
                "<!DOCTYPE html>",
                "<DOCTYPE HTML5>",
                "<document>"
            ],
            answer: 1,
            explanation: "The DOCTYPE declaration tells the browser to use HTML5 standards mode."
        },

        {
            topic: "HTML Fundamentals",
            question: "Which element is the root element of an HTML document?",
            options: ["<body>", "<head>", "<html>", "<main>"],
            answer: 2,
            explanation: "The html element is the root element containing the head and body."
        },

        // TOPIC 2: DOCUMENT STRUCTURE

        {
            topic: "Document Structure",
            question: "Which HTML element contains metadata about a document?",
            options: ["<body>", "<head>", "<footer>", "<main>"],
            answer: 1,
            explanation: "The head element contains metadata, title and resource references."
        },

        {
            topic: "Document Structure",
            question: "Which element contains the visible content of a web page?",
            options: ["<head>", "<title>", "<body>", "<meta>"],
            answer: 2,
            explanation: "Visible page content is placed inside the body element."
        },

        {
            topic: "Document Structure",
            question: "Which element specifies the title displayed in the browser tab?",
            options: ["<h1>", "<title>", "<header>", "<caption>"],
            answer: 1,
            explanation: "The title element defines the document title shown in the browser tab."
        },

        {
            topic: "Document Structure",
            question: "Which element is used to define the character encoding of a document?",
            options: [
                "<meta charset='UTF-8'>",
                "<encoding>",
                "<character>",
                "<charset>"
            ],
            answer: 0,
            explanation: "The meta charset declaration specifies the document character encoding."
        },

        {
            topic: "Document Structure",
            question: "Which attribute specifies the language of an HTML document?",
            options: ["charset", "locale", "lang", "language-type"],
            answer: 2,
            explanation: "The lang attribute specifies the language of the document."
        },

        {
            topic: "Document Structure",
            question: "Which meta tag helps make a web page responsive on mobile devices?",
            options: [
                "<meta name='mobile'>",
                "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
                "<meta name='screen'>",
                "<meta name='responsive'>"
            ],
            answer: 1,
            explanation: "The viewport meta tag controls the page's viewport dimensions and initial scale."
        },

        // TOPIC 3: HEADINGS AND TEXT FORMATTING

        {
            topic: "Headings and Text",
            question: "Which element represents the highest-level heading?",
            options: ["<h6>", "<h3>", "<h1>", "<heading>"],
            answer: 2,
            explanation: "h1 represents the highest-level HTML heading."
        },

        {
            topic: "Headings and Text",
            question: "Which element is used to create a paragraph?",
            options: ["<para>", "<p>", "<text>", "<pg>"],
            answer: 1,
            explanation: "The p element defines a paragraph."
        },

        {
            topic: "Headings and Text",
            question: "Which element inserts a line break?",
            options: ["<break>", "<lb>", "<br>", "<hr>"],
            answer: 2,
            explanation: "The br element creates a line break."
        },

        {
            topic: "Headings and Text",
            question: "Which element represents important text?",
            options: ["<b>", "<strong>", "<big>", "<important>"],
            answer: 1,
            explanation: "The strong element indicates strong importance."
        },

        {
            topic: "Headings and Text",
            question: "Which element is used to emphasize text?",
            options: ["<em>", "<mark>", "<small>", "<sub>"],
            answer: 0,
            explanation: "The em element represents stress emphasis."
        },

        {
            topic: "Headings and Text",
            question: "Which element highlights text?",
            options: ["<highlight>", "<mark>", "<strong>", "<color>"],
            answer: 1,
            explanation: "The mark element represents text highlighted for relevance."
        },

        {
            topic: "Headings and Text",
            question: "Which element displays subscript text?",
            options: ["<sup>", "<sub>", "<small>", "<down>"],
            answer: 1,
            explanation: "The sub element displays text as subscript, such as H₂O."
        },

        {
            topic: "Headings and Text",
            question: "Which element displays superscript text?",
            options: ["<sub>", "<sup>", "<top>", "<small>"],
            answer: 1,
            explanation: "The sup element displays superscript text, such as x²."
        },

        // TOPIC 4: LINKS AND IMAGES

        {
            topic: "Links and Images",
            question: "Which element creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1,
            explanation: "The a element creates hyperlinks."
        },

        {
            topic: "Links and Images",
            question: "Which attribute specifies a hyperlink destination?",
            options: ["src", "href", "target", "path"],
            answer: 1,
            explanation: "The href attribute specifies the link destination."
        },

        {
            topic: "Links and Images",
            question: "Which attribute specifies the image file location?",
            options: ["href", "alt", "src", "link"],
            answer: 2,
            explanation: "The src attribute specifies the image source."
        },

        {
            topic: "Links and Images",
            question: "Which attribute provides alternative text for an image?",
            options: ["title", "alt", "name", "description"],
            answer: 1,
            explanation: "The alt attribute provides alternative text when an image cannot be displayed and supports accessibility."
        },

        {
            topic: "Links and Images",
            question: "Which attribute commonly opens a hyperlink in a new tab?",
            options: [
                "target='_self'",
                "target='_blank'",
                "open='new'",
                "tab='new'"
            ],
            answer: 1,
            explanation: "The target='_blank' value requests opening the link in a new browsing context."
        },

        {
            topic: "Links and Images",
            question: "Which element is used to provide multiple image sources for different display conditions?",
            options: ["<picture>", "<photo>", "<image-set>", "<figure>"],
            answer: 0,
            explanation: "The picture element allows multiple image sources with different conditions."
        },

        // TOPIC 5: LISTS AND TABLES

        {
            topic: "Lists and Tables",
            question: "Which element creates an unordered list?",
            options: ["<ol>", "<ul>", "<li>", "<dl>"],
            answer: 1,
            explanation: "The ul element creates an unordered list."
        },

        {
            topic: "Lists and Tables",
            question: "Which element creates an ordered list?",
            options: ["<ul>", "<ol>", "<li>", "<list>"],
            answer: 1,
            explanation: "The ol element creates an ordered list."
        },

        {
            topic: "Lists and Tables",
            question: "Which element defines an individual list item?",
            options: ["<item>", "<li>", "<list>", "<ul>"],
            answer: 1,
            explanation: "The li element represents a list item."
        },

        {
            topic: "Lists and Tables",
            question: "Which element defines a table row?",
            options: ["<td>", "<th>", "<tr>", "<row>"],
            answer: 2,
            explanation: "The tr element defines a row in an HTML table."
        },

        {
            topic: "Lists and Tables",
            question: "Which element defines a standard table data cell?",
            options: ["<tr>", "<td>", "<th>", "<tc>"],
            answer: 1,
            explanation: "The td element represents a standard table data cell."
        },

        {
            topic: "Lists and Tables",
            question: "Which element defines a table header cell?",
            options: ["<thead>", "<th>", "<header>", "<td>"],
            answer: 1,
            explanation: "The th element represents a header cell in a table."
        },

        {
            topic: "Lists and Tables",
            question: "Which attribute makes a table cell span multiple columns?",
            options: ["rowspan", "colspan", "cellspan", "columns"],
            answer: 1,
            explanation: "The colspan attribute specifies how many columns a cell spans."
        },

        {
            topic: "Lists and Tables",
            question: "Which attribute makes a table cell span multiple rows?",
            options: ["colspan", "rowspan", "rowmerge", "cellrows"],
            answer: 1,
            explanation: "The rowspan attribute specifies how many rows a cell spans."
        },

        // TOPIC 6: FORMS AND INPUT ELEMENTS

        {
            topic: "Forms and Inputs",
            question: "Which element creates an HTML form?",
            options: ["<input>", "<form>", "<fieldset>", "<label>"],
            answer: 1,
            explanation: "The form element groups controls used to submit user data."
        },

        {
            topic: "Forms and Inputs",
            question: "Which element creates an input control?",
            options: ["<textbox>", "<input>", "<field>", "<data>"],
            answer: 1,
            explanation: "The input element creates different types of form controls."
        },

        {
            topic: "Forms and Inputs",
            question: "Which input type hides the characters entered by a user?",
            options: ["text", "hidden", "password", "private"],
            answer: 2,
            explanation: "The password input type masks the characters displayed on screen."
        },

        {
            topic: "Forms and Inputs",
            question: "Which attribute makes a form field compulsory?",
            options: ["validate", "required", "mandatory", "needed"],
            answer: 1,
            explanation: "The required attribute prevents submission when the field is empty."
        },

        {
            topic: "Forms and Inputs",
            question: "Which element creates a drop-down list?",
            options: ["<dropdown>", "<select>", "<option>", "<listbox>"],
            answer: 1,
            explanation: "The select element creates a selection control."
        },

        {
            topic: "Forms and Inputs",
            question: "Which element defines an option inside a drop-down list?",
            options: ["<item>", "<choice>", "<option>", "<select-item>"],
            answer: 2,
            explanation: "The option element defines an available choice inside select."
        },

        {
            topic: "Forms and Inputs",
            question: "Which attribute displays hint text inside an empty input field?",
            options: ["value", "placeholder", "label", "hint"],
            answer: 1,
            explanation: "The placeholder attribute displays a short hint in an empty input."
        },

        {
            topic: "Forms and Inputs",
            question: "Which input type is designed for email addresses?",
            options: ["text", "mail", "email", "address"],
            answer: 2,
            explanation: "The email input type provides built-in validation for email-like values."
        },

        // TOPIC 7: SEMANTIC HTML

        {
            topic: "Semantic HTML",
            question: "Which element represents navigation links?",
            options: ["<navigate>", "<nav>", "<navigation>", "<links>"],
            answer: 1,
            explanation: "The nav element identifies a section containing navigation links."
        },

        {
            topic: "Semantic HTML",
            question: "Which element represents the main content of a document?",
            options: ["<main>", "<content>", "<body-main>", "<section>"],
            answer: 0,
            explanation: "The main element represents the dominant content of the document."
        },

        {
            topic: "Semantic HTML",
            question: "Which element represents introductory content or a page header?",
            options: ["<top>", "<header>", "<head>", "<intro>"],
            answer: 1,
            explanation: "The header element represents introductory content for a page or section."
        },

        {
            topic: "Semantic HTML",
            question: "Which element commonly contains footer information?",
            options: ["<bottom>", "<end>", "<footer>", "<foot>"],
            answer: 2,
            explanation: "The footer element contains footer information for a page or section."
        },

        {
            topic: "Semantic HTML",
            question: "Which element represents a self-contained composition such as a blog post?",
            options: ["<article>", "<aside>", "<span>", "<summary>"],
            answer: 0,
            explanation: "The article element represents independently reusable content."
        },

        // TOPIC 8: HTML5 AND MULTIMEDIA

        {
            topic: "HTML5 and Multimedia",
            question: "Which element embeds video content in a web page?",
            options: ["<movie>", "<media>", "<video>", "<clip>"],
            answer: 2,
            explanation: "The video element embeds video media in an HTML document."
        },

        {
            topic: "HTML5 and Multimedia",
            question: "Which element embeds audio content in a web page?",
            options: ["<sound>", "<audio>", "<music>", "<mp3>"],
            answer: 1,
            explanation: "The audio element embeds audio media in an HTML document."
        }

    ],

    css: [

        // TOPIC 1: CSS FUNDAMENTALS

        {
            topic: "CSS Fundamentals",
            question: "What does CSS stand for?",
            options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Styling System", "Colorful Style Sheets"],
            answer: 1,
            explanation: "CSS stands for Cascading Style Sheets."
        },
        {
            topic: "CSS Fundamentals",
            question: "What is the primary purpose of CSS?",
            options: ["To structure web pages", "To style and layout web pages", "To manage databases", "To create server-side applications"],
            answer: 1,
            explanation: "CSS controls the presentation, appearance and layout of HTML documents."
        },
        {
            topic: "CSS Fundamentals",
            question: "Which CSS method is written directly inside an HTML element?",
            options: ["External CSS", "Internal CSS", "Inline CSS", "Imported CSS"],
            answer: 2,
            explanation: "Inline CSS uses the style attribute inside an HTML element."
        },
        {
            topic: "CSS Fundamentals",
            question: "Which HTML element is used to write internal CSS?",
            options: ["<css>", "<script>", "<style>", "<design>"],
            answer: 2,
            explanation: "The style element contains internal CSS rules."
        },
        {
            topic: "CSS Fundamentals",
            question: "Which HTML element connects an external CSS file?",
            options: ["<script>", "<link>", "<style>", "<css>"],
            answer: 1,
            explanation: "The link element connects an external stylesheet to an HTML document."
        },
        {
            topic: "CSS Fundamentals",
            question: "Which file extension is commonly used for CSS files?",
            options: [".html", ".js", ".css", ".xml"],
            answer: 2,
            explanation: "External CSS stylesheets normally use the .css extension."
        },

        // TOPIC 2: CSS SELECTORS

        {
            topic: "CSS Selectors",
            question: "Which selector targets all paragraph elements?",
            options: [".p", "#p", "p", "*p"],
            answer: 2,
            explanation: "A type selector targets all elements of the specified HTML element type."
        },
        {
            topic: "CSS Selectors",
            question: "Which symbol is used to select an element by its class?",
            options: ["#", ".", "*", "&"],
            answer: 1,
            explanation: "A period (.) is used before a class name in CSS."
        },
        {
            topic: "CSS Selectors",
            question: "Which symbol is used to select an element by its ID?",
            options: [".", "#", "@", "$"],
            answer: 1,
            explanation: "The hash symbol (#) selects an element by its ID."
        },
        {
            topic: "CSS Selectors",
            question: "Which selector targets every element on a page?",
            options: ["#all", ".all", "*", "body"],
            answer: 2,
            explanation: "The universal selector (*) matches all elements."
        },
        {
            topic: "CSS Selectors",
            question: "Which selector targets an element when the mouse pointer is over it?",
            options: [":focus", ":active", ":hover", ":visited"],
            answer: 2,
            explanation: "The :hover pseudo-class applies styles when the pointer is over an element."
        },
        {
            topic: "CSS Selectors",
            question: "Which selector targets the first child of its parent?",
            options: [":first-child", ":first-element", ":initial", ":first"],
            answer: 0,
            explanation: "The :first-child pseudo-class selects an element that is the first child of its parent."
        },
        {
            topic: "CSS Selectors",
            question: "Which selector targets an element with a specific attribute?",
            options: ["Attribute selector", "Universal selector", "Type selector", "Group selector"],
            answer: 0,
            explanation: "Attribute selectors target elements based on the presence or value of an attribute."
        },

        // TOPIC 3: CSS BOX MODEL

        {
            topic: "CSS Box Model",
            question: "Which four components form the CSS box model?",
            options: ["Content, padding, border, margin", "Width, height, color, margin", "Content, outline, shadow, border", "Padding, display, position, margin"],
            answer: 0,
            explanation: "The CSS box model consists of content, padding, border and margin."
        },
        {
            topic: "CSS Box Model",
            question: "Which property creates space inside an element's border?",
            options: ["margin", "padding", "outline", "gap"],
            answer: 1,
            explanation: "Padding creates space between the content and the border."
        },
        {
            topic: "CSS Box Model",
            question: "Which property creates space outside an element's border?",
            options: ["padding", "border-spacing", "margin", "height"],
            answer: 2,
            explanation: "Margin creates space outside an element's border."
        },
        {
            topic: "CSS Box Model",
            question: "Which property controls the thickness of an element's border?",
            options: ["border-width", "border-gap", "outline-space", "padding-width"],
            answer: 0,
            explanation: "The border-width property controls border thickness."
        },
        {
            topic: "CSS Box Model",
            question: "What does box-sizing: border-box do?",
            options: ["Includes margin in width", "Includes padding and border in the specified width and height", "Removes the border", "Makes all elements inline"],
            answer: 1,
            explanation: "With border-box, the specified dimensions include content, padding and border."
        },
        {
            topic: "CSS Box Model",
            question: "Which property rounds the corners of an element?",
            options: ["corner-style", "border-radius", "round-border", "border-shape"],
            answer: 1,
            explanation: "The border-radius property rounds an element's corners."
        },

        // TOPIC 4: COLORS AND UNITS

        {
            topic: "Colors and Units",
            question: "Which CSS property changes the text color?",
            options: ["background-color", "font-color", "color", "text-style"],
            answer: 2,
            explanation: "The color property sets the foreground color of text."
        },
        {
            topic: "Colors and Units",
            question: "Which property sets the background color of an element?",
            options: ["color", "background-color", "text-color", "fill-text"],
            answer: 1,
            explanation: "The background-color property sets an element's background color."
        },
        {
            topic: "Colors and Units",
            question: "Which CSS unit is relative to the font size of the root element?",
            options: ["em", "rem", "px", "vh"],
            answer: 1,
            explanation: "The rem unit is relative to the root element's font size."
        },
        {
            topic: "Colors and Units",
            question: "Which unit is relative to the font size of the element?",
            options: ["em", "rem", "vw", "px"],
            answer: 0,
            explanation: "The em unit is relative to the computed font size of the element in common font-size contexts."
        },
        {
            topic: "Colors and Units",
            question: "What does 100vw represent?",
            options: ["100% of parent height", "100% of viewport width", "100 pixels", "100% of font size"],
            answer: 1,
            explanation: "The vw unit represents one percent of the viewport width."
        },
        {
            topic: "Colors and Units",
            question: "What does the hexadecimal color #000000 represent?",
            options: ["White", "Red", "Black", "Blue"],
            answer: 2,
            explanation: "In hexadecimal RGB notation, #000000 represents zero red, green and blue intensity: black."
        },

        // TOPIC 5: CSS POSITIONING AND DISPLAY

        {
            topic: "Positioning and Display",
            question: "Which position value places an element according to the normal document flow?",
            options: ["absolute", "fixed", "static", "sticky"],
            answer: 2,
            explanation: "Static is the default positioning mode and follows normal document flow."
        },
        {
            topic: "Positioning and Display",
            question: "Which position value positions an element relative to its nearest positioned ancestor?",
            options: ["static", "absolute", "fixed", "relative"],
            answer: 1,
            explanation: "Absolute positioning uses the nearest positioned ancestor as its containing block."
        },
        {
            topic: "Positioning and Display",
            question: "Which position value keeps an element fixed relative to the viewport?",
            options: ["relative", "static", "fixed", "sticky"],
            answer: 2,
            explanation: "Fixed positioning normally anchors an element to the viewport."
        },
        {
            topic: "Positioning and Display",
            question: "Which property controls the stacking order of positioned elements?",
            options: ["stack-order", "z-index", "layer", "position-index"],
            answer: 1,
            explanation: "The z-index property controls stacking order within applicable stacking contexts."
        },
        {
            topic: "Positioning and Display",
            question: "Which display value makes an element a block-level flex container?",
            options: ["display: block", "display: flex", "display: inline", "display: none"],
            answer: 1,
            explanation: "display: flex creates a block-level flex container."
        },
        {
            topic: "Positioning and Display",
            question: "Which display value removes an element from the layout?",
            options: ["visibility: hidden", "display: none", "display: block", "opacity: 0"],
            answer: 1,
            explanation: "display: none removes the element and its layout box from the document."
        },

        // TOPIC 6: FLEXBOX

        {
            topic: "Flexbox",
            question: "Which CSS layout system is designed for one-dimensional layouts?",
            options: ["CSS Grid", "Flexbox", "Float layout", "Table layout"],
            answer: 1,
            explanation: "Flexbox is designed primarily for arranging items along one dimension: a row or column."
        },
        {
            topic: "Flexbox",
            question: "Which property defines the main axis direction in a flex container?",
            options: ["justify-content", "align-items", "flex-direction", "flex-wrap"],
            answer: 2,
            explanation: "The flex-direction property determines the direction of the main axis."
        },
        {
            topic: "Flexbox",
            question: "Which property aligns flex items along the main axis?",
            options: ["align-items", "justify-content", "align-content", "order"],
            answer: 1,
            explanation: "justify-content distributes flex items along the main axis."
        },
        {
            topic: "Flexbox",
            question: "Which property aligns flex items along the cross axis?",
            options: ["justify-content", "flex-grow", "align-items", "flex-basis"],
            answer: 2,
            explanation: "align-items controls alignment along the cross axis."
        },
        {
            topic: "Flexbox",
            question: "Which property allows flex items to move onto multiple lines?",
            options: ["flex-direction", "flex-wrap", "flex-grow", "align-self"],
            answer: 1,
            explanation: "The flex-wrap property controls whether flex items wrap onto additional lines."
        },
        {
            topic: "Flexbox",
            question: "Which property defines the initial main size of a flex item?",
            options: ["flex-basis", "flex-order", "flex-wrap", "flex-align"],
            answer: 0,
            explanation: "The flex-basis property sets the initial main size of a flex item."
        },

        // TOPIC 7: CSS GRID

        {
            topic: "CSS Grid",
            question: "Which CSS layout system is designed for two-dimensional layouts?",
            options: ["Flexbox", "CSS Grid", "Float", "Inline layout"],
            answer: 1,
            explanation: "CSS Grid supports layouts across both rows and columns."
        },
        {
            topic: "CSS Grid",
            question: "Which property defines the columns of a grid container?",
            options: ["grid-column", "grid-template-columns", "grid-row", "grid-gap"],
            answer: 1,
            explanation: "grid-template-columns defines the grid's column tracks."
        },
        {
            topic: "CSS Grid",
            question: "Which property defines the rows of a grid container?",
            options: ["grid-template-rows", "grid-row-gap", "grid-column", "grid-area"],
            answer: 0,
            explanation: "grid-template-rows defines the grid's row tracks."
        },
        {
            topic: "CSS Grid",
            question: "Which CSS function is commonly used to distribute available space in Grid tracks?",
            options: ["space()", "fr()", "minmax()", "The fr unit"],
            answer: 3,
            explanation: "The fr unit represents a fraction of the available space in a grid container."
        },
        {
            topic: "CSS Grid",
            question: "Which property creates spacing between grid rows and columns?",
            options: ["padding", "gap", "margin", "spacing"],
            answer: 1,
            explanation: "The gap property sets spacing between grid rows and columns."
        },

        // TOPIC 8: RESPONSIVE DESIGN AND EFFECTS

        {
            topic: "Responsive Design",
            question: "Which CSS feature applies styles based on conditions such as viewport width?",
            options: ["Media queries", "Keyframes", "Pseudo-elements", "CSS variables"],
            answer: 0,
            explanation: "Media queries apply CSS rules based on media features such as viewport dimensions."
        },
        {
            topic: "Responsive Design",
            question: "Which CSS property controls whether content overflows an element's box?",
            options: ["display", "overflow", "visibility", "position"],
            answer: 1,
            explanation: "The overflow property controls content that exceeds an element's box."
        },
        {
            topic: "Responsive Design",
            question: "Which property sets the maximum width of an element?",
            options: ["width-limit", "max-width", "width-max", "min-width"],
            answer: 1,
            explanation: "The max-width property sets an upper limit on an element's width."
        },
        {
            topic: "Responsive Design",
            question: "Which CSS feature is used to define animation steps?",
            options: ["@media", "@import", "@keyframes", "@supports"],
            answer: 2,
            explanation: "The @keyframes rule defines the stages of a CSS animation."
        },
        {
            topic: "Responsive Design",
            question: "Which property controls the duration of a CSS transition?",
            options: ["transition-delay", "transition-duration", "animation-duration", "transform-time"],
            answer: 1,
            explanation: "The transition-duration property specifies how long a transition takes."
        },
        {
            topic: "Responsive Design",
            question: "Which property changes the visual transparency of an element?",
            options: ["visibility", "opacity", "transparent", "filter-color"],
            answer: 1,
            explanation: "The opacity property controls an element's transparency."
        }

    ],

    javascript: [

        // TOPIC 1: JAVASCRIPT FUNDAMENTALS

        {
            topic: "JavaScript Fundamentals",
            question: "What is JavaScript primarily used for in web development?",
            options: ["Structuring web pages", "Adding interactivity and dynamic behaviour", "Styling web pages", "Managing SQL databases"],
            answer: 1,
            explanation: "JavaScript adds interactivity and dynamic functionality to web pages."
        },
        {
            topic: "JavaScript Fundamentals",
            question: "Which HTML element is used to include JavaScript code?",
            options: ["<javascript>", "<script>", "<js>", "<code>"],
            answer: 1,
            explanation: "The script element is used to include or reference JavaScript."
        },
        {
            topic: "JavaScript Fundamentals",
            question: "Which keyword declares a block-scoped variable that can be reassigned?",
            options: ["const", "let", "static", "define"],
            answer: 1,
            explanation: "let declares a block-scoped variable that can be reassigned."
        },
        {
            topic: "JavaScript Fundamentals",
            question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
            options: ["var", "let", "const", "static"],
            answer: 2,
            explanation: "const prevents reassignment of the declared binding."
        },
        {
            topic: "JavaScript Fundamentals",
            question: "Which keyword was traditionally used to declare function-scoped variables?",
            options: ["let", "const", "var", "static"],
            answer: 2,
            explanation: "var declares function-scoped or globally scoped variables, depending on where it is used."
        },
        {
            topic: "JavaScript Fundamentals",
            question: "Which method displays a message in the browser's developer console?",
            options: ["console.log()", "document.write()", "alert.log()", "print.console()"],
            answer: 0,
            explanation: "console.log() writes information to the browser console."
        },

        // TOPIC 2: DATA TYPES AND OPERATORS

        {
            topic: "Data Types and Operators",
            question: "Which of the following is a JavaScript primitive data type?",
            options: ["Array", "Object", "Boolean", "Function"],
            answer: 2,
            explanation: "Boolean is a primitive data type representing true or false."
        },
        {
            topic: "Data Types and Operators",
            question: "Which operator checks equality without performing type conversion?",
            options: ["==", "=", "===", "!="],
            answer: 2,
            explanation: "The strict equality operator compares values without type coercion."
        },
        {
            topic: "Data Types and Operators",
            question: "What is the result of typeof 42?",
            options: ["integer", "number", "float", "numeric"],
            answer: 1,
            explanation: "JavaScript uses the number type for ordinary numeric values."
        },
        {
            topic: "Data Types and Operators",
            question: "Which operator represents logical AND?",
            options: ["||", "!", "&&", "&"],
            answer: 2,
            explanation: "The && operator performs logical AND."
        },
        {
            topic: "Data Types and Operators",
            question: "Which operator represents logical OR?",
            options: ["&&", "||", "!", "==="],
            answer: 1,
            explanation: "The || operator performs logical OR."
        },
        {
            topic: "Data Types and Operators",
            question: "What does the modulo operator (%) return?",
            options: ["Quotient", "Remainder", "Product", "Square root"],
            answer: 1,
            explanation: "The modulo operator returns the remainder after division."
        },
        {
            topic: "Data Types and Operators",
            question: "Which value represents the absence of an assigned value?",
            options: ["undefined", "true", "zero", "NaN"],
            answer: 0,
            explanation: "undefined commonly indicates that a variable has been declared but not assigned a value."
        },

        // TOPIC 3: CONDITIONALS AND LOOPS

        {
            topic: "Conditionals and Loops",
            question: "Which statement executes code based on a condition?",
            options: ["if", "return", "break", "import"],
            answer: 0,
            explanation: "The if statement executes a block when its condition evaluates to true."
        },
        {
            topic: "Conditionals and Loops",
            question: "Which statement provides an alternative branch when an if condition is false?",
            options: ["switch", "else", "continue", "case"],
            answer: 1,
            explanation: "The else block executes when the associated if condition is false."
        },
        {
            topic: "Conditionals and Loops",
            question: "Which loop is commonly used when the number of iterations is known?",
            options: ["for", "while", "do...while", "if"],
            answer: 0,
            explanation: "A for loop is commonly used when initialization, condition and update can be specified together."
        },
        {
            topic: "Conditionals and Loops",
            question: "Which loop executes its body at least once?",
            options: ["for", "while", "do...while", "for...of"],
            answer: 2,
            explanation: "A do...while loop checks its condition after executing the loop body."
        },
        {
            topic: "Conditionals and Loops",
            question: "Which keyword exits a loop immediately?",
            options: ["continue", "break", "skip", "stop"],
            answer: 1,
            explanation: "The break statement terminates the current loop."
        },
        {
            topic: "Conditionals and Loops",
            question: "Which keyword skips the current loop iteration?",
            options: ["break", "return", "continue", "exit"],
            answer: 2,
            explanation: "The continue statement moves to the next loop iteration."
        },

        // TOPIC 4: FUNCTIONS

        {
            topic: "Functions",
            question: "Which keyword is used to declare a traditional JavaScript function?",
            options: ["method", "function", "define", "func"],
            answer: 1,
            explanation: "The function keyword declares a function."
        },
        {
            topic: "Functions",
            question: "What is a parameter in a function?",
            options: ["A value returned by a function", "A variable listed in a function definition", "The function name", "A loop condition"],
            answer: 1,
            explanation: "A parameter is a named variable in a function definition."
        },
        {
            topic: "Functions",
            question: "What is an argument in a function call?",
            options: ["A value passed to a function", "A function declaration", "A return statement", "A variable scope"],
            answer: 0,
            explanation: "An argument is a value supplied when a function is called."
        },
        {
            topic: "Functions",
            question: "Which statement sends a value back from a function?",
            options: ["send", "break", "return", "continue"],
            answer: 2,
            explanation: "The return statement specifies the value returned by a function."
        },
        {
            topic: "Functions",
            question: "Which syntax is used for an arrow function?",
            options: ["function => {}", "() => {}", "function -> {}", "() -> {}"],
            answer: 1,
            explanation: "Arrow functions use the => syntax."
        },
        {
            topic: "Functions",
            question: "What is a function that is passed to another function as an argument called?",
            options: ["Callback function", "Constructor function", "Global function", "Loop function"],
            answer: 0,
            explanation: "A callback is a function passed to another function to be invoked later."
        },

        // TOPIC 5: ARRAYS

        {
            topic: "Arrays",
            question: "Which brackets are used to create an array?",
            options: ["{}", "()", "[]", "<>"],
            answer: 2,
            explanation: "Array literals are created using square brackets."
        },
        {
            topic: "Arrays",
            question: "What is the index of the first element in a JavaScript array?",
            options: ["1", "-1", "0", "2"],
            answer: 2,
            explanation: "JavaScript arrays use zero-based indexing."
        },
        {
            topic: "Arrays",
            question: "Which property returns the number of elements in an array?",
            options: ["size", "count", "length", "total"],
            answer: 2,
            explanation: "The length property gives the number of elements in an array."
        },
        {
            topic: "Arrays",
            question: "Which method adds an element to the end of an array?",
            options: ["pop()", "push()", "shift()", "unshift()"],
            answer: 1,
            explanation: "push() adds one or more elements to the end of an array."
        },
        {
            topic: "Arrays",
            question: "Which method removes the last element from an array?",
            options: ["push()", "shift()", "pop()", "slice()"],
            answer: 2,
            explanation: "pop() removes and returns the last array element."
        },
        {
            topic: "Arrays",
            question: "Which method creates a new array containing elements that pass a test?",
            options: ["map()", "filter()", "forEach()", "push()"],
            answer: 1,
            explanation: "filter() returns a new array containing elements that satisfy the callback condition."
        },
        {
            topic: "Arrays",
            question: "Which method creates a new array by transforming each element?",
            options: ["map()", "pop()", "shift()", "includes()"],
            answer: 0,
            explanation: "map() creates a new array from the results of calling a function on each element."
        },

        // TOPIC 6: OBJECTS AND STRINGS

        {
            topic: "Objects and Strings",
            question: "Which syntax creates a JavaScript object literal?",
            options: ["[]", "{}", "()", "<>"],
            answer: 1,
            explanation: "Object literals use curly braces containing property-value pairs."
        },
        {
            topic: "Objects and Strings",
            question: "How can you access the name property of an object named user?",
            options: ["user->name", "user.name", "user:name", "user/name"],
            answer: 1,
            explanation: "Dot notation accesses an object's property."
        },
        {
            topic: "Objects and Strings",
            question: "Which operator can be used to access a property using a variable key?",
            options: ["Dot operator only", "Bracket notation", "Modulus operator", "Spread operator"],
            answer: 1,
            explanation: "Bracket notation allows a property key to be evaluated dynamically."
        },
        {
            topic: "Objects and Strings",
            question: "Which property returns the number of characters in a string?",
            options: ["count", "size", "length", "characters"],
            answer: 2,
            explanation: "The length property returns the number of UTF-16 code units in a string."
        },
        {
            topic: "Objects and Strings",
            question: "Which method converts a string to uppercase?",
            options: ["upper()", "toUpperCase()", "uppercase()", "makeUpper()"],
            answer: 1,
            explanation: "toUpperCase() returns a new string with uppercase letters."
        },
        {
            topic: "Objects and Strings",
            question: "Which method checks whether a string contains a specified substring?",
            options: ["contains()", "includes()", "hasText()", "find()"],
            answer: 1,
            explanation: "includes() checks whether a string contains a specified substring."
        },

        // TOPIC 7: DOM AND EVENTS

        {
            topic: "DOM and Events",
            question: "What does DOM stand for?",
            options: ["Data Object Model", "Document Object Model", "Digital Output Method", "Document Oriented Method"],
            answer: 1,
            explanation: "DOM stands for Document Object Model."
        },
        {
            topic: "DOM and Events",
            question: "Which method selects an element using its ID?",
            options: ["getElementById()", "getElementsByClassName()", "queryAll()", "selectById()"],
            answer: 0,
            explanation: "document.getElementById() returns the element with the specified ID."
        },
        {
            topic: "DOM and Events",
            question: "Which method selects the first element matching a CSS selector?",
            options: ["getElementById()", "querySelector()", "querySelectorAll()", "getElementsByTagName()"],
            answer: 1,
            explanation: "querySelector() returns the first matching element."
        },
        {
            topic: "DOM and Events",
            question: "Which method attaches an event listener to an element?",
            options: ["addEventListener()", "attachStyle()", "addHandler()", "listenEvent()"],
            answer: 0,
            explanation: "addEventListener() registers a function to respond to an event."
        },
        {
            topic: "DOM and Events",
            question: "Which event occurs when a user clicks an element?",
            options: ["change", "mouseover", "click", "submit"],
            answer: 2,
            explanation: "The click event occurs when an element is activated by a pointer click or an equivalent action."
        },
        {
            topic: "DOM and Events",
            question: "Which property can change the text content of an HTML element?",
            options: ["textContent", "styleColor", "innerStyle", "elementText"],
            answer: 0,
            explanation: "The textContent property gets or sets the text content of an element."
        },

        // TOPIC 8: MODERN JAVASCRIPT (ES6+)

        {
            topic: "Modern JavaScript ES6+",
            question: "Which syntax inserts a variable into a template literal?",
            options: ["${variable}", "#variable", "&variable", "@variable"],
            answer: 0,
            explanation: "Template literals use ${expression} for interpolation."
        },
        {
            topic: "Modern JavaScript ES6+",
            question: "Which operator expands an iterable or object properties in suitable contexts?",
            options: ["Rest operator", "Spread operator", "Type operator", "Comparison operator"],
            answer: 1,
            explanation: "The spread syntax expands iterable values or object properties."
        },
        {
            topic: "Modern JavaScript ES6+",
            question: "Which keyword is used to create a class in JavaScript?",
            options: ["object", "prototype", "class", "constructor"],
            answer: 2,
            explanation: "The class keyword defines a JavaScript class."
        },
        {
            topic: "Modern JavaScript ES6+",
            question: "Which method converts a JSON string into a JavaScript value?",
            options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.read()"],
            answer: 1,
            explanation: "JSON.parse() parses a JSON string and creates the corresponding JavaScript value."
        },
        {
            topic: "Modern JavaScript ES6+",
            question: "Which method converts a JavaScript value into a JSON string?",
            options: ["JSON.parse()", "JSON.stringify()", "JSON.encode()", "JSON.toObject()"],
            answer: 1,
            explanation: "JSON.stringify() serializes a JavaScript value into a JSON string."
        },
        {
            topic: "Modern JavaScript ES6+",
            question: "Which object is commonly used to handle asynchronous operations with .then() and .catch()?",
            options: ["Array", "Promise", "Date", "Map"],
            answer: 1,
            explanation: "A Promise represents the eventual completion or failure of an asynchronous operation."
        }
    ],

    computer: [

        // TOPIC 1: COMPUTER FUNDAMENTALS

        {
            topic: "Computer Fundamentals",
            question: "What is a computer?",
            options: ["An electronic device that processes data", "A mechanical calculator only", "A communication cable", "An output device"],
            answer: 0,
            explanation: "A computer accepts data, processes it according to instructions and produces information."
        },
        {
            topic: "Computer Fundamentals",
            question: "What are the basic functions of a computer?",
            options: ["Input, Processing, Output and Storage", "Typing, Printing and Drawing", "Scanning and Printing only", "Reading and Writing only"],
            answer: 0,
            explanation: "The basic functions are input, processing, output and storage."
        },
        {
            topic: "Computer Fundamentals",
            question: "What is the full form of CPU?",
            options: ["Central Processing Unit", "Computer Processing Utility", "Central Program Unit", "Control Processing User"],
            answer: 0,
            explanation: "CPU stands for Central Processing Unit."
        },
        {
            topic: "Computer Fundamentals",
            question: "Which component is commonly called the brain of a computer?",
            options: ["RAM", "CPU", "Monitor", "Keyboard"],
            answer: 1,
            explanation: "The CPU executes instructions and controls processing operations."
        },
        {
            topic: "Computer Fundamentals",
            question: "What is the full form of ALU?",
            options: ["Advanced Logic Unit", "Arithmetic Logic Unit", "Automatic Language Unit", "Application Logic Utility"],
            answer: 1,
            explanation: "ALU performs arithmetic and logical operations."
        },
        {
            topic: "Computer Fundamentals",
            question: "Which unit controls and coordinates computer operations?",
            options: ["Control Unit", "ALU", "Hard Disk", "Monitor"],
            answer: 0,
            explanation: "The Control Unit directs and coordinates the execution of instructions."
        },

        // TOPIC 2: COMPUTER HARDWARE

        {
            topic: "Computer Hardware",
            question: "Which of the following is an input device?",
            options: ["Monitor", "Printer", "Keyboard", "Speaker"],
            answer: 2,
            explanation: "A keyboard is used to enter data and instructions into a computer."
        },
        {
            topic: "Computer Hardware",
            question: "Which of the following is an output device?",
            options: ["Mouse", "Scanner", "Monitor", "Microphone"],
            answer: 2,
            explanation: "A monitor displays processed information as visual output."
        },
        {
            topic: "Computer Hardware",
            question: "Which device is used to convert printed documents into digital images?",
            options: ["Printer", "Scanner", "Speaker", "Projector"],
            answer: 1,
            explanation: "A scanner captures printed documents and converts them into digital form."
        },
        {
            topic: "Computer Hardware",
            question: "Which component performs arithmetic and logical operations?",
            options: ["RAM", "ALU", "ROM", "Power Supply"],
            answer: 1,
            explanation: "The Arithmetic Logic Unit performs calculations and logical comparisons."
        },
        {
            topic: "Computer Hardware",
            question: "What is the main function of a motherboard?",
            options: ["Display images", "Connect and allow communication between components", "Store files permanently", "Print documents"],
            answer: 1,
            explanation: "The motherboard provides the main circuit board connecting computer components."
        },
        {
            topic: "Computer Hardware",
            question: "Which component supplies electrical power to computer components?",
            options: ["GPU", "PSU", "RAM", "SSD"],
            answer: 1,
            explanation: "The Power Supply Unit converts electrical power into suitable outputs for computer components."
        },

        // TOPIC 3: MEMORY AND STORAGE

        {
            topic: "Memory and Storage",
            question: "Which memory is generally volatile?",
            options: ["ROM", "RAM", "SSD", "DVD"],
            answer: 1,
            explanation: "RAM normally loses its stored contents when power is switched off."
        },
        {
            topic: "Memory and Storage",
            question: "Which memory retains its contents without power?",
            options: ["RAM", "Cache", "ROM", "Registers"],
            answer: 2,
            explanation: "ROM is non-volatile memory and retains stored data without power."
        },
        {
            topic: "Memory and Storage",
            question: "Which storage device generally uses flash memory?",
            options: ["SSD", "Floppy Disk", "Magnetic Tape", "CD-ROM"],
            answer: 0,
            explanation: "Solid State Drives use flash memory to store data."
        },
        {
            topic: "Memory and Storage",
            question: "Which memory is typically faster and smaller than RAM?",
            options: ["Hard Disk", "Cache Memory", "DVD", "USB Drive"],
            answer: 1,
            explanation: "Cache memory provides fast access to frequently needed data and instructions."
        },
        {
            topic: "Memory and Storage",
            question: "What is the smallest unit of digital data?",
            options: ["Byte", "Bit", "Kilobyte", "Megabyte"],
            answer: 1,
            explanation: "A bit is the smallest basic unit of digital information."
        },
        {
            topic: "Memory and Storage",
            question: "How many bits are there in one byte?",
            options: ["4", "8", "16", "32"],
            answer: 1,
            explanation: "One byte consists of eight bits."
        },
        {
            topic: "Memory and Storage",
            question: "Which storage unit is larger?",
            options: ["Kilobyte", "Megabyte", "Gigabyte", "Byte"],
            answer: 2,
            explanation: "A gigabyte is larger than a megabyte, kilobyte and byte."
        },

        // TOPIC 4: OPERATING SYSTEMS

        {
            topic: "Operating Systems",
            question: "What is an operating system?",
            options: ["A hardware component", "System software that manages computer resources", "A web browser", "A programming language"],
            answer: 1,
            explanation: "An operating system manages hardware, software resources and provides services to applications."
        },
        {
            topic: "Operating Systems",
            question: "Which of the following is an operating system?",
            options: ["Microsoft Windows", "Google Chrome", "Microsoft Word", "Adobe Photoshop"],
            answer: 0,
            explanation: "Microsoft Windows is an operating system."
        },
        {
            topic: "Operating Systems",
            question: "Which operating system is open-source?",
            options: ["Linux", "Microsoft Windows", "iOS", "MS-DOS"],
            answer: 0,
            explanation: "Linux is an open-source operating system family."
        },
        {
            topic: "Operating Systems",
            question: "What is the main function of a device driver?",
            options: ["Create presentations", "Allow the operating system to communicate with hardware", "Browse websites", "Compress images"],
            answer: 1,
            explanation: "A device driver enables the operating system to interact with a hardware device."
        },
        {
            topic: "Operating Systems",
            question: "What is multitasking in an operating system?",
            options: ["Running or managing multiple tasks concurrently", "Using only one application", "Deleting multiple files", "Increasing screen brightness"],
            answer: 0,
            explanation: "Multitasking allows an operating system to manage multiple tasks during overlapping periods."
        },
        {
            topic: "Operating Systems",
            question: "What is booting?",
            options: ["Deleting temporary files", "Starting a computer and loading its operating system", "Installing a printer", "Formatting a document"],
            answer: 1,
            explanation: "Booting is the process of starting a computer and loading the operating system."
        },

        // TOPIC 5: COMPUTER NETWORKING

        {
            topic: "Computer Networking",
            question: "What is a computer network?",
            options: ["A collection of connected devices that communicate", "A single computer", "A type of printer", "A storage folder"],
            answer: 0,
            explanation: "A computer network connects devices so they can communicate and share resources."
        },
        {
            topic: "Computer Networking",
            question: "What does LAN stand for?",
            options: ["Large Area Network", "Local Area Network", "Long Access Network", "Linked Application Network"],
            answer: 1,
            explanation: "LAN stands for Local Area Network."
        },
        {
            topic: "Computer Networking",
            question: "Which network generally covers a large geographical area?",
            options: ["PAN", "LAN", "WAN", "CAN"],
            answer: 2,
            explanation: "A Wide Area Network connects devices or networks across large geographical distances."
        },
        {
            topic: "Computer Networking",
            question: "What is an IP address used for?",
            options: ["Identifying a device or network interface on an IP network", "Increasing processor speed", "Storing passwords", "Editing documents"],
            answer: 0,
            explanation: "An IP address identifies a network interface for communication using Internet Protocol."
        },
        {
            topic: "Computer Networking",
            question: "Which device forwards data between different networks?",
            options: ["Keyboard", "Router", "Monitor", "Scanner"],
            answer: 1,
            explanation: "A router forwards packets between networks."
        },
        {
            topic: "Computer Networking",
            question: "What does Wi-Fi commonly provide?",
            options: ["Wireless network connectivity", "Wired printing only", "Offline storage", "Processor cooling"],
            answer: 0,
            explanation: "Wi-Fi provides wireless networking based on IEEE 802.11 standards."
        },
        {
            topic: "Computer Networking",
            question: "Which protocol is commonly used to transfer web pages?",
            options: ["HTTP", "FTP only", "SMTP", "Bluetooth"],
            answer: 0,
            explanation: "HTTP is an application-layer protocol used for transferring web resources."
        },

        // TOPIC 6: INTERNET AND WEB

        {
            topic: "Internet and Web",
            question: "What is the Internet?",
            options: ["A worldwide network of interconnected networks", "A single website", "A computer operating system", "A local text editor"],
            answer: 0,
            explanation: "The Internet is a global system of interconnected computer networks."
        },
        {
            topic: "Internet and Web",
            question: "What is a web browser?",
            options: ["A tool for accessing and viewing web content", "A computer processor", "A file storage device", "An operating system kernel"],
            answer: 0,
            explanation: "A web browser retrieves and displays web pages and other web content."
        },
        {
            topic: "Internet and Web",
            question: "Which of the following is a web browser?",
            options: ["Google Chrome", "Microsoft Excel", "Windows Defender", "Notepad"],
            answer: 0,
            explanation: "Google Chrome is a web browser."
        },
        {
            topic: "Internet and Web",
            question: "What does URL stand for?",
            options: ["Uniform Resource Locator", "Universal Record Link", "Unified Reference Language", "User Resource Location"],
            answer: 0,
            explanation: "URL stands for Uniform Resource Locator."
        },
        {
            topic: "Internet and Web",
            question: "What is the main purpose of DNS?",
            options: ["Translate domain names into IP addresses", "Create computer graphics", "Store files", "Protect a keyboard"],
            answer: 0,
            explanation: "DNS resolves domain names to the records needed to locate network services, commonly IP addresses."
        },
        {
            topic: "Internet and Web",
            question: "Which protocol provides encrypted communication for websites?",
            options: ["HTTP", "HTTPS", "FTP", "SMTP"],
            answer: 1,
            explanation: "HTTPS uses TLS to protect communication between a browser and a website."
        },

        // TOPIC 7: CYBERSECURITY

        {
            topic: "Cybersecurity",
            question: "What is a computer virus?",
            options: ["A malicious program that can replicate by infecting files or programs", "A hardware component", "A type of monitor", "A network cable"],
            answer: 0,
            explanation: "A computer virus is malware that attaches to files or programs and can replicate when executed."
        },
        {
            topic: "Cybersecurity",
            question: "What is phishing?",
            options: ["A method of cooling a computer", "A fraudulent attempt to obtain sensitive information", "A data backup method", "A programming technique"],
            answer: 1,
            explanation: "Phishing uses deceptive messages or websites to trick people into revealing sensitive information."
        },
        {
            topic: "Cybersecurity",
            question: "What is the purpose of antivirus software?",
            options: ["Detecting and helping remove malicious software", "Increasing monitor size", "Creating spreadsheets", "Improving keyboard layout"],
            answer: 0,
            explanation: "Antivirus software helps detect, block and remove malware."
        },
        {
            topic: "Cybersecurity",
            question: "Which is an example of a strong password practice?",
            options: ["Using your name only", "Using the same password everywhere", "Using a long, unique password or passphrase", "Sharing passwords publicly"],
            answer: 2,
            explanation: "Long, unique passwords or passphrases reduce the risk of account compromise."
        },
        {
            topic: "Cybersecurity",
            question: "What does a firewall primarily do?",
            options: ["Monitor and control network traffic according to security rules", "Increase storage capacity", "Edit images", "Print documents"],
            answer: 0,
            explanation: "A firewall filters network traffic based on configured security policies."
        },

        // TOPIC 8: OFFICE AND FILE MANAGEMENT

        {
            topic: "Office and File Management",
            question: "Which application is commonly used to create spreadsheets?",
            options: ["Microsoft Excel", "Microsoft Paint", "Notepad", "VLC Media Player"],
            answer: 0,
            explanation: "Microsoft Excel is a spreadsheet application used for calculations and data analysis."
        },
        {
            topic: "Office and File Management",
            question: "Which application is commonly used to create presentations?",
            options: ["Microsoft Word", "Microsoft PowerPoint", "Calculator", "File Explorer"],
            answer: 1,
            explanation: "Microsoft PowerPoint is used to create and deliver slide presentations."
        },
        {
            topic: "Office and File Management",
            question: "Which keyboard shortcut is commonly used to copy selected content?",
            options: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"],
            answer: 1,
            explanation: "Ctrl + C is the common keyboard shortcut for copying selected content."
        },
        {
            topic: "Office and File Management",
            question: "Which keyboard shortcut is commonly used to undo an action?",
            options: ["Ctrl + P", "Ctrl + S", "Ctrl + Z", "Ctrl + A"],
            answer: 2,
            explanation: "Ctrl + Z commonly reverses the most recent action."
        },
        {
            topic: "Office and File Management",
            question: "What is the purpose of a file extension?",
            options: ["To indicate a file's format or type", "To increase file size", "To change monitor resolution", "To create a password"],
            answer: 0,
            explanation: "A file extension helps identify the file format, such as .pdf or .jpg."
        }
    ],

    engineering: [

        // TOPIC 1: ELECTRICAL FUNDAMENTALS

        {
            topic: "Electrical Fundamentals",
            question: "What is the SI unit of electric current?",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            answer: 1,
            explanation: "Electric current is measured in amperes (A)."
        },
        {
            topic: "Electrical Fundamentals",
            question: "Which instrument is used to measure voltage?",
            options: ["Ammeter", "Voltmeter", "Wattmeter", "Ohmmeter"],
            answer: 1,
            explanation: "A voltmeter measures the potential difference between two points."
        },
        {
            topic: "Electrical Fundamentals",
            question: "What is the SI unit of electrical resistance?",
            options: ["Henry", "Farad", "Ohm", "Tesla"],
            answer: 2,
            explanation: "Electrical resistance is measured in ohms (Ω)."
        },
        {
            topic: "Electrical Fundamentals",
            question: "Which law states that voltage equals current multiplied by resistance?",
            options: ["Faraday's Law", "Ohm's Law", "Kirchhoff's Current Law", "Lenz's Law"],
            answer: 1,
            explanation: "Ohm's Law is expressed as V = I × R."
        },
        {
            topic: "Electrical Fundamentals",
            question: "What is the SI unit of electrical power?",
            options: ["Joule", "Watt", "Coulomb", "Ampere"],
            answer: 1,
            explanation: "Electrical power is measured in watts (W)."
        },
        {
            topic: "Electrical Fundamentals",
            question: "Which component stores electrical energy in an electric field?",
            options: ["Resistor", "Inductor", "Capacitor", "Diode"],
            answer: 2,
            explanation: "A capacitor stores energy in the electric field between its conductive plates."
        },

        // TOPIC 2: ELECTRONICS AND SEMICONDUCTORS

        {
            topic: "Electronics and Semiconductors",
            question: "Which semiconductor material is commonly used in electronic devices?",
            options: ["Copper", "Silicon", "Aluminium", "Iron"],
            answer: 1,
            explanation: "Silicon is widely used in semiconductor devices and integrated circuits."
        },
        {
            topic: "Electronics and Semiconductors",
            question: "What is the main function of a diode?",
            options: ["Store electrical energy", "Allow current mainly in one direction", "Increase mechanical force", "Measure temperature"],
            answer: 1,
            explanation: "A conventional diode conducts mainly in forward bias and blocks current in reverse bias."
        },
        {
            topic: "Electronics and Semiconductors",
            question: "Which device is commonly used as an electronic switch and amplifier?",
            options: ["Transformer", "Transistor", "Fuse", "Capacitor"],
            answer: 1,
            explanation: "Transistors are widely used for switching and amplification."
        },
        {
            topic: "Electronics and Semiconductors",
            question: "What does LED stand for?",
            options: ["Light Emitting Diode", "Low Energy Device", "Light Electronic Display", "Linear Emitting Device"],
            answer: 0,
            explanation: "LED stands for Light Emitting Diode."
        },
        {
            topic: "Electronics and Semiconductors",
            question: "What is the main purpose of a rectifier?",
            options: ["Convert DC into AC", "Convert AC into DC", "Increase frequency", "Measure resistance"],
            answer: 1,
            explanation: "A rectifier converts alternating current into unidirectional output."
        },
        {
            topic: "Electronics and Semiconductors",
            question: "Which component is commonly used to amplify small electrical signals?",
            options: ["Fuse", "Transistor", "Switch", "Connector"],
            answer: 1,
            explanation: "A transistor can amplify an input signal when operated in its active region."
        },

        // TOPIC 3: ELECTRICAL MACHINES

        {
            topic: "Electrical Machines",
            question: "Which machine converts electrical energy into mechanical energy?",
            options: ["Generator", "Electric Motor", "Transformer", "Rectifier"],
            answer: 1,
            explanation: "An electric motor converts electrical energy into mechanical output."
        },
        {
            topic: "Electrical Machines",
            question: "Which machine converts mechanical energy into electrical energy?",
            options: ["Motor", "Generator", "Compressor", "Transformer"],
            answer: 1,
            explanation: "A generator converts mechanical energy into electrical energy."
        },
        {
            topic: "Electrical Machines",
            question: "What is the main function of a transformer?",
            options: ["Convert AC voltage levels", "Convert AC into DC", "Store electrical charge", "Convert electrical energy into heat only"],
            answer: 0,
            explanation: "A transformer transfers AC electrical energy between circuits and changes voltage or current levels."
        },
        {
            topic: "Electrical Machines",
            question: "Which motor is commonly used in industrial applications?",
            options: ["Three-phase induction motor", "Small toy motor only", "Stepper motor only", "Universal motor only"],
            answer: 0,
            explanation: "Three-phase induction motors are widely used in industrial drives."
        },
        {
            topic: "Electrical Machines",
            question: "What is the function of a starter in an induction motor?",
            options: ["Control or limit starting current and provide protection", "Increase motor weight", "Generate electricity", "Measure temperature only"],
            answer: 0,
            explanation: "Motor starters help control starting conditions and provide functions such as overload protection."
        },
        {
            topic: "Electrical Machines",
            question: "What is the unit of frequency?",
            options: ["Watt", "Hertz", "Volt", "Ohm"],
            answer: 1,
            explanation: "Frequency is measured in hertz (Hz), meaning cycles per second."
        },

        // TOPIC 4: SENSORS AND INSTRUMENTATION

        {
            topic: "Sensors and Instrumentation",
            question: "What is the primary function of a sensor?",
            options: ["Convert a physical quantity into a usable signal", "Store mechanical energy", "Increase supply voltage", "Generate software code"],
            answer: 0,
            explanation: "A sensor detects a physical quantity and produces a corresponding signal."
        },
        {
            topic: "Sensors and Instrumentation",
            question: "Which sensor is commonly used to measure temperature?",
            options: ["LVDT", "RTD", "Encoder", "Proximity sensor"],
            answer: 1,
            explanation: "An RTD measures temperature using the change in electrical resistance."
        },
        {
            topic: "Sensors and Instrumentation",
            question: "What does LVDT stand for?",
            options: ["Linear Variable Differential Transformer", "Low Voltage Digital Transducer", "Linear Voltage Detection Technology", "Load Variable Data Transformer"],
            answer: 0,
            explanation: "LVDT is an inductive transducer used to measure linear displacement."
        },
        {
            topic: "Sensors and Instrumentation",
            question: "Which sensor can detect nearby objects without physical contact?",
            options: ["Proximity sensor", "Pressure gauge", "Thermometer", "Ammeter"],
            answer: 0,
            explanation: "A proximity sensor detects the presence of nearby objects without direct contact."
        },
        {
            topic: "Sensors and Instrumentation",
            question: "Which device converts a physical measurement into an electrical signal?",
            options: ["Transducer", "Relay", "Fuse", "Circuit breaker"],
            answer: 0,
            explanation: "A transducer converts one form of energy or physical quantity into another, often an electrical signal."
        },
        {
            topic: "Sensors and Instrumentation",
            question: "Which instrument measures pressure?",
            options: ["Tachometer", "Pressure gauge", "Voltmeter", "Lux meter"],
            answer: 1,
            explanation: "A pressure gauge measures the pressure of a fluid or gas."
        },

        // TOPIC 5: MICROCONTROLLERS AND EMBEDDED SYSTEMS

        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is a microcontroller?",
            options: ["A complete small computer on a single chip", "A mechanical switch", "A power transmission device", "A type of battery"],
            answer: 0,
            explanation: "A microcontroller integrates a processor, memory and peripherals on a single chip."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "Which microcontroller board is popular for beginner electronics projects?",
            options: ["Arduino Uno", "Desktop motherboard", "Network router", "Graphics card"],
            answer: 0,
            explanation: "Arduino Uno is widely used for learning electronics and embedded prototyping."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is GPIO?",
            options: ["General Purpose Input/Output", "Global Program Interface Operation", "General Power Input Option", "Graphical Processing Input Output"],
            answer: 0,
            explanation: "GPIO pins can be configured for digital input or output."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is the main function of an ADC?",
            options: ["Convert digital signals into analog signals", "Convert analog signals into digital values", "Amplify mechanical force", "Store program instructions"],
            answer: 1,
            explanation: "An Analog-to-Digital Converter converts analog signals into digital representations."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is the function of a DAC?",
            options: ["Convert digital values into analog signals", "Convert AC into DC", "Measure resistance", "Control motor speed mechanically"],
            answer: 0,
            explanation: "A Digital-to-Analog Converter produces an analog output from digital data."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is an embedded system?",
            options: ["A computer system designed for a specific function", "A general-purpose desktop only", "A mechanical gearbox", "A type of network cable"],
            answer: 0,
            explanation: "An embedded system is designed to perform dedicated functions within a larger device or system."
        },

        // TOPIC 6: PLC AND INDUSTRIAL AUTOMATION

        {
            topic: "PLC and Industrial Automation",
            question: "What does PLC stand for?",
            options: ["Programmable Logic Controller", "Power Line Converter", "Process Level Computer", "Program Language Control"],
            answer: 0,
            explanation: "PLC stands for Programmable Logic Controller."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "Where are PLCs commonly used?",
            options: ["Industrial automation and machine control", "Only in mobile phones", "Only in television displays", "Only in audio systems"],
            answer: 0,
            explanation: "PLCs are used to automate industrial machines and processes."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "Which programming language is commonly associated with PLCs?",
            options: ["Ladder Diagram", "HTML", "CSS", "SQL"],
            answer: 0,
            explanation: "Ladder Diagram is one of the IEC 61131-3 PLC programming languages."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "What is the purpose of an HMI?",
            options: ["Provide an interface between an operator and a machine", "Generate electrical power", "Replace all sensors", "Store mechanical energy"],
            answer: 0,
            explanation: "A Human-Machine Interface allows operators to monitor and interact with machines or processes."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "What does SCADA stand for?",
            options: ["Supervisory Control and Data Acquisition", "System Control and Digital Automation", "Software Communication and Data Analysis", "Supervised Computer and Device Access"],
            answer: 0,
            explanation: "SCADA systems supervise industrial processes and acquire operational data."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "What is the function of a VFD?",
            options: ["Control AC motor speed by varying supply frequency", "Measure temperature", "Convert mechanical energy into light", "Store electrical charge"],
            answer: 0,
            explanation: "A Variable Frequency Drive controls AC motor speed by changing the output frequency and voltage as required."
        },

        // TOPIC 7: ROBOTICS AND CONTROL SYSTEMS

        {
            topic: "Robotics and Control Systems",
            question: "What is a robot?",
            options: ["A programmable machine capable of performing tasks", "A passive electrical wire", "A fixed resistor", "A type of transformer"],
            answer: 0,
            explanation: "A robot is a programmable machine that performs tasks automatically or semi-autonomously."
        },
        {
            topic: "Robotics and Control Systems",
            question: "What is an actuator?",
            options: ["A device that converts a control signal into physical action", "A device used only for data storage", "A type of display", "A programming language"],
            answer: 0,
            explanation: "An actuator produces physical movement or action based on an input signal."
        },
        {
            topic: "Robotics and Control Systems",
            question: "What is the purpose of feedback in a control system?",
            options: ["Compare output with the desired value", "Disconnect all sensors", "Increase noise", "Remove the controller"],
            answer: 0,
            explanation: "Feedback provides information about actual output so the system can respond to errors."
        },
        {
            topic: "Robotics and Control Systems",
            question: "What does PID stand for?",
            options: ["Proportional Integral Derivative", "Power Input Device", "Process Interface Design", "Position Indication Detector"],
            answer: 0,
            explanation: "PID is a controller combining proportional, integral and derivative actions."
        },
        {
            topic: "Robotics and Control Systems",
            question: "Which sensor is commonly used in obstacle-avoiding robots to measure distance?",
            options: ["Ultrasonic sensor", "Temperature sensor", "Humidity sensor", "Light-dependent resistor"],
            answer: 0,
            explanation: "An ultrasonic sensor estimates distance by measuring the time taken for an ultrasonic echo to return."
        },
        {
            topic: "Robotics and Control Systems",
            question: "What is a servo motor commonly used for?",
            options: ["Controlled angular or linear positioning", "Only electrical power generation", "Cooling a processor", "Storing digital files"],
            answer: 0,
            explanation: "Servo motors are used in closed-loop systems for controlled position, speed or torque."
        },

        // TOPIC 8: MECHANICAL AND MECHATRONICS BASICS

        {
            topic: "Mechanical and Mechatronics Basics",
            question: "What is the SI unit of torque?",
            options: ["Newton-metre", "Watt", "Pascal", "Hertz"],
            answer: 0,
            explanation: "Torque is expressed in newton-metres (N·m)."
        },
        {
            topic: "Mechanical and Mechatronics Basics",
            question: "Which component transmits rotary motion between shafts?",
            options: ["Gear", "Fuse", "Diode", "Capacitor"],
            answer: 0,
            explanation: "Gears transmit rotary motion and torque between shafts."
        },
        {
            topic: "Mechanical and Mechatronics Basics",
            question: "What is the function of a bearing?",
            options: ["Support rotating or moving parts and reduce friction", "Generate electrical voltage", "Measure current", "Store compressed air"],
            answer: 0,
            explanation: "Bearings support moving components and help reduce friction."
        },
        {
            topic: "Mechanical and Mechatronics Basics",
            question: "What is the main purpose of a flywheel?",
            options: ["Store rotational energy and reduce speed fluctuations", "Convert AC into DC", "Measure temperature", "Control network traffic"],
            answer: 0,
            explanation: "A flywheel stores rotational kinetic energy and helps smooth speed fluctuations."
        },
        {
            topic: "Mechanical and Mechatronics Basics",
            question: "What is mechatronics?",
            options: ["Integration of mechanical engineering, electronics, control and computing", "Only mechanical manufacturing", "Only electrical wiring", "Only software development"],
            answer: 0,
            explanation: "Mechatronics combines mechanical systems, electronics, control engineering and computing."
        },
        {
            topic: "Mechanical and Mechatronics Basics",
            question: "Which software is widely used for 3D mechanical CAD design?",
            options: ["SolidWorks", "Notepad", "PowerPoint", "Windows Media Player"],
            answer: 0,
            explanation: "SolidWorks is a CAD application used for 3D modelling and mechanical design."
        },
        {
            topic: "Electrical Fundamentals",
            question: "Which law is used to determine the induced EMF in a conductor due to a changing magnetic flux?",
            options: ["Ohm's Law", "Faraday's Law", "Kirchhoff's Current Law", "Coulomb's Law"],
            answer: 1,
            explanation: "Faraday's Law states that induced EMF is proportional to the rate of change of magnetic flux linkage."
        },
        {
            topic: "Electrical Machines",
            question: "What is the purpose of an alternator?",
            options: ["Convert AC into DC", "Convert mechanical energy into AC electrical energy", "Store electrical energy", "Control motor speed"],
            answer: 1,
            explanation: "An alternator converts mechanical energy into alternating electrical energy."
        }
        
    ],

    // CATEGORY 6: PYTHON PROGRAMMING
    // Python Fundamentals, Data Types, Functions, OOP and Libraries

    python: [
        // 1. Python Introduction & Fundamentals
        {
            topic: "Python Introduction",
            question: "Who developed the Python programming language?",
            options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
            answer: 2,
            explanation: "Guido van Rossum developed Python and released its first version in 1991."
        },
        {
            topic: "Python Introduction",
            question: "Which type of programming language is Python?",
            options: ["Only machine language", "High-level programming language", "Assembly language", "Markup language"],
            answer: 1,
            explanation: "Python is a high-level language designed to be readable and easy to use."
        },
        {
            topic: "Python Introduction",
            question: "Which symbol is used to write a single-line comment in Python?",
            options: ["//", "/*", "#", "--"],
            answer: 2,
            explanation: "The hash symbol (#) is used for single-line comments in Python."
        },
        {
            topic: "Python Introduction",
            question: "Which function displays output in Python?",
            options: ["show()", "display()", "print()", "output()"],
            answer: 2,
            explanation: "The print() function displays text and other values on the screen."
        },
        {
            topic: "Python Introduction",
            question: "What is the standard file extension of a Python source file?",
            options: [".java", ".py", ".html", ".cpp"],
            answer: 1,
            explanation: "Python source code files generally use the .py extension."
        },

        // 2. Variables & Data Types
        {
            topic: "Variables & Data Types",
            question: "Which of the following is a valid Python variable name?",
            options: ["2value", "my-value", "my_value", "class"],
            answer: 2,
            explanation: "A variable name can contain letters, digits and underscores but cannot start with a digit or use a reserved keyword."
        },
        {
            topic: "Variables & Data Types",
            question: "Which function is used to identify the data type of a variable?",
            options: ["typeof()", "type()", "datatype()", "check()"],
            answer: 1,
            explanation: "The type() function returns the data type of an object."
        },
        {
            topic: "Variables & Data Types",
            question: "Which of these is an immutable data type in Python?",
            options: ["List", "Dictionary", "Set", "Tuple"],
            answer: 3,
            explanation: "A tuple is immutable, meaning its elements cannot be changed after creation."
        },
        {
            topic: "Variables & Data Types",
            question: "What is the data type of the value 10.5?",
            options: ["int", "float", "str", "bool"],
            answer: 1,
            explanation: "Numbers containing a decimal point are generally represented by the float data type."
        },
        {
            topic: "Variables & Data Types",
            question: "Which value represents the absence of a value in Python?",
            options: ["None", "Empty", "NullValue", "Zero"],
            answer: 0,
            explanation: "None is Python's special object used to represent the absence of a value."
        },

        // 3. Operators & Expressions
        {
            topic: "Operators & Expressions",
            question: "Which operator is used for exponentiation in Python?",
            options: ["^", "**", "//", "%%"],
            answer: 1,
            explanation: "The ** operator performs exponentiation. For example, 2 ** 3 gives 8."
        },
        {
            topic: "Operators & Expressions",
            question: "What is the result of 10 // 3 in Python?",
            options: ["3.33", "3", "1", "4"],
            answer: 1,
            explanation: "The // operator performs floor division. The result of 10 // 3 is 3."
        },
        {
            topic: "Operators & Expressions",
            question: "Which operator checks whether two values are equal?",
            options: ["=", "==", "!=", ">="],
            answer: 1,
            explanation: "The == operator compares two values for equality."
        },
        {
            topic: "Operators & Expressions",
            question: "Which operator represents logical AND in Python?",
            options: ["&&", "&", "and", "AND"],
            answer: 2,
            explanation: "The keyword and performs a logical AND operation."
        },
        {
            topic: "Operators & Expressions",
            question: "What is the result of 7 % 3?",
            options: ["1", "2", "3", "0"],
            answer: 1,
            explanation: "The modulo operator (%) returns the remainder. Dividing 7 by 3 leaves a remainder of 1. Correction: 7 % 3 is 1."
        },

        // 4. Conditional Statements & Loops
        {
            topic: "Conditional Statements & Loops",
            question: "Which keyword is used to check a condition in Python?",
            options: ["when", "if", "check", "condition"],
            answer: 1,
            explanation: "The if statement executes a block of code when its condition is true."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which keyword is used to handle an alternative condition?",
            options: ["otherwise", "else", "default", "another"],
            answer: 1,
            explanation: "The else block executes when the preceding if condition is false."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which loop is commonly used to iterate over a sequence?",
            options: ["for", "switch", "repeat", "select"],
            answer: 0,
            explanation: "A for loop iterates over items in an iterable such as a list or string."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which statement immediately terminates a loop?",
            options: ["skip", "stop", "break", "continue"],
            answer: 2,
            explanation: "The break statement terminates the nearest enclosing loop."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "What does the continue statement do inside a loop?",
            options: ["Ends the program", "Skips the current iteration", "Deletes the loop", "Restarts the computer"],
            answer: 1,
            explanation: "The continue statement skips the remaining statements in the current iteration and proceeds to the next iteration."
        },

        // 5. Strings & Collections
        {
            topic: "Strings & Collections",
            question: "Which brackets are used to create a list in Python?",
            options: ["()", "{}", "[]", "<>"],
            answer: 2,
            explanation: "Lists are generally created using square brackets, such as [1, 2, 3]."
        },
        {
            topic: "Strings & Collections",
            question: "Which data structure stores key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "String"],
            answer: 2,
            explanation: "A dictionary stores information as key-value pairs."
        },
        {
            topic: "Strings & Collections",
            question: "Which method converts a string into lowercase?",
            options: ["lower()", "small()", "tolowercase()", "convert()"],
            answer: 0,
            explanation: "The lower() method returns a lowercase version of a string."
        },
        {
            topic: "Strings & Collections",
            question: "Which collection automatically removes duplicate elements?",
            options: ["List", "Tuple", "Set", "String"],
            answer: 2,
            explanation: "A set stores unique elements and does not retain duplicates."
        },
        {
            topic: "Strings & Collections",
            question: "What is the index of the first element in a Python list?",
            options: ["1", "-1", "0", "2"],
            answer: 2,
            explanation: "Python uses zero-based indexing, so the first element has index 0."
        },

        // 6. Functions & Modules
        {
            topic: "Functions & Modules",
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "define", "fun"],
            answer: 1,
            explanation: "The def keyword is used to define a function in Python."
        },
        {
            topic: "Functions & Modules",
            question: "Which keyword sends a value back from a function?",
            options: ["print", "break", "return", "send"],
            answer: 2,
            explanation: "The return statement sends a result back to the function caller."
        },
        {
            topic: "Functions & Modules",
            question: "What is a module in Python?",
            options: ["A Python file containing reusable code", "A type of loop", "A hardware device", "A conditional statement"],
            answer: 0,
            explanation: "A module is a Python file that can contain functions, classes and variables."
        },
        {
            topic: "Functions & Modules",
            question: "Which keyword is used to include a module?",
            options: ["include", "using", "import", "attach"],
            answer: 2,
            explanation: "The import keyword makes a module available for use in a Python program."
        },
        {
            topic: "Functions & Modules",
            question: "What is the purpose of a lambda function?",
            options: ["Create an anonymous function", "Create a loop", "Define a class", "Handle an exception"],
            answer: 0,
            explanation: "A lambda expression creates a small anonymous function in Python."
        },

        // 7. Object-Oriented Programming
        {
            topic: "Object-Oriented Programming",
            question: "Which keyword is used to define a class in Python?",
            options: ["object", "class", "struct", "create"],
            answer: 1,
            explanation: "The class keyword defines a class, which acts as a blueprint for objects."
        },
        {
            topic: "Object-Oriented Programming",
            question: "What is an object in Python?",
            options: ["An instance of a class", "A loop", "A comment", "A module name"],
            answer: 0,
            explanation: "An object is an instance created from a class."
        },
        {
            topic: "Object-Oriented Programming",
            question: "Which concept allows a class to acquire properties of another class?",
            options: ["Encapsulation", "Inheritance", "Iteration", "Compilation"],
            answer: 1,
            explanation: "Inheritance allows a class to reuse and extend features of another class."
        },
        {
            topic: "Object-Oriented Programming",
            question: "What does self represent in a typical instance method?",
            options: ["The current instance", "The parent module", "A global variable", "The class name only"],
            answer: 0,
            explanation: "self refers to the current instance of the class."
        },
        {
            topic: "Object-Oriented Programming",
            question: "Which method is commonly used to initialize an object?",
            options: ["start()", "main()", "__init__()", "__create__()"],
            answer: 2,
            explanation: "The __init__() method initializes an instance when it is created."
        },

        // 8. Exception Handling & File Handling
        {
            topic: "Exception & File Handling",
            question: "Which block is used to handle exceptions?",
            options: ["try-except", "if-else", "for-while", "def-return"],
            answer: 0,
            explanation: "The try-except structure catches and handles exceptions that occur during execution."
        },
        {
            topic: "Exception & File Handling",
            question: "Which keyword is used to raise an exception manually?",
            options: ["throw", "raise", "error", "except"],
            answer: 1,
            explanation: "The raise keyword explicitly raises an exception."
        },
        {
            topic: "Exception & File Handling",
            question: "Which function is used to open a file?",
            options: ["read()", "open()", "file()", "load()"],
            answer: 1,
            explanation: "The open() function opens a file and returns a file object."
        },
        {
            topic: "Exception & File Handling",
            question: "Which file mode is used to append data?",
            options: ["r", "w", "a", "x"],
            answer: 2,
            explanation: "The a mode opens a file for appending data at the end."
        },
        {
            topic: "Exception & File Handling",
            question: "Why is the with statement useful when working with files?",
            options: ["It automatically manages file closing", "It deletes the file", "It encrypts the file", "It changes the file extension"],
            answer: 0,
            explanation: "The with statement manages the file context and normally closes the file automatically."
        },

        // 9. Python Libraries & Data Analysis
        {
            topic: "Python Libraries & Data Analysis",
            question: "Which Python library is commonly used for numerical arrays?",
            options: ["NumPy", "Flask", "Django", "Tkinter"],
            answer: 0,
            explanation: "NumPy provides efficient numerical arrays and mathematical operations."
        },
        {
            topic: "Python Libraries & Data Analysis",
            question: "Which library is widely used for data manipulation and analysis?",
            options: ["Pandas", "Turtle", "Pygame", "Socket"],
            answer: 0,
            explanation: "Pandas provides data structures and tools for data manipulation and analysis."
        },
        {
            topic: "Python Libraries & Data Analysis",
            question: "Which library is commonly used to create graphs and plots?",
            options: ["Matplotlib", "Requests", "BeautifulSoup", "PyTest"],
            answer: 0,
            explanation: "Matplotlib is a popular Python library for data visualization."
        },
        {
            topic: "Python Libraries & Data Analysis",
            question: "Which Pandas data structure represents a two-dimensional labelled table?",
            options: ["Series", "DataFrame", "Array", "Tuple"],
            answer: 1,
            explanation: "A Pandas DataFrame represents tabular data with rows and columns."
        },
        {
            topic: "Python Libraries & Data Analysis",
            question: "Which library is commonly used for machine learning in Python?",
            options: ["Scikit-learn", "Tkinter", "OS", "Random"],
            answer: 0,
            explanation: "Scikit-learn provides tools for machine learning, preprocessing and model evaluation."
        },

        // 10. Python Applications & Programming Concepts
        {
            topic: "Python Applications",
            question: "Which Python framework is commonly used for web development?",
            options: ["Django", "NumPy", "Matplotlib", "OpenCV"],
            answer: 0,
            explanation: "Django is a Python web framework used to build web applications."
        },
        {
            topic: "Python Applications",
            question: "Which library is commonly used for image processing and computer vision?",
            options: ["OpenCV", "Pandas", "Flask", "Math"],
            answer: 0,
            explanation: "OpenCV provides tools for image processing and computer vision."
        },
        {
            topic: "Python Applications",
            question: "What is the purpose of a virtual environment in Python?",
            options: ["Isolate project dependencies", "Increase monitor brightness", "Replace the operating system", "Convert Python into HTML"],
            answer: 0,
            explanation: "A virtual environment keeps project dependencies isolated from other Python projects."
        },
        {
            topic: "Python Applications",
            question: "What does pip primarily manage?",
            options: ["Python packages", "Computer hardware", "Operating system updates", "HTML tags"],
            answer: 0,
            explanation: "pip is a package installer used to install and manage Python packages."
        },
        {
            topic: "Python Applications",
            question: "Which built-in function converts a value into an integer when possible?",
            options: ["str()", "float()", "int()", "bool()"],
            answer: 2,
            explanation: "The int() function converts a compatible value into an integer."
        }
    ],

    // CATEGORY 7: C PROGRAMMING
    // C Fundamentals, Arrays, Pointers, Functions and Memory Management

    c_programming: [

        // 1. Introduction to C Programming
        {
            topic: "Introduction to C",
            question: "Who developed the C programming language?",
            options: ["James Gosling", "Dennis Ritchie", "Guido van Rossum", "Bjarne Stroustrup"],
            answer: 1,
            explanation: "Dennis Ritchie developed the C programming language at Bell Laboratories."
        },
        {
            topic: "Introduction to C",
            question: "In which year was the C language developed?",
            options: ["1972", "1985", "1991", "1965"],
            answer: 0,
            explanation: "C was developed by Dennis Ritchie in 1972."
        },
        {
            topic: "Introduction to C",
            question: "Which function is the usual entry point of a C program?",
            options: ["start()", "main()", "run()", "execute()"],
            answer: 1,
            explanation: "The main() function is the entry point of a hosted C program."
        },
        {
            topic: "Introduction to C",
            question: "Which header file is required for using printf() and scanf()?",
            options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
            answer: 2,
            explanation: "stdio.h declares standard input and output functions such as printf() and scanf()."
        },
        {
            topic: "Introduction to C",
            question: "Which symbol is used to terminate most statements in C?",
            options: [":", ".", ";", ","],
            answer: 2,
            explanation: "A semicolon terminates most C statements."
        },

        // 2. Variables, Constants & Data Types
        {
            topic: "Variables & Data Types",
            question: "Which of the following is a valid C variable name?",
            options: ["2value", "my-value", "my_value", "float"],
            answer: 2,
            explanation: "my_value is valid because identifiers can contain letters and underscores and do not use reserved keywords."
        },
        {
            topic: "Variables & Data Types",
            question: "Which data type is used to store a single character in C?",
            options: ["int", "char", "float", "double"],
            answer: 1,
            explanation: "The char data type is used to store a character value."
        },
        {
            topic: "Variables & Data Types",
            question: "Which keyword is used to declare a constant variable in C?",
            options: ["fixed", "constant", "const", "static"],
            answer: 2,
            explanation: "The const qualifier indicates that an object should not be modified through that identifier."
        },
        {
            topic: "Variables & Data Types",
            question: "Which format specifier is commonly used with printf() to display an int?",
            options: ["%f", "%c", "%d", "%s"],
            answer: 2,
            explanation: "%d is commonly used to display an int value with printf()."
        },
        {
            topic: "Variables & Data Types",
            question: "Which data type is used to store a floating-point number in C?",
            options: ["int", "float", "char", "void"],
            answer: 1,
            explanation: "The float data type represents a floating-point number."
        },

        // 3. Operators & Expressions
        {
            topic: "Operators & Expressions",
            question: "Which operator is used for multiplication in C?",
            options: ["x", "*", "%", "#"],
            answer: 1,
            explanation: "The asterisk (*) is the multiplication operator in C."
        },
        {
            topic: "Operators & Expressions",
            question: "What is the result of 10 % 3 in C?",
            options: ["3", "1", "0", "3.33"],
            answer: 1,
            explanation: "The modulo operator returns the remainder. 10 divided by 3 leaves a remainder of 1."
        },
        {
            topic: "Operators & Expressions",
            question: "Which operator checks equality between two values?",
            options: ["=", "==", "!=", ">"],
            answer: 1,
            explanation: "The == operator checks whether two operands are equal."
        },
        {
            topic: "Operators & Expressions",
            question: "Which operator represents logical AND in C?",
            options: ["&&", "||", "!", "&"],
            answer: 0,
            explanation: "The && operator performs logical AND."
        },
        {
            topic: "Operators & Expressions",
            question: "What is the value of x after int x = 5; x++;?",
            options: ["4", "5", "6", "7"],
            answer: 2,
            explanation: "The increment operator increases x by one, making its value 6."
        },

        // 4. Conditional Statements & Loops
        {
            topic: "Conditional Statements & Loops",
            question: "Which statement is used for decision-making in C?",
            options: ["if", "repeat", "iterate", "define"],
            answer: 0,
            explanation: "The if statement executes a block when its condition evaluates to true."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which statement is used to select one option from multiple cases?",
            options: ["for", "switch", "while", "continue"],
            answer: 1,
            explanation: "The switch statement selects a matching case based on an expression."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which loop executes its body at least once?",
            options: ["for", "while", "do-while", "nested for"],
            answer: 2,
            explanation: "A do-while loop checks its condition after executing the loop body."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "Which statement immediately exits a loop?",
            options: ["continue", "break", "return only", "skip"],
            answer: 1,
            explanation: "The break statement terminates the nearest enclosing loop or switch."
        },
        {
            topic: "Conditional Statements & Loops",
            question: "What does the continue statement do inside a loop?",
            options: ["Terminates the program", "Skips to the next iteration", "Ends the function", "Restarts the operating system"],
            answer: 1,
            explanation: "The continue statement skips the remaining part of the current iteration."
        },

        // 5. Arrays & Strings
        {
            topic: "Arrays & Strings",
            question: "What is the index of the first element of a C array?",
            options: ["1", "0", "-1", "2"],
            answer: 1,
            explanation: "C arrays use zero-based indexing, so the first element has index 0."
        },
        {
            topic: "Arrays & Strings",
            question: "How many elements can int a[5] store?",
            options: ["4", "5", "6", "10"],
            answer: 1,
            explanation: "The declaration int a[5] creates an array with five elements."
        },
        {
            topic: "Arrays & Strings",
            question: "Which character marks the end of a C string?",
            options: ["\\n", "\\0", "\\t", "\\b"],
            answer: 1,
            explanation: "A C string ends with the null character, written as \\0."
        },
        {
            topic: "Arrays & Strings",
            question: "Which header file declares common string-handling functions?",
            options: ["stdio.h", "stdlib.h", "string.h", "ctype.h"],
            answer: 2,
            explanation: "string.h declares functions such as strlen(), strcpy() and strcmp()."
        },
        {
            topic: "Arrays & Strings",
            question: "Which function calculates the length of a C string?",
            options: ["sizeof()", "strlen()", "strcount()", "length()"],
            answer: 1,
            explanation: "strlen() returns the number of characters before the terminating null character."
        },

        // 6. Functions & Recursion
        {
            topic: "Functions & Recursion",
            question: "What is a function in C?",
            options: ["A reusable block of code", "A data type only", "A hardware component", "A comment"],
            answer: 0,
            explanation: "A function is a named block of code designed to perform a particular task."
        },
        {
            topic: "Functions & Recursion",
            question: "Which keyword indicates that a function does not return a value?",
            options: ["null", "empty", "void", "none"],
            answer: 2,
            explanation: "The void return type indicates that a function does not return a value."
        },
        {
            topic: "Functions & Recursion",
            question: "What is recursion in C?",
            options: ["A loop without a condition", "A function calling itself", "A variable declaration", "A type of pointer"],
            answer: 1,
            explanation: "Recursion occurs when a function calls itself, directly or indirectly."
        },
        {
            topic: "Functions & Recursion",
            question: "What is a function prototype?",
            options: ["A declaration describing a function's interface", "A function output", "A loop condition", "A memory address"],
            answer: 0,
            explanation: "A function prototype declares the function's name, return type and parameter types."
        },
        {
            topic: "Functions & Recursion",
            question: "Which statement sends a value back from a function?",
            options: ["break", "continue", "return", "goto"],
            answer: 2,
            explanation: "The return statement ends a function and can provide a value to its caller."
        },

        // 7. Pointers
        {
            topic: "Pointers",
            question: "What is a pointer in C?",
            options: ["A variable that stores a memory address", "A variable that stores only text", "A loop counter", "A header file"],
            answer: 0,
            explanation: "A pointer is a variable whose value is the address of an object or function."
        },
        {
            topic: "Pointers",
            question: "Which operator is used to obtain the address of a variable?",
            options: ["*", "&", "%", "#"],
            answer: 1,
            explanation: "The address-of operator (&) obtains the address of an object."
        },
        {
            topic: "Pointers",
            question: "Which operator is used to access the value pointed to by a pointer?",
            options: ["&", "*", "!", "%"],
            answer: 1,
            explanation: "The unary * operator dereferences a pointer to access the pointed-to object."
        },
        {
            topic: "Pointers",
            question: "What is a NULL pointer?",
            options: ["A pointer that points to no valid object", "A pointer to integer 10", "A pointer to a string only", "A pointer that cannot be declared"],
            answer: 0,
            explanation: "A null pointer is a special pointer value that does not point to an object or function."
        },
        {
            topic: "Pointers",
            question: "Which expression accesses the value stored at the address held by pointer p?",
            options: ["p", "&p", "*p", "p&"],
            answer: 2,
            explanation: "The expression *p dereferences pointer p."
        },

        // 8. Structures & Unions
        {
            topic: "Structures & Unions",
            question: "Which keyword is used to define a structure in C?",
            options: ["record", "struct", "class", "uniononly"],
            answer: 1,
            explanation: "The struct keyword defines a structure containing multiple members."
        },
        {
            topic: "Structures & Unions",
            question: "Which operator accesses a structure member using a structure variable?",
            options: [".", "->", "::", "&"],
            answer: 0,
            explanation: "The dot operator accesses a member through a structure variable."
        },
        {
            topic: "Structures & Unions",
            question: "Which operator accesses a structure member through a pointer?",
            options: [".", "->", "++", "%"],
            answer: 1,
            explanation: "The arrow operator (->) accesses a structure member through a pointer."
        },
        {
            topic: "Structures & Unions",
            question: "What is a key feature of a union in C?",
            options: ["All members have separate storage", "Members share the same storage area", "It cannot contain different data types", "It is always a pointer"],
            answer: 1,
            explanation: "Union members share the same memory area, so they are not stored independently."
        },
        {
            topic: "Structures & Unions",
            question: "Which keyword creates an alternative name for a data type?",
            options: ["typedef", "rename", "alias", "defineclass"],
            answer: 0,
            explanation: "typedef introduces an alternative name for an existing type."
        },

        // 9. Memory Management & File Handling
        {
            topic: "Memory & File Handling",
            question: "Which function dynamically allocates memory in C?",
            options: ["printf()", "malloc()", "strlen()", "fopen()"],
            answer: 1,
            explanation: "malloc() allocates a requested block of memory and returns a pointer to it."
        },
        {
            topic: "Memory & File Handling",
            question: "Which function releases dynamically allocated memory?",
            options: ["delete()", "remove()", "free()", "clear()"],
            answer: 2,
            explanation: "free() releases memory previously allocated by a compatible allocation function."
        },
        {
            topic: "Memory & File Handling",
            question: "Which header file declares malloc() and free()?",
            options: ["stdio.h", "stdlib.h", "string.h", "math.h"],
            answer: 1,
            explanation: "malloc() and free() are declared in stdlib.h."
        },
        {
            topic: "Memory & File Handling",
            question: "Which function opens a file in C?",
            options: ["openfile()", "fopen()", "fileopen()", "readfile()"],
            answer: 1,
            explanation: "fopen() opens a file and returns a FILE pointer when successful."
        },
        {
            topic: "Memory & File Handling",
            question: "Which function closes an opened file?",
            options: ["fclose()", "closefile()", "endfile()", "stop()"],
            answer: 0,
            explanation: "fclose() closes a file stream and releases associated resources."
        },

        // 10. Preprocessor & Advanced C Concepts
        {
            topic: "Advanced C Concepts",
            question: "Which symbol begins a preprocessor directive in C?",
            options: ["$", "#", "@", "&"],
            answer: 1,
            explanation: "Preprocessor directives such as #include and #define begin with #."
        },
        {
            topic: "Advanced C Concepts",
            question: "Which directive is used to include a header file?",
            options: ["#define", "#include", "#ifdef", "#endif"],
            answer: 1,
            explanation: "The #include directive requests that a header or source file be included during preprocessing."
        },
        {
            topic: "Advanced C Concepts",
            question: "What is the purpose of the #define directive?",
            options: ["Define a macro", "Declare a pointer", "Open a file", "Create a loop"],
            answer: 0,
            explanation: "#define defines a macro that the preprocessor can expand."
        },
        {
            topic: "Advanced C Concepts",
            question: "Which storage class specifier can preserve a local variable's value between function calls?",
            options: ["auto", "register", "static", "extern"],
            answer: 2,
            explanation: "A local static variable retains its stored value between calls to its function."
        },
        {
            topic: "Advanced C Concepts",
            question: "What does the sizeof operator return?",
            options: ["Number of array elements only", "Size of an object or type in bytes", "Memory address", "Number of variables in a program"],
            answer: 1,
            explanation: "sizeof returns the size in bytes of its operand's type or object."
        }
    ],

    // CATEGORY 8: MECHANICAL ENGINEERING
    // PART 1: DOME (15) + SOM (10)

    mechanical: [

        // ==========================================
        // 1. DESIGN OF MACHINE ELEMENTS (15 MCQs)
        // ==========================================

        {
            topic: "Design Fundamentals",
            question: "What is the primary objective of machine design?",
            options: ["To increase machine weight", "To develop safe, reliable and economical components", "To increase friction", "To eliminate all moving parts"],
            answer: 1,
            explanation: "Machine design aims to develop components that perform their functions safely, reliably and economically."
        },
        {
            topic: "Design Fundamentals",
            question: "What is the factor of safety?",
            options: ["Working stress / Failure stress", "Failure stress / Allowable working stress", "Load / Area", "Strain / Stress"],
            answer: 1,
            explanation: "Factor of safety is generally the ratio of failure strength to allowable working stress."
        },
        {
            topic: "Design Fundamentals",
            question: "Which failure theory is also known as the distortion energy theory?",
            options: ["Rankine theory", "Guest theory", "Von Mises theory", "St. Venant theory"],
            answer: 2,
            explanation: "Von Mises theory is based on distortion energy and is widely used for ductile materials."
        },
        {
            topic: "Design Fundamentals",
            question: "Which theory is commonly used for ductile materials under combined loading?",
            options: ["Maximum principal stress theory", "Maximum shear stress theory", "Maximum strain theory only", "Coulomb friction theory"],
            answer: 1,
            explanation: "Maximum shear stress theory, also called Tresca theory, is commonly used for ductile materials."
        },
        {
            topic: "Shafts",
            question: "What is the main function of a shaft?",
            options: ["Transmit torque and rotational motion", "Store electrical charge", "Measure temperature", "Prevent all vibration"],
            answer: 0,
            explanation: "A shaft is a rotating machine element used to transmit torque and power."
        },
        {
            topic: "Shafts",
            question: "Which type of loading primarily produces torsional shear stress in a shaft?",
            options: ["Axial tension", "Torque", "Uniform compression", "Direct bending only"],
            answer: 1,
            explanation: "Torque applied to a shaft produces torsional shear stress."
        },
        {
            topic: "Keys and Couplings",
            question: "What is the primary purpose of a key in a shaft and hub assembly?",
            options: ["Transmit torque", "Increase shaft temperature", "Reduce shaft diameter", "Absorb all vibrations"],
            answer: 0,
            explanation: "A key connects a hub and shaft to prevent relative rotation and transmit torque."
        },
        {
            topic: "Keys and Couplings",
            question: "Which key is commonly used to connect a shaft and hub?",
            options: ["Parallel sunk key", "Woodruff bearing", "Cotter pin only", "Threaded bolt"],
            answer: 0,
            explanation: "A parallel sunk key is commonly used for torque transmission between a shaft and hub."
        },
        {
            topic: "Keys and Couplings",
            question: "What is the main function of a coupling?",
            options: ["Connect two shafts for power transmission", "Convert AC into DC", "Reduce fluid pressure", "Measure shaft temperature"],
            answer: 0,
            explanation: "A coupling connects two shafts to transmit power and torque."
        },
        {
            topic: "Keys and Couplings",
            question: "Which coupling accommodates parallel misalignment between two shafts?",
            options: ["Rigid flange coupling", "Oldham coupling", "Solid shaft", "Sleeve bearing"],
            answer: 1,
            explanation: "An Oldham coupling accommodates parallel misalignment between two shafts."
        },
        {
            topic: "Springs",
            question: "Which type of spring is commonly used to store energy under axial compression?",
            options: ["Helical compression spring", "Leaf bearing", "Torsion shaft", "Flat belt"],
            answer: 0,
            explanation: "A helical compression spring stores energy when subjected to an axial compressive load."
        },
        {
            topic: "Bearings",
            question: "What is the primary function of a bearing?",
            options: ["Support moving shafts and reduce friction", "Generate torque", "Increase electrical resistance", "Produce fuel"],
            answer: 0,
            explanation: "Bearings support rotating or moving machine elements and help reduce friction."
        },
        {
            topic: "Bearings",
            question: "Which bearing is primarily designed to support axial loads?",
            options: ["Thrust bearing", "Journal bearing", "Sleeve bearing only", "Plain radial bearing"],
            answer: 0,
            explanation: "Thrust bearings are designed primarily to support axial or thrust loads."
        },
        {
            topic: "Joints",
            question: "Which joint is commonly used to connect two plates using bolts and nuts?",
            options: ["Bolted joint", "Welded joint only", "Riveted joint only", "Soldered joint"],
            answer: 0,
            explanation: "Bolted joints connect machine components using bolts and nuts and can be dismantled."
        },
        {
            topic: "Fatigue Design",
            question: "What is the endurance limit associated with?",
            options: ["Fatigue strength under repeated loading", "Melting temperature", "Electrical conductivity", "Fluid viscosity"],
            answer: 0,
            explanation: "The endurance limit is a stress level associated with fatigue resistance under repeated cyclic loading."
        },

        // ==========================================
        // 2. STRENGTH OF MATERIALS (FIRST 10)
        // ==========================================

        {
            topic: "Stress and Strain",
            question: "What is normal stress?",
            options: ["Force per unit area acting normal to a section", "Torque per unit length", "Change in length", "Force multiplied by distance"],
            answer: 0,
            explanation: "Normal stress is the internal force acting perpendicular to a cross-sectional area divided by that area."
        },
        {
            topic: "Stress and Strain",
            question: "What is the SI unit of stress?",
            options: ["Newton", "Pascal", "Joule", "Watt"],
            answer: 1,
            explanation: "Stress is measured in Pascal (N/m²)."
        },
        {
            topic: "Stress and Strain",
            question: "What is longitudinal strain?",
            options: ["Change in length / Original length", "Force / Area", "Torque / Radius", "Mass / Volume"],
            answer: 0,
            explanation: "Longitudinal strain is the ratio of change in length to original length."
        },
        {
            topic: "Elastic Constants",
            question: "Which law relates stress and strain within the elastic limit?",
            options: ["Newton's Law", "Hooke's Law", "Pascal's Law", "Bernoulli's Law"],
            answer: 1,
            explanation: "Hooke's Law states that stress is proportional to strain within the proportional limit."
        },
        {
            topic: "Elastic Constants",
            question: "What is Young's modulus?",
            options: ["Shear stress / Shear strain", "Normal stress / Longitudinal strain", "Load / Volume", "Torque / Angle"],
            answer: 1,
            explanation: "Young's modulus is the ratio of normal stress to longitudinal strain within the elastic limit."
        },
        {
            topic: "Elastic Constants",
            question: "What is Poisson's ratio?",
            options: ["Longitudinal strain / Lateral strain", "Negative lateral strain / Longitudinal strain", "Stress / Strain", "Load / Area"],
            answer: 1,
            explanation: "Poisson's ratio is the negative ratio of lateral strain to longitudinal strain."
        },
        {
            topic: "Shear Force and Bending Moment",
            question: "Which diagram represents the variation of shear force along a beam?",
            options: ["Bending moment diagram", "Shear force diagram", "Stress-strain diagram", "Mohr's circle"],
            answer: 1,
            explanation: "A shear force diagram shows the variation of internal shear force along a beam."
        },
        {
            topic: "Shear Force and Bending Moment",
            question: "Where does the maximum bending moment occur in a simply supported beam carrying a central point load?",
            options: ["At the left support", "At the right support", "At the centre", "Outside the beam"],
            answer: 2,
            explanation: "For a simply supported beam with a central point load, maximum bending moment occurs at the centre."
        },
        {
            topic: "Bending Stress",
            question: "Which equation is commonly used to calculate bending stress in a beam?",
            options: ["T/J = τ/r", "M/I = σ/y", "P = VI", "F = ma"],
            answer: 1,
            explanation: "The flexure formula is M/I = σ/y = E/R."
        },
        {
            topic: "Bending Stress",
            question: "Where is the longitudinal bending stress zero in a beam under pure bending?",
            options: ["At the outermost fibre", "At the neutral axis", "At the top surface", "At the bottom surface"],
            answer: 1,
            explanation: "The longitudinal bending stress is zero at the neutral axis."
        },
        {
    topic: "Torsion",
    question: "Which equation is used for torsion of a circular shaft?",
    options: ["M/I = σ/y", "T/J = τ/r = Gθ/L", "P = VI", "Q = mcΔT"],
    answer: 1,
    explanation: "The torsion equation relates torque, polar moment of inertia, shear stress and angle of twist."
},
{
    topic: "Torsion",
    question: "What is the polar moment of inertia of a solid circular shaft?",
    options: ["πd⁴/64", "πd⁴/32", "πd³/16", "πd²/4"],
    answer: 1,
    explanation: "For a solid circular section, the polar moment of inertia J is πd⁴/32."
},
{
    topic: "Columns and Buckling",
    question: "Which type of failure is commonly associated with long slender columns?",
    options: ["Buckling", "Melting", "Fatigue only", "Corrosion"],
    answer: 0,
    explanation: "Long slender columns may fail by elastic instability known as buckling."
},
{
    topic: "Columns and Buckling",
    question: "Which formula gives the Euler critical buckling load for an ideal column with hinged ends?",
    options: ["P = VI", "Pcr = π²EI/L²", "T = Fr", "σ = P/A"],
    answer: 1,
    explanation: "Euler's critical load for a hinged-hinged ideal column is π²EI/L²."
},
{
    topic: "Elastic Constants",
    question: "What is the relation between Young's modulus E, shear modulus G and Poisson's ratio ν for an isotropic material?",
    options: ["E = G(1 + ν)", "E = 2G(1 + ν)", "E = 3G(1 - ν)", "E = G/2"],
    answer: 1,
    explanation: "For a linear elastic isotropic material, E = 2G(1 + ν)."
},
{
    topic: "Kinematic Pairs and Mechanisms",
    question: "What is a kinematic pair?",
    options: ["Two links connected to permit constrained relative motion", "Two fixed components without motion", "Two electrical circuits", "Two unrelated machines"],
    answer: 0,
    explanation: "A kinematic pair consists of two links connected so that their relative motion is constrained."
},
{
    topic: "Kinematic Pairs and Mechanisms",
    question: "How many links are present in a basic four-bar chain?",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "A four-bar chain consists of four links connected by four turning pairs."
},
{
    topic: "Kinematic Pairs and Mechanisms",
    question: "Which mechanism converts rotary motion into reciprocating motion?",
    options: ["Slider-crank mechanism", "Gear train", "Belt drive", "Flywheel"],
    answer: 0,
    explanation: "A slider-crank mechanism converts rotary motion into reciprocating motion or vice versa."
},
{
    topic: "Flywheel and Governor",
    question: "What is the function of a flywheel?",
    options: ["Reduce cyclic fluctuations in speed by storing and releasing energy", "Maintain constant mean speed under varying load", "Measure torque", "Generate electrical energy"],
    answer: 0,
    explanation: "A flywheel stores and releases rotational energy to reduce cyclic fluctuations in speed."
},
{
    topic: "Flywheel and Governor",
    question: "What is the main function of a governor?",
    options: ["Control mean speed under varying load", "Reduce cyclic speed fluctuations within each cycle", "Store kinetic energy", "Increase friction"],
    answer: 0,
    explanation: "A governor regulates the mean speed of an engine when its load changes."
},
{
    topic: "Gears and Gear Trains",
    question: "Which law is used for conjugate gear tooth profiles to maintain a constant velocity ratio?",
    options: ["Newton's law", "Law of gearing", "Hooke's law", "Pascal's law"],
    answer: 1,
    explanation: "The law of gearing requires the common normal at the tooth contact point to pass through a fixed pitch point."
},
{
    topic: "Gears and Gear Trains",
    question: "What is the magnitude of the speed ratio of a simple external gear pair?",
    options: ["Driver teeth / Driven teeth", "Driven teeth / Driver teeth", "Sum of teeth / 2", "Difference of teeth"],
    answer: 1,
    explanation: "The magnitude of the speed ratio of a simple gear pair is inversely proportional to the number of teeth."
},
{
    topic: "Gyroscope",
    question: "What is the main function of a gyroscope?",
    options: ["Provide information about angular orientation and resist changes in its spin axis", "Increase engine fuel supply", "Measure linear temperature", "Store compressed air"],
    answer: 0,
    explanation: "A gyroscope uses angular momentum to provide orientation information and exhibits resistance to changes in its spin axis."
},
{
    topic: "Gears and Gear Trains",
    question: "Which type of gear is commonly used to connect two parallel shafts?",
    options: ["Bevel gear", "Worm gear", "Spur gear", "Hypoid gear"],
    answer: 2,
    explanation: "Spur gears are commonly used to transmit motion between parallel shafts."
},
{
    topic: "Velocity and Acceleration",
    question: "What is the instantaneous centre of rotation?",
    options: ["A point having zero velocity at a particular instant", "A point of maximum acceleration always", "The centre of gravity", "The fixed centre of a flywheel only"],
    answer: 0,
    explanation: "For planar motion, the instantaneous centre is the point about which a body has pure rotational motion at that instant."
},
{
    topic: "Modes of Heat Transfer",
    question: "Which are the three basic modes of heat transfer?",
    options: ["Conduction, Convection and Radiation", "Conduction, Evaporation and Compression", "Radiation, Friction and Expansion", "Convection, Condensation and Reflection"],
    answer: 0,
    explanation: "The three basic modes of heat transfer are conduction, convection and radiation."
},
{
    topic: "Modes of Heat Transfer",
    question: "Which law describes heat conduction through a solid?",
    options: ["Newton's Law of Cooling", "Fourier's Law", "Pascal's Law", "Bernoulli's Law"],
    answer: 1,
    explanation: "Fourier's law states that the rate of heat conduction is proportional to the area and temperature gradient."
},
{
    topic: "Heat Exchangers",
    question: "What is the main function of a heat exchanger?",
    options: ["Transfer heat between two fluids", "Generate electrical energy", "Increase fluid viscosity", "Measure fluid velocity"],
    answer: 0,
    explanation: "A heat exchanger transfers thermal energy between fluids, usually without mixing them."
},
{
    topic: "Heat Exchangers",
    question: "Which heat exchanger arrangement generally provides higher temperature effectiveness under comparable conditions?",
    options: ["Parallel flow", "Counter flow", "No-flow arrangement", "Adiabatic arrangement"],
    answer: 1,
    explanation: "Counter-flow heat exchangers generally provide higher effectiveness than comparable parallel-flow arrangements."
},
{
    topic: "Types of Fluid Flow",
    question: "Which type of fluid flow is characterized by smooth motion in parallel layers?",
    options: ["Turbulent flow", "Laminar flow", "Random flow", "Irregular flow"],
    answer: 1,
    explanation: "Laminar flow occurs in orderly fluid layers with relatively little mixing between them."
},
{
    topic: "Types of Fluid Flow",
    question: "Which type of flow has irregular fluctuations and considerable mixing between fluid layers?",
    options: ["Laminar flow", "Turbulent flow", "Uniform flow only", "Steady flow only"],
    answer: 1,
    explanation: "Turbulent flow involves irregular fluctuations and mixing of fluid particles."
},
{
    topic: "Dimensionless Numbers",
    question: "What does Reynolds number represent in fluid mechanics?",
    options: ["Ratio of inertial forces to viscous forces", "Ratio of heat to mass", "Ratio of pressure to temperature", "Ratio of gravity to density only"],
    answer: 0,
    explanation: "Reynolds number is the ratio of inertial forces to viscous forces and helps characterize fluid flow."
},
{
    topic: "Dimensionless Numbers",
    question: "Which dimensionless number is the ratio of momentum diffusivity to thermal diffusivity?",
    options: ["Nusselt number", "Prandtl number", "Reynolds number", "Grashof number"],
    answer: 1,
    explanation: "Prandtl number is the ratio of kinematic viscosity to thermal diffusivity."
},
{
    topic: "Measuring Instruments",
    question: "Which instrument and principle combination is correct for measuring fluid flow rate or velocity?",
    options: ["Venturimeter and pressure difference; Pitot tube and stagnation pressure", "Thermocouple and pressure difference; RTD and velocity", "Manometer and temperature; Pitot tube and humidity", "Tachometer and pressure; RTD and flow rate"],
    answer: 0,
    explanation: "A Venturimeter measures flow rate using pressure difference, while a Pitot tube determines velocity using stagnation and static pressure."
},
{
    topic: "Measuring Instruments",
    question: "Which statement about measuring instruments is correct?",
    options: ["Manometer measures pressure; thermocouple and RTD measure temperature", "Manometer measures speed; thermocouple measures pressure", "RTD measures flow rate; thermocouple measures force", "All three measure fluid velocity"],
    answer: 0,
    explanation: "A manometer measures pressure, a thermocouple measures temperature using thermoelectric voltage, and an RTD measures temperature using resistance variation."
}
    ],

    // CATEGORY 9: MECHATRONICS ENGINEERING

    mechatronics: [

        {
            topic: "Introduction to Mechatronics",
            question: "What is mechatronics?",
            options: ["Combination of mechanical engineering, electronics, control and computing", "Study of mechanical machines only", "Study of electrical power only", "Study of chemical processes"],
            answer: 0,
            explanation: "Mechatronics integrates mechanical systems, electronics, control engineering and computer technology."
        },
        {
            topic: "Introduction to Mechatronics",
            question: "What is the main purpose of a mechatronic system?",
            options: ["To operate without energy", "To integrate mechanical and electronic components for intelligent operation", "To eliminate all sensors", "To replace every mechanical component"],
            answer: 1,
            explanation: "Mechatronic systems combine hardware and intelligent control to perform automated tasks."
        },
        {
            topic: "Introduction to Mechatronics",
            question: "Which component acts as the brain of a typical embedded mechatronic system?",
            options: ["Bearing", "Microcontroller", "Gear", "Coupling"],
            answer: 1,
            explanation: "A microcontroller processes inputs and executes programmed control decisions."
        },
        {
            topic: "Introduction to Mechatronics",
            question: "What is the main function of feedback in a control system?",
            options: ["Measure output and improve control accuracy", "Increase mechanical friction", "Disconnect the power supply", "Remove all actuators"],
            answer: 0,
            explanation: "Feedback provides information about actual output so the controller can correct deviations."
        },
        {
            topic: "Introduction to Mechatronics",
            question: "Which of the following is an example of a mechatronic product?",
            options: ["Automatic washing machine", "Simple wooden table", "Manual screwdriver", "Ordinary steel rod"],
            answer: 0,
            explanation: "An automatic washing machine integrates mechanical parts, sensors, electronic circuits and programmed control."
        },

        {
            topic: "Sensors and Transducers",
            question: "What is the primary function of a sensor?",
            options: ["Detect a physical quantity", "Generate mechanical torque", "Store electrical energy", "Increase fluid pressure"],
            answer: 0,
            explanation: "A sensor detects a physical quantity such as temperature, pressure, position or light."
        },
        {
            topic: "Sensors and Transducers",
            question: "Which sensor is commonly used to measure temperature?",
            options: ["RTD", "LVDT", "Encoder", "Strain gauge"],
            answer: 0,
            explanation: "An RTD measures temperature through the change in electrical resistance of its sensing element."
        },
        {
            topic: "Sensors and Transducers",
            question: "Which instrument is used to measure linear displacement?",
            options: ["LVDT", "Thermocouple", "Tachometer", "Manometer"],
            answer: 0,
            explanation: "An LVDT measures linear displacement using electromagnetic induction."
        },
        {
            topic: "Sensors and Transducers",
            question: "Which sensor is commonly used to measure force or strain?",
            options: ["Strain gauge", "Photodiode", "Thermistor", "Proximity switch"],
            answer: 0,
            explanation: "A strain gauge measures deformation through changes in electrical resistance."
        },
        {
            topic: "Sensors and Transducers",
            question: "Which sensor can detect the presence of an object without physical contact?",
            options: ["Proximity sensor", "Mechanical spring", "Pressure gauge", "Bimetallic strip"],
            answer: 0,
            explanation: "Proximity sensors detect nearby objects without requiring physical contact."
        },

        {
            topic: "Actuators and Motors",
            question: "What is the main function of an actuator?",
            options: ["Convert a control signal into physical action", "Measure temperature", "Store data permanently", "Display numerical values"],
            answer: 0,
            explanation: "An actuator converts an input control signal into mechanical movement or another physical action."
        },
        {
            topic: "Actuators and Motors",
            question: "Which motor is commonly used in applications requiring precise position control?",
            options: ["Stepper motor", "Single-phase induction motor only", "Universal motor only", "Synchronous generator"],
            answer: 0,
            explanation: "Stepper motors move in discrete angular steps and are useful for position control."
        },
        {
            topic: "Actuators and Motors",
            question: "What is the main function of an ESC in a BLDC motor system?",
            options: ["Control motor speed and electronic commutation", "Measure temperature only", "Store mechanical energy", "Increase battery voltage permanently"],
            answer: 0,
            explanation: "An Electronic Speed Controller controls the switching sequence and power supplied to a BLDC motor."
        },
        {
            topic: "Actuators and Motors",
            question: "Which actuator uses compressed air to produce mechanical motion?",
            options: ["Pneumatic actuator", "Hydraulic actuator", "Electric generator", "Thermocouple"],
            answer: 0,
            explanation: "Pneumatic actuators use compressed air to produce linear or rotary movement."
        },
        {
            topic: "Actuators and Motors",
            question: "Which motor uses electronic commutation instead of mechanical brushes?",
            options: ["Brushed DC motor", "BLDC motor", "Universal motor", "Shaded-pole motor"],
            answer: 1,
            explanation: "A brushless DC motor uses electronic switching for commutation instead of mechanical brushes."
        },

        {
            topic: "Microcontrollers and Embedded Systems",
            question: "Which microcontroller is commonly used in Arduino Uno?",
            options: ["ATmega328P", "8051 only", "Intel Core i5", "Raspberry Pi 5 processor"],
            answer: 0,
            explanation: "The classic Arduino Uno R3 uses the ATmega328P microcontroller."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is GPIO in a microcontroller?",
            options: ["General Purpose Input/Output", "General Power Internal Operation", "Global Processing Input Output", "Ground Pin Internal Oscillator"],
            answer: 0,
            explanation: "GPIO pins can be configured as general-purpose digital inputs or outputs."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "Which communication protocol commonly uses SDA and SCL lines?",
            options: ["UART", "SPI", "I2C", "CAN only"],
            answer: 2,
            explanation: "I2C communication commonly uses SDA for data and SCL for clock."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "What is the purpose of an ADC in a microcontroller?",
            options: ["Convert analog signals into digital values", "Convert digital signals into mechanical motion", "Increase motor torque", "Store electrical charge"],
            answer: 0,
            explanation: "An Analog-to-Digital Converter converts analog input signals into digital representations."
        },
        {
            topic: "Microcontrollers and Embedded Systems",
            question: "Which programming language is commonly used for Arduino programming?",
            options: ["HTML only", "C/C++ based Arduino language", "SQL only", "Assembly only"],
            answer: 1,
            explanation: "Arduino sketches use a C/C++ based programming environment and libraries."
        },

        {
            topic: "PLC and Industrial Automation",
            question: "What is the full form of PLC?",
            options: ["Programmable Logic Controller", "Power Line Converter", "Process Level Computer", "Programmable Load Circuit"],
            answer: 0,
            explanation: "PLC stands for Programmable Logic Controller and is widely used in industrial automation."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "Which programming language is widely used in PLC programming?",
            options: ["Ladder Diagram", "HTML", "CSS", "SQL"],
            answer: 0,
            explanation: "Ladder Diagram is a widely used graphical PLC programming language."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "What is the main function of an HMI?",
            options: ["Provide an interface between an operator and a machine", "Generate electrical power", "Measure shaft diameter", "Replace every PLC"],
            answer: 0,
            explanation: "A Human Machine Interface allows operators to monitor and interact with industrial machines."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "What is the main purpose of SCADA?",
            options: ["Supervisory monitoring and data acquisition", "Mechanical machining", "Battery charging only", "Manual welding"],
            answer: 0,
            explanation: "SCADA systems support supervisory monitoring, control and data acquisition in industrial processes."
        },
        {
            topic: "PLC and Industrial Automation",
            question: "Which PLC instruction is commonly used to create a time delay?",
            options: ["Timer", "Counter", "Comparator only", "Move instruction"],
            answer: 0,
            explanation: "Timer instructions provide time-based operations such as on-delay and off-delay."
        },
        {
  topic: "Robotics Fundamentals",
  question: "How many degrees of freedom (DOF) describe the independent movements of a robot?",
  options: ["Number of sensors", "Number of independent motions", "Number of motors only", "Number of wheels"],
  answer: 1,
  explanation: "Degrees of freedom represent the number of independent movements or coordinates required to define a robot's configuration."
},
{
  topic: "Robotics Fundamentals",
  question: "Which component of a robot directly interacts with the workpiece?",
  options: ["Controller", "Base", "End effector", "Power supply"],
  answer: 2,
  explanation: "The end effector is attached to the robot arm and performs tasks such as gripping, welding or painting."
},
{
  topic: "Robotics Fundamentals",
  question: "What is the main function of a robot manipulator?",
  options: ["To provide internet connectivity", "To move and position the end effector", "To generate electrical power", "To store programs only"],
  answer: 1,
  explanation: "A manipulator is the mechanical arm consisting of links and joints that positions and moves the end effector."
},
{
  topic: "Robotics Fundamentals",
  question: "Which sensor is commonly used to measure the rotational position of a robot joint?",
  options: ["Encoder", "Thermocouple", "LDR", "Pressure switch"],
  answer: 0,
  explanation: "A rotary encoder measures angular position or movement and provides feedback to the robot controller."
},
{
  topic: "Robotics Fundamentals",
  question: "What is the primary purpose of an Autonomous Mobile Robot (AMR)?",
  options: ["To operate only at fixed positions", "To move autonomously through an environment", "To work only as a manual crane", "To generate compressed air"],
  answer: 1,
  explanation: "An AMR uses sensors, control systems and navigation algorithms to move independently through its environment."
},
{
  topic: "Control Systems",
  question: "Which control system operates without measuring the output?",
  options: ["Closed-loop system", "Feedback system", "Open-loop system", "Adaptive system"],
  answer: 2,
  explanation: "An open-loop control system does not use output feedback to adjust its control action."
},
{
  topic: "Control Systems",
  question: "What is the main purpose of feedback in a control system?",
  options: ["To increase mechanical friction", "To compare actual output with desired output", "To remove the controller", "To stop all system operations"],
  answer: 1,
  explanation: "Feedback provides information about the actual output so the controller can reduce the difference from the desired value."
},
{
  topic: "Control Systems",
  question: "What does PID stand for in control engineering?",
  options: ["Power Integral Device", "Proportional Integral Derivative", "Pressure Input Detector", "Programmed Industrial Drive"],
  answer: 1,
  explanation: "PID stands for Proportional, Integral and Derivative, the three control actions used in a PID controller."
},
{
  topic: "Control Systems",
  question: "Which PID action mainly helps eliminate steady-state error?",
  options: ["Proportional", "Integral", "Derivative", "Manual"],
  answer: 1,
  explanation: "Integral action accumulates error over time and helps eliminate steady-state error."
},
{
  topic: "Control Systems",
  question: "What is the main purpose of a sensor in a closed-loop control system?",
  options: ["To measure the process variable", "To increase supply voltage", "To store the program", "To provide mechanical support"],
  answer: 0,
  explanation: "A sensor measures the actual process variable and provides feedback to the controller."
},
{
  topic: "Pneumatics and Hydraulics",
  question: "Which medium is commonly used in pneumatic systems?",
  options: ["Compressed air", "Hydraulic oil", "Petrol", "Steam"],
  answer: 0,
  explanation: "Pneumatic systems use compressed air or gas to transmit power and operate actuators."
},
{
  topic: "Pneumatics and Hydraulics",
  question: "Which medium is generally used in hydraulic systems?",
  options: ["Compressed air", "Hydraulic fluid", "Dry sand", "Oxygen"],
  answer: 1,
  explanation: "Hydraulic systems use pressurized liquid, generally hydraulic oil, to transmit power."
},
{
  topic: "Pneumatics and Hydraulics",
  question: "Which component converts fluid power into linear mechanical motion?",
  options: ["Filter", "Cylinder", "Reservoir", "Pressure gauge"],
  answer: 1,
  explanation: "A pneumatic or hydraulic cylinder converts fluid pressure into linear motion."
},
{
  topic: "Pneumatics and Hydraulics",
  question: "What is the function of a solenoid valve?",
  options: ["To measure temperature", "To electrically control fluid flow", "To store electrical energy", "To measure shaft speed"],
  answer: 1,
  explanation: "A solenoid valve uses an electromagnetic coil to control the opening and closing of a fluid passage."
},
{
  topic: "Pneumatics and Hydraulics",
  question: "Which component protects a hydraulic system from excessive pressure?",
  options: ["Flow meter", "Relief valve", "Actuator", "Check valve only"],
  answer: 1,
  explanation: "A pressure relief valve limits maximum system pressure by allowing excess fluid to return to the reservoir."
},
{
  topic: "CNC and Industrial Systems",
  question: "What is the full form of CNC?",
  options: ["Computer Numerical Control", "Central Network Controller", "Computer Navigation Circuit", "Control Number Calculation"],
  answer: 0,
  explanation: "CNC stands for Computer Numerical Control, which controls machine tools using programmed instructions."
},
{
  topic: "CNC and Industrial Systems",
  question: "Which programming language is commonly used to give instructions to CNC machines?",
  options: ["HTML", "G-code", "CSS", "SQL"],
  answer: 1,
  explanation: "G-code is commonly used to define CNC machine movements and machining operations."
},
{
  topic: "CNC and Industrial Systems",
  question: "What is the main function of an HMI in industrial automation?",
  options: ["To provide operator interaction with machines", "To generate hydraulic pressure", "To replace all sensors", "To manufacture machine components"],
  answer: 0,
  explanation: "A Human Machine Interface allows operators to monitor and control industrial machines and processes."
},
{
  topic: "CNC and Industrial Systems",
  question: "What is the primary purpose of SCADA?",
  options: ["To design mechanical gears", "To supervise and acquire data from industrial processes", "To perform welding manually", "To generate compressed air"],
  answer: 1,
  explanation: "SCADA stands for Supervisory Control and Data Acquisition and is used for monitoring and supervisory control of industrial processes."
},
{
  topic: "CNC and Industrial Systems",
  question: "Which motor is commonly used as a controlled drive in CNC feed systems?",
  options: ["Servo motor", "Single-phase fan motor only", "Universal lamp", "Transformer"],
  answer: 0,
  explanation: "Servo motors provide controlled position, speed and torque, making them suitable for CNC feed drives."
},
{
  topic: "Applications of Mechatronics",
  question: "Which technology combines mechanical systems, electronics and computer control?",
  options: ["Mechatronics", "Pure metallurgy", "Civil surveying", "Traditional carpentry"],
  answer: 0,
  explanation: "Mechatronics integrates mechanical engineering, electronics, control engineering and computing."
},
{
  topic: "Applications of Mechatronics",
  question: "Which system is commonly used in an automatic washing machine to control water level?",
  options: ["Water-level sensor", "Gyroscope only", "Tachometer only", "LVDT only"],
  answer: 0,
  explanation: "A water-level sensor detects the water level and helps the controller manage filling operations."
},
{
  topic: "Applications of Mechatronics",
  question: "Which technology helps a vehicle maintain a selected speed automatically?",
  options: ["Cruise control", "Manual steering", "Mechanical clutch only", "Hand brake"],
  answer: 0,
  explanation: "Cruise control uses electronic control and speed feedback to maintain the selected vehicle speed."
},
{
  topic: "Applications of Mechatronics",
  question: "Which system is used to automatically detect obstacles and assist vehicle parking?",
  options: ["Parking sensor system", "Alternator", "Radiator", "Manual gearbox"],
  answer: 0,
  explanation: "Parking assistance systems use ultrasonic or other sensors to detect nearby obstacles and alert the driver."
},
{
  topic: "Applications of Mechatronics",
  question: "Which of the following is an example of a mechatronic medical device?",
  options: ["Automatic infusion pump", "Ordinary wooden table", "Manual ruler", "Simple glass container"],
  answer: 0,
  explanation: "An automatic infusion pump combines sensors, electronic control and mechanical pumping to deliver fluids at controlled rates."
}

    ],

    interview_preparation: [
{
  topic: "HR Interview Basics",
  question: "What is the main purpose of an HR interview?",
  options: ["To check only typing speed", "To evaluate personality, communication and job suitability", "To test physical strength", "To check only academic marks"],
  answer: 1,
  explanation: "An HR interview evaluates a candidate's communication, attitude, behaviour and suitability for the organisation."
},
{
  topic: "HR Interview Basics",
  question: "Which is the most appropriate way to introduce yourself in an interview?",
  options: ["Talk continuously about unrelated topics", "Give a structured and relevant introduction", "Discuss personal problems first", "Only mention your name"],
  answer: 1,
  explanation: "A good introduction briefly covers your education, relevant skills, experience or projects, and career interests."
},
{
  topic: "HR Interview Basics",
  question: "How should you answer the question 'What are your strengths?'",
  options: ["Mention relevant strengths with examples", "Say that you have no strengths", "List unrelated personal details", "Criticise other candidates"],
  answer: 0,
  explanation: "Mention job-relevant strengths and support them with genuine examples."
},
{
  topic: "HR Interview Basics",
  question: "What is the best way to answer 'What is your weakness?'",
  options: ["Say you have no weaknesses", "Mention a genuine weakness and how you are improving it", "Blame your teachers", "Avoid answering completely"],
  answer: 1,
  explanation: "A balanced answer shows self-awareness and willingness to improve."
},
{
  topic: "HR Interview Basics",
  question: "Why should you research a company before an interview?",
  options: ["To memorise every employee's name", "To understand its work, products and requirements", "To avoid answering questions", "To negotiate without preparation"],
  answer: 1,
  explanation: "Company research helps you understand the organisation and explain why you are interested in the role."
},
{
  topic: "Resume and LinkedIn",
  question: "What is the primary purpose of a resume?",
  options: ["To provide a complete family history", "To present relevant education, skills and experience", "To replace an interview", "To list every personal activity"],
  answer: 1,
  explanation: "A resume summarises a candidate's relevant qualifications, skills, projects and experience."
},
{
  topic: "Resume and LinkedIn",
  question: "What does ATS stand for in recruitment?",
  options: ["Automatic Testing Software", "Applicant Tracking System", "Advanced Training Service", "Application Technical Standard"],
  answer: 1,
  explanation: "An Applicant Tracking System helps employers manage and screen job applications."
},
{
  topic: "Resume and LinkedIn",
  question: "Which resume format is generally preferred for freshers?",
  options: ["A clear, concise and skill-focused format", "A 20-page personal diary", "A resume with unrelated information", "A document without headings"],
  answer: 0,
  explanation: "Freshers should highlight education, technical skills, projects, internships and relevant achievements."
},
{
  topic: "Resume and LinkedIn",
  question: "What should you include in the Projects section of your resume?",
  options: ["Only the project title", "Project objective, tools used and your contribution", "Unrelated hobbies only", "False project achievements"],
  answer: 1,
  explanation: "Describing the objective, technologies and your contribution helps recruiters understand your practical abilities."
},
{
  topic: "Resume and LinkedIn",
  question: "What is the main purpose of a LinkedIn profile?",
  options: ["Online professional networking and career visibility", "Private gaming", "Replacing all academic certificates", "Storing passwords"],
  answer: 0,
  explanation: "LinkedIn helps professionals showcase their profiles, connect with others and explore career opportunities."
},
{
  topic: "Communication Skills",
  question: "What is active listening?",
  options: ["Interrupting the speaker", "Listening carefully and understanding the message", "Ignoring the speaker", "Preparing an unrelated response"],
  answer: 1,
  explanation: "Active listening involves paying attention, understanding and responding appropriately."
},
{
  topic: "Communication Skills",
  question: "Which of the following is an example of non-verbal communication?",
  options: ["Email writing", "Body language", "Telephone conversation", "Written report"],
  answer: 1,
  explanation: "Body language, facial expressions, gestures and eye contact are forms of non-verbal communication."
},
{
  topic: "Communication Skills",
  question: "What is the most appropriate response when you do not understand an interview question?",
  options: ["Guess randomly", "Politely ask the interviewer to clarify", "Remain silent", "Change the topic"],
  answer: 1,
  explanation: "Politely requesting clarification demonstrates professionalism and helps you answer accurately."
},
{
  topic: "Communication Skills",
  question: "Which behaviour demonstrates professional communication?",
  options: ["Using offensive language", "Speaking clearly and respectfully", "Interrupting everyone", "Speaking aggressively"],
  answer: 1,
  explanation: "Professional communication should be clear, respectful, relevant and appropriate to the situation."
},
{
  topic: "Communication Skills",
  question: "Why is eye contact important during an interview?",
  options: ["It demonstrates attention and confidence", "It guarantees selection", "It replaces verbal answers", "It prevents all nervousness"],
  answer: 0,
  explanation: "Appropriate eye contact can communicate confidence, attention and engagement."
},
{
  topic: "Group Discussion",
  question: "What is the main objective of a Group Discussion (GD)?",
  options: ["To speak for the longest time", "To evaluate communication, teamwork and ideas", "To defeat every participant", "To avoid listening"],
  answer: 1,
  explanation: "GD evaluates how participants communicate, share ideas, listen and work within a group."
},
{
  topic: "Group Discussion",
  question: "What should you do if another participant disagrees with your opinion?",
  options: ["Start arguing aggressively", "Respectfully explain your viewpoint", "Stop the discussion", "Make personal comments"],
  answer: 1,
  explanation: "Respectful disagreement supported by logical reasoning demonstrates maturity and communication skills."
},
{
  topic: "Group Discussion",
  question: "Which behaviour is considered positive in a Group Discussion?",
  options: ["Interrupting repeatedly", "Listening and allowing others to speak", "Speaking without relevance", "Ignoring the topic"],
  answer: 1,
  explanation: "Good participants listen actively, contribute relevant points and respect other speakers."
},
{
  topic: "Group Discussion",
  question: "What should you do if you have limited knowledge about the GD topic?",
  options: ["Invent false facts", "Listen carefully and contribute relevant points you understand", "Remain disruptive", "Criticise the topic"],
  answer: 1,
  explanation: "You can listen, organise your thoughts and contribute meaningful points without inventing information."
},
{
  topic: "Group Discussion",
  question: "Which approach is useful for structuring an argument in a GD?",
  options: ["O-R-E-C: Opinion, Reason, Example, Conclusion", "Only repeating the topic", "Speaking without a clear point", "Changing the subject"],
  answer: 0,
  explanation: "The O-R-E-C approach helps present an opinion with reasoning, an example and a conclusion."
},
{
  topic: "Aptitude and Logical Reasoning",
  question: "If a number is increased from 100 to 120, what is the percentage increase?",
  options: ["10%", "15%", "20%", "25%"],
  answer: 2,
  explanation: "Percentage increase = (20 / 100) × 100 = 20%."
},
{
  topic: "Aptitude and Logical Reasoning",
  question: "Find the next number: 2, 4, 8, 16, __.",
  options: ["20", "24", "32", "36"],
  answer: 2,
  explanation: "Each number is multiplied by 2. Therefore, the next number is 16 × 2 = 32."
},
{
  topic: "Aptitude and Logical Reasoning",
  question: "A person travels 60 km in 2 hours. What is the average speed?",
  options: ["20 km/h", "30 km/h", "40 km/h", "60 km/h"],
  answer: 1,
  explanation: "Average speed = Distance / Time = 60 / 2 = 30 km/h."
},
{
  topic: "Aptitude and Logical Reasoning",
  question: "Choose the odd one out.",
  options: ["Triangle", "Square", "Circle", "Rectangle"],
  answer: 2,
  explanation: "A circle has no straight sides or corners, whereas the other options are polygons."
},
{
  topic: "Aptitude and Logical Reasoning",
  question: "If all engineers are graduates and Ravi is an engineer, what can be concluded?",
  options: ["Ravi is a graduate", "Ravi is not educated", "All graduates are engineers", "No conclusion is possible"],
  answer: 0,
  explanation: "Since all engineers are graduates and Ravi is an engineer, Ravi must be a graduate."
},
{
  topic: "Workplace Behaviour",
  question: "What should you do if you make a mistake at work?",
  options: ["Hide the mistake", "Blame a colleague", "Accept responsibility and work on correcting it", "Ignore the issue"],
  answer: 2,
  explanation: "Taking responsibility and correcting mistakes demonstrates accountability and professionalism."
},
{
  topic: "Workplace Behaviour",
  question: "Which quality is important for effective teamwork?",
  options: ["Lack of cooperation", "Mutual respect and collaboration", "Avoiding communication", "Individual competition at all times"],
  answer: 1,
  explanation: "Teamwork requires cooperation, mutual respect, communication and shared responsibility."
},
{
  topic: "Workplace Behaviour",
  question: "What does punctuality demonstrate in a professional environment?",
  options: ["Laziness", "Responsibility and time management", "Lack of interest", "Poor planning"],
  answer: 1,
  explanation: "Punctuality reflects discipline, reliability and respect for other people's time."
},
{
  topic: "Workplace Behaviour",
  question: "How should you respond to constructive criticism?",
  options: ["Become aggressive", "Ignore all feedback", "Listen and identify areas for improvement", "Argue immediately"],
  answer: 2,
  explanation: "Constructive criticism helps identify weaknesses and improve professional performance."
},
{
  topic: "Workplace Behaviour",
  question: "What is the best way to manage workplace deadlines?",
  options: ["Delay tasks until the last moment", "Prioritise tasks and prepare a schedule", "Ignore important tasks", "Work without planning"],
  answer: 1,
  explanation: "Prioritisation and proper scheduling help complete tasks within deadlines."
},
{
  topic: "Situational Interview Questions",
  question: "If you have multiple urgent tasks, what should you do first?",
  options: ["Choose randomly", "Prioritise based on urgency and importance", "Avoid all tasks", "Complete only the easiest task"],
  answer: 1,
  explanation: "Prioritising tasks according to urgency and importance helps manage workload effectively."
},
{
  topic: "Situational Interview Questions",
  question: "What would you do if you disagreed with your team leader's decision?",
  options: ["Disobey immediately", "Respectfully explain your concerns with reasons", "Complain to everyone", "Stop working"],
  answer: 1,
  explanation: "Professional disagreement should be communicated respectfully and supported by logical reasoning."
},
{
  topic: "Situational Interview Questions",
  question: "If you do not know the answer to a technical interview question, what should you do?",
  options: ["Give a random answer", "Politely admit your limitation and explain what you know", "Argue with the interviewer", "Leave the interview"],
  answer: 1,
  explanation: "Honesty and a willingness to learn are better than pretending to know something."
},
{
  topic: "Situational Interview Questions",
  question: "If a team member is struggling with a project task, what is the best response?",
  options: ["Make fun of them", "Offer support and cooperate", "Ignore them completely", "Take credit for their work"],
  answer: 1,
  explanation: "Supporting colleagues encourages teamwork and helps achieve common project goals."
},
{
  topic: "Situational Interview Questions",
  question: "How should you handle a disagreement with a colleague?",
  options: ["Use personal attacks", "Discuss the issue calmly and professionally", "Spread rumours", "Stop communicating permanently"],
  answer: 1,
  explanation: "Calm and respectful communication helps resolve workplace conflicts constructively."
},
{
  topic: "Technical Interview Basics",
  question: "What is the purpose of a technical interview?",
  options: ["To evaluate technical knowledge and problem-solving ability", "To check only handwriting", "To discuss unrelated hobbies only", "To test speaking volume"],
  answer: 0,
  explanation: "Technical interviews assess subject knowledge, practical skills and the ability to solve relevant problems."
},
{
  topic: "Technical Interview Basics",
  question: "What should you do before attending a technical interview?",
  options: ["Avoid revising core subjects", "Review fundamentals, projects and relevant technical concepts", "Memorise unrelated information", "Ignore the job description"],
  answer: 1,
  explanation: "Revision of core concepts, projects and job-related skills improves technical interview preparation."
},
{
  topic: "Technical Interview Basics",
  question: "What is the best way to explain a project during an interview?",
  options: ["Describe only its name", "Explain its objective, working, components and your contribution", "Claim someone else's work", "Avoid discussing technical details"],
  answer: 1,
  explanation: "A structured project explanation demonstrates practical understanding and your individual contribution."
},
{
  topic: "Technical Interview Basics",
  question: "What does troubleshooting mean in engineering?",
  options: ["Designing a company logo", "Identifying and resolving faults in a system", "Increasing machine weight", "Ignoring equipment problems"],
  answer: 1,
  explanation: "Troubleshooting involves identifying the cause of a problem and applying suitable corrective actions."
},
{
  topic: "Technical Interview Basics",
  question: "Why are practical projects important for engineering freshers?",
  options: ["They replace all theoretical knowledge", "They demonstrate practical application of technical concepts", "They guarantee a job", "They remove the need for communication skills"],
  answer: 1,
  explanation: "Projects demonstrate how engineering concepts can be applied to solve practical problems."
},
{
  topic: "Career Readiness",
  question: "What is the main purpose of an internship?",
  options: ["To gain practical workplace experience", "To avoid learning new skills", "To replace every academic subject", "To guarantee permanent employment"],
  answer: 0,
  explanation: "Internships provide exposure to professional environments and practical work experience."
},
{
  topic: "Career Readiness",
  question: "What does networking mean in professional development?",
  options: ["Connecting with professionals and building useful relationships", "Connecting computer cables only", "Avoiding industry events", "Collecting random phone numbers"],
  answer: 0,
  explanation: "Professional networking helps build relationships, exchange knowledge and discover career opportunities."
},
{
  topic: "Career Readiness",
  question: "What is the purpose of a cover letter?",
  options: ["To replace a resume completely", "To introduce yourself and explain your suitability for a role", "To provide personal family details", "To list unrelated achievements"],
  answer: 1,
  explanation: "A cover letter introduces the applicant and explains their interest and suitability for a particular position."
},
{
  topic: "Career Readiness",
  question: "What should you do after completing an interview?",
  options: ["Immediately criticise the interviewer", "Thank the interviewer professionally", "Demand immediate selection", "Send repeated messages"],
  answer: 1,
  explanation: "A polite thank-you demonstrates professionalism and appreciation for the interviewer's time."
},
{
  topic: "Career Readiness",
  question: "What is the purpose of continuous learning in a career?",
  options: ["To avoid technological changes", "To develop skills and remain professionally relevant", "To stop improving after graduation", "To depend only on old knowledge"],
  answer: 1,
  explanation: "Continuous learning helps professionals update their knowledge and adapt to changing technologies and job requirements."
},
{
  topic: "Interview Etiquette",
  question: "What is appropriate interview attire?",
  options: ["Untidy clothing", "Clean and professional clothing suitable for the organisation", "Clothing with offensive messages", "Any clothing without considering the setting"],
  answer: 1,
  explanation: "Professional and neat attire creates a positive impression and shows respect for the interview process."
},
{
  topic: "Interview Etiquette",
  question: "How should you greet an interviewer?",
  options: ["Politely with a professional greeting", "By interrupting them", "By ignoring them", "By making inappropriate jokes"],
  answer: 0,
  explanation: "A polite and professional greeting establishes a respectful beginning to the interview."
},
{
  topic: "Interview Etiquette",
  question: "What should you do when entering the interview room?",
  options: ["Enter without permission", "Knock, seek permission and enter politely", "Start using your phone", "Speak loudly before entering"],
  answer: 1,
  explanation: "Knocking and entering after permission demonstrates courtesy and professional manners."
},
{
  topic: "Interview Etiquette",
  question: "Which behaviour should be avoided during an interview?",
  options: ["Listening carefully", "Maintaining appropriate eye contact", "Checking your phone repeatedly", "Answering honestly"],
  answer: 2,
  explanation: "Repeatedly checking your phone shows distraction and a lack of professionalism."
},
{
  topic: "Interview Etiquette",
  question: "If the interviewer asks whether you have any questions, what is a good response?",
  options: ["Ask a relevant question about the role or organisation", "Say something negative about the company", "Ask for confidential employee information", "Demand an immediate salary increase"],
  answer: 0,
  explanation: "Asking a relevant question demonstrates interest and helps you understand the role and organisation."
}
  ],

  industrial_automation: [
{
  topic: "Industrial Automation Fundamentals",
  question: "What is the primary objective of industrial automation?",
  options: ["To increase manual work", "To control industrial processes with minimum human intervention", "To eliminate all machines", "To increase production delays"],
  answer: 1,
  explanation: "Industrial automation uses control systems and machines to improve productivity, consistency, safety and efficiency."
},
{
  topic: "Industrial Automation Fundamentals",
  question: "Which of the following is an example of a fully automated industrial operation?",
  options: ["Manual hand drilling", "Automatic assembly line", "Hand-operated welding", "Manual material counting"],
  answer: 1,
  explanation: "An automatic assembly line uses machines and control systems to perform production operations with limited human intervention."
},
{
  topic: "Industrial Automation Fundamentals",
  question: "What is the main function of a control system in industrial automation?",
  options: ["To decorate the machine", "To regulate and control a process", "To increase equipment weight", "To replace electrical wiring"],
  answer: 1,
  explanation: "A control system monitors process conditions and adjusts operations to achieve the desired output."
},
{
  topic: "Industrial Automation Fundamentals",
  question: "Which device is commonly used to detect the presence of an object without physical contact?",
  options: ["Proximity sensor", "Fuse", "Transformer", "Resistor"],
  answer: 0,
  explanation: "Proximity sensors detect nearby objects without requiring direct physical contact."
},
{
  topic: "Industrial Automation Fundamentals",
  question: "What does the term HMI stand for?",
  options: ["Human Machine Interface", "High Motor Integration", "Hardware Monitoring Input", "Human Mechanical Indicator"],
  answer: 0,
  explanation: "HMI stands for Human Machine Interface, which allows operators to interact with machines and processes."
},
{
  topic: "PLC Architecture and Components",
  question: "What is the full form of PLC?",
  options: ["Power Line Controller", "Programmable Logic Controller", "Process Load Circuit", "Programmed Linear Computer"],
  answer: 1,
  explanation: "PLC stands for Programmable Logic Controller, an industrial computer used to control machines and processes."
},
{
  topic: "PLC Architecture and Components",
  question: "Which part of a PLC executes the user control program?",
  options: ["CPU", "Power supply", "Terminal block", "Cooling fan"],
  answer: 0,
  explanation: "The Central Processing Unit executes the PLC program and manages its operations."
},
{
  topic: "PLC Architecture and Components",
  question: "What is the function of an input module in a PLC?",
  options: ["To receive signals from field devices", "To supply mechanical power", "To display production reports", "To cool the PLC"],
  answer: 0,
  explanation: "Input modules receive signals from devices such as sensors, push buttons and switches."
},
{
  topic: "PLC Architecture and Components",
  question: "Which PLC module provides signals to devices such as motors and solenoid valves?",
  options: ["Input module", "Output module", "Memory card only", "Communication cable only"],
  answer: 1,
  explanation: "Output modules send control signals to field devices such as contactors, lamps and solenoid valves."
},
{
  topic: "PLC Architecture and Components",
  question: "What is the purpose of a PLC power supply module?",
  options: ["To provide the required electrical power to PLC components", "To measure temperature", "To control air pressure", "To generate mechanical motion"],
  answer: 0,
  explanation: "The power supply converts incoming electrical power into suitable voltage levels for PLC operation."
},
{
  topic: "PLC Programming and Ladder Logic",
  question: "Which programming language is widely used for PLC programming?",
  options: ["HTML", "Ladder Diagram", "CSS", "SQL"],
  answer: 1,
  explanation: "Ladder Diagram is a graphical PLC programming language that represents control logic using contacts and coils."
},
{
  topic: "PLC Programming and Ladder Logic",
  question: "In ladder logic, what does a normally open contact represent?",
  options: ["A contact that is logically true when its associated condition is true", "A permanently closed wire", "A motor winding", "A timer output only"],
  answer: 0,
  explanation: "A normally open ladder contact becomes logically true when its associated input or bit is ON."
},
{
  topic: "PLC Programming and Ladder Logic",
  question: "Which ladder logic instruction is commonly used to energise an output?",
  options: ["Output coil", "Counter reset only", "Compare instruction", "Data transfer instruction"],
  answer: 0,
  explanation: "An output coil is used to control an output bit or physical output based on the ladder logic conditions."
},
{
  topic: "PLC Programming and Ladder Logic",
  question: "What is the purpose of a seal-in circuit in PLC ladder logic?",
  options: ["To maintain an output after a momentary start signal", "To measure motor temperature", "To increase supply frequency", "To convert AC into DC"],
  answer: 0,
  explanation: "A seal-in circuit uses a holding contact to keep an output energised after the start push button is released."
},
{
  topic: "PLC Programming and Ladder Logic",
  question: "Which logic operation produces an output when all its input conditions are true?",
  options: ["OR", "AND", "NOT", "XOR"],
  answer: 1,
  explanation: "An AND operation produces a true output only when all input conditions are true."
},
{
  topic: "PLC Timers and Counters",
  question: "Which PLC instruction is used to create a time delay?",
  options: ["Timer", "Counter", "Comparator", "Move"],
  answer: 0,
  explanation: "Timer instructions create time-based operations such as on-delay and off-delay."
},
{
  topic: "PLC Timers and Counters",
  question: "What is the purpose of an ON-delay timer?",
  options: ["To delay turning ON an output", "To delay turning OFF an output only", "To count objects", "To measure voltage"],
  answer: 0,
  explanation: "An ON-delay timer waits for a preset time before its output becomes active."
},
{
  topic: "PLC Timers and Counters",
  question: "Which PLC instruction counts incoming events or pulses?",
  options: ["Timer", "Counter", "Latch", "Comparator"],
  answer: 1,
  explanation: "A counter instruction counts input events or pulses and changes its accumulated value."
},
{
  topic: "PLC Timers and Counters",
  question: "What does the preset value of a PLC counter represent?",
  options: ["The target count value", "The motor speed", "The supply voltage", "The timer's actual elapsed time"],
  answer: 0,
  explanation: "The preset value is the target count at which the counter can activate its done condition."
},
{
  topic: "PLC Timers and Counters",
  question: "Which instruction is commonly used to clear a counter's accumulated value?",
  options: ["Reset", "Multiply", "Compare", "Output"],
  answer: 0,
  explanation: "A reset instruction clears the accumulated count value of a counter."
},
{
  topic: "SCADA Fundamentals",
  question: "What is the full form of SCADA?",
  options: ["Supervisory Control and Data Acquisition", "System Control and Digital Automation", "Sensor Communication and Data Analysis", "Supervised Computer and Device Architecture"],
  answer: 0,
  explanation: "SCADA stands for Supervisory Control and Data Acquisition and is used to monitor and supervise industrial processes."
},
{
  topic: "SCADA Fundamentals",
  question: "What is the primary purpose of a SCADA system?",
  options: ["To monitor and supervise industrial processes", "To manufacture mechanical parts", "To replace all field sensors", "To provide building insulation"],
  answer: 0,
  explanation: "SCADA collects process data and allows operators to monitor and supervise industrial equipment."
},
{
  topic: "SCADA Fundamentals",
  question: "Which component is commonly used to collect field data in a SCADA system?",
  options: ["RTU", "Keyboard only", "Printer", "Mechanical gear"],
  answer: 0,
  explanation: "A Remote Terminal Unit collects field signals and communicates data to the supervisory system."
},
{
  topic: "SCADA Fundamentals",
  question: "What is the purpose of an alarm in a SCADA system?",
  options: ["To notify operators about abnormal conditions", "To increase motor torque", "To store mechanical energy", "To change pipe diameter"],
  answer: 0,
  explanation: "SCADA alarms alert operators when process values or equipment conditions require attention."
},
{
  topic: "SCADA Fundamentals",
  question: "Which of the following is commonly displayed on a SCADA operator screen?",
  options: ["Process values and equipment status", "Personal social media messages", "Unrelated gaming scores", "Only computer wallpapers"],
  answer: 0,
  explanation: "SCADA screens display information such as temperatures, pressures, flow rates, alarms and equipment status."
},
{
  topic: "HMI and Industrial Monitoring",
  question: "What is the main function of an HMI in an industrial plant?",
  options: ["To allow operators to monitor and interact with machines", "To generate compressed air", "To replace the PLC CPU", "To manufacture electrical cables"],
  answer: 0,
  explanation: "An HMI provides a graphical interface through which operators can monitor process values and control equipment."
},
{
  topic: "HMI and Industrial Monitoring",
  question: "Which software is commonly used for Siemens HMI configuration?",
  options: ["TIA Portal", "MS Paint", "Notepad only", "AutoCAD"],
  answer: 0,
  explanation: "Siemens TIA Portal is used to configure and program supported Siemens PLCs and HMIs."
},
{
  topic: "HMI and Industrial Monitoring",
  question: "What is the purpose of a trend display in an HMI?",
  options: ["To show process values over time", "To calculate employee salaries", "To design mechanical gears", "To generate motor power"],
  answer: 0,
  explanation: "Trend displays show how process variables such as temperature and pressure change over time."
},
{
  topic: "HMI and Industrial Monitoring",
  question: "Which feature of an HMI helps operators identify abnormal process conditions?",
  options: ["Alarm indication", "Screen wallpaper", "Font selection", "Image cropping"],
  answer: 0,
  explanation: "Alarm indications notify operators about abnormal conditions that may require corrective action."
},
{
  topic: "HMI and Industrial Monitoring",
  question: "Which of the following is an example of an HMI input device?",
  options: ["Touchscreen", "Hydraulic pump", "Cooling tower", "Mechanical shaft"],
  answer: 0,
  explanation: "A touchscreen allows operators to enter commands and interact directly with the HMI interface."
},
{
  topic: "VFD and Motor Control",
  question: "What is the full form of VFD?",
  options: ["Variable Frequency Drive", "Voltage Flow Detector", "Variable Force Device", "Virtual Frequency Display"],
  answer: 0,
  explanation: "A Variable Frequency Drive controls AC motor speed by varying the frequency supplied to the motor."
},
{
  topic: "VFD and Motor Control",
  question: "Which parameter is primarily varied by a VFD to control the speed of an AC induction motor?",
  options: ["Frequency", "Motor frame size", "Cable length", "Bearing diameter"],
  answer: 0,
  explanation: "The synchronous speed of an AC motor depends on supply frequency and the number of poles."
},
{
  topic: "VFD and Motor Control",
  question: "Which device is commonly used to protect an electric motor against overload?",
  options: ["Overload relay", "Push button only", "Indicator lamp", "Terminal block"],
  answer: 0,
  explanation: "An overload relay protects a motor by detecting excessive current over a period of time."
},
{
  topic: "VFD and Motor Control",
  question: "What is the function of a contactor in motor control?",
  options: ["To switch an electrical power circuit", "To measure fluid pressure", "To detect object distance", "To store PLC programs"],
  answer: 0,
  explanation: "A contactor is an electrically controlled switching device used to connect or disconnect power circuits."
},
{
  topic: "VFD and Motor Control",
  question: "Which motor is widely used in industrial applications because of its rugged construction?",
  options: ["Three-phase induction motor", "Small toy motor only", "Stepper motor only", "Permanent magnet speaker"],
  answer: 0,
  explanation: "Three-phase induction motors are widely used in industry because they are robust, reliable and relatively simple to maintain."
},
{
  topic: "Industrial Communication Protocols",
  question: "What is the main purpose of an industrial communication protocol?",
  options: ["To exchange data between automation devices", "To increase machine weight", "To generate mechanical torque", "To reduce the number of sensors automatically"],
  answer: 0,
  explanation: "Industrial communication protocols define how PLCs, sensors, drives, HMIs and other devices exchange information."
},
{
  topic: "Industrial Communication Protocols",
  question: "Which communication protocol is commonly used in industrial automation?",
  options: ["Modbus", "HTML", "JPEG", "MP3"],
  answer: 0,
  explanation: "Modbus is a widely used industrial communication protocol for exchanging data between automation devices."
},
{
  topic: "Industrial Communication Protocols",
  question: "Which physical interface is commonly associated with Modbus RTU?",
  options: ["RS-485", "HDMI", "VGA", "Audio jack"],
  answer: 0,
  explanation: "Modbus RTU commonly operates over serial interfaces such as RS-485."
},
{
  topic: "Industrial Communication Protocols",
  question: "What is the main advantage of industrial Ethernet?",
  options: ["High-speed network communication between industrial devices", "Elimination of all controllers", "Generation of hydraulic pressure", "Direct conversion of AC into mechanical energy"],
  answer: 0,
  explanation: "Industrial Ethernet supports fast and reliable communication among controllers, HMIs, drives and other devices."
},
{
  topic: "Industrial Communication Protocols",
  question: "Which protocol is specifically designed for communication in many Siemens industrial automation systems?",
  options: ["PROFINET", "Bluetooth Audio", "SMTP", "POP3"],
  answer: 0,
  explanation: "PROFINET is an industrial Ethernet communication standard widely used in Siemens automation systems and other compatible equipment."
},
{
  topic: "Sensors, Actuators and Control Devices",
  question: "Which sensor is commonly used to detect metallic objects?",
  options: ["Inductive proximity sensor", "Thermocouple", "Humidity sensor", "LDR"],
  answer: 0,
  explanation: "Inductive proximity sensors detect metallic objects using an electromagnetic field."
},
{
  topic: "Sensors, Actuators and Control Devices",
  question: "Which sensor is commonly used to detect objects using reflected sound waves?",
  options: ["Ultrasonic sensor", "RTD", "Strain gauge", "Thermistor"],
  answer: 0,
  explanation: "An ultrasonic sensor sends sound waves and measures their reflection to detect objects or estimate distance."
},
{
  topic: "Sensors, Actuators and Control Devices",
  question: "What is the main function of an actuator?",
  options: ["To convert a control signal into physical action", "To store computer files", "To display text only", "To measure network speed"],
  answer: 0,
  explanation: "An actuator converts electrical, pneumatic or hydraulic energy into mechanical movement or action."
},
{
  topic: "Sensors, Actuators and Control Devices",
  question: "Which device converts a physical quantity into an electrical signal?",
  options: ["Transducer", "Gearbox", "Bearing", "Coupling"],
  answer: 0,
  explanation: "A transducer converts one form of energy or physical quantity into another, commonly producing an electrical signal for measurement."
},
{
  topic: "Sensors, Actuators and Control Devices",
  question: "Which sensor is commonly used to measure rotational speed?",
  options: ["Tachometer", "Thermocouple", "Pressure gauge", "Humidity sensor"],
  answer: 0,
  explanation: "A tachometer measures the rotational speed of a shaft or rotating machine, commonly in RPM."
},
{
  topic: "Industry 4.0 and IIoT",
  question: "What is Industry 4.0 mainly associated with?",
  options: ["Smart and connected industrial manufacturing", "Only manual production", "Traditional hand tools only", "Elimination of digital technology"],
  answer: 0,
  explanation: "Industry 4.0 integrates automation, connectivity, data analytics and intelligent technologies into manufacturing."
},
{
  topic: "Industry 4.0 and IIoT",
  question: "What is the full form of IIoT?",
  options: ["Industrial Internet of Things", "Integrated Input Output Technology", "Internal Internet of Terminals", "Industrial Instrument Operating Test"],
  answer: 0,
  explanation: "IIoT stands for Industrial Internet of Things, connecting industrial devices and systems for data collection and analysis."
},
{
  topic: "Industry 4.0 and IIoT",
  question: "What is predictive maintenance?",
  options: ["Maintaining equipment based on its condition and predicted failures", "Repairing equipment only after complete failure", "Replacing every machine daily", "Ignoring machine performance data"],
  answer: 0,
  explanation: "Predictive maintenance uses equipment condition data and analysis to predict failures and plan maintenance."
},
{
  topic: "Industry 4.0 and IIoT",
  question: "Which technology can analyse industrial data to identify patterns and predict equipment failures?",
  options: ["Artificial Intelligence and Machine Learning", "Manual typewriting", "Mechanical filing", "Basic lighting circuits"],
  answer: 0,
  explanation: "AI and Machine Learning can analyse industrial data to identify patterns, detect anomalies and support predictive maintenance."
},
{
  topic: "Industry 4.0 and IIoT",
  question: "What is a digital twin in industrial automation?",
  options: ["A virtual representation of a physical asset or system", "A duplicate physical machine without sensors", "A traditional paper drawing only", "A type of electrical fuse"],
  answer: 0,
  explanation: "A digital twin is a virtual representation of a physical asset or system that can use real-world data for monitoring and analysis."
}
  ],

  robotics: [
{
  topic: "Introduction to Robotics",
  question: "What is the primary purpose of a robot?",
  options: ["To perform tasks automatically or semi-automatically", "To generate electricity only", "To store information only", "To replace all computer networks"],
  answer: 0,
  explanation: "Robots are programmable machines designed to perform tasks automatically or with human supervision."
},
{
  topic: "Introduction to Robotics",
  question: "Who is commonly known as the father of industrial robotics?",
  options: ["Isaac Newton", "Joseph Engelberger", "Albert Einstein", "Nikola Tesla"],
  answer: 1,
  explanation: "Joseph Engelberger is widely known as the father of industrial robotics for his role in developing and commercialising industrial robots."
},
{
  topic: "Introduction to Robotics",
  question: "What does DOF stand for in robotics?",
  options: ["Direction of Force", "Degrees of Freedom", "Drive Output Frequency", "Digital Operating Function"],
  answer: 1,
  explanation: "Degrees of Freedom represent the number of independent movements or coordinates of a robot."
},
{
  topic: "Introduction to Robotics",
  question: "Which component of a robot performs the actual task on a workpiece?",
  options: ["Controller", "End effector", "Power supply", "Robot base"],
  answer: 1,
  explanation: "The end effector is the device attached to the robot arm that performs operations such as gripping, welding or painting."
},
{
  topic: "Introduction to Robotics",
  question: "What is the main function of a robot controller?",
  options: ["To coordinate robot movements and operations", "To provide mechanical support only", "To manufacture robot components", "To increase the robot's weight"],
  answer: 0,
  explanation: "The controller processes instructions and controls robot motors, movements and operations."
},
{
  topic: "Robot Classification and Configuration",
  question: "Which robot configuration uses three linear axes?",
  options: ["Cartesian robot", "Polar robot", "SCARA robot", "Articulated robot"],
  answer: 0,
  explanation: "A Cartesian robot uses three perpendicular linear axes, commonly called X, Y and Z."
},
{
  topic: "Robot Classification and Configuration",
  question: "Which robot configuration is commonly used for high-speed pick-and-place operations?",
  options: ["SCARA robot", "Humanoid robot", "Underwater robot", "Spherical robot only"],
  answer: 0,
  explanation: "SCARA robots are commonly used in assembly and pick-and-place applications due to their speed and rigidity."
},
{
  topic: "Robot Classification and Configuration",
  question: "Which robot configuration has multiple rotary joints resembling a human arm?",
  options: ["Cartesian", "Articulated", "Cylindrical", "Delta only"],
  answer: 1,
  explanation: "An articulated robot uses rotary joints to provide flexible movement similar to a human arm."
},
{
  topic: "Robot Classification and Configuration",
  question: "What is a parallel robot?",
  options: ["A robot with multiple kinematic chains connected to a common moving platform", "A robot with only one fixed link", "A robot without any joints", "A robot operated only manually"],
  answer: 0,
  explanation: "Parallel robots use multiple kinematic chains connected between a base and a moving platform."
},
{
  topic: "Robot Classification and Configuration",
  question: "Which robot is commonly used for high-speed sorting and packaging?",
  options: ["Delta robot", "Underwater robot", "Humanoid robot", "Cylindrical robot only"],
  answer: 0,
  explanation: "Delta robots are parallel robots widely used for high-speed pick-and-place, sorting and packaging."
},
{
  topic: "Robot Kinematics and Dynamics",
  question: "What does robot kinematics study?",
  options: ["Motion of robots without considering the forces causing it", "Only electrical power consumption", "Only material properties", "Manufacturing costs"],
  answer: 0,
  explanation: "Robot kinematics studies position, velocity and acceleration without considering the forces and torques causing motion."
},
{
  topic: "Robot Kinematics and Dynamics",
  question: "What does robot dynamics study?",
  options: ["Relationship between motion and forces or torques", "Only robot appearance", "Only sensor colours", "Only network communication"],
  answer: 0,
  explanation: "Robot dynamics studies the relationship between forces, torques, mass and the resulting motion."
},
{
  topic: "Robot Kinematics and Dynamics",
  question: "What is forward kinematics?",
  options: ["Calculating end-effector position from joint variables", "Calculating joint variables from end-effector position", "Measuring motor temperature", "Calculating battery capacity"],
  answer: 0,
  explanation: "Forward kinematics determines the position and orientation of the end effector using known joint variables."
},
{
  topic: "Robot Kinematics and Dynamics",
  question: "What is inverse kinematics?",
  options: ["Determining joint variables for a desired end-effector position", "Measuring electrical resistance", "Calculating robot weight only", "Determining battery voltage"],
  answer: 0,
  explanation: "Inverse kinematics determines the required joint positions or angles to achieve a desired end-effector pose."
},
{
  topic: "Robot Kinematics and Dynamics",
  question: "What is the purpose of a Jacobian matrix in robotics?",
  options: ["To relate joint velocities to end-effector velocities", "To measure battery voltage", "To store robot programs", "To calculate material density"],
  answer: 0,
  explanation: "The Jacobian matrix relates joint-space velocities to the linear and angular velocities of a robot end effector."
},
{
  topic: "Robot Sensors and Perception",
  question: "Which sensor is commonly used to measure the distance of an obstacle?",
  options: ["Ultrasonic sensor", "Thermocouple", "Strain gauge", "Current transformer"],
  answer: 0,
  explanation: "An ultrasonic sensor estimates distance by transmitting sound waves and measuring the returning echo."
},
{
  topic: "Robot Sensors and Perception",
  question: "Which sensor is commonly used to measure angular position in a robot joint?",
  options: ["Rotary encoder", "Humidity sensor", "LDR", "Pressure switch"],
  answer: 0,
  explanation: "A rotary encoder provides information about angular position or rotational movement."
},
{
  topic: "Robot Sensors and Perception",
  question: "What is the primary function of a gyroscope in a robot?",
  options: ["To measure angular velocity and orientation changes", "To measure humidity", "To detect gas leakage", "To measure liquid flow"],
  answer: 0,
  explanation: "A gyroscope measures angular velocity and helps estimate rotational movement and orientation."
},
{
  topic: "Robot Sensors and Perception",
  question: "Which sensor is commonly used to detect light intensity?",
  options: ["LDR", "RTD", "Load cell", "Proximity switch"],
  answer: 0,
  explanation: "A Light Dependent Resistor changes its resistance according to the intensity of incident light."
},
{
  topic: "Robot Sensors and Perception",
  question: "What is sensor fusion in robotics?",
  options: ["Combining information from multiple sensors", "Removing all sensors from a robot", "Increasing motor voltage", "Using only one sensor repeatedly"],
  answer: 0,
  explanation: "Sensor fusion combines data from different sensors to improve the accuracy and reliability of environmental perception."
},
{
  topic: "Robot Actuators and Drives",
  question: "Which actuator is commonly used for precise angular positioning in robotics?",
  options: ["Servo motor", "Ordinary fan", "Heating element", "Transformer"],
  answer: 0,
  explanation: "Servo motors provide controlled angular position, speed and torque using feedback."
},
{
  topic: "Robot Actuators and Drives",
  question: "Which motor is commonly used when controlled step-by-step rotation is required?",
  options: ["Stepper motor", "Single-phase induction motor only", "Universal fan motor", "Synchronous generator"],
  answer: 0,
  explanation: "A stepper motor rotates in discrete angular steps and is useful for controlled positioning."
},
{
  topic: "Robot Actuators and Drives",
  question: "Which actuator uses compressed air to produce mechanical movement?",
  options: ["Pneumatic actuator", "Electric heater", "Transformer", "Capacitor"],
  answer: 0,
  explanation: "A pneumatic actuator uses compressed air to generate linear or rotary mechanical motion."
},
{
  topic: "Robot Actuators and Drives",
  question: "What is the main purpose of a gearbox in a robotic drive system?",
  options: ["To modify speed and torque", "To detect obstacles", "To measure temperature", "To store control programs"],
  answer: 0,
  explanation: "A gearbox changes the speed and torque delivered by a motor to suit the robot joint requirements."
},
{
  topic: "Robot Actuators and Drives",
  question: "Why are BLDC motors used in many robotic applications?",
  options: ["They offer high efficiency and good power-to-weight ratio", "They require brushes for commutation", "They cannot be speed controlled", "They operate without electrical energy"],
  answer: 0,
  explanation: "Brushless DC motors offer efficient operation, good controllability and high power density, making them useful in robotics and drones."
},
{
  topic: "Robot Programming",
  question: "Which programming language is commonly used for developing robotic applications?",
  options: ["Python", "HTML only", "CSS only", "SQL only"],
  answer: 0,
  explanation: "Python is widely used in robotics for programming, automation, computer vision and AI applications."
},
{
  topic: "Robot Programming",
  question: "What is ROS in robotics?",
  options: ["Robot Operating System", "Remote Output Sensor", "Robotic Orientation Switch", "Real-time Optical System"],
  answer: 0,
  explanation: "ROS is an open-source framework that provides libraries and tools for developing robotic applications."
},
{
  topic: "Robot Programming",
  question: "What is the purpose of a teach pendant in industrial robotics?",
  options: ["To manually control and program a robot", "To measure room temperature", "To generate compressed air", "To supply hydraulic fluid"],
  answer: 0,
  explanation: "A teach pendant allows operators to jog robot joints, teach positions and program robot movements."
},
{
  topic: "Robot Programming",
  question: "What does a robot program define?",
  options: ["Robot movements, positions and task sequences", "Only the robot's colour", "Only the power cable length", "Only the manufacturing cost"],
  answer: 0,
  explanation: "A robot program defines the sequence of movements, positions and actions required to perform a task."
},
{
  topic: "Robot Programming",
  question: "Which coordinate system describes robot movement relative to the robot base?",
  options: ["World or base coordinate system", "Audio coordinate system", "Temperature coordinate system", "Battery coordinate system"],
  answer: 0,
  explanation: "The base coordinate system defines positions and movements relative to the robot's base."
},
{
  topic: "Industrial Robotics",
  question: "Which robot application is commonly used in automobile manufacturing?",
  options: ["Robotic welding", "Manual handwriting", "Weather forecasting", "Audio recording"],
  answer: 0,
  explanation: "Industrial robots are widely used in automobile manufacturing for welding, painting, assembly and material handling."
},
{
  topic: "Industrial Robotics",
  question: "What is the main purpose of a robotic gripper?",
  options: ["To hold and manipulate objects", "To generate electrical voltage", "To measure humidity", "To cool the robot controller"],
  answer: 0,
  explanation: "A robotic gripper is an end effector designed to grasp, hold and release objects."
},
{
  topic: "Industrial Robotics",
  question: "What is a collaborative robot commonly called?",
  options: ["Cobot", "Drone", "AGV", "CNC"],
  answer: 0,
  explanation: "A collaborative robot or cobot is designed to work alongside humans in appropriately assessed and safeguarded environments."
},
{
  topic: "Industrial Robotics",
  question: "What is the purpose of a robot work envelope?",
  options: ["To define the space a robot can reach", "To measure battery capacity", "To calculate motor resistance", "To store robot programs"],
  answer: 0,
  explanation: "The work envelope is the three-dimensional region that a robot's end effector can reach."
},
{
  topic: "Industrial Robotics",
  question: "Which safety device is commonly used to stop a robot during an emergency?",
  options: ["Emergency stop button", "Indicator lamp", "Cooling fan", "Encoder"],
  answer: 0,
  explanation: "An emergency stop device initiates an emergency stop function when a hazardous situation occurs."
},
{
  topic: "Mobile Robotics and Navigation",
  question: "What is the full form of AGV?",
  options: ["Automated Guided Vehicle", "Automatic Gear Variable", "Advanced General Vision", "Automated Global Voltage"],
  answer: 0,
  explanation: "An Automated Guided Vehicle is a mobile vehicle that follows a predefined route or guidance system for material transportation."
},
{
  topic: "Mobile Robotics and Navigation",
  question: "What is the main difference between an AMR and a traditional AGV?",
  options: ["An AMR can dynamically navigate using environmental information", "An AMR cannot use sensors", "An AGV always flies", "An AMR requires no control system"],
  answer: 0,
  explanation: "AMRs can dynamically plan and adjust routes using sensors and navigation algorithms, while traditional AGVs commonly follow predefined guidance paths."
},
{
  topic: "Mobile Robotics and Navigation",
  question: "What does SLAM stand for in mobile robotics?",
  options: ["Simultaneous Localization and Mapping", "System Logic and Motor Control", "Sensor Level Automatic Measurement", "Simple Linear Actuator Mechanism"],
  answer: 0,
  explanation: "SLAM enables a robot to build a map of an unknown environment while estimating its own position within that map."
},
{
  topic: "Mobile Robotics and Navigation",
  question: "Which sensor is commonly used by mobile robots for mapping and obstacle detection?",
  options: ["LiDAR", "Thermocouple", "LDR only", "Strain gauge"],
  answer: 0,
  explanation: "LiDAR measures distances using laser light and is widely used for mapping, navigation and obstacle detection."
},
{
  topic: "Mobile Robotics and Navigation",
  question: "What is the primary function of a robot navigation system?",
  options: ["To determine and follow a path towards a destination", "To increase the robot's weight", "To generate compressed air", "To change the robot's colour"],
  answer: 0,
  explanation: "Navigation systems estimate the robot's position, plan paths and guide movement towards a target."
},
{
  topic: "Robotic Control Systems",
  question: "Which control system uses feedback from sensors to adjust robot movement?",
  options: ["Closed-loop control", "Open-loop control", "Manual-only control", "Uncontrolled system"],
  answer: 0,
  explanation: "Closed-loop control uses feedback to compare actual performance with the desired response and make corrections."
},
{
  topic: "Robotic Control Systems",
  question: "What is the main purpose of a PID controller in robotics?",
  options: ["To regulate motion and reduce control error", "To store robot images", "To increase mechanical friction", "To generate compressed air"],
  answer: 0,
  explanation: "A PID controller combines proportional, integral and derivative actions to improve the tracking and stability of a control system."
},
{
  topic: "Robotic Control Systems",
  question: "What does an encoder provide to a robot controller?",
  options: ["Position or motion feedback", "Compressed air", "Hydraulic pressure", "Ambient light only"],
  answer: 0,
  explanation: "An encoder provides feedback about rotational or linear movement, helping the controller determine position and speed."
},
{
  topic: "Robotic Control Systems",
  question: "What is trajectory planning in robotics?",
  options: ["Determining a desired path and motion over time", "Selecting the robot's paint colour", "Measuring room humidity", "Calculating manufacturing taxes"],
  answer: 0,
  explanation: "Trajectory planning determines how a robot should move between positions while considering motion constraints."
},
{
  topic: "Robotic Control Systems",
  question: "What is a singularity in robot kinematics?",
  options: ["A configuration where the robot loses certain motion capabilities or becomes kinematically ill-conditioned", "A condition of maximum battery charge", "A type of robot gripper", "A method of wireless charging"],
  answer: 0,
  explanation: "At a kinematic singularity, the robot may lose the ability to move in certain directions or require very high joint velocities for a desired end-effector motion."
},
{
  topic: "AI, Computer Vision and Advanced Robotics",
  question: "What is computer vision in robotics?",
  options: ["Enabling robots to interpret visual information", "Increasing motor voltage", "Generating hydraulic pressure", "Measuring electrical resistance"],
  answer: 0,
  explanation: "Computer vision enables robots to process and interpret images or video for tasks such as object detection and recognition."
},
{
  topic: "AI, Computer Vision and Advanced Robotics",
  question: "Which device is commonly used to capture images for robot vision systems?",
  options: ["Camera", "Relay", "Transformer", "Contactor"],
  answer: 0,
  explanation: "Cameras capture visual data that computer vision algorithms use to identify objects and understand the environment."
},
{
  topic: "AI, Computer Vision and Advanced Robotics",
  question: "What is object detection in robotics?",
  options: ["Identifying and locating objects in images or video", "Measuring motor current only", "Controlling room temperature", "Generating electrical power"],
  answer: 0,
  explanation: "Object detection identifies objects and determines their locations within an image or video frame."
},
{
  topic: "AI, Computer Vision and Advanced Robotics",
  question: "How can machine learning help a robot?",
  options: ["By learning patterns from data to improve specific tasks", "By removing the need for all hardware", "By replacing every mechanical component", "By preventing all sensor measurements"],
  answer: 0,
  explanation: "Machine learning allows robots to use data to recognise patterns, classify objects and improve selected decision-making tasks."
},
{
  topic: "AI, Computer Vision and Advanced Robotics",
  question: "Which of the following is an example of an advanced robotic application?",
  options: ["Autonomous robotic navigation", "Manual screwdriver operation", "Ordinary mechanical ruler", "Traditional hand-operated hammer"],
  answer: 0,
  explanation: "Autonomous robotic navigation combines sensing, localisation, path planning and control to move without continuous human guidance."
}
  ],

  ai_ml: [
{
  topic: "AI Fundamentals",
  question: "What is the full form of AI?",
  options: ["Automated Information", "Artificial Intelligence", "Advanced Internet", "Automatic Integration"],
  answer: 1,
  explanation: "Artificial Intelligence is a branch of computer science focused on developing systems that perform tasks requiring human-like intelligence."
},
{
  topic: "AI Fundamentals",
  question: "What is the primary goal of Artificial Intelligence?",
  options: ["To create systems capable of intelligent tasks", "To increase computer weight", "To eliminate all programming", "To store files only"],
  answer: 0,
  explanation: "AI aims to develop systems that can perform tasks such as learning, reasoning, problem-solving and decision-making."
},
{
  topic: "AI Fundamentals",
  question: "Which of the following is an example of Artificial Intelligence?",
  options: ["Traditional mechanical ruler", "Voice assistant", "Ordinary screwdriver", "Manual switch"],
  answer: 1,
  explanation: "Voice assistants use AI technologies such as speech recognition and natural language processing."
},
{
  topic: "AI Fundamentals",
  question: "What is the meaning of an intelligent agent in AI?",
  options: ["A system that perceives its environment and takes actions", "A device used only for storage", "A mechanical tool without control", "A computer monitor"],
  answer: 0,
  explanation: "An intelligent agent observes its environment through sensors or inputs and takes actions to achieve objectives."
},
{
  topic: "AI Fundamentals",
  question: "Which branch of AI enables computers to understand and process human language?",
  options: ["Computer Graphics", "Natural Language Processing", "Database Management", "Computer Networking"],
  answer: 1,
  explanation: "Natural Language Processing enables computers to process, understand and generate human language."
},
{
  topic: "Machine Learning Fundamentals",
  question: "What is Machine Learning?",
  options: ["A method of learning patterns from data", "A process of manufacturing computers", "A type of electrical wiring", "A method of manual calculation"],
  answer: 0,
  explanation: "Machine Learning is a branch of AI in which algorithms learn patterns from data to make predictions or decisions."
},
{
  topic: "Machine Learning Fundamentals",
  question: "What is the main purpose of training a machine learning model?",
  options: ["To learn patterns from data", "To increase hardware size", "To delete all datasets", "To replace the operating system"],
  answer: 0,
  explanation: "Training allows a model to learn relationships and patterns from examples in a dataset."
},
{
  topic: "Machine Learning Fundamentals",
  question: "What is a dataset in Machine Learning?",
  options: ["A collection of data used for analysis and model development", "A computer power supply", "A programming keyboard", "A mechanical component"],
  answer: 0,
  explanation: "A dataset is a structured collection of examples or observations used to train, validate or test machine learning models."
},
{
  topic: "Machine Learning Fundamentals",
  question: "What is the purpose of a test dataset?",
  options: ["To evaluate model performance on unseen data", "To train the model repeatedly", "To store source code", "To increase processor speed"],
  answer: 0,
  explanation: "A test dataset evaluates how well a trained model performs on data it has not previously seen."
},
{
  topic: "Machine Learning Fundamentals",
  question: "What is overfitting in Machine Learning?",
  options: ["When a model performs well on training data but poorly on unseen data", "When a model has no training data", "When a computer overheats", "When a dataset contains only numbers"],
  answer: 0,
  explanation: "Overfitting occurs when a model learns training data too closely, including noise, and fails to generalise well."
},
{
  topic: "Types of Machine Learning",
  question: "Which type of Machine Learning uses labelled training data?",
  options: ["Unsupervised Learning", "Supervised Learning", "Reinforcement Learning", "Random Learning"],
  answer: 1,
  explanation: "Supervised Learning uses labelled examples containing input data and corresponding target outputs."
},
{
  topic: "Types of Machine Learning",
  question: "Which type of learning discovers patterns in unlabelled data?",
  options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Manual Learning"],
  answer: 1,
  explanation: "Unsupervised Learning identifies patterns, structures or groups in data without predefined labels."
},
{
  topic: "Types of Machine Learning",
  question: "Which learning method uses rewards and penalties to improve decisions?",
  options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Transfer Learning"],
  answer: 2,
  explanation: "Reinforcement Learning trains an agent through interactions with an environment and feedback in the form of rewards or penalties."
},
{
  topic: "Types of Machine Learning",
  question: "Which algorithm is commonly used for classification tasks?",
  options: ["Decision Tree", "Linear Regression only", "File Compression", "Sorting Algorithm"],
  answer: 0,
  explanation: "Decision Trees can be used for classification by splitting data based on feature conditions."
},
{
  topic: "Types of Machine Learning",
  question: "Which algorithm is commonly used to predict a continuous numerical value?",
  options: ["Linear Regression", "K-Means Clustering", "Apriori", "Association Rule Mining"],
  answer: 0,
  explanation: "Linear Regression models the relationship between variables to predict continuous numerical values."
},
{
  topic: "Data Science and Data Preprocessing",
  question: "What is data preprocessing?",
  options: ["Cleaning and transforming data before analysis or modelling", "Deleting the entire dataset", "Manufacturing computer hardware", "Designing a website"],
  answer: 0,
  explanation: "Data preprocessing prepares raw data by handling missing values, inconsistencies and unsuitable formats."
},
{
  topic: "Data Science and Data Preprocessing",
  question: "What is a missing value in a dataset?",
  options: ["An unavailable or unrecorded data entry", "A perfectly valid measurement", "A machine learning algorithm", "A programming language"],
  answer: 0,
  explanation: "A missing value occurs when a data field has no recorded observation or information."
},
{
  topic: "Data Science and Data Preprocessing",
  question: "What is feature scaling?",
  options: ["Adjusting numerical features to comparable scales", "Increasing computer screen size", "Deleting all input variables", "Changing the programming language"],
  answer: 0,
  explanation: "Feature scaling transforms numerical variables to comparable ranges, helping certain machine learning algorithms."
},
{
  topic: "Data Science and Data Preprocessing",
  question: "What is the purpose of data visualisation?",
  options: ["To represent data graphically for easier understanding", "To encrypt every dataset", "To increase storage capacity", "To remove all numerical values"],
  answer: 0,
  explanation: "Data visualisation uses charts and graphs to identify trends, patterns and relationships."
},
{
  topic: "Data Science and Data Preprocessing",
  question: "Which technique is commonly used to divide a dataset into training and testing portions?",
  options: ["Train-test split", "Data encryption", "Image compression", "File renaming"],
  answer: 0,
  explanation: "Train-test splitting separates data into portions for model training and independent performance evaluation."
},
{
  topic: "Python Libraries for AI and ML",
  question: "Which Python library is widely used for numerical computing?",
  options: ["NumPy", "Flask", "Tkinter", "BeautifulSoup"],
  answer: 0,
  explanation: "NumPy provides efficient numerical operations and multidimensional array support in Python."
},
{
  topic: "Python Libraries for AI and ML",
  question: "Which Python library is commonly used for data manipulation and analysis?",
  options: ["Pandas", "Turtle", "Pygame", "Socket"],
  answer: 0,
  explanation: "Pandas provides data structures such as DataFrames for cleaning, manipulating and analysing datasets."
},
{
  topic: "Python Libraries for AI and ML",
  question: "Which Python library is commonly used for creating graphs and charts?",
  options: ["Matplotlib", "Requests", "OS", "Random"],
  answer: 0,
  explanation: "Matplotlib is a Python library used to create visualisations such as line charts, bar graphs and histograms."
},
{
  topic: "Python Libraries for AI and ML",
  question: "Which Python library provides many traditional Machine Learning algorithms?",
  options: ["Scikit-learn", "BeautifulSoup", "Pillow only", "PyGame"],
  answer: 0,
  explanation: "Scikit-learn provides tools for classification, regression, clustering, preprocessing and model evaluation."
},
{
  topic: "Python Libraries for AI and ML",
  question: "Which Python library is commonly used for deep learning?",
  options: ["TensorFlow", "OpenPyXL", "Requests", "CSV"],
  answer: 0,
  explanation: "TensorFlow is an open-source framework used to build and train machine learning and deep learning models."
},

{
  topic: "Deep Learning and Neural Networks",
  question: "What is Deep Learning?",
  options: ["A subset of Machine Learning using multi-layer neural networks", "A method of manual data entry", "A type of computer hardware", "A traditional database system"],
  answer: 0,
  explanation: "Deep Learning uses neural networks with multiple layers to learn complex patterns from large datasets."
},
{
  topic: "Deep Learning and Neural Networks",
  question: "What is an artificial neuron inspired by?",
  options: ["A biological neuron", "A mechanical gear", "An electric transformer", "A hydraulic pump"],
  answer: 0,
  explanation: "An artificial neuron is a computational unit inspired by how biological neurons process signals."
},
{
  topic: "Deep Learning and Neural Networks",
  question: "What is the function of an activation function in a neural network?",
  options: ["To introduce non-linearity into the network", "To store training datasets", "To increase screen resolution", "To connect a computer to the internet"],
  answer: 0,
  explanation: "Activation functions introduce non-linearity, allowing neural networks to learn complex relationships."
},
{
  topic: "Deep Learning and Neural Networks",
  question: "What is the purpose of backpropagation in neural networks?",
  options: ["To calculate gradients and update network weights", "To delete all neurons", "To increase computer memory", "To compress images"],
  answer: 0,
  explanation: "Backpropagation calculates how the loss changes with respect to network weights so that optimisation can improve the model."
},
{
  topic: "Deep Learning and Neural Networks",
  question: "Which neural network architecture is particularly suitable for image processing?",
  options: ["Convolutional Neural Network (CNN)", "Database Management System", "Decision Table only", "Simple Sorting Network"],
  answer: 0,
  explanation: "CNNs use convolutional layers to learn spatial features from images and are widely used in computer vision."
},
{
  topic: "Computer Vision",
  question: "What is Computer Vision?",
  options: ["A field that enables computers to interpret visual information", "A method of measuring electrical current", "A type of mechanical transmission", "A method of database storage"],
  answer: 0,
  explanation: "Computer Vision enables machines to process and understand images and videos."
},
{
  topic: "Computer Vision",
  question: "Which Python library is widely used for image processing and computer vision?",
  options: ["OpenCV", "Pandas only", "Flask", "BeautifulSoup"],
  answer: 0,
  explanation: "OpenCV provides tools for image processing, object detection, video analysis and computer vision applications."
},
{
  topic: "Computer Vision",
  question: "What is image classification?",
  options: ["Assigning an image to a predefined category", "Changing an image file name", "Increasing image file size", "Deleting image pixels"],
  answer: 0,
  explanation: "Image classification predicts the category or class to which an image belongs."
},
{
  topic: "Computer Vision",
  question: "What is object detection?",
  options: ["Identifying objects and locating them within an image", "Measuring image brightness only", "Converting text into audio", "Compressing a video file"],
  answer: 0,
  explanation: "Object detection identifies objects in an image and estimates their locations, commonly using bounding boxes."
},
{
  topic: "Computer Vision",
  question: "What is the main purpose of image segmentation?",
  options: ["To divide an image into meaningful regions or pixel groups", "To increase internet speed", "To calculate motor torque", "To remove a computer operating system"],
  answer: 0,
  explanation: "Image segmentation assigns pixels to meaningful regions or categories, helping systems understand object boundaries."
},
{
  topic: "Natural Language Processing",
  question: "What is the full form of NLP?",
  options: ["Natural Language Processing", "Network Learning Protocol", "Numerical Logic Programming", "Neural Link Processor"],
  answer: 0,
  explanation: "Natural Language Processing is a field of AI that enables computers to process and understand human language."
},
{
  topic: "Natural Language Processing",
  question: "What is tokenization in NLP?",
  options: ["Breaking text into smaller units such as words or tokens", "Encrypting computer hardware", "Converting images into pixels", "Increasing processor speed"],
  answer: 0,
  explanation: "Tokenization divides text into smaller units such as words, subwords or characters for language processing."
},
{
  topic: "Natural Language Processing",
  question: "What is sentiment analysis?",
  options: ["Identifying opinions or emotional tone in text", "Measuring electrical resistance", "Detecting motor speed", "Creating mechanical drawings"],
  answer: 0,
  explanation: "Sentiment analysis identifies whether a text expresses positive, negative or neutral opinions."
},
{
  topic: "Natural Language Processing",
  question: "Which AI application is commonly used for automatic translation between languages?",
  options: ["Machine Translation", "Image Compression", "Database Indexing", "Motor Control"],
  answer: 0,
  explanation: "Machine Translation uses language technologies to translate text or speech from one language into another."
},
{
  topic: "Natural Language Processing",
  question: "What is a chatbot?",
  options: ["A software application that interacts with users through conversation", "A mechanical cutting tool", "An electrical transformer", "A type of computer memory"],
  answer: 0,
  explanation: "A chatbot communicates with users through text or voice and may use predefined rules or AI models."
},
{
  topic: "AI Applications in Engineering",
  question: "How can AI help in predictive maintenance?",
  options: ["By analysing equipment data to predict possible failures", "By removing all machine sensors", "By increasing equipment weight", "By stopping all industrial operations"],
  answer: 0,
  explanation: "AI can analyse equipment condition data to identify patterns and predict possible failures before breakdowns occur."
},
{
  topic: "AI Applications in Engineering",
  question: "How is AI used in autonomous vehicles?",
  options: ["For perception, decision-making and navigation", "Only for changing vehicle colour", "Only for playing music", "For replacing vehicle tyres"],
  answer: 0,
  explanation: "AI helps autonomous vehicles interpret sensor information, detect objects, plan routes and make driving decisions."
},
{
  topic: "AI Applications in Engineering",
  question: "Which AI application helps robots recognise and avoid obstacles?",
  options: ["Computer Vision and intelligent navigation", "Manual data entry", "Text formatting", "Audio compression"],
  answer: 0,
  explanation: "Computer vision and intelligent navigation algorithms help robots detect obstacles and plan safer movements."
},
{
  topic: "AI Applications in Engineering",
  question: "How can Machine Learning improve industrial quality inspection?",
  options: ["By identifying defects from product images or sensor data", "By removing quality standards", "By increasing manual paperwork", "By disabling production sensors"],
  answer: 0,
  explanation: "Machine Learning models can identify patterns associated with product defects using images or production data."
},
{
  topic: "AI Applications in Engineering",
  question: "What is the role of AI in smart manufacturing?",
  options: ["To support intelligent monitoring, optimisation and decision-making", "To eliminate all industrial communication", "To stop data collection", "To replace every mechanical component"],
  answer: 0,
  explanation: "AI can analyse manufacturing data to improve process efficiency, quality control and production decisions."
},
{
  topic: "Generative AI and Future Technologies",
  question: "What is Generative AI?",
  options: ["AI that can generate new content such as text, images or code", "A system that only stores files", "A device used only for measuring voltage", "A traditional calculator"],
  answer: 0,
  explanation: "Generative AI models learn patterns from data and use them to create new content such as text, images, audio and code."
},
{
  topic: "Generative AI and Future Technologies",
  question: "What is a Large Language Model (LLM)?",
  options: ["An AI model trained to understand and generate human language", "A large mechanical machine", "A type of electrical motor", "A computer storage cable"],
  answer: 0,
  explanation: "LLMs are language models trained on large amounts of text to perform tasks such as answering questions and generating content."
},
{
  topic: "Generative AI and Future Technologies",
  question: "What is a prompt in Generative AI?",
  options: ["An instruction or input given to an AI model", "A type of computer processor", "A mechanical control lever", "A network cable"],
  answer: 0,
  explanation: "A prompt is the instruction, question or context supplied to a generative AI model to guide its output."
},
{
  topic: "Generative AI and Future Technologies",
  question: "What is an AI hallucination?",
  options: ["An AI-generated response that is incorrect or unsupported but presented as factual", "A computer hardware failure", "A method of data encryption", "A type of image sensor"],
  answer: 0,
  explanation: "An AI hallucination occurs when a model generates information that may sound convincing but is false or unsupported."
},
{
  topic: "Generative AI and Future Technologies",
  question: "Why is human oversight important when using AI systems?",
  options: ["To verify outputs, manage risks and make responsible decisions", "To prevent all data collection", "To eliminate the need for testing", "To ensure AI never makes predictions"],
  answer: 0,
  explanation: "Human oversight helps verify AI outputs, identify errors, address risks and maintain accountability."
}
  ],

  embedded_iot: [
{
  topic: "Embedded Systems Fundamentals",
  question: "What is an embedded system?",
  options: ["A dedicated computer system designed for a specific function", "A general-purpose desktop computer only", "A mechanical device without electronics", "A computer network without hardware"],
  answer: 0,
  explanation: "An embedded system combines hardware and software to perform a specific function within a larger system."
},
{
  topic: "Embedded Systems Fundamentals",
  question: "Which of the following is an example of an embedded system?",
  options: ["Automatic washing machine controller", "Ordinary wooden chair", "Manual screwdriver", "Paper notebook"],
  answer: 0,
  explanation: "A washing machine controller uses an embedded processor to control functions such as water filling, washing and spinning."
},
{
  topic: "Embedded Systems Fundamentals",
  question: "What is the primary purpose of firmware?",
  options: ["To provide low-level control of hardware", "To design mechanical structures", "To increase screen brightness only", "To replace all electronic components"],
  answer: 0,
  explanation: "Firmware is software stored in non-volatile memory that controls and manages hardware functions."
},
{
  topic: "Embedded Systems Fundamentals",
  question: "Which memory retains stored information even when power is switched off?",
  options: ["RAM", "ROM", "Cache only", "CPU register"],
  answer: 1,
  explanation: "ROM is non-volatile memory that retains its stored information even without electrical power."
},
{
  topic: "Embedded Systems Fundamentals",
  question: "What does GPIO stand for?",
  options: ["General Purpose Input/Output", "General Program Internal Operation", "Global Processor Input Output", "Generated Power Interface Output"],
  answer: 0,
  explanation: "GPIO pins are configurable microcontroller pins used to receive digital inputs or provide digital outputs."
},
{
  topic: "Microcontrollers and Microprocessors",
  question: "What is the main difference between a microcontroller and a microprocessor?",
  options: ["A microcontroller integrates CPU, memory and peripherals on a chip", "A microprocessor always contains all peripherals internally", "A microcontroller cannot execute programs", "Both are purely mechanical devices"],
  answer: 0,
  explanation: "A microcontroller typically integrates a processor, memory and peripherals on a single chip for embedded applications."
},
{
  topic: "Microcontrollers and Microprocessors",
  question: "Which microcontroller is commonly used on the Arduino UNO R3 board?",
  options: ["ATmega328P", "Intel Core i7", "AMD Ryzen 9", "ESP8266 only"],
  answer: 0,
  explanation: "The classic Arduino UNO R3 uses the ATmega328P microcontroller as its main controller."
},
{
  topic: "Microcontrollers and Microprocessors",
  question: "What is the function of an ADC in a microcontroller?",
  options: ["To convert analog signals into digital values", "To convert digital data into mechanical motion", "To increase memory capacity", "To generate compressed air"],
  answer: 0,
  explanation: "An Analog-to-Digital Converter converts continuous analog signals into digital values that a processor can read."
},
{
  topic: "Microcontrollers and Microprocessors",
  question: "What is the purpose of a microcontroller timer?",
  options: ["To measure time intervals and generate timing events", "To store permanent files", "To increase sensor size", "To produce hydraulic pressure"],
  answer: 0,
  explanation: "Timers are used for time measurement, delays, event scheduling and waveform generation."
},
{
  topic: "Microcontrollers and Microprocessors",
  question: "What is an interrupt in a microcontroller?",
  options: ["A signal that requests the processor to handle an event", "A method of permanently switching off memory", "A mechanical connection", "A type of power transformer"],
  answer: 0,
  explanation: "An interrupt temporarily redirects processor execution to an interrupt service routine to handle an event."
},
{
  topic: "Arduino Programming",
  question: "Which programming language is commonly used in Arduino sketches?",
  options: ["C/C++", "HTML only", "SQL only", "CSS only"],
  answer: 0,
  explanation: "Arduino sketches are generally written using a C/C++-based language and the Arduino framework."
},
{
  topic: "Arduino Programming",
  question: "Which Arduino function runs once when a program starts?",
  options: ["setup()", "loop()", "delay()", "digitalWrite()"],
  answer: 0,
  explanation: "The setup() function executes once after the Arduino board starts or resets."
},
{
  topic: "Arduino Programming",
  question: "Which Arduino function executes repeatedly after setup()?",
  options: ["setup()", "loop()", "pinMode()", "analogRead()"],
  answer: 1,
  explanation: "The loop() function repeatedly executes the main program instructions while the Arduino is running."
},
{
  topic: "Arduino Programming",
  question: "Which Arduino function is used to configure a pin as INPUT or OUTPUT?",
  options: ["pinMode()", "digitalRead()", "delay()", "Serial.print()"],
  answer: 0,
  explanation: "The pinMode() function configures a digital pin as an input or output."
},
{
  topic: "Arduino Programming",
  question: "Which Arduino function reads the state of a digital input pin?",
  options: ["digitalWrite()", "digitalRead()", "analogWrite()", "delay()"],
  answer: 1,
  explanation: "digitalRead() reads the HIGH or LOW logic state of a configured digital input pin."
},
{
  topic: "Raspberry Pi and ESP32",
  question: "What type of device is Raspberry Pi?",
  options: ["Single-board computer", "Mechanical actuator", "Temperature sensor", "Power transformer"],
  answer: 0,
  explanation: "Raspberry Pi is a compact single-board computer capable of running operating systems and applications."
},
{
  topic: "Raspberry Pi and ESP32",
  question: "Which operating system is commonly used on Raspberry Pi?",
  options: ["Raspberry Pi OS", "MS-DOS only", "PLC Ladder OS", "Android BIOS"],
  answer: 0,
  explanation: "Raspberry Pi OS is an operating system based on Debian Linux and designed for Raspberry Pi computers."
},
{
  topic: "Raspberry Pi and ESP32",
  question: "Which connectivity feature is commonly integrated into the ESP32?",
  options: ["Wi-Fi and Bluetooth", "Only VGA output", "Only optical fibre", "Only HDMI input"],
  answer: 0,
  explanation: "Many ESP32 variants include integrated Wi-Fi and Bluetooth capabilities for connected embedded applications."
},
{
  topic: "Raspberry Pi and ESP32",
  question: "Which platform is commonly used to develop and upload programs to ESP32 boards?",
  options: ["Arduino IDE", "MS Paint", "Microsoft Word", "Adobe Photoshop"],
  answer: 0,
  explanation: "Arduino IDE supports ESP32 development when the appropriate ESP32 board package is installed."
},
{
  topic: "Raspberry Pi and ESP32",
  question: "What is a major advantage of ESP32 in IoT applications?",
  options: ["Integrated wireless connectivity and microcontroller features", "It does not require electrical power", "It works without firmware", "It contains a mechanical gearbox"],
  answer: 0,
  explanation: "ESP32 combines microcontroller capabilities with wireless connectivity, making it suitable for IoT devices."
},
{
  topic: "Sensors and Interfacing",
  question: "Which sensor is commonly used to measure temperature?",
  options: ["LM35", "LDR", "IR receiver only", "Rotary encoder"],
  answer: 0,
  explanation: "LM35 is an analog temperature sensor whose output voltage varies linearly with temperature in Celsius."
},
{
  topic: "Sensors and Interfacing",
  question: "Which sensor is commonly used to detect obstacles in an Arduino-based robot?",
  options: ["Ultrasonic sensor", "Thermocouple", "Humidity sensor only", "Current transformer"],
  answer: 0,
  explanation: "An ultrasonic sensor measures the distance to objects using reflected ultrasonic sound waves."
},
{
  topic: "Sensors and Interfacing",
  question: "What is the purpose of a pull-up resistor in a digital input circuit?",
  options: ["To maintain a defined HIGH logic level when the input is otherwise floating", "To increase motor speed", "To convert AC into DC", "To measure temperature"],
  answer: 0,
  explanation: "A pull-up resistor prevents a digital input from floating by holding it at a defined HIGH level when no active LOW signal is applied."
},
{
  topic: "Sensors and Interfacing",
  question: "Which component is commonly used to drive a DC motor from a microcontroller?",
  options: ["Motor driver IC", "LDR", "Thermistor", "Crystal oscillator only"],
  answer: 0,
  explanation: "A motor driver provides the current and switching capability needed to control a DC motor from low-power controller pins."
},
{
  topic: "Sensors and Interfacing",
  question: "Why is a current-limiting resistor connected in series with an LED?",
  options: ["To limit current and protect the LED", "To increase LED current without limit", "To measure distance", "To store program instructions"],
  answer: 0,
  explanation: "A series resistor limits current through the LED and helps prevent damage due to excessive current."
},

{
  topic: "Embedded C and Programming",
  question: "What is the main purpose of the volatile keyword in Embedded C?",
  options: ["To indicate that a variable may change unexpectedly outside normal program flow", "To permanently delete a variable", "To increase processor clock speed", "To convert an integer into a string"],
  answer: 0,
  explanation: "The volatile keyword tells the compiler that a variable may change unexpectedly, such as through hardware registers or interrupts."
},
{
  topic: "Embedded C and Programming",
  question: "Which data type is commonly used to store an 8-bit unsigned value in Embedded C?",
  options: ["uint8_t", "float64", "double", "void"],
  answer: 0,
  explanation: "uint8_t represents an unsigned 8-bit integer and is commonly used in embedded programming."
},
{
  topic: "Embedded C and Programming",
  question: "What is the purpose of bitwise AND (&) in embedded programming?",
  options: ["To perform bit-level masking and operations", "To add two floating-point numbers", "To display an image", "To create a network connection"],
  answer: 0,
  explanation: "Bitwise AND operates on individual bits and is commonly used to mask or check specific bits in hardware registers."
},
{
  topic: "Embedded C and Programming",
  question: "What is an Interrupt Service Routine (ISR)?",
  options: ["A function executed to handle an interrupt event", "A function used only to print text", "A hardware cooling component", "A type of permanent memory"],
  answer: 0,
  explanation: "An ISR is a special routine that executes when an interrupt occurs and handles the corresponding event."
},
{
  topic: "Embedded C and Programming",
  question: "Why is memory management important in embedded systems?",
  options: ["Because embedded devices often have limited memory resources", "Because embedded systems have unlimited RAM", "Because memory is not used in embedded devices", "Because it replaces all sensors"],
  answer: 0,
  explanation: "Embedded systems often operate with limited RAM and storage, so efficient memory use improves reliability and performance."
},
{
  topic: "Communication Protocols",
  question: "What is the main purpose of UART communication?",
  options: ["Serial data communication between devices", "Mechanical power transmission", "Temperature measurement", "Wireless charging"],
  answer: 0,
  explanation: "UART is an asynchronous serial communication interface commonly used to exchange data between embedded devices."
},
{
  topic: "Communication Protocols",
  question: "How many communication wires are typically used for data transfer in basic I2C?",
  options: ["Two", "One", "Four", "Eight"],
  answer: 0,
  explanation: "I2C uses two main signal lines: SDA for data and SCL for clock."
},
{
  topic: "Communication Protocols",
  question: "Which communication protocol commonly uses MOSI, MISO, SCLK and SS signals?",
  options: ["SPI", "UART", "I2C", "CAN"],
  answer: 0,
  explanation: "SPI is a synchronous serial protocol that commonly uses MOSI, MISO, SCLK and chip-select signals."
},
{
  topic: "Communication Protocols",
  question: "Which communication protocol is widely used in automotive electronic networks?",
  options: ["CAN", "HDMI", "VGA", "FTP"],
  answer: 0,
  explanation: "Controller Area Network (CAN) is widely used in vehicles for reliable communication between electronic control units."
},
{
  topic: "Communication Protocols",
  question: "What is the main advantage of I2C communication?",
  options: ["Multiple devices can communicate using two shared signal lines", "It requires a separate data wire for every device", "It works only with mechanical switches", "It does not support addressing"],
  answer: 0,
  explanation: "I2C allows multiple addressed devices to share the SDA and SCL lines, reducing wiring requirements."
},
{
  topic: "IoT Fundamentals",
  question: "What does IoT stand for?",
  options: ["Internet of Things", "Input Output Technology", "Integrated Operating Terminal", "Internal Online Transfer"],
  answer: 0,
  explanation: "Internet of Things refers to physical devices connected to networks that collect and exchange data."
},
{
  topic: "IoT Fundamentals",
  question: "What is the main role of an IoT gateway?",
  options: ["To connect IoT devices with other networks or cloud services", "To generate mechanical motion", "To replace every sensor", "To increase battery size"],
  answer: 0,
  explanation: "An IoT gateway connects local devices with wider networks and can handle protocol conversion, data processing and communication."
},
{
  topic: "IoT Fundamentals",
  question: "Which protocol is commonly used for lightweight messaging in IoT systems?",
  options: ["MQTT", "HDMI", "VGA", "SATA"],
  answer: 0,
  explanation: "MQTT is a lightweight publish-subscribe messaging protocol designed for devices and networks with limited resources."
},
{
  topic: "IoT Fundamentals",
  question: "What is cloud computing in an IoT system?",
  options: ["Using remote internet-based servers to store and process data", "Storing data only in a mechanical device", "Operating without any network", "Generating electrical power from clouds"],
  answer: 0,
  explanation: "Cloud computing provides remote storage, processing and services that IoT applications can access through a network."
},
{
  topic: "IoT Fundamentals",
  question: "What is the purpose of a sensor node in an IoT network?",
  options: ["To collect environmental or physical data", "To manufacture microcontrollers", "To supply hydraulic pressure", "To replace the internet"],
  answer: 0,
  explanation: "A sensor node collects information from its environment and communicates the data to other devices or systems."
},
{
  topic: "Real-Time Operating Systems",
  question: "What does RTOS stand for?",
  options: ["Real-Time Operating System", "Remote Terminal Output System", "Rapid Transfer Operating Service", "Real-Time Optical Sensor"],
  answer: 0,
  explanation: "An RTOS is an operating system designed to manage tasks and respond to events within defined timing constraints."
},
{
  topic: "Real-Time Operating Systems",
  question: "What is a task in an RTOS?",
  options: ["An independent unit of program execution", "A mechanical gear", "A type of battery", "A network cable"],
  answer: 0,
  explanation: "A task is a schedulable unit of execution managed by the RTOS."
},
{
  topic: "Real-Time Operating Systems",
  question: "What is task scheduling in an RTOS?",
  options: ["Selecting which task should execute and when", "Increasing processor size", "Deleting all program instructions", "Measuring room temperature"],
  answer: 0,
  explanation: "Task scheduling determines the order and timing in which tasks receive processor time."
},
{
  topic: "Real-Time Operating Systems",
  question: "What is the purpose of a semaphore in an RTOS?",
  options: ["To coordinate task synchronisation and resource access", "To increase motor torque", "To measure voltage", "To store images"],
  answer: 0,
  explanation: "Semaphores help coordinate tasks and manage access to shared resources or signal events."
},
{
  topic: "Real-Time Operating Systems",
  question: "What is a real-time system?",
  options: ["A system that must respond within specified timing constraints", "A system that never uses a processor", "A system that only stores historical data", "A system that operates without software"],
  answer: 0,
  explanation: "A real-time system must produce responses within defined deadlines, not merely produce correct results eventually."
},
{
  topic: "Embedded Applications and Troubleshooting",
  question: "Which tool is commonly used to debug embedded hardware signals?",
  options: ["Oscilloscope", "Paint application", "Word processor", "Spreadsheet only"],
  answer: 0,
  explanation: "An oscilloscope displays electrical signals over time and helps diagnose timing, voltage and waveform problems."
},
{
  topic: "Embedded Applications and Troubleshooting",
  question: "What is the purpose of a watchdog timer in an embedded system?",
  options: ["To reset or recover the system if software stops responding", "To increase display brightness", "To measure object distance", "To generate audio signals only"],
  answer: 0,
  explanation: "A watchdog timer detects when software fails to refresh it within a specified period and can trigger a system reset."
},
{
  topic: "Embedded Applications and Troubleshooting",
  question: "What is bootloader software used for in an embedded device?",
  options: ["To initialise the system and help load or update application firmware", "To measure motor speed", "To control hydraulic pressure only", "To increase sensor sensitivity"],
  answer: 0,
  explanation: "A bootloader runs during startup and can initialise hardware or load and update application firmware."
},
{
  topic: "Embedded Applications and Troubleshooting",
  question: "What is the purpose of a PCB in an embedded system?",
  options: ["To mechanically support and electrically connect electronic components", "To generate compressed air", "To measure distance using sound", "To replace the microcontroller program"],
  answer: 0,
  explanation: "A Printed Circuit Board provides physical mounting and electrical connections between electronic components."
},
{
  topic: "Embedded Applications and Troubleshooting",
  question: "Which application combines sensors, a microcontroller and wireless communication to monitor environmental conditions remotely?",
  options: ["IoT-based monitoring system", "Manual mechanical lathe", "Traditional hand tool", "Standalone paper record"],
  answer: 0,
  explanation: "An IoT monitoring system collects sensor data using a controller and transmits it wirelessly for remote monitoring."
}
   ],

   power_electronics: [
{
  topic: "Power Electronics Fundamentals",
  question: "What is Power Electronics?",
  options: ["The application of electronic devices to control and convert electrical power", "The study of mechanical gears only", "The design of building structures", "The study of chemical reactions"],
  answer: 0,
  explanation: "Power Electronics deals with the conversion and control of electrical energy using semiconductor switching devices."
},
{
  topic: "Power Electronics Fundamentals",
  question: "What is the main purpose of a power electronic converter?",
  options: ["To convert electrical energy from one form to another", "To increase mechanical friction", "To store mechanical energy only", "To measure room temperature"],
  answer: 0,
  explanation: "Power electronic converters change electrical power from one form to another, such as AC to DC or DC to AC."
},
{
  topic: "Power Electronics Fundamentals",
  question: "Which of the following is an application of Power Electronics?",
  options: ["Variable frequency motor drive", "Mechanical hand saw", "Wooden furniture", "Manual measuring scale"],
  answer: 0,
  explanation: "Variable frequency drives use power electronic converters to control AC motor speed."
},
{
  topic: "Power Electronics Fundamentals",
  question: "What is the main advantage of using semiconductor switches in power converters?",
  options: ["Efficient control of electrical power", "Unlimited energy generation", "Elimination of electrical circuits", "Increase in mechanical weight"],
  answer: 0,
  explanation: "Semiconductor switches can control electrical power efficiently by operating mainly in ON and OFF states."
},
{
  topic: "Power Electronics Fundamentals",
  question: "Which quantity represents the rate at which electrical energy is transferred?",
  options: ["Power", "Resistance", "Capacitance", "Inductance"],
  answer: 0,
  explanation: "Electrical power is the rate of energy transfer and is measured in watts."
},
{
  topic: "Power Semiconductor Devices",
  question: "What is the full form of SCR?",
  options: ["Silicon Controlled Rectifier", "Semiconductor Current Resistor", "Switching Control Relay", "Silicon Capacitor Regulator"],
  answer: 0,
  explanation: "SCR stands for Silicon Controlled Rectifier, a thyristor device used for controlled power switching."
},
{
  topic: "Power Semiconductor Devices",
  question: "Which terminal is used to trigger an SCR into conduction?",
  options: ["Gate", "Anode only", "Cathode only", "Collector"],
  answer: 0,
  explanation: "A suitable gate pulse triggers an SCR into conduction when it is forward biased."
},
{
  topic: "Power Semiconductor Devices",
  question: "Which semiconductor device is widely used as a controlled switch in modern power converters?",
  options: ["IGBT", "LDR", "Thermistor", "Photodiode"],
  answer: 0,
  explanation: "IGBTs combine the gate-controlled operation of a MOSFET with the conduction characteristics of a bipolar transistor."
},
{
  topic: "Power Semiconductor Devices",
  question: "What is the main function of a power diode?",
  options: ["To allow current flow primarily in one direction", "To amplify sound signals", "To store magnetic energy", "To measure temperature"],
  answer: 0,
  explanation: "A power diode conducts current in the forward direction and blocks it in the reverse direction within its ratings."
},
{
  topic: "Power Semiconductor Devices",
  question: "Which device is a voltage-controlled power semiconductor switch?",
  options: ["MOSFET", "Ordinary fuse", "Mechanical switch only", "Resistor"],
  answer: 0,
  explanation: "A MOSFET is controlled by its gate-to-source voltage and is widely used in switching power circuits."
},
{
  topic: "Rectifiers",
  question: "What is the main function of a rectifier?",
  options: ["To convert AC into DC", "To convert DC into AC", "To convert electrical energy into sound only", "To increase mechanical speed"],
  answer: 0,
  explanation: "A rectifier converts alternating current into unidirectional or DC output."
},
{
  topic: "Rectifiers",
  question: "How many diodes are generally used in a single-phase bridge rectifier?",
  options: ["Two", "Three", "Four", "Six"],
  answer: 2,
  explanation: "A conventional single-phase bridge rectifier uses four diodes to provide full-wave rectification."
},
{
  topic: "Rectifiers",
  question: "Which rectifier converts both half-cycles of an AC input into a unidirectional output?",
  options: ["Half-wave rectifier", "Full-wave rectifier", "Voltage divider", "DC chopper"],
  answer: 1,
  explanation: "A full-wave rectifier uses both positive and negative half-cycles of the AC input."
},
{
  topic: "Rectifiers",
  question: "What is the main purpose of a filter circuit connected after a rectifier?",
  options: ["To reduce ripple in the DC output", "To increase AC frequency", "To reverse the current direction", "To increase transformer weight"],
  answer: 0,
  explanation: "A filter circuit reduces variations or ripple in the rectified output to produce smoother DC."
},
{
  topic: "Rectifiers",
  question: "Which component is commonly used in a rectifier filter circuit?",
  options: ["Capacitor", "Push button", "Contactor", "Limit switch"],
  answer: 0,
  explanation: "A capacitor stores and releases electrical energy to reduce voltage ripple in a rectifier output."
},
{
  topic: "DC-DC Converters",
  question: "What is a DC-DC converter?",
  options: ["A circuit that converts one DC voltage level into another", "A device that converts AC into sound", "A mechanical speed reducer", "A temperature measuring instrument"],
  answer: 0,
  explanation: "DC-DC converters regulate or change DC voltage levels for electronic and electrical applications."
},
{
  topic: "DC-DC Converters",
  question: "Which converter is used to step down a DC voltage?",
  options: ["Buck converter", "Boost converter", "Inverter", "Cycloconverter"],
  answer: 0,
  explanation: "A buck converter produces a lower DC output voltage than its input under normal operating conditions."
},
{
  topic: "DC-DC Converters",
  question: "Which converter is used to step up a DC voltage?",
  options: ["Buck converter", "Boost converter", "Rectifier", "AC voltage controller"],
  answer: 1,
  explanation: "A boost converter increases the DC voltage from its input to a higher output level."
},
{
  topic: "DC-DC Converters",
  question: "Which converter can produce an output voltage magnitude either higher or lower than its input with reversed polarity?",
  options: ["Buck-boost converter", "Half-wave rectifier", "Single-phase bridge rectifier", "AC voltage controller"],
  answer: 0,
  explanation: "A conventional inverting buck-boost converter can provide an output voltage magnitude above or below the input with opposite polarity."
},
{
  topic: "DC-DC Converters",
  question: "Which component stores energy in a magnetic field in a DC-DC converter?",
  options: ["Inductor", "Resistor", "Fuse", "LED"],
  answer: 0,
  explanation: "An inductor stores energy in its magnetic field and transfers energy during converter switching cycles."
},
{
  topic: "Inverters",
  question: "What is the main function of an inverter?",
  options: ["To convert DC into AC", "To convert AC into DC", "To measure current only", "To store electrical charge only"],
  answer: 0,
  explanation: "An inverter converts direct current into alternating current at a required voltage and frequency."
},
{
  topic: "Inverters",
  question: "Which power electronic device is commonly used in modern voltage source inverters?",
  options: ["IGBT", "LDR", "Thermocouple", "Ordinary resistor"],
  answer: 0,
  explanation: "IGBTs are widely used in voltage source inverters for controlled high-power switching."
},
{
  topic: "Inverters",
  question: "What is a voltage source inverter (VSI)?",
  options: ["An inverter supplied from a DC source with relatively stiff voltage", "A rectifier supplied only by a current source", "A mechanical transmission system", "A device used only for temperature measurement"],
  answer: 0,
  explanation: "A voltage source inverter operates from a DC source whose voltage is maintained relatively constant."
},
{
  topic: "Inverters",
  question: "What is the purpose of an inverter in a solar power system?",
  options: ["To convert DC from solar panels into usable AC", "To convert sunlight into mechanical pressure", "To increase solar panel weight", "To measure wind speed"],
  answer: 0,
  explanation: "Solar panels produce DC electricity, and an inverter converts it into AC suitable for loads or grid connection."
},
{
  topic: "Inverters",
  question: "What does the term switching frequency refer to in an inverter?",
  options: ["The rate at which semiconductor switches change their states", "The speed of a mechanical gearbox", "The frequency of room temperature changes", "The number of battery cells"],
  answer: 0,
  explanation: "Switching frequency is the rate at which power semiconductor devices are switched ON and OFF in a converter."
},
{
  topic: "PWM Techniques",
  question: "What does PWM stand for?",
  options: ["Pulse Width Modulation", "Power Wave Measurement", "Phase Wire Management", "Pulse Watt Monitoring"],
  answer: 0,
  explanation: "Pulse Width Modulation controls average output voltage or power by varying the ON-time of a switching signal."
},
{
  topic: "PWM Techniques",
  question: "What is the duty cycle of a PWM signal?",
  options: ["Ratio of ON-time to total switching period", "Ratio of voltage to resistance", "Number of motor poles", "Total number of switching devices"],
  answer: 0,
  explanation: "Duty cycle is the percentage of one switching period for which the signal remains ON."
},
{
  topic: "PWM Techniques",
  question: "What happens to the average output voltage of an ideal buck converter when its duty cycle increases?",
  options: ["It increases", "It decreases", "It always becomes zero", "It remains unchanged"],
  answer: 0,
  explanation: "For an ideal buck converter operating in continuous conduction mode, output voltage is approximately equal to duty cycle multiplied by input voltage."
},
{
  topic: "PWM Techniques",
  question: "Which PWM technique is widely used in three-phase inverters?",
  options: ["Sinusoidal PWM", "Random text modulation", "Mechanical modulation", "Thermal modulation"],
  answer: 0,
  explanation: "Sinusoidal Pulse Width Modulation uses a sinusoidal reference signal to control inverter switching and produce an AC output."
},
{
  topic: "PWM Techniques",
  question: "What is the main advantage of PWM in motor speed control?",
  options: ["Efficient control of average voltage supplied to the motor", "Elimination of all electrical losses", "Removal of the motor controller", "Generation of unlimited power"],
  answer: 0,
  explanation: "PWM controls the average voltage applied to a motor efficiently by switching the supply ON and OFF."
},
{
  topic: "DC Motor Drives",
  question: "What is a DC motor drive?",
  options: ["A system used to control the speed, torque or direction of a DC motor", "A mechanical bearing only", "A device used only to measure temperature", "A type of transformer"],
  answer: 0,
  explanation: "A DC motor drive regulates motor operation by controlling electrical input parameters such as armature voltage or field current."
},
{
  topic: "DC Motor Drives",
  question: "Which method is commonly used to control the speed of a DC motor?",
  options: ["Armature voltage control", "Changing the motor colour", "Increasing shaft length", "Changing bearing material only"],
  answer: 0,
  explanation: "Armature voltage control is commonly used to regulate the speed of a DC motor, particularly below its base speed."
},
{
  topic: "DC Motor Drives",
  question: "What is the function of an H-bridge motor driver?",
  options: ["To control the direction of DC motor rotation", "To measure temperature", "To convert AC into three-phase power only", "To store electrical energy"],
  answer: 0,
  explanation: "An H-bridge changes the polarity of the voltage applied to a DC motor, allowing forward and reverse rotation."
},
{
  topic: "DC Motor Drives",
  question: "Which parameter is directly related to the torque produced by a separately excited DC motor?",
  options: ["Armature current", "Room temperature only", "Cable length only", "Motor colour"],
  answer: 0,
  explanation: "For a separately excited DC motor with constant field flux, electromagnetic torque is proportional to armature current."
},
{
  topic: "DC Motor Drives",
  question: "What is regenerative braking in an electric motor drive?",
  options: ["Converting mechanical energy into electrical energy and returning it to the supply or storage system", "Increasing mechanical friction only", "Disconnecting all sensors", "Increasing motor temperature deliberately"],
  answer: 0,
  explanation: "Regenerative braking allows a motor operating as a generator to recover energy during deceleration."
},
{
  topic: "AC Motor Drives",
  question: "Which motor is commonly used in industrial AC drive applications?",
  options: ["Three-phase induction motor", "Small permanent LED", "Thermocouple", "Solenoid valve only"],
  answer: 0,
  explanation: "Three-phase induction motors are widely used in industrial drives because of their rugged construction and reliability."
},
{
  topic: "AC Motor Drives",
  question: "What is the purpose of a soft starter?",
  options: ["To reduce starting current and mechanical stress during motor starting", "To increase starting current suddenly", "To measure motor insulation only", "To reverse the supply frequency continuously"],
  answer: 0,
  explanation: "A soft starter gradually increases the voltage supplied to an AC motor during starting, reducing inrush current and mechanical stress."
},
{
  topic: "AC Motor Drives",
  question: "What is slip in an induction motor?",
  options: ["The difference between synchronous speed and rotor speed relative to synchronous speed", "The difference between motor weight and shaft length", "The ratio of voltage to resistance", "The number of stator slots"],
  answer: 0,
  explanation: "Slip is calculated as (synchronous speed − rotor speed) divided by synchronous speed."
},
{
  topic: "AC Motor Drives",
  question: "Which device is commonly used to control the speed of an AC induction motor?",
  options: ["Variable Frequency Drive", "Fixed resistor only", "Mechanical fuse", "Temperature indicator"],
  answer: 0,
  explanation: "A VFD controls the frequency and usually the voltage supplied to an AC motor to regulate its speed."
},
{
  topic: "AC Motor Drives",
  question: "What is the main purpose of vector control in AC motor drives?",
  options: ["To provide precise control of motor torque and flux", "To measure ambient humidity", "To increase motor weight", "To eliminate the motor stator"],
  answer: 0,
  explanation: "Vector control, also called field-oriented control, independently controls flux and torque-producing current components."
},
{
  topic: "VFD and Motor Control",
  question: "What does VFD stand for?",
  options: ["Variable Frequency Drive", "Voltage Flow Detector", "Virtual Force Device", "Variable Field Display"],
  answer: 0,
  explanation: "A Variable Frequency Drive controls AC motor speed by varying the frequency supplied to the motor."
},
{
  topic: "VFD and Motor Control",
  question: "Which stage of a typical AC VFD converts incoming AC supply into DC?",
  options: ["Rectifier stage", "Inverter stage", "Mechanical coupling", "Cooling fan"],
  answer: 0,
  explanation: "The rectifier stage converts the incoming AC supply into DC for the intermediate DC link."
},
{
  topic: "VFD and Motor Control",
  question: "What is the function of the DC link in a typical VFD?",
  options: ["To smooth and store energy in the intermediate DC circuit", "To directly measure shaft torque", "To generate mechanical motion", "To change the number of motor poles"],
  answer: 0,
  explanation: "The DC link uses components such as capacitors and sometimes inductors to smooth and stabilise the intermediate DC supply."
},
{
  topic: "VFD and Motor Control",
  question: "Why is the voltage-to-frequency ratio (V/f) maintained approximately constant in a basic induction motor drive below base speed?",
  options: ["To maintain approximately constant motor flux", "To increase motor resistance", "To eliminate all current flow", "To keep the motor temperature at zero"],
  answer: 0,
  explanation: "Maintaining an approximately constant V/f ratio helps maintain the air-gap flux of an induction motor below base speed."
},
{
  topic: "VFD and Motor Control",
  question: "Which parameter is commonly configured in a VFD to control motor acceleration time?",
  options: ["Acceleration ramp time", "Cable colour", "Bearing diameter", "Enclosure weight"],
  answer: 0,
  explanation: "The acceleration ramp setting determines how quickly the VFD increases motor frequency and speed toward the target value."
},
{
  topic: "Industrial Applications and Power Control",
  question: "Which power electronic converter is commonly used in an electric vehicle traction system?",
  options: ["DC-AC inverter", "Single resistor", "Mechanical relay only", "Temperature sensor"],
  answer: 0,
  explanation: "An inverter converts battery DC power into controlled AC power for many electric vehicle traction motors."
},
{
  topic: "Industrial Applications and Power Control",
  question: "What is the purpose of an Uninterruptible Power Supply (UPS)?",
  options: ["To provide backup power when the main supply fails", "To increase motor speed mechanically", "To measure fluid pressure", "To generate compressed air"],
  answer: 0,
  explanation: "A UPS provides temporary backup power to connected equipment during interruptions in the main electrical supply."
},
{
  topic: "Industrial Applications and Power Control",
  question: "Which power electronic converter is commonly used in solar photovoltaic systems to connect DC output to an AC grid?",
  options: ["Grid-tied inverter", "Half-wave rectifier only", "Buck converter only", "Manual switch"],
  answer: 0,
  explanation: "A grid-tied inverter converts solar DC power into synchronised AC power suitable for grid connection."
},
{
  topic: "Industrial Applications and Power Control",
  question: "What is the purpose of power factor correction in electrical systems?",
  options: ["To improve power factor and reduce unnecessary reactive power demand", "To increase electrical resistance", "To eliminate the need for electrical protection", "To convert every AC supply into DC"],
  answer: 0,
  explanation: "Power factor correction reduces reactive power demand and can improve system efficiency and utilisation of electrical equipment."
},
{
  topic: "Industrial Applications and Power Control",
  question: "Which protection is important in an industrial motor drive to prevent damage from excessive current?",
  options: ["Overcurrent protection", "Decorative lighting", "Mechanical painting", "Display brightness control"],
  answer: 0,
  explanation: "Overcurrent protection detects excessive current and helps protect power semiconductor devices, motors and associated circuits."
}
  ],

  control_systems: [
  {
    topic: "Control Systems Fundamentals",
    question: "What is the primary purpose of a control system?",
    options: [
      "To control the behaviour of a system",
      "To increase system weight",
      "To eliminate all electrical components",
      "To store mechanical energy"
    ],
    answer: 0,
    explanation: "A control system manages and regulates system behaviour to achieve the desired output."
  },
  {
    topic: "Control Systems Fundamentals",
    question: "Which of the following is an example of an automatic control system?",
    options: [
      "Manual hand pump",
      "Automatic room temperature controller",
      "Manual door lock",
      "Ordinary hand tool"
    ],
    answer: 1,
    explanation: "An automatic temperature controller regulates room temperature without continuous human intervention."
  },
  {
    topic: "Control Systems Fundamentals",
    question: "What is the desired output value of a control system generally called?",
    options: [
      "Disturbance",
      "Reference input",
      "Noise",
      "Error signal"
    ],
    answer: 1,
    explanation: "The reference input represents the desired value or target output of a control system."
  },
  {
    topic: "Control Systems Fundamentals",
    question: "What is a disturbance in a control system?",
    options: [
      "Desired output",
      "External influence that affects system performance",
      "Reference signal",
      "Feedback sensor"
    ],
    answer: 1,
    explanation: "A disturbance is an unwanted input that can affect the performance of a control system."
  },
  {
    topic: "Control Systems Fundamentals",
    question: "Which branch of engineering primarily deals with controlling dynamic systems?",
    options: [
      "Control Engineering",
      "Structural Engineering",
      "Mining Engineering",
      "Textile Engineering"
    ],
    answer: 0,
    explanation: "Control Engineering deals with modelling, analysing and controlling dynamic systems."
  },
  {
    topic: "Open-Loop and Closed-Loop Systems",
    question: "What is the main characteristic of an open-loop control system?",
    options: [
      "It uses continuous feedback",
      "It does not use feedback",
      "It always has a PID controller",
      "It measures output continuously"
    ],
    answer: 1,
    explanation: "An open-loop system operates without comparing its output with the desired output."
  },
  {
    topic: "Open-Loop and Closed-Loop Systems",
    question: "Which of the following is an example of an open-loop system?",
    options: [
      "Automatic voltage regulator",
      "Room thermostat",
      "Timer-based washing machine",
      "Cruise control system"
    ],
    answer: 2,
    explanation: "A timer-based washing machine operates according to a preset timing sequence without necessarily measuring the washing result."
  },
  {
    topic: "Open-Loop and Closed-Loop Systems",
    question: "Which system automatically corrects its output using feedback?",
    options: [
      "Open-loop system",
      "Closed-loop system",
      "Manual system",
      "Uncontrolled system"
    ],
    answer: 1,
    explanation: "A closed-loop system uses feedback to compare actual output with desired output and correct errors."
  },
  {
    topic: "Open-Loop and Closed-Loop Systems",
    question: "What is a major advantage of a closed-loop control system?",
    options: [
      "No requirement of sensors",
      "Automatic error correction",
      "Always lower complexity",
      "No power consumption"
    ],
    answer: 1,
    explanation: "Feedback allows a closed-loop system to reduce errors and improve output accuracy."
  },
  {
    topic: "Open-Loop and Closed-Loop Systems",
    question: "Which system is generally more sensitive to external disturbances?",
    options: [
      "Closed-loop system",
      "Open-loop system",
      "Both are always identical",
      "Neither system"
    ],
    answer: 1,
    explanation: "An open-loop system cannot automatically compensate for disturbances because it does not use feedback."
  },
  {
    topic: "Transfer Functions and Block Diagrams",
    question: "What is a transfer function?",
    options: [
      "Ratio of output to input in the Laplace domain under zero initial conditions",
      "Ratio of resistance to current",
      "Sum of all system inputs",
      "Product of voltage and current"
    ],
    answer: 0,
    explanation: "A transfer function is the Laplace transform of output divided by the Laplace transform of input, assuming zero initial conditions."
  },
  {
    topic: "Transfer Functions and Block Diagrams",
    question: "Which mathematical transform is commonly used to obtain transfer functions?",
    options: [
      "Fourier series only",
      "Laplace transform",
      "Zeroth-order transform",
      "Matrix addition"
    ],
    answer: 1,
    explanation: "The Laplace transform converts differential equations into algebraic equations in the s-domain."
  },
  {
    topic: "Transfer Functions and Block Diagrams",
    question: "What does a block represent in a control system block diagram?",
    options: [
      "A system or functional element",
      "Only a power supply",
      "A mechanical joint",
      "A physical wire"
    ],
    answer: 0,
    explanation: "A block represents a system component or functional element along with its input-output relationship."
  },
  {
    topic: "Transfer Functions and Block Diagrams",
    question: "If the input is R(s) and output is C(s), the transfer function G(s) is:",
    options: [
      "R(s) / C(s)",
      "C(s) / R(s)",
      "C(s) + R(s)",
      "C(s) × R(s)"
    ],
    answer: 1,
    explanation: "The transfer function is G(s) = C(s) / R(s), under zero initial conditions."
  },
  {
    topic: "Transfer Functions and Block Diagrams",
    question: "What is the equivalent transfer function of two blocks connected in series?",
    options: [
      "Sum of their transfer functions",
      "Difference of their transfer functions",
      "Product of their transfer functions",
      "Ratio of their transfer functions"
    ],
    answer: 2,
    explanation: "For series-connected blocks, the overall transfer function is the product of individual transfer functions."
  },
  {
    topic: "Feedback Systems",
    question: "What is feedback in a control system?",
    options: [
      "Sending a portion of output back to the input",
      "Removing the output",
      "Increasing input voltage only",
      "Disconnecting the controller"
    ],
    answer: 0,
    explanation: "Feedback returns a portion of the system output to the input for comparison and control."
  },
  {
    topic: "Feedback Systems",
    question: "Which type of feedback is commonly used to improve control system accuracy?",
    options: [
      "Positive feedback",
      "Negative feedback",
      "No feedback",
      "Random feedback"
    ],
    answer: 1,
    explanation: "Negative feedback generally reduces error and improves accuracy when properly designed."
  },
  {
    topic: "Feedback Systems",
    question: "What is the error signal in a closed-loop system?",
    options: [
      "Sum of output and disturbance",
      "Difference between reference input and feedback signal",
      "Product of input and output",
      "Difference between two disturbances"
    ],
    answer: 1,
    explanation: "The error signal is the difference between the desired reference input and the measured feedback signal."
  },
  {
    topic: "Feedback Systems",
    question: "What is the general effect of negative feedback on system sensitivity?",
    options: [
      "Generally increases sensitivity",
      "Generally reduces sensitivity",
      "Always makes sensitivity infinite",
      "Has no possible effect"
    ],
    answer: 1,
    explanation: "Negative feedback generally reduces the sensitivity of a system to parameter variations."
  },
  {
    topic: "Feedback Systems",
    question: "Which component measures the actual output for feedback?",
    options: [
      "Sensor",
      "Fuse",
      "Transformer core",
      "Mechanical frame"
    ],
    answer: 0,
    explanation: "A sensor measures the system output or controlled variable and provides a feedback signal."
  },
  {
    topic: "Time Response Analysis",
    question: "What is transient response?",
    options: [
      "System behaviour before reaching steady state",
      "Final constant output only",
      "Input signal frequency only",
      "System power rating"
    ],
    answer: 0,
    explanation: "Transient response describes the temporary behaviour of a system after an input or disturbance is applied."
  },
  {
    topic: "Time Response Analysis",
    question: "What is steady-state response?",
    options: [
      "Initial system behaviour",
      "System behaviour after transient effects disappear",
      "Random output variation",
      "Instantaneous input"
    ],
    answer: 1,
    explanation: "Steady-state response describes system behaviour after transient components have died out."
  },
  {
    topic: "Time Response Analysis",
    question: "What does rise time indicate in a control system?",
    options: [
      "Time taken by output to rise between specified levels",
      "Time taken to switch off the system",
      "Time required to reach zero input",
      "Time taken to remove feedback"
    ],
    answer: 0,
    explanation: "Rise time measures how quickly the system output increases between specified percentages of its final value."
  },
  {
    topic: "Time Response Analysis",
    question: "What is overshoot in a system response?",
    options: [
      "Output remains at zero",
      "Output exceeds its final steady-state value",
      "Input becomes negative",
      "System stops responding"
    ],
    answer: 1,
    explanation: "Overshoot occurs when the system output temporarily exceeds its final steady-state value."
  },
  {
    topic: "Time Response Analysis",
    question: "What does settling time represent?",
    options: [
      "Time taken by output to enter and remain within a specified tolerance band around its final value",
      "Time taken to start the input",
      "Time required to generate feedback",
      "Time taken to increase system power"
    ],
    answer: 0,
    explanation: "Settling time indicates how long the system takes to reach and remain within a specified range of its final value."
  },
  {
    topic: "PID Controllers",
    question: "What does PID stand for in control systems?",
    options: [
      "Proportional Integral Derivative",
      "Power Input Distribution",
      "Process Internal Design",
      "Proportional Input Device"
    ],
    answer: 0,
    explanation: "PID stands for Proportional, Integral and Derivative, the three actions used in a PID controller."
  },
  {
    topic: "PID Controllers",
    question: "Which control action is primarily responsible for responding to the present error?",
    options: [
      "Integral action",
      "Proportional action",
      "Derivative action",
      "Reset action"
    ],
    answer: 1,
    explanation: "Proportional action produces a control output proportional to the present error."
  },
  {
    topic: "PID Controllers",
    question: "Which control action helps eliminate steady-state error?",
    options: [
      "Proportional action only",
      "Derivative action",
      "Integral action",
      "Manual action"
    ],
    answer: 2,
    explanation: "Integral action accumulates error over time and can eliminate steady-state error under suitable conditions."
  },
  {
    topic: "PID Controllers",
    question: "What is the primary purpose of derivative action?",
    options: [
      "To respond to the rate of change of error",
      "To accumulate past error",
      "To remove the sensor",
      "To increase steady-state error"
    ],
    answer: 0,
    explanation: "Derivative action responds to the rate of change of error and can improve damping and transient response."
  },
  {
    topic: "PID Controllers",
    question: "Which controller combines proportional, integral and derivative actions?",
    options: [
      "P controller",
      "PI controller",
      "PD controller",
      "PID controller"
    ],
    answer: 3,
    explanation: "A PID controller combines all three control actions to improve system performance."
  },
  {
    topic: "Stability Analysis",
    question: "What does stability mean in a control system?",
    options: [
      "The system produces unlimited output",
      "The system response remains bounded for bounded inputs under BIBO stability",
      "The system always oscillates",
      "The system has no input"
    ],
    answer: 1,
    explanation: "A BIBO stable system produces a bounded output for every bounded input."
  },
  {
    topic: "Stability Analysis",
    question: "Where should the poles of a continuous-time system lie for asymptotic stability?",
    options: [
      "Right half of the s-plane",
      "On the imaginary axis only",
      "Left half of the s-plane",
      "At positive real values"
    ],
    answer: 2,
    explanation: "For a continuous-time linear system, all poles must lie in the open left half of the s-plane for asymptotic stability."
  },
  {
    topic: "Stability Analysis",
    question: "What happens when a continuous-time system has a pole in the right half of the s-plane?",
    options: [
      "The system is asymptotically stable",
      "The system is unstable",
      "The system has zero output",
      "The system becomes static"
    ],
    answer: 1,
    explanation: "A right-half-plane pole produces a growing natural response, making the system unstable."
  },
  {
    topic: "Stability Analysis",
    question: "Which of the following is a characteristic of a marginally stable system?",
    options: [
      "Its response always grows without limit",
      "Its response always becomes zero immediately",
      "Its response may contain sustained oscillations",
      "It has no poles"
    ],
    answer: 2,
    explanation: "A marginally stable system can exhibit sustained oscillations without increasing or decreasing amplitude under suitable conditions."
  },
  {
    topic: "Stability Analysis",
    question: "Which mathematical method is used to determine stability without explicitly calculating the roots of the characteristic equation?",
    options: [
      "Routh-Hurwitz criterion",
      "Ohm's law",
      "Kirchhoff's current law",
      "Newton's law"
    ],
    answer: 0,
    explanation: "The Routh-Hurwitz criterion determines stability by examining the coefficients and first-column signs of the Routh array."
  },
  {
    topic: "Routh-Hurwitz Criterion",
    question: "What is the primary purpose of the Routh-Hurwitz criterion?",
    options: [
      "To calculate electrical power",
      "To determine system stability",
      "To measure temperature",
      "To calculate motor speed"
    ],
    answer: 1,
    explanation: "The Routh-Hurwitz criterion determines the stability of a continuous-time system using its characteristic polynomial."
  },
  {
    topic: "Routh-Hurwitz Criterion",
    question: "For a stable system, what should be the signs of all elements in the first column of the Routh array?",
    options: [
      "All positive or all negative",
      "Alternating positive and negative",
      "All zero",
      "Random signs"
    ],
    answer: 0,
    explanation: "For a stable polynomial with a positive leading coefficient, all first-column elements of the Routh array must be positive."
  },
  {
    topic: "Routh-Hurwitz Criterion",
    question: "What does the number of sign changes in the first column of a Routh array indicate?",
    options: [
      "Number of zeros",
      "Number of right-half-plane roots",
      "Number of inputs",
      "Number of feedback sensors"
    ],
    answer: 1,
    explanation: "The number of sign changes in the first column equals the number of roots in the right half of the s-plane."
  },
  {
    topic: "Routh-Hurwitz Criterion",
    question: "Which situation can require special treatment while constructing a Routh array?",
    options: [
      "All coefficients are positive",
      "A zero appears as the first element of a row",
      "The polynomial has a constant term",
      "The polynomial has a leading coefficient"
    ],
    answer: 1,
    explanation: "A zero as the first element of a row requires a special procedure, such as replacing it with a small positive epsilon."
  },
  {
    topic: "Routh-Hurwitz Criterion",
    question: "What is indicated by an entire row of zeros in a Routh array?",
    options: [
      "The system has no poles",
      "The system has an auxiliary polynomial and may have symmetric roots",
      "The system is always unstable",
      "The transfer function is always zero"
    ],
    answer: 1,
    explanation: "An entire zero row indicates a special root pattern, and an auxiliary polynomial is formed from the preceding row."
  },
  {
    topic: "Root Locus Analysis",
    question: "What does a root locus plot show?",
    options: [
      "Movement of closed-loop poles as system gain varies",
      "Variation of temperature with time",
      "Change in motor resistance",
      "Variation of input voltage only"
    ],
    answer: 0,
    explanation: "Root locus shows the paths followed by closed-loop poles as a system parameter, usually gain, changes."
  },
  {
    topic: "Root Locus Analysis",
    question: "Root locus branches generally start from which locations?",
    options: [
      "Open-loop zeros",
      "Open-loop poles",
      "Closed-loop zeros only",
      "Origin in every case"
    ],
    answer: 1,
    explanation: "Root locus branches start at open-loop poles when the gain is zero."
  },
  {
    topic: "Root Locus Analysis",
    question: "Where do root locus branches terminate?",
    options: [
      "Only at the origin",
      "At open-loop zeros or infinity",
      "Only at positive real poles",
      "At the input signal"
    ],
    answer: 1,
    explanation: "As gain approaches infinity, root locus branches terminate at open-loop zeros or at infinity."
  },
  {
    topic: "Root Locus Analysis",
    question: "How many root locus branches are there for a system with three open-loop poles?",
    options: [
      "One",
      "Two",
      "Three",
      "Four"
    ],
    answer: 2,
    explanation: "The number of root locus branches equals the number of open-loop poles, counting multiplicity."
  },
  {
    topic: "Root Locus Analysis",
    question: "What is the main use of root locus analysis?",
    options: [
      "To study the effect of gain on system stability and response",
      "To measure current directly",
      "To calculate mechanical friction only",
      "To identify sensor materials"
    ],
    answer: 0,
    explanation: "Root locus helps engineers select suitable gain values and understand closed-loop pole locations."
  },
  {
    topic: "Frequency Response Analysis",
    question: "What is frequency response analysis used to study?",
    options: [
      "System behaviour at different input frequencies",
      "Only the physical dimensions of a system",
      "Only the DC resistance",
      "The colour of a control panel"
    ],
    answer: 0,
    explanation: "Frequency response describes how a system responds to sinusoidal inputs of different frequencies."
  },
  {
    topic: "Frequency Response Analysis",
    question: "Which plot represents the magnitude and phase response of a system against frequency?",
    options: [
      "Bode plot",
      "Bar chart",
      "Pie chart",
      "Flowchart"
    ],
    answer: 0,
    explanation: "A Bode plot consists of magnitude and phase plots against logarithmic frequency."
  },
  {
    topic: "Frequency Response Analysis",
    question: "What does gain margin indicate?",
    options: [
      "The additional gain required to reach the stability limit",
      "The motor's rated power",
      "The sensor's physical size",
      "The total input voltage"
    ],
    answer: 0,
    explanation: "Gain margin indicates how much the system gain can increase before reaching the stability limit."
  },
  {
    topic: "Frequency Response Analysis",
    question: "What does phase margin measure?",
    options: [
      "The additional phase lag required to reach the stability limit",
      "The input current of a motor",
      "The system's mechanical weight",
      "The output temperature"
    ],
    answer: 0,
    explanation: "Phase margin measures the additional phase lag needed to bring a feedback system to its stability limit at the gain crossover frequency."
  },
  {
    topic: "Frequency Response Analysis",
    question: "Which frequency is associated with the point where the magnitude of the open-loop frequency response becomes unity?",
    options: [
      "Resonant frequency",
      "Gain crossover frequency",
      "Natural frequency only",
      "Sampling frequency"
    ],
    answer: 1,
    explanation: "Gain crossover frequency is the frequency at which the open-loop magnitude equals one, or 0 dB."
  }
    ],

    signals_systems: [
  {
    topic: "Signals and Systems Fundamentals",
    question: "What is a signal?",
    options: [
      "A physical quantity that carries information",
      "A mechanical support only",
      "A type of electrical switch",
      "A power supply unit"
    ],
    answer: 0,
    explanation: "A signal is a function of one or more independent variables that carries information about a physical phenomenon."
  },
  {
    topic: "Signals and Systems Fundamentals",
    question: "What is a system in signals and systems?",
    options: [
      "A device or process that processes an input signal to produce an output",
      "A device used only for storage",
      "A type of resistor",
      "A signal without information"
    ],
    answer: 0,
    explanation: "A system processes an input signal and produces an output signal according to its characteristics."
  },
  {
    topic: "Signals and Systems Fundamentals",
    question: "Which of the following is an example of an electrical signal?",
    options: [
      "Voltage varying with time",
      "A stationary wall",
      "A fixed mechanical frame",
      "A wooden block"
    ],
    answer: 0,
    explanation: "Voltage that changes with time can represent information and is an electrical signal."
  },
  {
    topic: "Signals and Systems Fundamentals",
    question: "What is the independent variable in most time-domain signals?",
    options: [
      "Resistance",
      "Time",
      "Power",
      "Temperature only"
    ],
    answer: 1,
    explanation: "In time-domain signal analysis, time is generally the independent variable."
  },
  {
    topic: "Signals and Systems Fundamentals",
    question: "Which field deals with the analysis and processing of signals?",
    options: [
      "Signal Processing",
      "Structural Design",
      "Manufacturing Planning",
      "Fluid Mechanics"
    ],
    answer: 0,
    explanation: "Signal Processing involves analysing, modifying and extracting information from signals."
  },
  {
    topic: "Classification of Signals",
    question: "A signal whose amplitude varies continuously with time is generally classified as:",
    options: [
      "Digital signal",
      "Continuous-time signal",
      "Binary signal",
      "Quantized signal"
    ],
    answer: 1,
    explanation: "A continuous-time signal is defined at every instant of time."
  },
  {
    topic: "Classification of Signals",
    question: "Which signal has only two possible amplitude levels, typically 0 and 1?",
    options: [
      "Analog signal",
      "Sinusoidal signal",
      "Binary signal",
      "Random analog signal"
    ],
    answer: 2,
    explanation: "A binary signal uses two possible logical levels, commonly represented as 0 and 1."
  },
  {
    topic: "Classification of Signals",
    question: "A signal whose future values can be predicted exactly from its mathematical expression is called:",
    options: [
      "Random signal",
      "Deterministic signal",
      "Noise signal",
      "Unpredictable signal"
    ],
    answer: 1,
    explanation: "A deterministic signal can be described by a known mathematical expression or rule."
  },
  {
    topic: "Classification of Signals",
    question: "Which of the following is an example of a random signal?",
    options: [
      "A perfectly defined sine wave",
      "A constant DC signal",
      "Thermal noise",
      "A fixed mathematical ramp"
    ],
    answer: 2,
    explanation: "Thermal noise is random because its instantaneous values cannot be predicted exactly."
  },
  {
    topic: "Classification of Signals",
    question: "What is an even signal?",
    options: [
      "A signal satisfying x(-t) = x(t)",
      "A signal satisfying x(-t) = -x(t)",
      "A signal having only positive values",
      "A signal having zero frequency"
    ],
    answer: 0,
    explanation: "An even signal is symmetric about the vertical axis and satisfies x(-t) = x(t)."
  },
  {
    topic: "Continuous-Time and Discrete-Time Signals",
    question: "How is a continuous-time signal commonly represented?",
    options: [
      "x[n]",
      "x(t)",
      "x[k]",
      "x[0]"
    ],
    answer: 1,
    explanation: "Continuous-time signals are generally represented using x(t), where t is continuous time."
  },
  {
    topic: "Continuous-Time and Discrete-Time Signals",
    question: "How is a discrete-time signal commonly represented?",
    options: [
      "x(t)",
      "x[n]",
      "x(f)",
      "x(s)"
    ],
    answer: 1,
    explanation: "Discrete-time signals are represented as x[n], where n is an integer-valued sample index."
  },
  {
    topic: "Continuous-Time and Discrete-Time Signals",
    question: "What is sampling?",
    options: [
      "Converting an analog signal into a mechanical signal",
      "Taking signal values at discrete time intervals",
      "Increasing the amplitude continuously",
      "Removing all signal frequencies"
    ],
    answer: 1,
    explanation: "Sampling converts a continuous-time signal into a sequence by measuring its values at discrete time instants."
  },
  {
    topic: "Continuous-Time and Discrete-Time Signals",
    question: "What is the unit of sampling frequency?",
    options: [
      "Ohm",
      "Watt",
      "Hertz",
      "Volt"
    ],
    answer: 2,
    explanation: "Sampling frequency is measured in hertz (Hz), representing the number of samples taken per second."
  },
  {
    topic: "Continuous-Time and Discrete-Time Signals",
    question: "According to the Nyquist sampling theorem, the sampling frequency should be at least:",
    options: [
      "Equal to the maximum signal frequency",
      "Twice the maximum signal frequency",
      "Half the maximum signal frequency",
      "Four times the signal amplitude"
    ],
    answer: 1,
    explanation: "For a band-limited signal, the sampling frequency must be at least twice its highest frequency to avoid aliasing under ideal conditions."
  },
  {
    topic: "Basic Signal Operations",
    question: "What happens when a signal x(t) is multiplied by a constant A?",
    options: [
      "Its amplitude is scaled by A",
      "Its time axis is always reversed",
      "Its frequency becomes zero",
      "It becomes a random signal"
    ],
    answer: 0,
    explanation: "Multiplying a signal by a constant changes its amplitude by that scaling factor."
  },
  {
    topic: "Basic Signal Operations",
    question: "What does the operation x(-t) represent?",
    options: [
      "Time shifting",
      "Time reversal",
      "Amplitude scaling",
      "Differentiation"
    ],
    answer: 1,
    explanation: "Replacing t with -t reverses a signal along the time axis."
  },
  {
    topic: "Basic Signal Operations",
    question: "What does x(t - 3) represent?",
    options: [
      "A delay of 3 time units",
      "An advance of 3 time units",
      "Amplitude multiplication by 3",
      "Time reversal"
    ],
    answer: 0,
    explanation: "Replacing t with t - 3 shifts the signal to the right by 3 time units."
  },
  {
    topic: "Basic Signal Operations",
    question: "What does x(t + 2) represent?",
    options: [
      "A delay of 2 time units",
      "An advance of 2 time units",
      "Amplitude doubling",
      "Frequency doubling"
    ],
    answer: 1,
    explanation: "Replacing t with t + 2 shifts the signal to the left by 2 time units, representing a time advance."
  },
  {
    topic: "Basic Signal Operations",
    question: "What is the result of adding two signals x1(t) and x2(t)?",
    options: [
      "x1(t) - x2(t)",
      "x1(t) + x2(t)",
      "x1(t) × x2(t)",
      "x1(t) / x2(t)"
    ],
    answer: 1,
    explanation: "Signal addition produces a new signal by adding the corresponding values of both signals at each time instant."
  },
  {
    topic: "Standard Signals and Waveforms",
    question: "Which mathematical expression represents a sinusoidal signal?",
    options: [
      "x(t) = A sin(ωt + φ)",
      "x(t) = A + B only",
      "x(t) = 1/t² only",
      "x(t) = 0 for all t"
    ],
    answer: 0,
    explanation: "A sinusoidal signal is commonly represented by x(t) = A sin(ωt + φ), where A is amplitude, ω is angular frequency and φ is phase."
  },
  {
    topic: "Standard Signals and Waveforms",
    question: "What is the angular frequency of a sinusoidal signal?",
    options: [
      "ω = 2πf",
      "ω = f/2",
      "ω = 1/f²",
      "ω = 2f"
    ],
    answer: 0,
    explanation: "Angular frequency is related to frequency by ω = 2πf and is measured in radians per second."
  },
  {
    topic: "Standard Signals and Waveforms",
    question: "Which signal is zero for negative time and one for positive time?",
    options: [
      "Unit impulse signal",
      "Unit step signal",
      "Ramp signal",
      "Sinusoidal signal"
    ],
    answer: 1,
    explanation: "The unit step signal u(t) is zero for t < 0 and one for t > 0."
  },
  {
    topic: "Standard Signals and Waveforms",
    question: "What is the value of a unit ramp signal for t greater than or equal to zero?",
    options: [
      "r(t) = 0",
      "r(t) = t",
      "r(t) = 1",
      "r(t) = -1"
    ],
    answer: 1,
    explanation: "The unit ramp signal is defined as r(t) = t for t ≥ 0 and zero for t < 0."
  },
  {
    topic: "Standard Signals and Waveforms",
    question: "Which ideal signal has unit area and is used to represent an instantaneous impulse?",
    options: [
      "Unit step signal",
      "Unit ramp signal",
      "Unit impulse signal",
      "Constant signal"
    ],
    answer: 2,
    explanation: "The continuous-time unit impulse signal, also called the Dirac delta, has unit area and is concentrated at t = 0."
  },
  {
    topic: "System Properties",
    question: "What is a linear system?",
    options: [
      "A system that satisfies superposition",
      "A system that produces random outputs",
      "A system that has no input",
      "A system that always produces constant output"
    ],
    answer: 0,
    explanation: "A linear system satisfies both additivity and homogeneity, together known as the superposition principle."
  },
  {
    topic: "System Properties",
    question: "What is a time-invariant system?",
    options: [
      "A system whose characteristics change with time",
      "A system whose response shifts by the same amount when its input is shifted",
      "A system that produces only DC output",
      "A system that does not accept input"
    ],
    answer: 1,
    explanation: "A time-invariant system produces a correspondingly shifted output when its input is shifted in time."
  },
  {
    topic: "System Properties",
    question: "What is the causality property of a system?",
    options: [
      "Output depends on future inputs",
      "Output depends only on present and past inputs",
      "Output is always zero",
      "Output depends only on future outputs"
    ],
    answer: 1,
    explanation: "A causal system does not depend on future input values."
  },
  {
    topic: "System Properties",
    question: "Which condition represents BIBO stability?",
    options: [
      "Every bounded input produces a bounded output",
      "Every input produces an infinite output",
      "Output must always be zero",
      "Input must always be periodic"
    ],
    answer: 0,
    explanation: "BIBO stability means bounded-input bounded-output stability."
  },
  {
    topic: "System Properties",
    question: "What is an invertible system?",
    options: [
      "A system that cannot produce output",
      "A system in which the input can be uniquely recovered from the output",
      "A system that always produces noise",
      "A system with no mathematical model"
    ],
    answer: 1,
    explanation: "An invertible system allows the original input to be uniquely reconstructed from its output."
  },
  {
    topic: "Linear Time-Invariant (LTI) Systems",
    question: "What does LTI stand for?",
    options: [
      "Linear Time-Invariant",
      "Low Time Input",
      "Linear Transfer Integration",
      "Long Term Information"
    ],
    answer: 0,
    explanation: "LTI stands for Linear Time-Invariant, describing systems that satisfy linearity and time invariance."
  },
  {
    topic: "Linear Time-Invariant (LTI) Systems",
    question: "Which two properties must a system satisfy to be an LTI system?",
    options: [
      "Causality and invertibility",
      "Linearity and time invariance",
      "Stability and periodicity",
      "Memory and nonlinearity"
    ],
    answer: 1,
    explanation: "An LTI system must satisfy the superposition principle and time-invariance property."
  },
  {
    topic: "Linear Time-Invariant (LTI) Systems",
    question: "What is the impulse response of a system?",
    options: [
      "Output produced by a unit impulse input",
      "Input produced by a constant output",
      "Maximum amplitude of a sine wave",
      "Average value of a periodic signal"
    ],
    answer: 0,
    explanation: "The impulse response h(t) is the output of a system when the input is a unit impulse."
  },
  {
    topic: "Linear Time-Invariant (LTI) Systems",
    question: "How can a continuous-time LTI system be completely characterized?",
    options: [
      "By its impulse response",
      "By its input amplitude only",
      "By its physical colour",
      "By its power supply rating only"
    ],
    answer: 0,
    explanation: "The impulse response completely characterizes a continuous-time LTI system under the standard zero-state description."
  },
  {
    topic: "Linear Time-Invariant (LTI) Systems",
    question: "For a continuous-time LTI system to be BIBO stable, which condition must its impulse response satisfy?",
    options: [
      "Its integral must always be zero",
      "Its absolute value must have a finite integral over all time",
      "It must always be periodic",
      "It must have infinite amplitude"
    ],
    answer: 1,
    explanation: "An LTI system is BIBO stable if the integral of the absolute value of its impulse response is finite."
  },
  {
    topic: "Convolution and System Response",
    question: "What is convolution used for in an LTI system?",
    options: [
      "To determine output from input and impulse response",
      "To calculate only the input frequency",
      "To remove all system components",
      "To measure physical resistance"
    ],
    answer: 0,
    explanation: "Convolution combines the input signal and impulse response to calculate the output of an LTI system."
  },
  {
    topic: "Convolution and System Response",
    question: "Which expression represents continuous-time convolution?",
    options: [
      "y(t) = x(t) + h(t)",
      "y(t) = x(t) × h(t)",
      "y(t) = ∫ x(τ)h(t-τ)dτ",
      "y(t) = x(t) - h(t)"
    ],
    answer: 2,
    explanation: "The continuous-time convolution integral is y(t) = ∫ from -∞ to ∞ of x(τ)h(t-τ)dτ."
  },
  {
    topic: "Convolution and System Response",
    question: "Which operation is the discrete-time equivalent of continuous-time convolution?",
    options: [
      "Differentiation",
      "Summation of shifted and weighted impulse responses",
      "Integration over continuous time",
      "Frequency multiplication only"
    ],
    answer: 1,
    explanation: "Discrete-time convolution is calculated by summing products of input samples and shifted impulse response samples."
  },
  {
    topic: "Convolution and System Response",
    question: "What is the commutative property of convolution?",
    options: [
      "x(t) * h(t) = h(t) * x(t)",
      "x(t) * h(t) = x(t) + h(t)",
      "x(t) * h(t) = x(t) - h(t)",
      "x(t) * h(t) = 0 always"
    ],
    answer: 0,
    explanation: "Convolution is commutative, meaning the order of the two signals does not change the result."
  },
  {
    topic: "Convolution and System Response",
    question: "What is the output of an LTI system when its input is a unit impulse?",
    options: [
      "Its step response",
      "Its impulse response",
      "Its ramp response",
      "Its zero-input response"
    ],
    answer: 1,
    explanation: "The output of an LTI system for a unit impulse input is its impulse response."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "What is the main purpose of Fourier series?",
    options: [
      "To represent periodic signals using sinusoidal components",
      "To calculate mechanical torque",
      "To measure electrical resistance",
      "To remove all harmonics"
    ],
    answer: 0,
    explanation: "Fourier series represents a suitable periodic signal as a sum of sinusoidal components at harmonic frequencies."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "Which components are used in the trigonometric Fourier series?",
    options: [
      "Sine and cosine functions",
      "Only exponential growth functions",
      "Only constant functions",
      "Step functions only"
    ],
    answer: 0,
    explanation: "The trigonometric Fourier series uses sine and cosine terms along with a constant component."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "What is the fundamental frequency of a periodic signal with period T?",
    options: [
      "T",
      "1/T",
      "2T",
      "T²"
    ],
    answer: 1,
    explanation: "The fundamental frequency is f₀ = 1/T, where T is the time period."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "What does the Fourier transform provide?",
    options: [
      "Frequency-domain representation of a signal",
      "Only the physical dimensions of a signal",
      "Mechanical energy measurement",
      "The resistance of a conductor"
    ],
    answer: 0,
    explanation: "The Fourier transform converts a time-domain signal into its frequency-domain representation."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "Which mathematical operation is commonly used to obtain the inverse Fourier transform?",
    options: [
      "Converting frequency-domain representation back to time domain",
      "Converting voltage into current",
      "Multiplying only by time",
      "Removing the signal completely"
    ],
    answer: 0,
    explanation: "The inverse Fourier transform reconstructs the time-domain signal from its frequency-domain representation."
  },
  {
    topic: "Laplace Transform and Applications",
    question: "What is the Laplace transform used for in engineering?",
    options: [
      "Transforming time-domain functions into the s-domain",
      "Measuring physical length",
      "Calculating material hardness",
      "Converting temperature into pressure"
    ],
    answer: 0,
    explanation: "The Laplace transform converts time-domain functions into algebraic expressions in the complex frequency domain."
  },
  {
    topic: "Laplace Transform and Applications",
    question: "What is the Laplace transform of the unit step function u(t)?",
    options: [
      "1/s",
      "s",
      "1/s²",
      "0"
    ],
    answer: 0,
    explanation: "For the unilateral Laplace transform, the unit step function has the transform 1/s."
  },
  {
    topic: "Laplace Transform and Applications",
    question: "What is the Laplace transform of the unit impulse δ(t)?",
    options: [
      "1",
      "s",
      "1/s",
      "0"
    ],
    answer: 0,
    explanation: "The Laplace transform of a unit impulse located at t = 0 is equal to 1."
  },
  {
    topic: "Laplace Transform and Applications",
    question: "What is the Laplace transform of the unit ramp signal t·u(t)?",
    options: [
      "1/s",
      "1/s²",
      "s²",
      "s"
    ],
    answer: 1,
    explanation: "The Laplace transform of t·u(t) is 1/s²."
  },
  {
    topic: "Laplace Transform and Applications",
    question: "Which theorem helps determine the final value of a time-domain function using its Laplace transform?",
    options: [
      "Initial value theorem",
      "Final value theorem",
      "Superposition theorem",
      "Maximum power transfer theorem"
    ],
    answer: 1,
    explanation: "The final value theorem can determine the steady-state value from the Laplace transform when its stability and pole conditions are satisfied."
  }
    ],

    industrial_instrumentation: [
  {
    topic: "Industrial Instrumentation Fundamentals",
    question: "What is the primary purpose of industrial instrumentation?",
    options: [
      "To measure and monitor process variables",
      "To increase machine weight",
      "To reduce equipment dimensions",
      "To manufacture mechanical components"
    ],
    answer: 0,
    explanation: "Industrial instrumentation measures, monitors and helps control process variables such as temperature, pressure, flow and level."
  },
  {
    topic: "Industrial Instrumentation Fundamentals",
    question: "Which of the following is a common process variable in industrial plants?",
    options: [
      "Pressure",
      "Colour of the building",
      "Machine brand name",
      "Operator's clothing"
    ],
    answer: 0,
    explanation: "Pressure is an important process variable monitored in industrial systems."
  },
  {
    topic: "Industrial Instrumentation Fundamentals",
    question: "Which instrument is used to measure temperature?",
    options: [
      "Thermometer",
      "Ammeter",
      "Wattmeter",
      "Tachometer"
    ],
    answer: 0,
    explanation: "A thermometer is an instrument used to measure temperature."
  },
  {
    topic: "Industrial Instrumentation Fundamentals",
    question: "What is the main function of a sensor?",
    options: [
      "To detect a physical quantity",
      "To generate mechanical support",
      "To store electrical energy",
      "To increase pipe diameter"
    ],
    answer: 0,
    explanation: "A sensor detects a physical quantity such as temperature, pressure or displacement and responds to its changes."
  },
  {
    topic: "Industrial Instrumentation Fundamentals",
    question: "Which instrument is commonly used to measure rotational speed?",
    options: [
      "Tachometer",
      "Manometer",
      "Thermocouple",
      "Flow meter"
    ],
    answer: 0,
    explanation: "A tachometer measures the rotational speed of a shaft or rotating machine, commonly in RPM."
  },
  {
    topic: "Measurement Characteristics and Errors",
    question: "What is accuracy in measurement?",
    options: [
      "Closeness of a measured value to the true value",
      "Ability to measure repeatedly",
      "Smallest measurable change",
      "Speed of instrument operation"
    ],
    answer: 0,
    explanation: "Accuracy indicates how close a measured value is to the actual or accepted reference value."
  },
  {
    topic: "Measurement Characteristics and Errors",
    question: "What is precision in measurement?",
    options: [
      "Closeness of repeated measurements to each other",
      "Closeness to zero only",
      "Maximum operating temperature",
      "Instrument's physical size"
    ],
    answer: 0,
    explanation: "Precision describes the consistency or closeness of repeated measurements under the same conditions."
  },
  {
    topic: "Measurement Characteristics and Errors",
    question: "What is resolution of a measuring instrument?",
    options: [
      "Smallest change in input that can be detected",
      "Maximum weight of an instrument",
      "Time required for installation",
      "Total measuring range"
    ],
    answer: 0,
    explanation: "Resolution is the smallest change in the measured quantity that an instrument can distinguish."
  },
  {
    topic: "Measurement Characteristics and Errors",
    question: "What is sensitivity of an instrument?",
    options: [
      "Ratio of change in output to change in input",
      "Ratio of weight to volume",
      "Difference between two temperatures",
      "Maximum pressure rating"
    ],
    answer: 0,
    explanation: "Sensitivity indicates how much the instrument output changes for a given change in input."
  },
  {
    topic: "Measurement Characteristics and Errors",
    question: "Which type of error remains consistently in the same direction due to an identifiable cause?",
    options: [
      "Systematic error",
      "Random error",
      "Human reaction time only",
      "Unpredictable noise"
    ],
    answer: 0,
    explanation: "Systematic errors occur due to identifiable causes such as incorrect calibration or instrument bias."
  },
  {
    topic: "Industrial Transmitters",
    question: "What is the primary function of an industrial transmitter?",
    options: [
      "To convert a measured variable into a standard transmission signal",
      "To increase mechanical friction",
      "To store process materials",
      "To generate compressed air only"
    ],
    answer: 0,
    explanation: "A transmitter converts a sensor measurement into a standardized signal for remote monitoring and control."
  },
  {
    topic: "Industrial Transmitters",
    question: "Which is a commonly used standard analog current signal in industrial instrumentation?",
    options: [
      "0–1 mA",
      "4–20 mA",
      "50–100 mA",
      "100–200 mA"
    ],
    answer: 1,
    explanation: "The 4–20 mA current loop is widely used for industrial measurement and control signal transmission."
  },
  {
    topic: "Industrial Transmitters",
    question: "Why is 4 mA used as the lower limit in a live-zero 4–20 mA signal?",
    options: [
      "To distinguish a valid zero measurement from certain fault conditions",
      "To eliminate the need for power",
      "To double the measured temperature",
      "To stop current flow completely"
    ],
    answer: 0,
    explanation: "The 4 mA live zero allows a valid zero reading to be distinguished from a zero-current condition that may indicate a fault."
  },
  {
    topic: "Industrial Transmitters",
    question: "Which transmitter is used to measure and transmit fluid pressure?",
    options: [
      "Pressure transmitter",
      "Temperature transmitter",
      "Speed transmitter",
      "Humidity transmitter"
    ],
    answer: 0,
    explanation: "A pressure transmitter measures fluid or gas pressure and converts it into a standardized output signal."
  },
  {
    topic: "Industrial Transmitters",
    question: "Which transmitter is commonly used to measure the flow rate of a liquid in a pipeline?",
    options: [
      "Flow transmitter",
      "Temperature transmitter",
      "Level transmitter only",
      "Speed transmitter"
    ],
    answer: 0,
    explanation: "A flow transmitter measures fluid flow and sends a corresponding signal to monitoring or control equipment."
  },
  {
    topic: "Instrument Calibration",
    question: "What is calibration of an instrument?",
    options: [
      "Comparing its readings with a known reference standard",
      "Increasing its physical size",
      "Changing its colour",
      "Disconnecting its sensor"
    ],
    answer: 0,
    explanation: "Calibration compares an instrument's measurement with a known reference to determine and adjust measurement errors where applicable."
  },
  {
    topic: "Instrument Calibration",
    question: "Which device is commonly used as a reference for calibrating pressure instruments?",
    options: [
      "Dead weight tester",
      "Tachometer",
      "Thermocouple",
      "Oscilloscope"
    ],
    answer: 0,
    explanation: "A dead weight tester generates known pressure using calibrated weights and piston area and is used for pressure calibration."
  },
  {
    topic: "Instrument Calibration",
    question: "What does zero adjustment mean during instrument calibration?",
    options: [
      "Setting the instrument output to its correct value at zero input",
      "Increasing the maximum range",
      "Changing the measuring unit",
      "Removing the sensing element"
    ],
    answer: 0,
    explanation: "Zero adjustment corrects the instrument reading at the zero point of its measurement range."
  },
  {
    topic: "Instrument Calibration",
    question: "What is span adjustment in an instrument?",
    options: [
      "Adjusting the difference between the upper and lower range values",
      "Changing the instrument's colour",
      "Reducing the cable length",
      "Removing the output signal"
    ],
    answer: 0,
    explanation: "Span adjustment sets the instrument's output range corresponding to the specified measurement range."
  },
  {
    topic: "Instrument Calibration",
    question: "What is the main purpose of periodic instrument calibration?",
    options: [
      "To maintain measurement accuracy and reliability",
      "To increase instrument weight",
      "To eliminate all maintenance",
      "To increase pipeline pressure"
    ],
    answer: 0,
    explanation: "Periodic calibration helps identify measurement deviations and maintain reliable instrument performance."
  },
  {
    topic: "Temperature Measurement – RTD and Thermocouples",
    question: "What is the full form of RTD?",
    options: [
      "Resistance Temperature Detector",
      "Rotary Temperature Device",
      "Resistive Transfer Detector",
      "Remote Thermal Display"
    ],
    answer: 0,
    explanation: "RTD stands for Resistance Temperature Detector, which measures temperature through changes in electrical resistance."
  },
  {
    topic: "Temperature Measurement – RTD and Thermocouples",
    question: "Which material is commonly used in industrial RTDs?",
    options: [
      "Platinum",
      "Wood",
      "Rubber",
      "Glass"
    ],
    answer: 0,
    explanation: "Platinum is widely used in RTDs because of its stable, repeatable and predictable resistance-temperature characteristics."
  },
  {
    topic: "Temperature Measurement – RTD and Thermocouples",
    question: "What is the operating principle of a thermocouple?",
    options: [
      "Seebeck effect",
      "Piezoelectric effect",
      "Hall effect",
      "Photoelectric effect"
    ],
    answer: 0,
    explanation: "A thermocouple generates a voltage due to the temperature difference between two junctions of dissimilar conductors."
  },
  {
    topic: "Temperature Measurement – RTD and Thermocouples",
    question: "Which temperature sensor generally offers higher accuracy and stability in moderate temperature measurement?",
    options: [
      "Platinum RTD",
      "Ordinary fuse",
      "Mechanical switch",
      "Induction motor"
    ],
    answer: 0,
    explanation: "Platinum RTDs are commonly selected for applications requiring good accuracy, repeatability and long-term stability."
  },
  {
    topic: "Temperature Measurement – RTD and Thermocouples",
    question: "Which temperature sensor is generally suitable for measuring very high temperatures in industrial applications?",
    options: [
      "Thermocouple",
      "Ordinary potentiometer",
      "LDR",
      "Capacitor"
    ],
    answer: 0,
    explanation: "Suitable thermocouple types can measure very high temperatures and are widely used in furnaces and industrial heating systems."
  },
  {
    topic: "Pressure Measurement",
    question: "Which instrument is commonly used to measure pressure in a fluid system?",
    options: [
      "Pressure gauge",
      "Tachometer",
      "Ammeter",
      "Thermometer"
    ],
    answer: 0,
    explanation: "A pressure gauge measures the pressure of liquids or gases in a system."
  },
  {
    topic: "Pressure Measurement",
    question: "Which instrument measures pressure using the height of a liquid column?",
    options: [
      "Manometer",
      "Voltmeter",
      "Wattmeter",
      "Tachometer"
    ],
    answer: 0,
    explanation: "A manometer measures pressure by balancing it against the hydrostatic pressure of a liquid column."
  },
  {
    topic: "Pressure Measurement",
    question: "What is the SI unit of pressure?",
    options: [
      "Newton",
      "Pascal",
      "Joule",
      "Watt"
    ],
    answer: 1,
    explanation: "The SI unit of pressure is Pascal (Pa), equivalent to one newton per square metre."
  },
  {
    topic: "Pressure Measurement",
    question: "What does a differential pressure transmitter measure?",
    options: [
      "Difference between two pressures",
      "Only atmospheric temperature",
      "Difference between two temperatures",
      "Electrical resistance"
    ],
    answer: 0,
    explanation: "A differential pressure transmitter measures the pressure difference between two points in a process."
  },
  {
    topic: "Pressure Measurement",
    question: "Which sensing element is commonly used in electronic pressure transmitters?",
    options: [
      "Strain gauge",
      "LDR",
      "Thermistor only",
      "Photodiode"
    ],
    answer: 0,
    explanation: "Strain gauges can detect diaphragm deformation caused by pressure and convert it into an electrical signal."
  },
  {
    topic: "Flow Measurement",
    question: "What is the primary purpose of a flow meter?",
    options: [
      "To measure fluid flow rate",
      "To measure electrical resistance",
      "To measure shaft speed",
      "To measure temperature only"
    ],
    answer: 0,
    explanation: "A flow meter measures the quantity of liquid or gas passing through a pipeline per unit time."
  },
  {
    topic: "Flow Measurement",
    question: "Which principle is used by a Venturimeter to measure flow rate?",
    options: [
      "Bernoulli's principle",
      "Ohm's law",
      "Faraday's law",
      "Newton's law of cooling"
    ],
    answer: 0,
    explanation: "A Venturimeter uses the relationship between pressure and velocity in a flowing fluid, based on Bernoulli's principle."
  },
  {
    topic: "Flow Measurement",
    question: "Which instrument measures fluid velocity by sensing the pressure difference between stagnation and static pressure?",
    options: [
      "Pitot tube",
      "RTD",
      "Thermocouple",
      "Pressure relief valve"
    ],
    answer: 0,
    explanation: "A Pitot tube measures fluid velocity using the difference between stagnation pressure and static pressure."
  },
  {
    topic: "Flow Measurement",
    question: "Which flow meter operates using electromagnetic induction?",
    options: [
      "Electromagnetic flow meter",
      "Rotameter",
      "Venturimeter",
      "Orifice meter"
    ],
    answer: 0,
    explanation: "An electromagnetic flow meter uses Faraday's law of electromagnetic induction to measure the flow of electrically conductive fluids."
  },
  {
    topic: "Flow Measurement",
    question: "Which device measures flow rate using a variable-area principle?",
    options: [
      "Rotameter",
      "Manometer",
      "Pressure gauge",
      "Thermocouple"
    ],
    answer: 0,
    explanation: "A rotameter measures flow using a float that moves inside a vertically tapered tube as the flow changes."
  },
  {
    topic: "Level Measurement",
    question: "What is the purpose of a level transmitter?",
    options: [
      "To measure the level of liquid or material in a tank",
      "To measure motor speed",
      "To measure electrical power",
      "To measure pipeline temperature only"
    ],
    answer: 0,
    explanation: "A level transmitter continuously measures the level of a liquid or bulk material in a tank or vessel."
  },
  {
    topic: "Level Measurement",
    question: "Which instrument measures liquid level using ultrasonic waves?",
    options: [
      "Ultrasonic level sensor",
      "RTD",
      "Ammeter",
      "Strain gauge"
    ],
    answer: 0,
    explanation: "An ultrasonic level sensor measures the time taken for sound waves to travel to the liquid surface and return."
  },
  {
    topic: "Level Measurement",
    question: "Which level measurement technique uses the reflection of electromagnetic waves?",
    options: [
      "Radar level measurement",
      "Mechanical tachometry",
      "Resistance measurement",
      "Thermocouple measurement"
    ],
    answer: 0,
    explanation: "Radar level instruments transmit electromagnetic waves and determine the level from the reflected signal."
  },
  {
    topic: "Level Measurement",
    question: "Which device can detect whether liquid has reached a particular level?",
    options: [
      "Float switch",
      "Wattmeter",
      "Frequency meter",
      "Voltmeter"
    ],
    answer: 0,
    explanation: "A float switch detects a specified liquid level and operates an electrical switching contact."
  },
  {
    topic: "Level Measurement",
    question: "Which level measurement method is suitable for detecting the level of solid materials in industrial silos?",
    options: [
      "Radar level sensor",
      "Ammeter",
      "Tachometer",
      "Ordinary pressure gauge"
    ],
    answer: 0,
    explanation: "Radar level sensors can measure the level of bulk solids in industrial silos without direct contact."
  },
  {
    topic: "Process Control Fundamentals",
    question: "What is the main objective of process control?",
    options: [
      "To maintain process variables near desired values",
      "To increase random disturbances",
      "To stop all industrial operations",
      "To eliminate all measuring instruments"
    ],
    answer: 0,
    explanation: "Process control maintains variables such as temperature, pressure, flow and level near their desired setpoints."
  },
  {
    topic: "Process Control Fundamentals",
    question: "What does setpoint mean in a control system?",
    options: [
      "Desired value of a controlled variable",
      "Actual measured error",
      "Maximum equipment weight",
      "Sensor manufacturing cost"
    ],
    answer: 0,
    explanation: "A setpoint is the target value that the control system attempts to maintain."
  },
  {
    topic: "Process Control Fundamentals",
    question: "Which controller is widely used in industrial process control?",
    options: [
      "PID controller",
      "Mechanical fuse",
      "Ordinary switch only",
      "Fixed resistor"
    ],
    answer: 0,
    explanation: "PID controllers are widely used to regulate industrial process variables through proportional, integral and derivative actions."
  },
  {
    topic: "Process Control Fundamentals",
    question: "What is a closed-loop process control system?",
    options: [
      "A system that uses feedback to regulate the process",
      "A system without any measurement",
      "A system that operates only manually",
      "A system that ignores output changes"
    ],
    answer: 0,
    explanation: "A closed-loop process control system measures the actual output and uses feedback to correct deviations from the setpoint."
  },
  {
    topic: "Process Control Fundamentals",
    question: "Which device compares the measured process value with the setpoint and determines the error?",
    options: [
      "Controller",
      "Pipe fitting",
      "Mechanical bearing",
      "Power cable"
    ],
    answer: 0,
    explanation: "The controller compares the measured process variable with the setpoint and calculates the error used to generate a control action."
  },
  {
    topic: "Control Valves and Industrial Applications",
    question: "What is the main function of a control valve?",
    options: [
      "To regulate fluid flow in a process",
      "To measure electrical voltage",
      "To generate temperature",
      "To measure rotational speed"
    ],
    answer: 0,
    explanation: "A control valve regulates the flow of fluid by changing the size of its flow passage."
  },
  {
    topic: "Control Valves and Industrial Applications",
    question: "Which device commonly operates a pneumatic control valve?",
    options: [
      "Pneumatic actuator",
      "Electric generator",
      "Temperature sensor",
      "Pressure gauge"
    ],
    answer: 0,
    explanation: "A pneumatic actuator uses compressed air to move the control valve stem or mechanism."
  },
  {
    topic: "Control Valves and Industrial Applications",
    question: "What is the purpose of a valve positioner?",
    options: [
      "To ensure the valve reaches the commanded position",
      "To measure tank temperature",
      "To increase pipeline length",
      "To generate electrical power"
    ],
    answer: 0,
    explanation: "A valve positioner adjusts actuator pressure or drive so the valve position matches the controller's command."
  },
  {
    topic: "Control Valves and Industrial Applications",
    question: "What does a fail-safe valve position indicate?",
    options: [
      "The position a valve moves to when its actuating energy or signal fails",
      "The valve's normal operating temperature",
      "The maximum flow rate only",
      "The valve's manufacturing date"
    ],
    answer: 0,
    explanation: "A fail-safe position is the predetermined safe position, such as fail-open or fail-closed, following loss of actuating energy or signal."
  },
  {
    topic: "Control Valves and Industrial Applications",
    question: "Which industrial system commonly integrates transmitters, controllers and control valves for automatic process regulation?",
    options: [
      "Distributed Control System (DCS)",
      "Ordinary hand tool",
      "Mechanical gear assembly",
      "Standalone flashlight"
    ],
    answer: 0,
    explanation: "A Distributed Control System integrates process measurement, control and monitoring across industrial plant operations."
  }
],

cad_cam_manufacturing: [
  {
    topic: "CAD Fundamentals",
    question: "What is the full form of CAD?",
    options: [
      "Computer-Aided Design",
      "Computer-Automatic Drawing",
      "Central Application Design",
      "Computer-Assisted Development"
    ],
    answer: 0,
    explanation: "CAD stands for Computer-Aided Design and is used to create, modify and analyse engineering designs using computers."
  },
  {
    topic: "CAD Fundamentals",
    question: "What is the primary purpose of CAD software?",
    options: [
      "Creating engineering drawings and 3D models",
      "Measuring electrical current",
      "Controlling fluid pressure",
      "Generating mechanical power"
    ],
    answer: 0,
    explanation: "CAD software helps engineers create accurate 2D drawings and 3D models of components and assemblies."
  },
  {
    topic: "CAD Fundamentals",
    question: "Which of the following is a popular CAD software used for mechanical design?",
    options: [
      "SolidWorks",
      "MS Excel",
      "Notepad",
      "Windows Media Player"
    ],
    answer: 0,
    explanation: "SolidWorks is widely used for mechanical CAD, 3D modelling, assemblies and engineering drawings."
  },
  {
    topic: "CAD Fundamentals",
    question: "What is the main advantage of using CAD over manual drafting?",
    options: [
      "Improved accuracy and easier design modification",
      "Increased drawing errors",
      "No requirement for dimensions",
      "Elimination of engineering principles"
    ],
    answer: 0,
    explanation: "CAD improves drawing accuracy, productivity, editing flexibility and design documentation."
  },
  {
    topic: "CAD Fundamentals",
    question: "Which type of geometry is commonly used to represent a 3D solid in CAD?",
    options: [
      "Solid geometry",
      "Only handwritten sketches",
      "Audio waveforms",
      "Text paragraphs"
    ],
    answer: 0,
    explanation: "Solid geometry represents three-dimensional objects with volume and defined surfaces."
  },
  {
    topic: "Engineering Drawing Fundamentals",
    question: "What is the main purpose of engineering drawing?",
    options: [
      "To communicate technical design information",
      "To create decorative artwork only",
      "To record music",
      "To measure electrical frequency"
    ],
    answer: 0,
    explanation: "Engineering drawings communicate component shape, dimensions, tolerances and manufacturing requirements."
  },
  {
    topic: "Engineering Drawing Fundamentals",
    question: "Which projection method is commonly used in engineering drawing?",
    options: [
      "Orthographic projection",
      "Sound projection",
      "Thermal projection",
      "Optical reflection only"
    ],
    answer: 0,
    explanation: "Orthographic projection represents a 3D object using multiple 2D views such as front, top and side views."
  },
  {
    topic: "Engineering Drawing Fundamentals",
    question: "What does an isometric drawing generally represent?",
    options: [
      "A three-dimensional object using three principal axes",
      "Only the front view of an object",
      "A two-dimensional electrical waveform",
      "A temperature-time graph"
    ],
    answer: 0,
    explanation: "Isometric drawing represents three-dimensional geometry with three principal axes equally inclined in the drawing."
  },
  {
    topic: "Engineering Drawing Fundamentals",
    question: "Which line type is generally used to represent hidden edges in engineering drawings?",
    options: [
      "Dashed line",
      "Thick continuous line",
      "Freehand border line",
      "Centre line only"
    ],
    answer: 0,
    explanation: "Dashed lines are commonly used to represent edges or features that are hidden from the current viewing direction."
  },
  {
    topic: "Engineering Drawing Fundamentals",
    question: "What is the purpose of dimensioning in an engineering drawing?",
    options: [
      "To specify the size and location of features",
      "To indicate the colour of a component",
      "To show the weight of the drawing sheet",
      "To decorate the drawing"
    ],
    answer: 0,
    explanation: "Dimensions communicate the required sizes, distances, diameters and locations of component features."
  },
  {
    topic: "SolidWorks Fundamentals",
    question: "Which of the following is the primary file extension for a SolidWorks part file?",
    options: [
      ".SLDPRT",
      ".SLDASM",
      ".SLDDRW",
      ".DWG"
    ],
    answer: 0,
    explanation: "The native SolidWorks part document uses the .SLDPRT file extension."
  },
  {
    topic: "SolidWorks Fundamentals",
    question: "Which SolidWorks document is used to combine multiple components?",
    options: [
      "Part",
      "Assembly",
      "Drawing",
      "Text document"
    ],
    answer: 1,
    explanation: "A SolidWorks assembly document, with the .SLDASM extension, is used to combine and position multiple components."
  },
  {
    topic: "SolidWorks Fundamentals",
    question: "Which SolidWorks feature is commonly used to create a 3D solid by extending a 2D sketch?",
    options: [
      "Extruded Boss/Base",
      "Fillet",
      "Chamfer",
      "Shell"
    ],
    answer: 0,
    explanation: "Extruded Boss/Base extends a 2D sketch profile along a specified direction and distance to create a solid feature."
  },
  {
    topic: "SolidWorks Fundamentals",
    question: "Which feature is used to create a rounded edge on a 3D model?",
    options: [
      "Fillet",
      "Extrude",
      "Revolve",
      "Pattern"
    ],
    answer: 0,
    explanation: "The Fillet feature creates a rounded transition between selected edges or faces."
  },
  {
    topic: "SolidWorks Fundamentals",
    question: "Which feature is used to remove material from a solid using a sketch profile?",
    options: [
      "Extruded Cut",
      "Boss Extrude",
      "Linear Pattern",
      "Reference Plane"
    ],
    answer: 0,
    explanation: "Extruded Cut removes material from a solid by extending a 2D sketch profile through a specified distance or direction."
  },
  {
    topic: "2D and 3D Modelling",
    question: "What is the main difference between 2D and 3D modelling?",
    options: [
      "2D uses two dimensions, while 3D includes depth",
      "2D always contains volume",
      "3D has no depth",
      "Both are always identical"
    ],
    answer: 0,
    explanation: "2D modelling represents geometry using length and width, while 3D modelling also includes depth."
  },
  {
    topic: "2D and 3D Modelling",
    question: "Which operation creates a solid by rotating a 2D profile around an axis?",
    options: [
      "Revolve",
      "Extruded Cut",
      "Fillet",
      "Mirror"
    ],
    answer: 0,
    explanation: "The Revolve operation rotates a sketch profile around an axis to generate a three-dimensional feature."
  },
  {
    topic: "2D and 3D Modelling",
    question: "Which modelling operation creates repeated identical features in a specified direction?",
    options: [
      "Linear Pattern",
      "Fillet",
      "Shell",
      "Draft"
    ],
    answer: 0,
    explanation: "Linear Pattern creates multiple instances of a feature or body along a selected linear direction."
  },
  {
    topic: "2D and 3D Modelling",
    question: "What is the purpose of a reference plane in 3D modelling?",
    options: [
      "To provide a reference for creating sketches and features",
      "To measure electrical resistance",
      "To generate hydraulic pressure",
      "To increase material density"
    ],
    answer: 0,
    explanation: "Reference planes provide additional geometric surfaces for sketching, modelling and feature creation."
  },
  {
    topic: "2D and 3D Modelling",
    question: "Which operation is commonly used to create a thin-walled hollow solid?",
    options: [
      "Shell",
      "Extruded Boss",
      "Linear Pattern",
      "Mirror"
    ],
    answer: 0,
    explanation: "The Shell feature removes selected faces and hollows a solid while maintaining a specified wall thickness."
  },
  {
    topic: "Manufacturing Processes",
    question: "What is manufacturing?",
    options: [
      "Converting raw materials into finished products",
      "Only storing raw materials",
      "Measuring temperature",
      "Generating electrical signals"
    ],
    answer: 0,
    explanation: "Manufacturing involves transforming raw materials into useful products through various production processes."
  },
  {
    topic: "Manufacturing Processes",
    question: "Which manufacturing process removes material from a workpiece?",
    options: [
      "Machining",
      "Casting",
      "Forging",
      "Moulding"
    ],
    answer: 0,
    explanation: "Machining is a subtractive manufacturing process in which material is removed to obtain the desired shape and dimensions."
  },
  {
    topic: "Manufacturing Processes",
    question: "Which process involves pouring molten metal into a mould?",
    options: [
      "Casting",
      "Turning",
      "Milling",
      "Grinding"
    ],
    answer: 0,
    explanation: "Casting produces components by pouring molten material into a mould cavity and allowing it to solidify."
  },
  {
    topic: "Manufacturing Processes",
    question: "Which manufacturing process uses compressive forces to shape metal?",
    options: [
      "Forging",
      "Drilling",
      "Turning",
      "Welding"
    ],
    answer: 0,
    explanation: "Forging shapes metal using compressive forces applied through hammers or presses."
  },
  {
    topic: "Manufacturing Processes",
    question: "Which process is primarily used to produce a cylindrical surface by rotating a workpiece against a cutting tool?",
    options: [
      "Turning",
      "Casting",
      "Welding",
      "Injection moulding"
    ],
    answer: 0,
    explanation: "Turning is a machining operation in which a rotating workpiece is cut using a tool, commonly on a lathe."
  },
  {
    topic: "CNC Fundamentals",
    question: "What is the full form of CNC?",
    options: [
      "Computer Numerical Control",
      "Central Network Communication",
      "Computer Network Calculation",
      "Controlled Numeric Circuit"
    ],
    answer: 0,
    explanation: "CNC stands for Computer Numerical Control, where machine operations are controlled through programmed instructions."
  },
  {
    topic: "CNC Fundamentals",
    question: "Which machine is commonly used for CNC turning operations?",
    options: [
      "CNC lathe",
      "CNC laser printer",
      "Injection moulding machine",
      "Hydraulic pump"
    ],
    answer: 0,
    explanation: "A CNC lathe rotates the workpiece while a cutting tool removes material to produce cylindrical components."
  },
  {
    topic: "CNC Fundamentals",
    question: "Which CNC machine is commonly used for drilling, milling and cutting operations?",
    options: [
      "CNC milling machine",
      "Thermocouple",
      "Air compressor",
      "Welding transformer"
    ],
    answer: 0,
    explanation: "CNC milling machines use programmed tool movements to perform milling, drilling and other machining operations."
  },
  {
    topic: "CNC Fundamentals",
    question: "What is the function of a CNC machine controller?",
    options: [
      "To interpret program instructions and control machine movements",
      "To manufacture raw materials",
      "To increase room temperature",
      "To store finished components only"
    ],
    answer: 0,
    explanation: "The CNC controller interprets programmed instructions and coordinates machine axes, spindle and auxiliary functions."
  },
  {
    topic: "CNC Fundamentals",
    question: "What does the term axis represent in CNC machining?",
    options: [
      "A direction of controlled machine movement",
      "The colour of the machine",
      "The weight of the workpiece",
      "The type of cutting fluid"
    ],
    answer: 0,
    explanation: "CNC axes define the directions in which the machine tool or workpiece can move under program control."
  },
  {
    topic: "G-Code and M-Code",
    question: "What is the primary purpose of G-code in CNC programming?",
    options: [
      "To control machine movements and machining operations",
      "To measure temperature",
      "To calculate material density",
      "To control internet connectivity"
    ],
    answer: 0,
    explanation: "G-codes are preparatory commands that define machining movements and other programmed operations."
  },
  {
    topic: "G-Code and M-Code",
    question: "Which G-code commonly commands rapid positioning in CNC machines?",
    options: [
      "G00",
      "G01",
      "G02",
      "G03"
    ],
    answer: 0,
    explanation: "G00 is commonly used for rapid positioning without a programmed cutting feed rate."
  },
  {
    topic: "G-Code and M-Code",
    question: "Which G-code is commonly used for linear interpolation?",
    options: [
      "G00",
      "G01",
      "G02",
      "G04"
    ],
    answer: 1,
    explanation: "G01 commands linear movement at a specified feed rate."
  },
  {
    topic: "G-Code and M-Code",
    question: "Which G-code commonly represents clockwise circular interpolation?",
    options: [
      "G01",
      "G02",
      "G03",
      "G28"
    ],
    answer: 1,
    explanation: "G02 commonly commands clockwise circular interpolation in CNC programming."
  },
  {
    topic: "G-Code and M-Code",
    question: "What is the main purpose of M-codes in CNC programming?",
    options: [
      "To control auxiliary machine functions",
      "To define only linear dimensions",
      "To calculate cutting tool geometry",
      "To measure workpiece hardness"
    ],
    answer: 0,
    explanation: "M-codes control auxiliary functions such as spindle operation, coolant and program stopping. Exact meanings can vary by controller."
  },
  {
    topic: "CAM Software and Toolpath",
    question: "What is the full form of CAM?",
    options: [
      "Computer-Aided Manufacturing",
      "Computer-Automatic Measurement",
      "Central Application Management",
      "Controlled Axis Mechanism"
    ],
    answer: 0,
    explanation: "CAM stands for Computer-Aided Manufacturing and uses computer software to plan and control manufacturing operations."
  },
  {
    topic: "CAM Software and Toolpath",
    question: "What is the primary function of CAM software?",
    options: [
      "To generate manufacturing instructions and toolpaths",
      "To measure room temperature",
      "To create electrical energy",
      "To control office documents"
    ],
    answer: 0,
    explanation: "CAM software generates toolpaths and machining instructions from digital component geometry."
  },
  {
    topic: "CAM Software and Toolpath",
    question: "What is a toolpath in CAM?",
    options: [
      "The programmed path followed by a cutting tool",
      "The storage location of raw material",
      "The physical length of a machine",
      "The cooling system of a motor"
    ],
    answer: 0,
    explanation: "A toolpath defines the movement of a cutting tool during a machining operation."
  },
  {
    topic: "CAM Software and Toolpath",
    question: "Which of the following is an example of CAM software?",
    options: [
      "Mastercam",
      "MS Paint",
      "Notepad",
      "Windows Calculator"
    ],
    answer: 0,
    explanation: "Mastercam is a widely used CAM software package for generating CNC machining toolpaths."
  },
  {
    topic: "CAM Software and Toolpath",
    question: "What is the purpose of post-processing in CAM?",
    options: [
      "To convert toolpath information into machine-specific NC code",
      "To change the colour of a 3D model",
      "To measure the workpiece temperature",
      "To increase material hardness"
    ],
    answer: 0,
    explanation: "A post-processor converts CAM-generated toolpaths into NC or G-code compatible with a specific CNC controller."
  },
  {
    topic: "3D Printing and Additive Manufacturing",
    question: "What is additive manufacturing?",
    options: [
      "Producing objects by adding material layer by layer",
      "Removing material using a cutting tool",
      "Joining components only through bolts",
      "Shaping metal using compressive force only"
    ],
    answer: 0,
    explanation: "Additive manufacturing creates three-dimensional objects by adding material in successive layers."
  },
  {
    topic: "3D Printing and Additive Manufacturing",
    question: "Which 3D printing technology commonly uses a heated filament?",
    options: [
      "Fused Deposition Modelling (FDM)",
      "Selective Laser Sintering (SLS)",
      "Stereolithography (SLA)",
      "Electron Beam Melting (EBM)"
    ],
    answer: 0,
    explanation: "FDM uses a heated nozzle to deposit thermoplastic filament layer by layer."
  },
  {
    topic: "3D Printing and Additive Manufacturing",
    question: "Which file format is commonly used to transfer 3D model geometry to a 3D printer?",
    options: [
      ".STL",
      ".MP3",
      ".TXT",
      ".DOCX"
    ],
    answer: 0,
    explanation: "STL is a widely used format for representing 3D surface geometry in additive manufacturing workflows."
  },
  {
    topic: "3D Printing and Additive Manufacturing",
    question: "What is the purpose of support structures in 3D printing?",
    options: [
      "To support overhanging or unsupported geometry during printing",
      "To increase electrical conductivity",
      "To measure printing temperature",
      "To control internet speed"
    ],
    answer: 0,
    explanation: "Support structures help maintain overhanging features and complex geometries during the printing process."
  },
  {
    topic: "3D Printing and Additive Manufacturing",
    question: "Which material is commonly used in FDM 3D printing?",
    options: [
      "PLA",
      "Copper wire only",
      "Glass wool",
      "Concrete blocks only"
    ],
    answer: 0,
    explanation: "PLA is a commonly used thermoplastic filament in FDM 3D printers because it is relatively easy to print."
  },
  {
    topic: "Manufacturing Quality and Metrology",
    question: "What is metrology?",
    options: [
      "Science of measurement",
      "Science of electrical generation",
      "Study of fluid pressure only",
      "Study of machine lubrication"
    ],
    answer: 0,
    explanation: "Metrology is the science of measurement, including measurement standards, accuracy and traceability."
  },
  {
    topic: "Manufacturing Quality and Metrology",
    question: "Which instrument is commonly used to measure small external dimensions accurately?",
    options: [
      "Micrometer",
      "Tachometer",
      "Pressure gauge",
      "Thermocouple"
    ],
    answer: 0,
    explanation: "A micrometer is used for precise dimensional measurement of external features such as thickness and diameter."
  },
  {
    topic: "Manufacturing Quality and Metrology",
    question: "What is the main purpose of a Vernier caliper?",
    options: [
      "To measure external, internal and depth dimensions",
      "To measure electrical power",
      "To measure rotational speed",
      "To measure fluid temperature"
    ],
    answer: 0,
    explanation: "A Vernier caliper can measure external dimensions, internal dimensions and depths."
  },
  {
    topic: "Manufacturing Quality and Metrology",
    question: "What does tolerance mean in manufacturing?",
    options: [
      "Permissible variation in a specified dimension",
      "Total weight of a component",
      "Maximum rotational speed",
      "Colour variation of a product"
    ],
    answer: 0,
    explanation: "Tolerance specifies the allowable variation in a component's dimension from its nominal value."
  },
  {
    topic: "Manufacturing Quality and Metrology",
    question: "What is the purpose of quality control in manufacturing?",
    options: [
      "To ensure products meet specified requirements",
      "To increase manufacturing defects",
      "To eliminate dimensional inspection",
      "To reduce product consistency"
    ],
    answer: 0,
    explanation: "Quality control involves inspection and testing to ensure manufactured products meet required specifications."
  }
],

drone_uav: [
  {
    topic: "Drone and UAV Fundamentals",
    question: "What is the full form of UAV?",
    options: [
      "Unmanned Aerial Vehicle",
      "Universal Aviation Vehicle",
      "United Automatic Vehicle",
      "Uncontrolled Air Vehicle"
    ],
    answer: 0,
    explanation: "UAV stands for Unmanned Aerial Vehicle, an aircraft that operates without a pilot onboard."
  },
  {
    topic: "Drone and UAV Fundamentals",
    question: "What is a drone?",
    options: [
      "An unmanned aircraft controlled remotely or autonomously",
      "A type of ground vehicle only",
      "A stationary communication tower",
      "A conventional manned aircraft"
    ],
    answer: 0,
    explanation: "A drone is an unmanned aircraft that can be operated remotely or through programmed autonomous functions."
  },
  {
    topic: "Drone and UAV Fundamentals",
    question: "Which drone configuration is commonly used for aerial photography and hobby applications?",
    options: [
      "Quadcopter",
      "Steam turbine",
      "Tracked vehicle",
      "Hydraulic excavator"
    ],
    answer: 0,
    explanation: "Quadcopters use four rotors and are widely used for aerial photography, inspection and recreational applications."
  },
  {
    topic: "Drone and UAV Fundamentals",
    question: "How many rotors are present in a typical quadcopter?",
    options: [
      "Two",
      "Three",
      "Four",
      "Six"
    ],
    answer: 2,
    explanation: "A typical quadcopter uses four rotors to generate lift and control movement."
  },
  {
    topic: "Drone and UAV Fundamentals",
    question: "Which force primarily helps a multirotor drone rise into the air?",
    options: [
      "Lift generated by its propellers",
      "Friction from the ground",
      "Magnetic attraction to the ground",
      "Gravity acting downward"
    ],
    answer: 0,
    explanation: "Rotating propellers generate aerodynamic thrust that can overcome the drone's weight and lift it into the air."
  },
  {
    topic: "Drone Components and Architecture",
    question: "Which component provides the structural support for a multirotor drone?",
    options: [
      "Frame",
      "GPS antenna only",
      "Battery connector",
      "Receiver antenna"
    ],
    answer: 0,
    explanation: "The drone frame holds the motors, flight controller, battery and other components in their required positions."
  },
  {
    topic: "Drone Components and Architecture",
    question: "Which component supplies electrical energy to a typical battery-powered drone?",
    options: [
      "Lithium polymer battery",
      "Mechanical gearbox",
      "Hydraulic cylinder",
      "Pneumatic valve"
    ],
    answer: 0,
    explanation: "Lithium polymer batteries are commonly used in drones because they offer high power-to-weight ratios."
  },
  {
    topic: "Drone Components and Architecture",
    question: "What is the function of a propeller in a drone?",
    options: [
      "To generate thrust by accelerating air",
      "To measure altitude",
      "To calculate GPS coordinates",
      "To regulate battery voltage directly"
    ],
    answer: 0,
    explanation: "A propeller produces thrust by accelerating air and generating an aerodynamic reaction force."
  },
  {
    topic: "Drone Components and Architecture",
    question: "Which component allows a pilot to send commands to a remotely operated drone?",
    options: [
      "Radio transmitter",
      "Heat sink",
      "Pressure gauge",
      "Mechanical bearing"
    ],
    answer: 0,
    explanation: "A radio transmitter sends control commands to the drone's receiver through a wireless communication link."
  },
  {
    topic: "Drone Components and Architecture",
    question: "What is the purpose of a power distribution board in a drone?",
    options: [
      "To distribute electrical power to different components",
      "To measure air pressure",
      "To generate GPS signals",
      "To control propeller pitch mechanically"
    ],
    answer: 0,
    explanation: "A power distribution board distributes electrical power from the battery to components such as ESCs and other electronic systems."
  },
  {
    topic: "BLDC Motors and Propulsion",
    question: "What is the full form of BLDC motor?",
    options: [
      "Brushless Direct Current Motor",
      "Basic Linear Drive Circuit",
      "Battery Linked Dynamic Controller",
      "Brush Loaded DC Machine"
    ],
    answer: 0,
    explanation: "BLDC stands for Brushless Direct Current motor, which uses electronic commutation instead of mechanical brushes."
  },
  {
    topic: "BLDC Motors and Propulsion",
    question: "Why are BLDC motors commonly used in drones?",
    options: [
      "High efficiency and good power-to-weight ratio",
      "They require no electrical energy",
      "They operate without magnetic fields",
      "They always produce zero heat"
    ],
    answer: 0,
    explanation: "BLDC motors provide high efficiency, reliable operation and good power-to-weight performance for drone propulsion."
  },
  {
    topic: "BLDC Motors and Propulsion",
    question: "What does the KV rating of a BLDC motor approximately indicate?",
    options: [
      "No-load RPM per volt",
      "Motor weight in kilograms",
      "Maximum battery capacity",
      "Propeller diameter in inches"
    ],
    answer: 0,
    explanation: "The KV rating approximately represents the motor's no-load rotational speed in RPM per volt under specified conditions."
  },
  {
    topic: "BLDC Motors and Propulsion",
    question: "Which component converts electrical motor rotation into aerodynamic thrust?",
    options: [
      "Propeller",
      "GPS module",
      "Flight controller",
      "Voltage regulator"
    ],
    answer: 0,
    explanation: "The propeller converts motor rotation into thrust by accelerating air."
  },
  {
    topic: "BLDC Motors and Propulsion",
    question: "Which type of motor is commonly used in multirotor drone propulsion?",
    options: [
      "Three-phase BLDC motor",
      "Single-phase induction motor",
      "Universal AC motor",
      "Steam engine"
    ],
    answer: 0,
    explanation: "Three-phase brushless motors are widely used in multirotor drones because of their efficient electronic commutation and compact design."
  },
  {
    topic: "Electronic Speed Controllers (ESC)",
    question: "What is the full form of ESC in drone technology?",
    options: [
      "Electronic Speed Controller",
      "Electrical System Circuit",
      "Engine Supply Control",
      "Electronic Signal Converter"
    ],
    answer: 0,
    explanation: "ESC stands for Electronic Speed Controller, which regulates the speed of an electric motor."
  },
  {
    topic: "Electronic Speed Controllers (ESC)",
    question: "What is the primary function of an ESC in a drone?",
    options: [
      "To control BLDC motor speed",
      "To measure GPS coordinates",
      "To detect atmospheric pressure",
      "To store flight data only"
    ],
    answer: 0,
    explanation: "An ESC controls the electrical power supplied to a brushless motor to regulate its rotational speed."
  },
  {
    topic: "Electronic Speed Controllers (ESC)",
    question: "Which type of electrical supply is commonly provided to a typical three-phase BLDC motor by its ESC?",
    options: [
      "Three-phase electronically commutated output",
      "Single-phase AC mains directly",
      "Mechanical energy only",
      "Constant DC without switching"
    ],
    answer: 0,
    explanation: "A typical BLDC ESC electronically switches the battery's DC supply to generate a controlled three-phase motor drive."
  },
  {
    topic: "Electronic Speed Controllers (ESC)",
    question: "Which signal is traditionally used to command many hobby drone ESCs?",
    options: [
      "PWM control signal",
      "Audio signal",
      "Thermocouple voltage",
      "Hydraulic pressure signal"
    ],
    answer: 0,
    explanation: "Many hobby ESCs accept PWM-style control signals, although digital protocols such as DShot are also widely used."
  },
  {
    topic: "Electronic Speed Controllers (ESC)",
    question: "What can happen if an ESC is operated beyond its rated current?",
    options: [
      "Overheating and possible damage",
      "Automatic increase in GPS accuracy",
      "Unlimited motor speed",
      "Permanent increase in battery capacity"
    ],
    answer: 0,
    explanation: "Excessive current can cause ESC overheating, protection shutdown or permanent electronic damage."
  },
  {
    topic: "Flight Controllers and Flight Modes",
    question: "What is the primary function of a drone flight controller?",
    options: [
      "To process sensor data and control the drone's movement",
      "To manufacture propellers",
      "To charge the battery directly",
      "To store mechanical energy"
    ],
    answer: 0,
    explanation: "A flight controller processes sensor and pilot inputs and generates control commands for the drone's motors."
  },
  {
    topic: "Flight Controllers and Flight Modes",
    question: "Which control algorithm is commonly used in drone flight stabilization?",
    options: [
      "PID control",
      "Ohm's law",
      "Newton's law of cooling",
      "Bernoulli's equation only"
    ],
    answer: 0,
    explanation: "PID controllers are widely used to regulate drone attitude and angular rates by reducing errors between desired and measured values."
  },
  {
    topic: "Flight Controllers and Flight Modes",
    question: "What does an attitude control system regulate in a drone?",
    options: [
      "Orientation and angular position",
      "Battery manufacturing",
      "Frame colour",
      "Propeller material only"
    ],
    answer: 0,
    explanation: "Attitude control regulates the drone's orientation around its roll, pitch and yaw axes."
  },
  {
    topic: "Flight Controllers and Flight Modes",
    question: "Which flight mode generally uses onboard sensors to maintain a stable position without continuous manual correction?",
    options: [
      "Position Hold",
      "Manual motor test only",
      "Power-off mode",
      "Disarmed mode"
    ],
    answer: 0,
    explanation: "Position Hold uses available navigation and sensor information to help maintain the drone's position."
  },
  {
    topic: "Flight Controllers and Flight Modes",
    question: "What is the purpose of the Return-to-Home (RTH) function?",
    options: [
      "To navigate the drone towards a predefined home location",
      "To increase motor temperature",
      "To disable all sensors permanently",
      "To change the propeller direction"
    ],
    answer: 0,
    explanation: "Return-to-Home is an automated navigation function that commands the drone to return towards a predefined home location under configured conditions."
  },
  {
    topic: "IMU and Drone Sensors",
    question: "What is the full form of IMU?",
    options: [
      "Inertial Measurement Unit",
      "Integrated Motor Unit",
      "Internal Monitoring Utility",
      "Intelligent Motion Upgrade"
    ],
    answer: 0,
    explanation: "IMU stands for Inertial Measurement Unit, which measures motion and orientation-related parameters."
  },
  {
    topic: "IMU and Drone Sensors",
    question: "Which two sensors are commonly included in a basic drone IMU?",
    options: [
      "Accelerometer and gyroscope",
      "Thermocouple and RTD",
      "LDR and photodiode",
      "Microphone and speaker"
    ],
    answer: 0,
    explanation: "An IMU commonly contains accelerometers and gyroscopes to measure linear acceleration and angular velocity."
  },
  {
    topic: "IMU and Drone Sensors",
    question: "What does a gyroscope measure in a drone?",
    options: [
      "Angular velocity",
      "Battery voltage",
      "Air temperature",
      "GPS coordinates"
    ],
    answer: 0,
    explanation: "A gyroscope measures angular velocity around the roll, pitch and yaw axes."
  },
  {
    topic: "IMU and Drone Sensors",
    question: "What does an accelerometer measure?",
    options: [
      "Linear acceleration",
      "Electrical resistance",
      "Fluid pressure",
      "Motor winding temperature only"
    ],
    answer: 0,
    explanation: "An accelerometer measures acceleration along one or more axes, including the effect of gravity."
  },
  {
    topic: "IMU and Drone Sensors",
    question: "Which sensor is commonly used to measure altitude changes based on atmospheric pressure?",
    options: [
      "Barometer",
      "Magnetometer",
      "Optical encoder",
      "Current sensor"
    ],
    answer: 0,
    explanation: "A barometric pressure sensor estimates altitude by measuring changes in atmospheric pressure."
  },
  {
    topic: "GPS and Navigation Systems",
    question: "What is the full form of GPS?",
    options: [
      "Global Positioning System",
      "General Power Supply",
      "Global Processing Software",
      "Ground Position Sensor"
    ],
    answer: 0,
    explanation: "GPS stands for Global Positioning System, a satellite-based navigation system."
  },
  {
    topic: "GPS and Navigation Systems",
    question: "What is the primary purpose of GPS in a drone?",
    options: [
      "To determine geographical position",
      "To regulate motor current directly",
      "To measure propeller diameter",
      "To control battery charging"
    ],
    answer: 0,
    explanation: "GPS provides positioning information such as latitude, longitude and approximate altitude."
  },
  {
    topic: "GPS and Navigation Systems",
    question: "Which information is commonly obtained from GPS receivers?",
    options: [
      "Latitude and longitude",
      "Motor winding resistance",
      "Battery chemistry",
      "Propeller pitch only"
    ],
    answer: 0,
    explanation: "A GPS receiver calculates geographical coordinates using signals received from navigation satellites."
  },
  {
    topic: "GPS and Navigation Systems",
    question: "What is a waypoint in drone navigation?",
    options: [
      "A predefined geographical location in a flight route",
      "A type of motor winding",
      "A battery protection circuit",
      "A mechanical mounting bracket"
    ],
    answer: 0,
    explanation: "A waypoint is a predefined geographical position that a drone can navigate towards during an automated mission."
  },
  {
    topic: "GPS and Navigation Systems",
    question: "Which technology can help a drone estimate its position indoors where GPS signals are weak or unavailable?",
    options: [
      "Visual-inertial odometry",
      "Ordinary fuse",
      "Mechanical clutch",
      "Pressure relief valve"
    ],
    answer: 0,
    explanation: "Visual-inertial odometry combines camera observations with IMU measurements to estimate motion and position."
  },
  {
    topic: "Communication and Telemetry",
    question: "What is telemetry in drone technology?",
    options: [
      "Transmission of flight and sensor data to a monitoring station",
      "Mechanical rotation of propellers",
      "Manufacturing of drone frames",
      "Storage of battery chemicals"
    ],
    answer: 0,
    explanation: "Telemetry provides information such as altitude, battery voltage, GPS position and flight status to a ground station."
  },
  {
    topic: "Communication and Telemetry",
    question: "Which device receives wireless control commands from a drone radio transmitter?",
    options: [
      "Radio receiver",
      "Barometer",
      "Accelerometer",
      "Propeller"
    ],
    answer: 0,
    explanation: "The radio receiver receives wireless commands from the transmitter and forwards them to the flight controller."
  },
  {
    topic: "Communication and Telemetry",
    question: "Which communication protocol is widely used for exchanging messages between drone systems and ground-control software?",
    options: [
      "MAVLink",
      "HDMI",
      "VGA",
      "USB Mass Storage only"
    ],
    answer: 0,
    explanation: "MAVLink is a lightweight messaging protocol commonly used for communication between autopilots, ground stations and companion computers."
  },
  {
    topic: "Communication and Telemetry",
    question: "What is the purpose of a ground control station (GCS)?",
    options: [
      "To monitor and manage drone missions",
      "To manufacture BLDC motors",
      "To generate propeller thrust",
      "To physically support the drone"
    ],
    answer: 0,
    explanation: "A ground control station allows operators to monitor telemetry, configure flight parameters and plan missions."
  },
  {
    topic: "Communication and Telemetry",
    question: "What can happen when a drone loses its communication link with the remote controller?",
    options: [
      "A configured failsafe action may be triggered",
      "GPS accuracy automatically becomes perfect",
      "Battery capacity doubles",
      "All motors permanently stop working"
    ],
    answer: 0,
    explanation: "Depending on configuration, a communication-loss failsafe may initiate Return-to-Home, landing or another predefined action."
  },
  {
    topic: "Autonomous Flight and Mission Planning",
    question: "What is an autonomous drone?",
    options: [
      "A drone capable of performing tasks using programmed decisions and onboard systems",
      "A drone that can only be moved by hand",
      "A drone without any electronic components",
      "A drone that cannot detect its surroundings"
    ],
    answer: 0,
    explanation: "An autonomous drone uses onboard sensors, computing and control algorithms to perform tasks with limited continuous human input."
  },
  {
    topic: "Autonomous Flight and Mission Planning",
    question: "What is obstacle avoidance in autonomous drones?",
    options: [
      "Detecting obstacles and adjusting the flight path to avoid collisions",
      "Increasing battery voltage",
      "Reducing GPS satellite signals",
      "Changing the drone frame material"
    ],
    answer: 0,
    explanation: "Obstacle avoidance uses sensors and navigation algorithms to detect obstacles and plan safer movement."
  },
  {
    topic: "Autonomous Flight and Mission Planning",
    question: "Which sensor can be used for detecting nearby obstacles using reflected sound waves?",
    options: [
      "Ultrasonic sensor",
      "Thermocouple",
      "Current transformer",
      "Voltage regulator"
    ],
    answer: 0,
    explanation: "An ultrasonic sensor measures distance by transmitting sound waves and measuring the time taken for their echoes to return."
  },
  {
    topic: "Autonomous Flight and Mission Planning",
    question: "What is mission planning in drone operations?",
    options: [
      "Defining flight routes, waypoints and mission parameters",
      "Changing the colour of the drone",
      "Measuring only motor resistance",
      "Manufacturing electronic components"
    ],
    answer: 0,
    explanation: "Mission planning defines the route, waypoints, altitude and other parameters required for a drone operation."
  },
  {
    topic: "Autonomous Flight and Mission Planning",
    question: "What is sensor fusion in an autonomous drone?",
    options: [
      "Combining information from multiple sensors for better state estimation",
      "Connecting multiple batteries in series only",
      "Replacing all sensors with one motor",
      "Increasing propeller diameter"
    ],
    answer: 0,
    explanation: "Sensor fusion combines measurements from sources such as GPS, accelerometers, gyroscopes and barometers to improve navigation and state estimation."
  },
  {
    topic: "Drone Applications, Safety and Troubleshooting",
    question: "Which of the following is a common industrial application of drones?",
    options: [
      "Infrastructure inspection",
      "Underground metal forging",
      "Direct chemical refining",
      "Manual gear cutting"
    ],
    answer: 0,
    explanation: "Drones are used to inspect bridges, power lines, buildings and other infrastructure."
  },
  {
    topic: "Drone Applications, Safety and Troubleshooting",
    question: "Which battery parameter is commonly expressed in mAh?",
    options: [
      "Battery capacity",
      "Motor rotational speed",
      "GPS accuracy",
      "Propeller diameter"
    ],
    answer: 0,
    explanation: "Battery capacity is commonly expressed in milliampere-hours (mAh), indicating the amount of electrical charge it can store."
  },
  {
    topic: "Drone Applications, Safety and Troubleshooting",
    question: "What should be checked before a drone flight?",
    options: [
      "Battery condition, propellers, connections and flight system status",
      "Only the drone's colour",
      "Only the camera resolution",
      "Only the frame design"
    ],
    answer: 0,
    explanation: "A pre-flight inspection checks the battery, propellers, motors, wiring, sensors and flight-control system for safe operation."
  },
  {
    topic: "Drone Applications, Safety and Troubleshooting",
    question: "What is a common reason for excessive vibration in a multirotor drone?",
    options: [
      "Damaged or unbalanced propellers",
      "Correctly balanced propellers",
      "A fully charged battery",
      "Accurate GPS positioning"
    ],
    answer: 0,
    explanation: "Damaged, bent or unbalanced propellers can produce excessive vibration and affect flight stability and sensor measurements."
  },
  {
    topic: "Drone Applications, Safety and Troubleshooting",
    question: "Why is battery voltage monitoring important during drone flight?",
    options: [
      "To help prevent over-discharge and unexpected power loss",
      "To increase the GPS satellite count",
      "To change the propeller material",
      "To eliminate aerodynamic drag"
    ],
    answer: 0,
    explanation: "Monitoring battery voltage helps estimate remaining power and initiate appropriate low-battery warnings or failsafe actions."
  }
],

engineering_math: [
  {
    topic: "Algebra and Mathematical Fundamentals",
    question: "What is the value of 2³ + 3²?",
    options: [
      "17",
      "15",
      "19",
      "13"
    ],
    answer: 0,
    explanation: "2³ = 8 and 3² = 9. Therefore, 8 + 9 = 17."
  },
  {
    topic: "Algebra and Mathematical Fundamentals",
    question: "What is the value of √144?",
    options: [
      "10",
      "12",
      "14",
      "16"
    ],
    answer: 1,
    explanation: "The square root of 144 is 12 because 12 × 12 = 144."
  },
  {
    topic: "Algebra and Mathematical Fundamentals",
    question: "What is the value of log₁₀ 1000?",
    options: [
      "1",
      "2",
      "3",
      "10"
    ],
    answer: 2,
    explanation: "Since 10³ = 1000, log₁₀ 1000 = 3."
  },
  {
    topic: "Algebra and Mathematical Fundamentals",
    question: "What is the value of sin 90°?",
    options: [
      "0",
      "1",
      "1/2",
      "√3/2"
    ],
    answer: 1,
    explanation: "The standard trigonometric value of sin 90° is 1."
  },
  {
    topic: "Algebra and Mathematical Fundamentals",
    question: "What is the value of (a + b)²?",
    options: [
      "a² + b²",
      "a² + 2ab + b²",
      "a² - 2ab + b²",
      "a² - b²"
    ],
    answer: 1,
    explanation: "Using the algebraic identity, (a + b)² = a² + 2ab + b²."
  },
  {
    topic: "Matrices and Determinants",
    question: "What is the order of a matrix having 3 rows and 2 columns?",
    options: [
      "2 × 3",
      "3 × 2",
      "3 × 3",
      "2 × 2"
    ],
    answer: 1,
    explanation: "The order of a matrix is written as rows × columns. Therefore, its order is 3 × 2."
  },
  {
    topic: "Matrices and Determinants",
    question: "Which matrix has the same number of rows and columns?",
    options: [
      "Row matrix",
      "Column matrix",
      "Square matrix",
      "Rectangular matrix"
    ],
    answer: 2,
    explanation: "A square matrix has an equal number of rows and columns."
  },
  {
    topic: "Matrices and Determinants",
    question: "What is the determinant of the matrix [[2, 3], [1, 4]]?",
    options: [
      "5",
      "8",
      "11",
      "2"
    ],
    answer: 0,
    explanation: "For a 2 × 2 matrix, determinant = ad - bc = (2 × 4) - (3 × 1) = 5."
  },
  {
    topic: "Matrices and Determinants",
    question: "What is the determinant of an identity matrix?",
    options: [
      "0",
      "1",
      "-1",
      "Infinity"
    ],
    answer: 1,
    explanation: "The determinant of an identity matrix of any positive order is 1."
  },
  {
    topic: "Matrices and Determinants",
    question: "What is the transpose of a matrix?",
    options: [
      "Interchanging its rows and columns",
      "Multiplying all elements by zero",
      "Changing all elements to negative values",
      "Adding its diagonal elements"
    ],
    answer: 0,
    explanation: "The transpose of a matrix is obtained by interchanging its rows and columns."
  },
  {
    topic: "Differential Calculus",
    question: "What is the derivative of x² with respect to x?",
    options: [
      "x",
      "2x",
      "2",
      "x³"
    ],
    answer: 1,
    explanation: "Using the power rule, d(xⁿ)/dx = nxⁿ⁻¹. Therefore, d(x²)/dx = 2x."
  },
  {
    topic: "Differential Calculus",
    question: "What is the derivative of sin x with respect to x?",
    options: [
      "cos x",
      "-cos x",
      "tan x",
      "-sin x"
    ],
    answer: 0,
    explanation: "The standard differentiation formula is d(sin x)/dx = cos x."
  },
  {
    topic: "Differential Calculus",
    question: "What is the derivative of a constant with respect to x?",
    options: [
      "1",
      "x",
      "0",
      "Infinity"
    ],
    answer: 2,
    explanation: "The derivative of a constant is zero because its value does not change with respect to x."
  },
  {
    topic: "Differential Calculus",
    question: "What is the derivative of eˣ with respect to x?",
    options: [
      "eˣ",
      "xeˣ",
      "1/eˣ",
      "0"
    ],
    answer: 0,
    explanation: "The exponential function eˣ is its own derivative."
  },
  {
    topic: "Differential Calculus",
    question: "What does the first derivative of a displacement function with respect to time represent?",
    options: [
      "Acceleration",
      "Velocity",
      "Force",
      "Work"
    ],
    answer: 1,
    explanation: "Velocity is the rate of change of displacement with respect to time."
  },
  {
    topic: "Integral Calculus",
    question: "What is the integral of x with respect to x?",
    options: [
      "x² + C",
      "x²/2 + C",
      "2x + C",
      "1 + C"
    ],
    answer: 1,
    explanation: "Using the integration power rule, ∫x dx = x²/2 + C."
  },
  {
    topic: "Integral Calculus",
    question: "What is the integral of cos x with respect to x?",
    options: [
      "sin x + C",
      "-sin x + C",
      "tan x + C",
      "-cos x + C"
    ],
    answer: 0,
    explanation: "The standard integration formula is ∫cos x dx = sin x + C."
  },
  {
    topic: "Integral Calculus",
    question: "What is the integral of 1/x with respect to x?",
    options: [
      "x²/2 + C",
      "ln|x| + C",
      "eˣ + C",
      "1/x² + C"
    ],
    answer: 1,
    explanation: "The integral of 1/x is the natural logarithm ln|x| plus the constant of integration."
  },
  {
    topic: "Integral Calculus",
    question: "What does a definite integral generally represent geometrically?",
    options: [
      "Signed area under a curve between two limits",
      "Slope of a straight line",
      "Maximum value of a function",
      "Rate of change of velocity"
    ],
    answer: 0,
    explanation: "A definite integral represents the signed area between the curve and the x-axis over the specified interval."
  },
  {
    topic: "Integral Calculus",
    question: "What is the value of ∫₀² x dx?",
    options: [
      "1",
      "2",
      "3",
      "4"
    ],
    answer: 1,
    explanation: "Integrating x gives x²/2. Applying limits from 0 to 2 gives 2²/2 - 0 = 2."
  },
  {
    topic: "Differential Equations",
    question: "What is a differential equation?",
    options: [
      "An equation involving derivatives of a dependent variable",
      "An equation containing only constants",
      "An equation without variables",
      "An equation used only for matrix addition"
    ],
    answer: 0,
    explanation: "A differential equation contains an unknown function and one or more of its derivatives."
  },
  {
    topic: "Differential Equations",
    question: "What is the order of the differential equation d²y/dx² + 3dy/dx + y = 0?",
    options: [
      "First order",
      "Second order",
      "Third order",
      "Fourth order"
    ],
    answer: 1,
    explanation: "The highest derivative is the second derivative, so the differential equation is of second order."
  },
  {
    topic: "Differential Equations",
    question: "What is the degree of a differential equation?",
    options: [
      "Power of the highest-order derivative after making the equation polynomial in derivatives",
      "Number of independent variables",
      "Number of integration constants",
      "Power of the independent variable only"
    ],
    answer: 0,
    explanation: "The degree is the power of the highest-order derivative when the differential equation is polynomial in its derivatives."
  },
  {
    topic: "Differential Equations",
    question: "Which method is commonly used to solve a first-order linear differential equation?",
    options: [
      "Integrating factor method",
      "Matrix transpose method",
      "Newton-Raphson method only",
      "Cramer's rule"
    ],
    answer: 0,
    explanation: "The integrating factor method is commonly used to solve first-order linear differential equations."
  },
  {
    topic: "Differential Equations",
    question: "What is the general solution of dy/dx = 2x?",
    options: [
      "y = x² + C",
      "y = 2x² + C",
      "y = x + C",
      "y = 2 + C"
    ],
    answer: 0,
    explanation: "Integrating both sides gives y = ∫2x dx = x² + C, where C is the integration constant."
  },
  {
    topic: "Laplace Transforms",
    question: "What is the Laplace transform of the constant function f(t) = 1?",
    options: [
      "1/s",
      "s",
      "1/s²",
      "0"
    ],
    answer: 0,
    explanation: "The Laplace transform of 1 for t ≥ 0 is 1/s, for the region of convergence Re(s) > 0."
  },
  {
    topic: "Laplace Transforms",
    question: "What is the Laplace transform of t?",
    options: [
      "1/s",
      "1/s²",
      "s",
      "2/s"
    ],
    answer: 1,
    explanation: "Using the standard formula L{tⁿ} = n!/sⁿ⁺¹, the Laplace transform of t is 1/s²."
  },
  {
    topic: "Laplace Transforms",
    question: "What is the Laplace transform of eᵃᵗ?",
    options: [
      "1/(s - a)",
      "1/(s + a)",
      "s + a",
      "a/s"
    ],
    answer: 0,
    explanation: "The Laplace transform of eᵃᵗ is 1/(s - a), for Re(s) > a."
  },
  {
    topic: "Laplace Transforms",
    question: "Which mathematical operation in the time domain corresponds to multiplication by s in the Laplace domain, under zero initial conditions?",
    options: [
      "Integration",
      "Differentiation",
      "Addition",
      "Division"
    ],
    answer: 1,
    explanation: "Differentiation in the time domain corresponds to multiplication by s in the Laplace domain when the initial conditions are zero."
  },
  {
    topic: "Laplace Transforms",
    question: "What is the main application of Laplace transforms in engineering?",
    options: [
      "Solving differential equations",
      "Measuring physical dimensions",
      "Calculating material hardness",
      "Measuring electrical resistance directly"
    ],
    answer: 0,
    explanation: "Laplace transforms simplify the solution of linear differential equations by converting them into algebraic equations."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "Which type of signal can be represented using a Fourier series?",
    options: [
      "Periodic signal",
      "Only constant signal",
      "Only random noise",
      "Only non-periodic signal"
    ],
    answer: 0,
    explanation: "Fourier series represents suitable periodic signals as a sum of sinusoidal harmonics."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "What is the fundamental angular frequency of a periodic signal having period T?",
    options: [
      "2π/T",
      "T/2π",
      "2T/π",
      "1/2πT"
    ],
    answer: 0,
    explanation: "The fundamental angular frequency is ω₀ = 2π/T radians per second."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "Which Fourier series coefficients represent the average or DC component of a periodic signal?",
    options: [
      "Constant coefficient",
      "Only sine coefficients",
      "Only cosine coefficients",
      "Harmonic frequency"
    ],
    answer: 0,
    explanation: "The constant or DC coefficient represents the average value of a periodic signal over one period."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "Which property describes a signal satisfying x(-t) = -x(t)?",
    options: [
      "Even symmetry",
      "Odd symmetry",
      "Periodic symmetry only",
      "Constant symmetry"
    ],
    answer: 1,
    explanation: "A signal satisfying x(-t) = -x(t) is called an odd signal."
  },
  {
    topic: "Fourier Series and Fourier Transform",
    question: "What does the magnitude spectrum of a signal indicate?",
    options: [
      "Magnitude of its frequency components",
      "Only its time duration",
      "Its physical weight",
      "Its temperature variation"
    ],
    answer: 0,
    explanation: "The magnitude spectrum describes the amplitudes of the different frequency components present in a signal."
  },
  {
    topic: "Complex Numbers and Complex Variables",
    question: "What is the standard form of a complex number?",
    options: [
      "a + jb",
      "a × b",
      "a/b",
      "a - b²"
    ],
    answer: 0,
    explanation: "A complex number is commonly represented as z = a + jb, where a is the real part and b is the imaginary part."
  },
  {
    topic: "Complex Numbers and Complex Variables",
    question: "What is the value of i², where i is the imaginary unit?",
    options: [
      "1",
      "-1",
      "0",
      "i"
    ],
    answer: 1,
    explanation: "The imaginary unit satisfies i² = -1."
  },
  {
    topic: "Complex Numbers and Complex Variables",
    question: "What is the modulus of the complex number z = 3 + 4i?",
    options: [
      "3",
      "4",
      "5",
      "7"
    ],
    answer: 2,
    explanation: "The modulus is √(3² + 4²) = √25 = 5."
  },
  {
    topic: "Complex Numbers and Complex Variables",
    question: "What is the conjugate of the complex number 5 + 2i?",
    options: [
      "5 - 2i",
      "-5 + 2i",
      "-5 - 2i",
      "5 + 2i"
    ],
    answer: 0,
    explanation: "The complex conjugate is obtained by changing the sign of the imaginary part."
  },
  {
    topic: "Complex Numbers and Complex Variables",
    question: "According to Euler's formula, eⁱᶿ is equal to:",
    options: [
      "cos θ + i sin θ",
      "cos θ - i sin θ",
      "sin θ + i cos θ",
      "tan θ + i"
    ],
    answer: 0,
    explanation: "Euler's formula states that e^(iθ) = cos θ + i sin θ."
  },
  {
    topic: "Probability and Statistics",
    question: "What is probability?",
    options: [
      "A numerical measure of the likelihood of an event",
      "A measure of physical distance",
      "A type of mathematical differentiation",
      "A measurement of electrical power"
    ],
    answer: 0,
    explanation: "Probability measures the likelihood of an event and ranges from 0 to 1."
  },
  {
    topic: "Probability and Statistics",
    question: "What is the probability of getting a head when a fair coin is tossed once?",
    options: [
      "0",
      "1/4",
      "1/2",
      "1"
    ],
    answer: 2,
    explanation: "A fair coin has two equally likely outcomes, so the probability of getting a head is 1/2."
  },
  {
    topic: "Probability and Statistics",
    question: "What is the arithmetic mean of 2, 4, 6 and 8?",
    options: [
      "4",
      "5",
      "6",
      "8"
    ],
    answer: 1,
    explanation: "Mean = (2 + 4 + 6 + 8)/4 = 20/4 = 5."
  },
  {
    topic: "Probability and Statistics",
    question: "Which statistical measure represents the middle value of an ordered dataset?",
    options: [
      "Mean",
      "Median",
      "Mode",
      "Range"
    ],
    answer: 1,
    explanation: "The median is the middle value of an ordered dataset, or the average of the two middle values when the number of observations is even."
  },
  {
    topic: "Probability and Statistics",
    question: "What is the mode of a dataset?",
    options: [
      "The most frequently occurring value",
      "The smallest value",
      "The average of all values",
      "The difference between maximum and minimum values"
    ],
    answer: 0,
    explanation: "The mode is the value that occurs most frequently in a dataset."
  },
  {
    topic: "Numerical Methods",
    question: "What is the main purpose of numerical methods?",
    options: [
      "To obtain approximate solutions to mathematical problems",
      "To eliminate all mathematical calculations",
      "To measure physical weight only",
      "To replace engineering design"
    ],
    answer: 0,
    explanation: "Numerical methods use computational procedures to obtain approximate solutions to mathematical problems."
  },
  {
    topic: "Numerical Methods",
    question: "Which numerical method is commonly used to find the roots of nonlinear equations?",
    options: [
      "Newton-Raphson method",
      "Matrix transpose method",
      "Integration by parts",
      "Fourier series method"
    ],
    answer: 0,
    explanation: "The Newton-Raphson method iteratively estimates the root of a nonlinear equation using function values and derivatives."
  },
  {
    topic: "Numerical Methods",
    question: "Which method is commonly used to approximate the derivative of a function using equally spaced data points?",
    options: [
      "Finite difference method",
      "Cramer's rule",
      "Laplace transform",
      "Matrix multiplication"
    ],
    answer: 0,
    explanation: "Finite difference methods approximate derivatives using function values at discrete points."
  },
  {
    topic: "Numerical Methods",
    question: "Which numerical integration method uses the area of trapezoids to approximate a definite integral?",
    options: [
      "Trapezoidal rule",
      "Newton-Raphson method",
      "Bisection method",
      "Gauss elimination method"
    ],
    answer: 0,
    explanation: "The trapezoidal rule approximates the area under a curve by dividing it into trapezoidal sections."
  },
  {
    topic: "Numerical Methods",
    question: "Which method is used to solve a system of linear algebraic equations by eliminating variables?",
    options: [
      "Gauss elimination method",
      "Trapezoidal rule",
      "Simpson's rule",
      "Euler's method"
    ],
    answer: 0,
    explanation: "Gauss elimination transforms a system of linear equations into an upper triangular form using elementary row operations."
  }
],

english: [
  {
    topic: "English Grammar Fundamentals",
    question: "Which sentence is grammatically correct?",
    options: [
      "She go to college every day.",
      "She goes to college every day.",
      "She going to college every day.",
      "She gone to college every day."
    ],
    answer: 1,
    explanation: "With a third-person singular subject such as 'She', the simple present tense verb takes 's' or 'es'."
  },
  {
    topic: "English Grammar Fundamentals",
    question: "Choose the correct plural form of 'Child'.",
    options: [
      "Childs",
      "Childes",
      "Children",
      "Childrens"
    ],
    answer: 2,
    explanation: "'Children' is the correct irregular plural form of 'Child'."
  },
  {
    topic: "English Grammar Fundamentals",
    question: "Which sentence uses the correct subject-verb agreement?",
    options: [
      "The students is studying.",
      "The students are studying.",
      "The students am studying.",
      "The students was studying."
    ],
    answer: 1,
    explanation: "The plural subject 'students' takes the plural verb 'are'."
  },
  {
    topic: "English Grammar Fundamentals",
    question: "Choose the correct question tag: 'You are a student, _____?'",
    options: [
      "are you",
      "isn't you",
      "aren't you",
      "don't you"
    ],
    answer: 2,
    explanation: "A positive statement with 'are' generally takes the negative question tag 'aren't you'."
  },
  {
    topic: "English Grammar Fundamentals",
    question: "Which sentence is in the passive voice?",
    options: [
      "The engineer designed the machine.",
      "The machine was designed by the engineer.",
      "The engineer is designing the machine.",
      "The engineer will design the machine."
    ],
    answer: 1,
    explanation: "In passive voice, the object of the active sentence becomes the subject. Here, the machine receives the action."
  },
  {
    topic: "Parts of Speech",
    question: "Which part of speech describes a noun or pronoun?",
    options: [
      "Verb",
      "Adjective",
      "Conjunction",
      "Preposition"
    ],
    answer: 1,
    explanation: "An adjective describes or modifies a noun or pronoun."
  },
  {
    topic: "Parts of Speech",
    question: "Identify the adverb in the sentence: 'He runs quickly.'",
    options: [
      "He",
      "Runs",
      "Quickly",
      "None"
    ],
    answer: 2,
    explanation: "'Quickly' is an adverb because it describes how he runs."
  },
  {
    topic: "Parts of Speech",
    question: "Which of the following is a pronoun?",
    options: [
      "Beautiful",
      "Quickly",
      "They",
      "Running"
    ],
    answer: 2,
    explanation: "'They' is a personal pronoun used in place of the names of people or things."
  },
  {
    topic: "Parts of Speech",
    question: "Identify the conjunction in the sentence: 'I wanted to go, but it was raining.'",
    options: [
      "Wanted",
      "But",
      "Raining",
      "Go"
    ],
    answer: 1,
    explanation: "'But' is a coordinating conjunction that connects two contrasting ideas."
  },
  {
    topic: "Parts of Speech",
    question: "Which part of speech expresses an action or state?",
    options: [
      "Noun",
      "Adjective",
      "Verb",
      "Article"
    ],
    answer: 2,
    explanation: "A verb expresses an action, occurrence or state of being."
  },
  {
    topic: "Tenses",
    question: "Choose the correct simple present tense sentence.",
    options: [
      "He play cricket.",
      "He plays cricket.",
      "He playing cricket.",
      "He played cricket every day."
    ],
    answer: 1,
    explanation: "In the simple present tense, a third-person singular subject takes a verb ending in 's' or 'es'."
  },
  {
    topic: "Tenses",
    question: "Identify the tense: 'She is reading a book.'",
    options: [
      "Simple Present",
      "Present Continuous",
      "Present Perfect",
      "Simple Past"
    ],
    answer: 1,
    explanation: "The structure 'is + verb-ing' represents the present continuous tense."
  },
  {
    topic: "Tenses",
    question: "Choose the correct present perfect sentence.",
    options: [
      "I have completed my assignment.",
      "I has completed my assignment.",
      "I completing my assignment.",
      "I completes my assignment."
    ],
    answer: 0,
    explanation: "The present perfect uses has or have followed by the past participle. 'I' takes 'have'."
  },
  {
    topic: "Tenses",
    question: "What is the past tense of 'Go'?",
    options: [
      "Goed",
      "Gone",
      "Went",
      "Going"
    ],
    answer: 2,
    explanation: "'Went' is the simple past form of the irregular verb 'Go'."
  },
  {
    topic: "Tenses",
    question: "Choose the correct future tense sentence.",
    options: [
      "They will attend the meeting.",
      "They attends the meeting tomorrow.",
      "They attending the meeting.",
      "They attended the meeting tomorrow."
    ],
    answer: 0,
    explanation: "The simple future tense is commonly formed using 'will + base form of the verb'."
  },
  {
    topic: "Articles and Prepositions",
    question: "Choose the correct article: 'He is _____ honest man.'",
    options: [
      "A",
      "An",
      "The",
      "No article"
    ],
    answer: 1,
    explanation: "'Honest' begins with a vowel sound because the 'h' is silent, so 'an' is used."
  },
  {
    topic: "Articles and Prepositions",
    question: "Choose the correct preposition: 'The book is _____ the table.'",
    options: [
      "At",
      "On",
      "Into",
      "Between"
    ],
    answer: 1,
    explanation: "'On' indicates that the book is resting on the surface of the table."
  },
  {
    topic: "Articles and Prepositions",
    question: "Choose the correct preposition: 'She has been working here _____ 2022.'",
    options: [
      "For",
      "Since",
      "From",
      "By"
    ],
    answer: 1,
    explanation: "'Since' is used with a specific starting point in time, such as 2022."
  },
  {
    topic: "Articles and Prepositions",
    question: "Choose the correct article: 'I saw _____ elephant at the zoo.'",
    options: [
      "A",
      "An",
      "The only",
      "No article"
    ],
    answer: 1,
    explanation: "'An' is used before a word beginning with a vowel sound. 'Elephant' begins with a vowel sound."
  },
  {
    topic: "Articles and Prepositions",
    question: "Choose the correct preposition: 'The train arrived _____ 8 o'clock.'",
    options: [
      "In",
      "On",
      "At",
      "By"
    ],
    answer: 2,
    explanation: "'At' is used for a specific clock time."
  },
  {
    topic: "Vocabulary – Synonyms and Antonyms",
    question: "Choose the synonym of 'Abundant'.",
    options: [
      "Scarce",
      "Plentiful",
      "Limited",
      "Insufficient"
    ],
    answer: 1,
    explanation: "'Plentiful' means existing in large quantities and is a synonym of 'Abundant'."
  },
  {
    topic: "Vocabulary – Synonyms and Antonyms",
    question: "Choose the antonym of 'Ancient'.",
    options: [
      "Old",
      "Historic",
      "Modern",
      "Traditional"
    ],
    answer: 2,
    explanation: "'Modern' means relating to the present or recent times, making it an antonym of 'Ancient'."
  },
  {
    topic: "Vocabulary – Synonyms and Antonyms",
    question: "Choose the synonym of 'Diligent'.",
    options: [
      "Lazy",
      "Hardworking",
      "Careless",
      "Inactive"
    ],
    answer: 1,
    explanation: "'Diligent' describes someone who works carefully and consistently. 'Hardworking' is its synonym."
  },
  {
    topic: "Vocabulary – Synonyms and Antonyms",
    question: "Choose the antonym of 'Expand'.",
    options: [
      "Increase",
      "Enlarge",
      "Extend",
      "Contract"
    ],
    answer: 3,
    explanation: "'Contract' means to become smaller or reduce in size, opposite to 'Expand'."
  },
  {
    topic: "Vocabulary – Synonyms and Antonyms",
    question: "Choose the synonym of 'Accurate'.",
    options: [
      "Correct",
      "Incorrect",
      "Uncertain",
      "Approximate"
    ],
    answer: 0,
    explanation: "'Correct' means free from errors and is a synonym of 'Accurate'."
  },
  {
    topic: "Sentence Formation and Error Detection",
    question: "Choose the grammatically correct sentence.",
    options: [
      "He do not like coffee.",
      "He does not likes coffee.",
      "He does not like coffee.",
      "He not like coffee."
    ],
    answer: 2,
    explanation: "After 'does not', the base form of the verb 'like' is used."
  },
  {
    topic: "Sentence Formation and Error Detection",
    question: "Identify the incorrect part: 'She have completed her work.'",
    options: [
      "She",
      "Have",
      "Completed",
      "Her work"
    ],
    answer: 1,
    explanation: "The singular subject 'She' requires 'has', not 'have'."
  },
  {
    topic: "Sentence Formation and Error Detection",
    question: "Choose the correct sentence arrangement.",
    options: [
      "Always punctual is he.",
      "He is always punctual.",
      "Always he punctual is.",
      "He always punctual is."
    ],
    answer: 1,
    explanation: "The correct word order is subject + verb + adverb + complement."
  },
  {
    topic: "Sentence Formation and Error Detection",
    question: "Choose the correct sentence.",
    options: [
      "Neither of the boys are present.",
      "Neither of the boys is present.",
      "Neither boys is present.",
      "Neither of boys are present."
    ],
    answer: 1,
    explanation: "'Neither' is generally treated as singular in formal grammar and takes 'is'."
  },
  {
    topic: "Sentence Formation and Error Detection",
    question: "Choose the correct form: 'If I _____ rich, I would travel the world.'",
    options: [
      "Am",
      "Was",
      "Were",
      "Be"
    ],
    answer: 2,
    explanation: "In an unreal or hypothetical condition, 'were' is traditionally used with all subjects."
  },
  {
    topic: "Active and Passive Voice",
    question: "Change into passive voice: 'The teacher teaches English.'",
    options: [
      "English is taught by the teacher.",
      "English was taught by the teacher.",
      "English has taught by the teacher.",
      "English teaches the teacher."
    ],
    answer: 0,
    explanation: "Simple present passive voice follows the structure: object + is/am/are + past participle."
  },
  {
    topic: "Active and Passive Voice",
    question: "Choose the passive voice of: 'They built a bridge.'",
    options: [
      "A bridge is built by them.",
      "A bridge was built by them.",
      "A bridge has built by them.",
      "A bridge had build by them."
    ],
    answer: 1,
    explanation: "Simple past passive voice uses 'was/were + past participle'."
  },
  {
    topic: "Active and Passive Voice",
    question: "Identify the voice: 'The project has been completed.'",
    options: [
      "Active Voice",
      "Passive Voice",
      "Imperative Voice",
      "Interrogative Voice"
    ],
    answer: 1,
    explanation: "The subject receives the action, and 'has been + past participle' forms the present perfect passive."
  },
  {
    topic: "Active and Passive Voice",
    question: "Change into passive voice: 'Open the door.'",
    options: [
      "The door is opened.",
      "Let the door be opened.",
      "The door was opening.",
      "The door has opened."
    ],
    answer: 1,
    explanation: "An imperative sentence can be changed into passive voice using 'Let + object + be + past participle'."
  },
  {
    topic: "Active and Passive Voice",
    question: "Choose the correct passive voice: 'The company will launch a new product.'",
    options: [
      "A new product will launch by the company.",
      "A new product will be launched by the company.",
      "A new product is launched by the company.",
      "A new product has been launched by the company."
    ],
    answer: 1,
    explanation: "Future simple passive voice follows 'will be + past participle'."
  },
  {
    topic: "Direct and Indirect Speech",
    question: "Change into indirect speech: He said, 'I am tired.'",
    options: [
      "He said that I am tired.",
      "He said that he was tired.",
      "He says that he tired.",
      "He said that he is tiring."
    ],
    answer: 1,
    explanation: "When the reporting verb is in the past, 'am' generally changes to 'was' and the pronoun changes according to the speaker."
  },
  {
    topic: "Direct and Indirect Speech",
    question: "Change into indirect speech: She said, 'I will come tomorrow.'",
    options: [
      "She said that she will come tomorrow.",
      "She said that she would come the next day.",
      "She said that I would come yesterday.",
      "She says that she would come tomorrow."
    ],
    answer: 1,
    explanation: "'Will' changes to 'would' and 'tomorrow' generally changes to 'the next day' in reported speech."
  },
  {
    topic: "Direct and Indirect Speech",
    question: "Change into indirect speech: He said to me, 'Are you ready?'",
    options: [
      "He asked me if I was ready.",
      "He told me are you ready.",
      "He asked that are you ready.",
      "He said me if I am ready."
    ],
    answer: 0,
    explanation: "A yes/no question in indirect speech uses 'if' or 'whether' and normal statement word order."
  },
  {
    topic: "Direct and Indirect Speech",
    question: "Change into indirect speech: The teacher said, 'Do not make noise.'",
    options: [
      "The teacher said that do not make noise.",
      "The teacher ordered not make noise.",
      "The teacher told the students not to make noise.",
      "The teacher asked that not make noise."
    ],
    answer: 2,
    explanation: "Negative commands are commonly reported using 'told + object + not to + base verb'."
  },
  {
    topic: "Direct and Indirect Speech",
    question: "Change into indirect speech: Ravi said, 'I have finished my work.'",
    options: [
      "Ravi said that he had finished his work.",
      "Ravi said that I have finished my work.",
      "Ravi says that he finished his work.",
      "Ravi said that he has finish his work."
    ],
    answer: 0,
    explanation: "Present perfect generally changes to past perfect when the reporting verb is in the past."
  },
  {
    topic: "Reading Comprehension and Communication Skills",
    question: "What is the primary purpose of reading comprehension?",
    options: [
      "To memorize every word",
      "To understand and interpret written information",
      "To read as quickly as possible",
      "To identify only difficult words"
    ],
    answer: 1,
    explanation: "Reading comprehension focuses on understanding, interpreting and extracting meaning from written text."
  },
  {
    topic: "Reading Comprehension and Communication Skills",
    question: "Which skill involves listening carefully and understanding spoken information?",
    options: [
      "Speaking",
      "Writing",
      "Active Listening",
      "Reading"
    ],
    answer: 2,
    explanation: "Active listening involves paying attention, understanding the message and responding appropriately."
  },
  {
    topic: "Reading Comprehension and Communication Skills",
    question: "What does the main idea of a passage represent?",
    options: [
      "A minor example",
      "The central message or key point",
      "The final word",
      "An unrelated detail"
    ],
    answer: 1,
    explanation: "The main idea communicates the central message that the passage is intended to convey."
  },
  {
    topic: "Reading Comprehension and Communication Skills",
    question: "Which of the following is an example of non-verbal communication?",
    options: [
      "Writing an email",
      "Speaking on a phone",
      "Facial expressions",
      "Reading a report"
    ],
    answer: 2,
    explanation: "Facial expressions communicate feelings and messages without using spoken or written words."
  },
  {
    topic: "Reading Comprehension and Communication Skills",
    question: "What is the best way to improve listening comprehension?",
    options: [
      "Interrupting the speaker frequently",
      "Ignoring unfamiliar words",
      "Listening attentively and identifying key points",
      "Focusing only on the speaker's accent"
    ],
    answer: 2,
    explanation: "Attentive listening and identifying key information improve understanding of spoken English."
  },
  {
    topic: "Professional English and Interview Vocabulary",
    question: "What does 'Proficient' mean?",
    options: [
      "Having little knowledge",
      "Being skilled or competent",
      "Being completely unfamiliar",
      "Being unwilling to learn"
    ],
    answer: 1,
    explanation: "'Proficient' means having a good level of skill or competence in a particular activity or subject."
  },
  {
    topic: "Professional English and Interview Vocabulary",
    question: "Choose the most professional expression for asking someone to repeat information.",
    options: [
      "What?",
      "Say it again.",
      "Could you please repeat that?",
      "I didn't hear anything."
    ],
    answer: 2,
    explanation: "'Could you please repeat that?' is polite and professional communication."
  },
  {
    topic: "Professional English and Interview Vocabulary",
    question: "What does 'Deadline' mean in a professional environment?",
    options: [
      "Starting time of a meeting",
      "The final time or date to complete a task",
      "A lunch break",
      "A project discussion"
    ],
    answer: 1,
    explanation: "A deadline is the specified date or time by which a task must be completed."
  },
  {
    topic: "Professional English and Interview Vocabulary",
    question: "Which sentence is most appropriate for introducing yourself in a job interview?",
    options: [
      "Hey, what's up?",
      "I am here because I need a job.",
      "Good morning. Thank you for giving me this opportunity to introduce myself.",
      "You already know my name."
    ],
    answer: 2,
    explanation: "A polite greeting and professional expression create a positive first impression in an interview."
  },
  {
    topic: "Professional English and Interview Vocabulary",
    question: "What does 'Collaborate' mean?",
    options: [
      "To work together towards a common goal",
      "To avoid teamwork",
      "To work without communication",
      "To compete with everyone"
    ],
    answer: 0,
    explanation: "'Collaborate' means working jointly with others to achieve a shared objective."
  },
  {
    topic: "Subject-Verb Agreement – Advanced",
    question: "Choose the correct sentence.",
    options: [
      "Each of the students have a notebook.",
      "Each of the students has a notebook.",
      "Each students has a notebook.",
      "Each of students have a notebook."
    ],
    answer: 1,
    explanation: "'Each' is singular and takes a singular verb 'has'."
  },
  {
    topic: "Subject-Verb Agreement – Advanced",
    question: "Choose the correct verb: 'Neither the teacher nor the students _____ ready.'",
    options: [
      "Is",
      "Was",
      "Are",
      "Has"
    ],
    answer: 2,
    explanation: "With 'neither...nor', the verb generally agrees with the subject nearest to it. 'Students' is plural, so 'are' is correct."
  },
  {
    topic: "Subject-Verb Agreement – Advanced",
    question: "Choose the correct sentence.",
    options: [
      "The news are interesting.",
      "The news is interesting.",
      "The news were interesting.",
      "The news have interesting."
    ],
    answer: 1,
    explanation: "'News' is an uncountable singular noun and takes a singular verb."
  },
  {
    topic: "Subject-Verb Agreement – Advanced",
    question: "Choose the correct verb: 'A number of employees _____ absent today.'",
    options: [
      "Is",
      "Are",
      "Was",
      "Has"
    ],
    answer: 1,
    explanation: "'A number of' takes a plural verb because it refers to multiple people or things."
  },
  {
    topic: "Subject-Verb Agreement – Advanced",
    question: "Choose the correct sentence.",
    options: [
      "Mathematics are my favourite subject.",
      "Mathematics is my favourite subject.",
      "Mathematics have my favourite subject.",
      "Mathematics were my favourite subject."
    ],
    answer: 1,
    explanation: "'Mathematics' is treated as a singular subject when referring to the academic discipline."
  },
  {
    topic: "Modals and Auxiliary Verbs",
    question: "Which modal is commonly used to express ability?",
    options: [
      "Must",
      "Can",
      "Should",
      "Might"
    ],
    answer: 1,
    explanation: "'Can' is used to express present ability or capability."
  },
  {
    topic: "Modals and Auxiliary Verbs",
    question: "Choose the correct modal: 'You _____ wear a helmet while riding a motorcycle.'",
    options: [
      "Must",
      "Might",
      "Could",
      "Would"
    ],
    answer: 0,
    explanation: "'Must' expresses a strong obligation or requirement."
  },
  {
    topic: "Modals and Auxiliary Verbs",
    question: "Which modal is most appropriate for giving polite advice?",
    options: [
      "Should",
      "Will",
      "Mustn't",
      "Cannot"
    ],
    answer: 0,
    explanation: "'Should' is commonly used to give advice or recommendations."
  },
  {
    topic: "Modals and Auxiliary Verbs",
    question: "Choose the correct sentence.",
    options: [
      "She can to swim.",
      "She can swims.",
      "She can swim.",
      "She can swimming."
    ],
    answer: 2,
    explanation: "A modal verb is followed by the base form of the main verb without 'to'."
  },
  {
    topic: "Modals and Auxiliary Verbs",
    question: "Which auxiliary verb is used to form the present continuous tense with 'They'?",
    options: [
      "Is",
      "Am",
      "Are",
      "Has"
    ],
    answer: 2,
    explanation: "The present continuous structure is subject + am/is/are + verb-ing. 'They' takes 'are'."
  },
  {
    topic: "Conditional Sentences",
    question: "Choose the correct first conditional sentence.",
    options: [
      "If it rains, we will stay at home.",
      "If it rained, we stay at home.",
      "If it will rain, we stayed at home.",
      "If it rain, we would stay at home."
    ],
    answer: 0,
    explanation: "The first conditional uses 'if + simple present' and 'will + base verb' for a realistic future possibility."
  },
  {
    topic: "Conditional Sentences",
    question: "Choose the correct zero conditional sentence.",
    options: [
      "If you heat ice, it melts.",
      "If you heated ice, it will melt.",
      "If you heat ice, it would melt.",
      "If you will heat ice, it melts."
    ],
    answer: 0,
    explanation: "The zero conditional uses the simple present in both clauses to express general facts or scientific truths."
  },
  {
    topic: "Conditional Sentences",
    question: "Complete the sentence: 'If I had more time, I _____ learn another language.'",
    options: [
      "Will",
      "Would",
      "Can",
      "Shall"
    ],
    answer: 1,
    explanation: "The second conditional uses 'if + simple past' and 'would + base verb' for hypothetical situations."
  },
  {
    topic: "Conditional Sentences",
    question: "Choose the correct third conditional sentence.",
    options: [
      "If I studied, I will pass.",
      "If I had studied, I would have passed.",
      "If I study, I would pass.",
      "If I have studied, I passed."
    ],
    answer: 1,
    explanation: "The third conditional uses 'if + past perfect' and 'would have + past participle' to describe an unreal past situation."
  },
  {
    topic: "Conditional Sentences",
    question: "Which conditional is generally used for imaginary or unlikely present situations?",
    options: [
      "Zero Conditional",
      "First Conditional",
      "Second Conditional",
      "Third Conditional"
    ],
    answer: 2,
    explanation: "The second conditional describes hypothetical, imaginary or unlikely situations in the present or future."
  },
  {
    topic: "Phrasal Verbs and Idioms",
    question: "What does the phrasal verb 'Give up' mean?",
    options: [
      "To continue",
      "To quit or stop trying",
      "To distribute",
      "To discover"
    ],
    answer: 1,
    explanation: "'Give up' means to stop doing something or abandon an attempt."
  },
  {
    topic: "Phrasal Verbs and Idioms",
    question: "What does the idiom 'Once in a blue moon' mean?",
    options: [
      "Every day",
      "Very frequently",
      "Very rarely",
      "At night"
    ],
    answer: 2,
    explanation: "'Once in a blue moon' describes something that happens very rarely."
  },
  {
    topic: "Phrasal Verbs and Idioms",
    question: "Choose the meaning of 'Look after'.",
    options: [
      "Search for",
      "Take care of",
      "Ignore",
      "Look behind"
    ],
    answer: 1,
    explanation: "'Look after' means to take care of someone or something."
  },
  {
    topic: "Phrasal Verbs and Idioms",
    question: "What does the idiom 'Break the ice' mean?",
    options: [
      "To damage something",
      "To start a friendly conversation",
      "To end a friendship",
      "To become angry"
    ],
    answer: 1,
    explanation: "'Break the ice' means to make people feel comfortable and begin social interaction."
  },
  {
    topic: "Phrasal Verbs and Idioms",
    question: "What does the phrasal verb 'Carry on' mean?",
    options: [
      "To stop working",
      "To continue doing something",
      "To carry an object",
      "To cancel a plan"
    ],
    answer: 1,
    explanation: "'Carry on' means to continue an activity or task."
  },
  {
    topic: "One-word Substitution",
    question: "A person who writes poems is called a:",
    options: [
      "Novelist",
      "Poet",
      "Editor",
      "Journalist"
    ],
    answer: 1,
    explanation: "A poet is a person who writes poetry."
  },
  {
    topic: "One-word Substitution",
    question: "A person who knows many languages is called a:",
    options: [
      "Monolingual",
      "Bilingual",
      "Polyglot",
      "Translator"
    ],
    answer: 2,
    explanation: "A polyglot is a person who knows or uses several languages."
  },
  {
    topic: "One-word Substitution",
    question: "A place where books are kept for reading or borrowing is called a:",
    options: [
      "Laboratory",
      "Library",
      "Auditorium",
      "Museum"
    ],
    answer: 1,
    explanation: "A library is a place where books and other information resources are stored and made available to readers."
  },
  {
    topic: "One-word Substitution",
    question: "A person who cannot read or write is called:",
    options: [
      "Literate",
      "Scholar",
      "Illiterate",
      "Graduate"
    ],
    answer: 2,
    explanation: "'Illiterate' describes a person who cannot read or write."
  },
  {
    topic: "One-word Substitution",
    question: "A person who studies stars, planets and other celestial objects is called an:",
    options: [
      "Geologist",
      "Astronomer",
      "Biologist",
      "Archaeologist"
    ],
    answer: 1,
    explanation: "An astronomer studies celestial objects, space and the universe."
  },
  {
    topic: "Homophones and Commonly Confused Words",
    question: "Choose the correct word: 'I can _____ the music from my room.'",
    options: [
      "Here",
      "Hear",
      "Hair",
      "Heir"
    ],
    answer: 1,
    explanation: "'Hear' means to perceive sound, while 'here' refers to a place."
  },
  {
    topic: "Homophones and Commonly Confused Words",
    question: "Choose the correct word: 'The students submitted _____ assignments.'",
    options: [
      "There",
      "They're",
      "Their",
      "Theirs"
    ],
    answer: 2,
    explanation: "'Their' is a possessive word used to show ownership."
  },
  {
    topic: "Homophones and Commonly Confused Words",
    question: "Choose the correct word: 'The weather is _____ today.'",
    options: [
      "Quite",
      "Quiet",
      "Quit",
      "Queue"
    ],
    answer: 0,
    explanation: "'Quite' means fairly or very. 'Quiet' means making little or no noise."
  },
  {
    topic: "Homophones and Commonly Confused Words",
    question: "Choose the correct word: 'Everyone attended the meeting _____ Rahul.'",
    options: [
      "Accept",
      "Except",
      "Expect",
      "Aspect"
    ],
    answer: 1,
    explanation: "'Except' means excluding someone or something. 'Accept' means to receive or agree to something."
  },
  {
    topic: "Homophones and Commonly Confused Words",
    question: "Choose the correct word: 'The new machine will _____ our productivity.'",
    options: [
      "Affect",
      "Effect",
      "Except",
      "Accept"
    ],
    answer: 0,
    explanation: "'Affect' is generally used as a verb meaning to influence. 'Effect' is generally used as a noun meaning a result."
  },
  {
    topic: "Sentence Improvement and Para Jumbles",
    question: "Choose the improved sentence: 'He is senior than me.'",
    options: [
      "He is senior to me.",
      "He is senior from me.",
      "He is senior over me.",
      "He is more senior than to me."
    ],
    answer: 0,
    explanation: "The adjective 'senior' is followed by the preposition 'to', not 'than'."
  },
  {
    topic: "Sentence Improvement and Para Jumbles",
    question: "Choose the correct sentence.",
    options: [
      "She is good in mathematics.",
      "She is good at mathematics.",
      "She is good on mathematics.",
      "She is good with mathematics."
    ],
    answer: 1,
    explanation: "'Good at' is the standard expression used to describe skill in a subject or activity."
  },
  {
    topic: "Sentence Improvement and Para Jumbles",
    question: "Arrange the sentences in a logical order: P. Finally, he submitted the project. Q. First, he collected the required information. R. Then, he prepared the report. S. After that, he reviewed his work.",
    options: [
      "P-Q-R-S",
      "Q-R-S-P",
      "R-Q-P-S",
      "S-P-Q-R"
    ],
    answer: 1,
    explanation: "The logical sequence is collecting information, preparing the report, reviewing it and finally submitting the project."
  },
  {
    topic: "Sentence Improvement and Para Jumbles",
    question: "Choose the correct sentence.",
    options: [
      "Despite of the rain, we continued playing.",
      "Despite the rain, we continued playing.",
      "Despite from the rain, we continued playing.",
      "Despite to the rain, we continued playing."
    ],
    answer: 1,
    explanation: "'Despite' is directly followed by a noun or noun phrase. It does not require 'of'."
  },
  {
    topic: "Sentence Improvement and Para Jumbles",
    question: "Arrange the following words to form a meaningful sentence: 'important / communication / is / effective / success / for'.",
    options: [
      "Communication is effective important for success.",
      "Effective communication is important for success.",
      "Success communication is important for effective.",
      "Important success is for effective communication."
    ],
    answer: 1,
    explanation: "The correct sentence follows the structure: adjective + noun + verb + complement."
  },
  {
    topic: "Cloze Test and Fill in the Blanks",
    question: "Complete the sentence: 'A good engineer must be _____ in solving technical problems.'",
    options: [
      "Careless",
      "Proficient",
      "Unaware",
      "Hesitant"
    ],
    answer: 1,
    explanation: "'Proficient' means skilled or competent, which is appropriate for solving technical problems."
  },
  {
    topic: "Cloze Test and Fill in the Blanks",
    question: "Choose the correct word: 'Regular practice helps students _____ their confidence.'",
    options: [
      "Build",
      "Break",
      "Lose",
      "Avoid"
    ],
    answer: 0,
    explanation: "'Build confidence' is a common expression meaning to develop self-belief."
  },
  {
    topic: "Cloze Test and Fill in the Blanks",
    question: "Complete the sentence: 'The manager asked the employees to _____ the report before submission.'",
    options: [
      "Review",
      "Destroy",
      "Forget",
      "Ignore"
    ],
    answer: 0,
    explanation: "'Review' means to examine something carefully, especially before final submission."
  },
  {
    topic: "Cloze Test and Fill in the Blanks",
    question: "Choose the correct word: 'Teamwork is essential _____ achieving organisational goals.'",
    options: [
      "At",
      "For",
      "In",
      "By"
    ],
    answer: 1,
    explanation: "'Essential for' is the appropriate expression when describing something necessary for achieving a purpose."
  },
  {
    topic: "Cloze Test and Fill in the Blanks",
    question: "Complete the sentence: 'Although the task was difficult, she _____ to complete it.'",
    options: [
      "Managed",
      "Avoided",
      "Refused",
      "Failed"
    ],
    answer: 0,
    explanation: "'Managed to complete' means she succeeded in completing a difficult task."
  },
  {
    topic: "Formal Email and Letter Writing",
    question: "Which subject line is most appropriate for requesting leave through email?",
    options: [
      "Hello Sir",
      "Leave",
      "Request for Leave – 12 January",
      "Important Message"
    ],
    answer: 2,
    explanation: "A professional subject line should clearly communicate the purpose and relevant details of the email."
  },
  {
    topic: "Formal Email and Letter Writing",
    question: "Which greeting is appropriate when writing a formal email to a known professor?",
    options: [
      "Hey buddy",
      "Dear Professor Sharma,",
      "What's up?",
      "Hi bro"
    ],
    answer: 1,
    explanation: "'Dear Professor Sharma' is a respectful and professional greeting."
  },
  {
    topic: "Formal Email and Letter Writing",
    question: "Which closing is most suitable for a formal email?",
    options: [
      "See ya",
      "Bye bro",
      "Yours sincerely,",
      "Catch you later"
    ],
    answer: 2,
    explanation: "'Yours sincerely' is a conventional formal closing when addressing a known recipient."
  },
  {
    topic: "Formal Email and Letter Writing",
    question: "What is the main purpose of the CC field in an email?",
    options: [
      "To hide recipients",
      "To send a visible copy to additional recipients",
      "To attach documents",
      "To write the subject"
    ],
    answer: 1,
    explanation: "CC stands for Carbon Copy. It sends a visible copy of the email to additional recipients."
  },
  {
    topic: "Formal Email and Letter Writing",
    question: "Which practice should be followed when attaching a file to a professional email?",
    options: [
      "Send an attachment without mentioning it.",
      "Use a clear filename and mention the attachment in the email.",
      "Attach unrelated files.",
      "Leave the email body completely unclear."
    ],
    answer: 1,
    explanation: "A clear filename and a brief reference to the attachment help the recipient identify the document easily."
  },
  {
    topic: "Spoken English and Conversation Practice",
    question: "Which expression is most appropriate when politely disagreeing in a discussion?",
    options: [
      "You are completely wrong.",
      "I don't care about your opinion.",
      "I understand your point, but I have a different opinion.",
      "Stop talking."
    ],
    answer: 2,
    explanation: "Respectful disagreement acknowledges the other person's view while expressing a different perspective."
  },
  {
    topic: "Spoken English and Conversation Practice",
    question: "What is an appropriate response to 'How are you doing?' in a professional conversation?",
    options: [
      "None of your business.",
      "I'm doing well, thank you. How about you?",
      "Why are you asking?",
      "Go away."
    ],
    answer: 1,
    explanation: "A polite response with a reciprocal question keeps the conversation friendly and professional."
  },
  {
    topic: "Spoken English and Conversation Practice",
    question: "Which technique helps make a presentation more effective?",
    options: [
      "Speaking too quickly",
      "Avoiding eye contact",
      "Using clear language and appropriate pauses",
      "Reading every word without looking at the audience"
    ],
    answer: 2,
    explanation: "Clear language, suitable pauses and audience engagement improve presentation delivery."
  },
  {
    topic: "Spoken English and Conversation Practice",
    question: "What should you do if you do not understand a question during an interview?",
    options: [
      "Give an unrelated answer.",
      "Remain silent.",
      "Politely ask the interviewer to clarify the question.",
      "Interrupt the interviewer."
    ],
    answer: 2,
    explanation: "Politely requesting clarification demonstrates communication skills and helps you answer accurately."
  },
  {
    topic: "Spoken English and Conversation Practice",
    question: "Which sentence is best for professionally ending a conversation?",
    options: [
      "I'm leaving now. Bye.",
      "It was a pleasure speaking with you. Thank you for your time.",
      "I have nothing more to say.",
      "Stop the discussion."
    ],
    answer: 1,
    explanation: "This expression is polite, professional and suitable for concluding a formal conversation."
  }
],

};