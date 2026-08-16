import { Navbar } from "./navBar.jsx";
import { Sidebar } from "./sideBar.jsx";
import { FooterBar } from "./footer.jsx";
import { NewBookModal } from "./BookUploadModal.js";

export function Layout(content, activeItem = "home") {
	return /*html*/ `
            <div class="min-h-screen flex flex-col bg-book-bg">
                <div class="flex flex-1">
                    ${Sidebar(activeItem)}
                    <div class="flex-1 flex flex-col min-w-0 transition-all duration-300">
                        ${Navbar()}
                            <main class="flex-1 max-w-10xl">${content}</main>
                        ${FooterBar()}
                    </div>
                </div>
                ${NewBookModal()}
            </div>
        `;
}
