// create and export card component
export class photoCard extends HTMLElement {
    constructor() {
        super();
        // to encapsulate component in its own document
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    // to display card component
    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    // card component ui
    render() {
        const title = this.getAttribute("title");
        const category = this.getAttribute("category");
        const type = this.getAttribute("type");
        const imageSrc = this.getAttribute("image-src");
        const altText = this.getAttribute("alt-text");
        this.shadowRoot.innerHTML = /*html*/ `
            <link rel="stylesheet" href="/src/output.css" />
            

            <div id="project-card">
                <!-- ! remove grayscale filter and coming soon label once project is live -->
                <!-- ! also add link to project -->
                <div id="project-thumbnail" class="relative">
                    <div
                        class="bg-[#111214] py-2 px-4 rounded-full border border-[#fcfcfc20] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                        <p class="font-jetbrains text-[#fcfcfc] text-xs md:text-base text-center">Coming Soon</p>
                    </div>
                    <img
                        src="${imageSrc}"
                        alt="${altText}"
                        class="object-cover w-full h-auto mb-4 md:mb-6 grayscale opacity-20" />
                </div>
                <h3 class="font-syne text-base md:text-[1.625rem]/none">
                    ${title}
                </h3>
                <p class="font-jetbrains text-xs md:text-base opacity-60 pt-1">
                    ${category} &#128900; ${type}
                </p>
            </div>
        `;
    };

    disconnectedCallback() {}
}                                                                                                                                                          