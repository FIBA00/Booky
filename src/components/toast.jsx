export const Toast = {
	show(message, type = "info") {
		let container = document.getElementById("toast-container");
		if (!container) {
			container = document.createElement("div");
			container.id = "toast-container";
			container.className =
				"fixed bottom-5 right-5 z-[9999] flex flex-col gap-3";
			document.body.appendChild(container);
		}
		const el = document.createElement("div");
		const bgColors = {
			success: "bg-green-600",
			error: "bg-red-600",
			info: "bg-cyan-600",
		};
		el.className = `${bgColors[type]} text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform translate-y-10 opacity-0 transition-all duration-300 border border-white/10 backdrop-blur-sm `;
		const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
		el.innerHTML = /*html*/ `
            <span class="font-black h-6 w-6 flex items-center jusify-center rounded-full bg-white/20 text-sm">${icon}</span>
            <span class="font-medium text-sm">${message}</span>
        `;
		container.appendChild(el);
		setTimeout(() => {
			el.classList.remove("translate-y-10", "opacity-0");
		}, 10);
		setTimeout(() => {
			el.classList.add("opacity-0", "translate-x-10");
			setTimeout(() => el.remove(), 300);
		}, 4000);
	},
	confirm(message, onConfirm) {
		const modalId = "confirmModal";
		let modal = document.getElementById(modalId);
		if (!modal) {
			modal = document.createElement("div");
			modal.id = modalId;
			modal.className =
				"fixed insert-0 z-[100] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm transition-opacity";
			modal.innerHTML = /*html*/ `
					<div
						class="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm transform transition-all scale-100 ">
						<h3 class="text-lg font-bold text-white mb-2"> Are You sure ?</h3>
						<p id="confirmMessge" class="text-gray-400 text-sm mb-6"></p>
						<div class="flex gap-3 justify-end">
							<button id="confirmCancel" class="px-4 py-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors">Cancel</button>
							<button id="confirmBtn" class="px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-brand/20">Confirm</button>
					</div>
			`;
			document.body.appendChild(modal);
		}
		const msgEl = modal.querySelector("#confirmMessage");
		const cancelBtn = modal.querySelector("#confirmCancel");
		const confirmBtn = modal.querySelector("#confirmBtn");

		msgEl.textCentent = message;
		modal.classList.remove("hidden");
		const closeModal = () => modal.classList.add("hidden");
		cancelBtn.onclick = () => {
			closeModal();
		};
		confirmBtn.onclick = () => {
			closeModal();
			onConfirm();
		};
		modal.onclick = (e) => {
			if (e.target === modal) closeModal();
		};
	},
	alert(message, title = "Error") {
		const modalId = "alertModal";
		let modal = document.getElementById(modalId);

		if (!modal) {
			modal = document.createElement("div");
			modal.id = modalId;
			modal.className =
				"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm transition-opacity";
			modal.innerHTML = /*html*/ `
				
                <div class="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm transform transition-all scale-100">
                    <h3 id="alertTitle" class="text-lg font-bold text-white mb-2"></h3>
                    <p id="alertMessage" class="text-gray-400 text-sm mb-6"></p>
                    <div class="flex justify-end">
                        <button id="alertBtn" class="px-6 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-brand/20">OK</button>
                    </div>
                </div>
            `;
			document.body.appendChild(modal);
		}

		const titleEl = modal.querySelector("#alertTitle");
		const msgEl = modal.querySelector("#alertMessage");
		const okBtn = modal.querySelector("#alertBtn");

		titleEl.textContent = title;
		msgEl.textContent = message;
		modal.classList.remove("hidden");

		const closeModal = () => modal.classList.add("hidden");
		okBtn.onclick = () => closeModal();
		modal.onclick = (e) => {
			if (e.target === modal) closeModal();
		};
	},
};
