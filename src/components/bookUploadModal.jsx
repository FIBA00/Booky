export function NewBookModal() {
	return /*html*/ `
    <!-- main modal wrapper (hidden by default) -->
	<div id="uploadBookModal" class="hidden fixed inset-0 z-50 overflow-y-auto  text-white ">
        <!-- centering container -->
	    <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <!-- the background overlay -->
        <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transtion-opacity"></div>
            <!-- the modal content (the form) -->
			<div class="relative transform overflow-hidden rounded-2xl bg-gray-800 text-left text-white shadow-2xl transition-all sm:w-full sm:max-w-lg p-8">
                <!-- closing button -->
                <button id="closeModal" class="absolute top-4 right-4 text-gray-300 hover:text-white">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"> </path>
                    </svg>
                </button>
                <div class="mt-5 p-3">
                    <h2 class="text-2xl font-bold">Upload Book</h2>
                    <p class="text-gray-300">Fill out the form below to upload a new book</p>
                </div>
                
                <form class="mt-3 space-y-2" action="">
                
                    <div>
                        <label class="form-label text-white">Book Title</label>
                        <input name="title" required type="text" placeholder="e.g The grate gatsby" class="form-input form-input-dark" />
                    </div>
                    
                    <div>
                        <label class="form-label text-white">Book description</label>
                        <input name="description" required type="text" placeholder="Book Description" class="form-input form-input-dark" />
                    </div>
                    
                    <div>
                        <label class="form-label text-white">Author</label>
                        <input name="author" type="text" placeholder="Author" class="form-input form-input-dark" />
                    </div>
                    
                    <div>
                        <label class="form-label text-white">Publisher</label>
                        <input name="publisher" type="text" placeholder="Publisher" class="form-input form-input-dark" />
                    </div>
                    <div>
                        <label class="form-label text-white">Book category</label>
                        <input name="category" list="categoryList" required type="text" placeholder="Select category or type."
                            class="form-input form-input-dark" />
                        <datalist id="categoryList">
                            <!-- Will be filled by JS -->
                        </datalist>
                    </div>
                    <div>
                        <label class="form-label text-white">Language</label>
                        <input id="languageInput" name="language" required type="text" placeholder="e.g. English" class="form-input form-input-dark" />
                        <div class="mt-2 flex gap-4">
                            <button type="button" class="btn-outline" onclick="document.getElementById('languageInput',).value = 'English'">English</button>
                            <button type="button" class="btn-outline" onclick="document.getElementById('languageInput',).value = 'Spanish'" >Spanish</button>
                            <button type="button" class="btn-outline" onclick="document.getElementById('languageInput',).value = 'French'">French</button>
                        </div>
                    </div>
                
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="form-label text-white">Publication year</label>
                            <input name="publishdate" required type="date" min="0000" max="2100" placeholder="Release Year" class="form-input form-input-dark" />
                        </div>
                        <div>
                            <label class="form-label text-white">Pages</label>
                            <input name="pages" required type="number" , min="1" , step="1" , max="2000" ,placeholder="Page count" class="form-input form-input-dark" />
                        </div>
                        
                    </div>
                   
                    <div class="grid grid-cols-2 gap-4">

                        <div>
                            <!-- TODO: change this into star increment and decrement overlay style -->
                            <label class="form-label text-white">Rating</label>
                            <input name="rating" type="number" placeholder="Rating" step="0.1" min="0" max="10" class="form-input form-input-dark" />
                        </div>
                        <div>
                            <label class="form-label text-white">Price</label>
                            <input name="price" type="number" placeholder="Price" step="0.1" min="0" max="10000" class="form-input form-input-dark" />
                        </div>

                    
                    </div>

                    <!-- cover image upload input -->
                    <div>
                        <label class="form-label text-white">Cover Image </label>
                        <input name="poster_image" type="file" placeholder="Cover Image" class="form-input form-input-dark" />
                    </div>
                    <button id="sumbitBookBtn" type="submit" class="btn-primary">Upload Book</button>

                </form>
            </div>
	    </div>
	</div>
    `;
}
