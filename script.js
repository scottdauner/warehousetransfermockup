// Product management
let products = [];
let productIdCounter = 1;
let selectedProduct = null;

// Jail warehouse products with proper formatting
const availableProducts = [
    { id: 1, name: 'PAPER TOWELS - INDUSTRIAL', itemsPerCase: 12, valuePerItem: 6.13, available: 45 },
    { id: 2, name: 'TOILET PAPER - COMMERCIAL', itemsPerCase: 96, valuePerItem: 12.00, available: 120 },
    { id: 3, name: 'LAUNDRY DETERGENT - BULK', itemsPerCase: 4, valuePerItem: 13.00, available: 28 },
    { id: 4, name: 'DISINFECTANT SPRAY', itemsPerCase: 12, valuePerItem: 9.00, available: 67 },
    { id: 5, name: 'GARBAGE BAGS - HEAVY DUTY', itemsPerCase: 200, valuePerItem: 7.00, available: 89 },
    { id: 6, name: 'BLEACH - INDUSTRIAL', itemsPerCase: 6, valuePerItem: 4.50, available: 52 },
    { id: 7, name: 'MOP HEADS - COMMERCIAL', itemsPerCase: 12, valuePerItem: 10.50, available: 34 },
    { id: 8, name: 'BROOM - HEAVY DUTY', itemsPerCase: 1, valuePerItem: 3.75, available: 23 },
    { id: 9, name: 'FLOOR CLEANER - INDUSTRIAL', itemsPerCase: 4, valuePerItem: 8.00, available: 41 },
    { id: 10, name: 'HAND SOAP - LIQUID BULK', itemsPerCase: 4, valuePerItem: 7.00, available: 78 },
    { id: 11, name: 'SHAMPOO - INSTITUTIONAL', itemsPerCase: 12, valuePerItem: 9.00, available: 95 },
    { id: 12, name: 'BODY WASH - BULK', itemsPerCase: 12, valuePerItem: 10.50, available: 63 },
    { id: 13, name: 'TOOTHPASTE - INSTITUTIONAL', itemsPerCase: 144, valuePerItem: 18.00, available: 156 },
    { id: 14, name: 'TOOTHBRUSH - BASIC', itemsPerCase: 144, valuePerItem: 9.00, available: 234 },
    { id: 15, name: 'DEODORANT - STICK', itemsPerCase: 72, valuePerItem: 13.50, available: 127 },
    { id: 16, name: 'RAZOR - DISPOSABLE', itemsPerCase: 500, valuePerItem: 18.75, available: 189 },
    { id: 17, name: 'SHAVING CREAM', itemsPerCase: 24, valuePerItem: 12.00, available: 87 },
    { id: 18, name: 'COMB - PLASTIC', itemsPerCase: 144, valuePerItem: 4.50, available: 165 },
    { id: 19, name: 'TOWEL - BATH', itemsPerCase: 24, valuePerItem: 24.00, available: 72 },
    { id: 20, name: 'TOWEL - HAND', itemsPerCase: 48, valuePerItem: 18.00, available: 94 },
    { id: 21, name: 'WASHCLOTH', itemsPerCase: 72, valuePerItem: 13.50, available: 118 },
    { id: 22, name: 'BLANKET - FIRE RETARDANT', itemsPerCase: 12, valuePerItem: 45.00, available: 56 },
    { id: 23, name: 'SHEETS - TWIN', itemsPerCase: 24, valuePerItem: 30.00, available: 84 },
    { id: 24, name: 'PILLOWCASE', itemsPerCase: 48, valuePerItem: 12.00, available: 102 },
    { id: 25, name: 'PILLOW - STANDARD', itemsPerCase: 12, valuePerItem: 21.00, available: 67 },
    { id: 26, name: 'MATTRESS COVER - TWIN', itemsPerCase: 12, valuePerItem: 24.00, available: 43 },
    { id: 27, name: 'UNIFORM - PANTS', itemsPerCase: 24, valuePerItem: 60.00, available: 76 },
    { id: 28, name: 'UNIFORM - SHIRT', itemsPerCase: 24, valuePerItem: 48.00, available: 91 },
    { id: 29, name: 'UNDERWEAR - BRIEF', itemsPerCase: 72, valuePerItem: 27.00, available: 145 },
    { id: 30, name: 'SOCKS - WHITE', itemsPerCase: 144, valuePerItem: 21.60, available: 198 },
    { id: 31, name: 'SHOES - SLIP-ON', itemsPerCase: 24, valuePerItem: 72.00, available: 58 },
    { id: 32, name: 'SLIPPERS - DISPOSABLE', itemsPerCase: 48, valuePerItem: 18.00, available: 86 },
    { id: 33, name: 'JUMPSUIT - STANDARD', itemsPerCase: 12, valuePerItem: 60.00, available: 39 },
    { id: 34, name: 'JACKET - LIGHT', itemsPerCase: 12, valuePerItem: 45.00, available: 47 },
    { id: 35, name: 'GLOVES - LATEX DISPOSABLE', itemsPerCase: 1000, valuePerItem: 11.25, available: 245 },
    { id: 36, name: 'GLOVES - WINTER', itemsPerCase: 48, valuePerItem: 24.00, available: 64 },
    { id: 37, name: 'HAT - WINTER', itemsPerCase: 36, valuePerItem: 18.00, available: 52 },
    { id: 38, name: 'MEAL TRAY - DISPOSABLE', itemsPerCase: 500, valuePerItem: 21.25, available: 312 },
    { id: 39, name: 'CUPS - DISPOSABLE 8OZ', itemsPerCase: 1000, valuePerItem: 10.50, available: 456 },
    { id: 40, name: 'PLATES - DISPOSABLE', itemsPerCase: 500, valuePerItem: 12.00, available: 278 },
    { id: 41, name: 'UTENSILS - SPORK', itemsPerCase: 1000, valuePerItem: 9.50, available: 389 },
    { id: 42, name: 'NAPKINS - PAPER', itemsPerCase: 6000, valuePerItem: 13.50, available: 567 },
    { id: 43, name: 'SALT PACKETS', itemsPerCase: 3000, valuePerItem: 6.00, available: 423 },
    { id: 44, name: 'PEPPER PACKETS', itemsPerCase: 3000, valuePerItem: 6.00, available: 398 },
    { id: 45, name: 'SUGAR PACKETS', itemsPerCase: 2000, valuePerItem: 8.00, available: 512 },
    { id: 46, name: 'COFFEE - INSTANT', itemsPerCase: 500, valuePerItem: 31.25, available: 189 },
    { id: 47, name: 'CREAMER - POWDERED', itemsPerCase: 1000, valuePerItem: 11.25, available: 267 },
    { id: 48, name: 'JUICE - POWDER MIX', itemsPerCase: 12, valuePerItem: 9.00, available: 74 },
    { id: 49, name: 'WATER BOTTLE - 16OZ', itemsPerCase: 24, valuePerItem: 4.50, available: 134 },
    { id: 50, name: 'SANITARY NAPKINS', itemsPerCase: 500, valuePerItem: 23.75, available: 167 },
    { id: 51, name: 'TAMPONS', itemsPerCase: 500, valuePerItem: 26.25, available: 142 },
    { id: 52, name: 'FIRST AID KIT - BASIC', itemsPerCase: 1, valuePerItem: 11.25, available: 18 },
    { id: 53, name: 'BANDAGES - ADHESIVE', itemsPerCase: 100, valuePerItem: 3.00, available: 89 },
    { id: 54, name: 'ANTISEPTIC WIPES', itemsPerCase: 1000, valuePerItem: 8.00, available: 234 },
    { id: 55, name: 'PAIN RELIEVER - ACETAMINOPHEN', itemsPerCase: 500, valuePerItem: 10.50, available: 178 },
    { id: 56, name: 'ANTACID TABLETS', itemsPerCase: 500, valuePerItem: 9.50, available: 145 },
    { id: 57, name: 'COUGH DROPS', itemsPerCase: 500, valuePerItem: 11.25, available: 156 },
    { id: 58, name: 'THERMOMETER - DIGITAL', itemsPerCase: 12, valuePerItem: 21.00, available: 34 },
    { id: 59, name: 'BLOOD PRESSURE MONITOR', itemsPerCase: 1, valuePerItem: 31.25, available: 8 },
    { id: 60, name: 'STETHOSCOPE', itemsPerCase: 1, valuePerItem: 11.25, available: 12 },
    { id: 61, name: 'FACE MASKS - DISPOSABLE', itemsPerCase: 1000, valuePerItem: 13.00, available: 478 },
    { id: 62, name: 'HAND SANITIZER - BULK', itemsPerCase: 4, valuePerItem: 12.00, available: 92 },
    { id: 63, name: 'TISSUE BOX', itemsPerCase: 36, valuePerItem: 10.50, available: 67 },
    { id: 64, name: 'PEN - BLACK INK', itemsPerCase: 144, valuePerItem: 7.20, available: 287 },
    { id: 65, name: 'PENCIL - #2', itemsPerCase: 144, valuePerItem: 5.40, available: 312 },
    { id: 66, name: 'PAPER - LEGAL PAD', itemsPerCase: 24, valuePerItem: 9.00, available: 89 },
    { id: 67, name: 'ENVELOPES - STANDARD', itemsPerCase: 500, valuePerItem: 6.00, available: 176 },
    { id: 68, name: 'STAMPS - BOOK', itemsPerCase: 1, valuePerItem: 2.75, available: 45 },
    { id: 69, name: 'NOTEBOOK - COMPOSITION', itemsPerCase: 48, valuePerItem: 18.00, available: 123 },
    { id: 70, name: 'BOOK - RELIGIOUS TEXT', itemsPerCase: 1, valuePerItem: 2.00, available: 67 },
    { id: 71, name: 'BOOK - EDUCATIONAL', itemsPerCase: 1, valuePerItem: 3.75, available: 54 },
    { id: 72, name: 'MAGAZINE SUBSCRIPTION', itemsPerCase: 1, valuePerItem: 6.00, available: 23 },
    { id: 73, name: 'PLAYING CARDS - DECK', itemsPerCase: 12, valuePerItem: 4.50, available: 76 },
    { id: 74, name: 'CHESS SET', itemsPerCase: 1, valuePerItem: 3.00, available: 15 },
    { id: 75, name: 'CHECKERS SET', itemsPerCase: 1, valuePerItem: 2.00, available: 19 },
    { id: 76, name: 'DOMINOES SET', itemsPerCase: 1, valuePerItem: 2.50, available: 14 },
    { id: 77, name: 'LIGHT BULB - LED', itemsPerCase: 24, valuePerItem: 12.00, available: 98 },
    { id: 78, name: 'BATTERY - AA', itemsPerCase: 144, valuePerItem: 21.60, available: 234 },
    { id: 79, name: 'BATTERY - AAA', itemsPerCase: 144, valuePerItem: 19.80, available: 189 },
    { id: 80, name: 'FLASHLIGHT - LED', itemsPerCase: 12, valuePerItem: 18.00, available: 56 },
    { id: 81, name: 'LOCK - PADLOCK', itemsPerCase: 12, valuePerItem: 21.00, available: 43 },
    { id: 82, name: 'KEYS - BLANK', itemsPerCase: 100, valuePerItem: 6.25, available: 127 },
    { id: 83, name: 'RADIO - AM/FM', itemsPerCase: 1, valuePerItem: 4.50, available: 28 },
    { id: 84, name: 'HEADPHONES - BASIC', itemsPerCase: 12, valuePerItem: 12.00, available: 67 },
    { id: 85, name: 'CLOCK - WALL MOUNT', itemsPerCase: 1, valuePerItem: 3.75, available: 31 },
    { id: 86, name: 'FAN - PERSONAL', itemsPerCase: 1, valuePerItem: 5.50, available: 19 },
    { id: 87, name: 'MIRROR - STAINLESS STEEL', itemsPerCase: 1, valuePerItem: 7.00, available: 24 },
    { id: 88, name: 'BUCKET - 5 GALLON', itemsPerCase: 1, valuePerItem: 2.00, available: 38 },
    { id: 89, name: 'DUSTPAN', itemsPerCase: 12, valuePerItem: 9.00, available: 52 },
    { id: 90, name: 'TRASH CAN - 32 GALLON', itemsPerCase: 1, valuePerItem: 10.50, available: 27 },
    { id: 91, name: 'TOILET BRUSH', itemsPerCase: 12, valuePerItem: 6.00, available: 48 },
    { id: 92, name: 'PLUNGER', itemsPerCase: 1, valuePerItem: 3.00, available: 35 },
    { id: 93, name: 'AIR FRESHENER', itemsPerCase: 12, valuePerItem: 6.00, available: 71 },
    { id: 94, name: 'INSECT SPRAY', itemsPerCase: 12, valuePerItem: 9.00, available: 44 },
    { id: 95, name: 'RAT TRAP', itemsPerCase: 12, valuePerItem: 6.00, available: 29 },
    { id: 96, name: 'MATTRESS - TWIN FIRE RETARDANT', itemsPerCase: 1, valuePerItem: 46.25, available: 16 },
    { id: 97, name: 'BED FRAME - STEEL', itemsPerCase: 1, valuePerItem: 56.25, available: 12 },
    { id: 98, name: 'DESK - STEEL', itemsPerCase: 1, valuePerItem: 78.75, available: 9 },
    { id: 99, name: 'CHAIR - STEEL', itemsPerCase: 1, valuePerItem: 31.25, available: 22 },
    { id: 100, name: 'LOCKER - STEEL', itemsPerCase: 1, valuePerItem: 71.25, available: 14 }
];

let filteredProducts = [...availableProducts];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    // Call handleRequestStatusChange on page load to set initial state
    handleRequestStatusChange();
});

function setupEventListeners() {
    // Add Product button
    document.querySelector('.btn-add-product').addEventListener('click', openModal);

    // Modal controls
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
    document.getElementById('modalAddBtn').addEventListener('click', addProductFromModal);

    // Product search with dropdown
    const searchInput = document.getElementById('productSearch');
    searchInput.addEventListener('input', handleProductSearch);
    searchInput.addEventListener('focus', function() {
        if (this.value === '') {
            showAllProducts();
        }
    });

    // Quantity input validation
    document.getElementById('productQuantity').addEventListener('input', validateModalForm);

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('productDropdown');
        const searchWrapper = document.querySelector('.search-input-wrapper');
        if (!searchWrapper.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });

    // Close modal when clicking outside
    document.getElementById('addProductModal').addEventListener('click', function(e) {
        if (e.target.id === 'addProductModal') {
            closeModal();
        }
    });

    // Picking modal controls
    document.getElementById('btnPickSelected').addEventListener('click', openPickingModal);
    document.getElementById('closePickingModal').addEventListener('click', closePickingModal);
    document.getElementById('cancelPickingBtn').addEventListener('click', closePickingModal);
    document.getElementById('confirmPickingBtn').addEventListener('click', confirmPicking);

    // Close picking modal when clicking outside
    document.getElementById('pickingModal').addEventListener('click', function(e) {
        if (e.target.id === 'pickingModal') {
            closePickingModal();
        }
    });

    // Submit button
    document.querySelector('.btn-submit').addEventListener('click', submitTransferRequest);

    // Print button
    document.querySelector('.btn-print').addEventListener('click', printPage);

    // Cancel button (main)
    document.querySelector('.btn-cancel-main').addEventListener('click', cancelForm);

    // Save Draft button (main)
    document.querySelector('.btn-save-draft-main').addEventListener('click', saveDraft);

    // Request Status change listener
    document.getElementById('requestStatus').addEventListener('change', handleRequestStatusChange);
}

function handleRequestStatusChange() {
    const requestStatus = document.getElementById('requestStatus').value;
    const tableHead = document.querySelector('.products-table thead tr');
    const existingCheckboxHeader = tableHead.querySelector('.checkbox-header');
    const submitBtn = document.querySelector('.btn-submit');
    const pickSelectedBtn = document.getElementById('btnPickSelected');

    // Update body class for styling based on status
    // Remove all status classes first
    document.body.classList.remove('status-open', 'status-picking', 'status-requested', 'status-request-accepted', 'status-create-manifest');

    // Add the appropriate class based on current status
    if (requestStatus === 'Open') {
        document.body.classList.add('status-open');
    } else if (requestStatus === 'Picking') {
        document.body.classList.add('status-picking');
    } else if (requestStatus === 'Requested') {
        document.body.classList.add('status-requested');
    } else if (requestStatus === 'Request Accepted') {
        document.body.classList.add('status-request-accepted');
    } else if (requestStatus === 'Create Manifest') {
        document.body.classList.add('status-create-manifest');
    }

    if (requestStatus === 'Picking') {
        // Add checkbox header if it doesn't exist
        if (!existingCheckboxHeader) {
            const checkboxTh = document.createElement('th');
            checkboxTh.className = 'checkbox-header';
            checkboxTh.innerHTML = '<input type="checkbox" id="selectAllCheckbox">';
            tableHead.insertBefore(checkboxTh, tableHead.firstChild);

            // Add event listener for select all checkbox
            document.getElementById('selectAllCheckbox').addEventListener('change', handleSelectAll);
        }
        // Show Submit button when in Picking mode
        submitBtn.style.display = '';
        // Reset button text to default
        pickSelectedBtn.textContent = 'Pick Selected';
    } else if (requestStatus === 'Create Manifest') {
        // Remove checkbox header if it exists
        if (existingCheckboxHeader) {
            existingCheckboxHeader.remove();
        }
        // Hide Pick Selected button in Create Manifest mode
        pickSelectedBtn.style.display = 'none';
        // Hide Submit button in Create Manifest mode
        submitBtn.style.display = 'none';
    } else {
        // Remove checkbox header if it exists
        if (existingCheckboxHeader) {
            existingCheckboxHeader.remove();
        }
        // Hide Pick Selected button when not in Picking or Create Manifest mode
        pickSelectedBtn.style.display = 'none';
        // Hide Submit button when not in Picking mode (only if it was previously submitted)
        const draft = localStorage.getItem('transferRequestDraft');
        if (draft) {
            const data = JSON.parse(draft);
            if (data.isSubmitted) {
                submitBtn.style.display = 'none';
            }
        }
    }

    // Re-render products to show/hide checkboxes
    renderProducts();

    // Update Pick Selected button visibility after rendering
    updatePickSelectedButton();
}

function openModal() {
    const modal = document.getElementById('addProductModal');
    modal.classList.add('show');
    selectedProduct = null;
    document.getElementById('productSearch').focus();
    showAllProducts();
}

function closeModal() {
    const modal = document.getElementById('addProductModal');
    modal.classList.remove('show');
    // Reset form
    document.getElementById('productSearch').value = '';
    document.getElementById('productQuantity').value = '';
    document.getElementById('modalAddBtn').classList.remove('active');
    document.getElementById('productDropdown').classList.remove('show');
    document.getElementById('availabilityMessage').style.display = 'none';
    selectedProduct = null;
}

function handleProductSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const dropdown = document.getElementById('productDropdown');

    if (searchTerm === '') {
        showAllProducts();
        selectedProduct = null;
    } else {
        filteredProducts = availableProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
        renderProductDropdown(filteredProducts);
        dropdown.classList.add('show');
        selectedProduct = null;
    }

    validateModalForm();
}

function showAllProducts() {
    filteredProducts = [...availableProducts];
    renderProductDropdown(filteredProducts);
    document.getElementById('productDropdown').classList.add('show');
}

function renderProductDropdown(products) {
    const dropdown = document.getElementById('productDropdown');

    if (products.length === 0) {
        dropdown.innerHTML = '<div class="product-dropdown-item" style="cursor: default; color: #999;">No products found</div>';
        return;
    }

    dropdown.innerHTML = products.map(product => {
        const itemText = product.itemsPerCase === 1
            ? '1 ITEM'
            : `${product.itemsPerCase} ITEMS PER CASE`;

        return `
            <div class="product-dropdown-item" data-product-id="${product.id}">
                <div class="product-name">${product.name} / ${itemText}</div>
            </div>
        `;
    }).join('');

    // Add click handlers to dropdown items
    dropdown.querySelectorAll('.product-dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            selectProduct(productId);
        });
    });
}

function selectProduct(productId) {
    selectedProduct = availableProducts.find(p => p.id === productId);

    if (selectedProduct) {
        const itemText = selectedProduct.itemsPerCase === 1
            ? '1 ITEM'
            : `${selectedProduct.itemsPerCase} ITEMS PER CASE`;

        document.getElementById('productSearch').value = `${selectedProduct.name} / ${itemText}`;
        document.getElementById('productDropdown').classList.remove('show');

        // Show availability message
        updateAvailabilityMessage();

        validateModalForm();
    }
}

function updateAvailabilityMessage() {
    const availabilityDiv = document.getElementById('availabilityMessage');

    if (selectedProduct) {
        const fulfillmentWarehouse = document.getElementById('fulfillmentWarehouse').value;
        const warehouseName = fulfillmentWarehouse === 'Select warehouse' ? 'fulfilling warehouse' : fulfillmentWarehouse;

        availabilityDiv.innerHTML = `Available in ${warehouseName}: <strong>${selectedProduct.available}</strong>`;
        availabilityDiv.style.display = 'block';
    } else {
        availabilityDiv.style.display = 'none';
    }
}

function validateModalForm() {
    const quantity = document.getElementById('productQuantity').value.trim();
    const addBtn = document.getElementById('modalAddBtn');

    if (selectedProduct && quantity && parseInt(quantity) > 0) {
        addBtn.classList.add('active');
    } else {
        addBtn.classList.remove('active');
    }
}

function addProductFromModal() {
    const addBtn = document.getElementById('modalAddBtn');

    if (!addBtn.classList.contains('active') || !selectedProduct) {
        return;
    }

    const quantity = parseInt(document.getElementById('productQuantity').value);

    if (!quantity || quantity <= 0) {
        return;
    }

    addProduct({
        id: productIdCounter++,
        warehouseId: document.getElementById('selectedWarehouse').value,
        name: selectedProduct.name,
        quantity: quantity,
        itemsPer: selectedProduct.itemsPerCase,
        valuePerItem: selectedProduct.valuePerItem,
        itemsRequested: quantity * selectedProduct.itemsPerCase,
        status: 'Pending'
    });

    closeModal();
}

function addProduct(product) {
    products.push(product);
    renderProducts();
    updateTotalValues();
}

function renderProducts() {
    const tbody = document.getElementById('productsTableBody');

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="14" class="empty-state">No products added</td></tr>';
        return;
    }

    // Get current request status
    const requestStatus = document.getElementById('requestStatus').value;
    const showCheckboxes = requestStatus === 'Picking';

    // Check if form has been submitted
    const draft = localStorage.getItem('transferRequestDraft');
    let isSubmitted = false;
    if (draft) {
        const data = JSON.parse(draft);
        isSubmitted = data.isSubmitted || false;
    }

    tbody.innerHTML = products.map((product, index) => {
        const requestedValue = product.itemsRequested * product.valuePerItem;

        // Determine product status based on request status and product's own status
        let productStatus = '-';
        if (product.status === 'Picked') {
            // If product has been picked, show "Picked" status
            productStatus = 'Picked';
        } else if (requestStatus === 'Requested') {
            productStatus = 'Requested';
        } else if (requestStatus === 'Picking') {
            productStatus = 'Picking';
        }

        // Checkbox column (only shown when status is Picking)
        const checkboxColumn = showCheckboxes ? `<td><input type="checkbox" class="product-checkbox" data-product-index="${index}"></td>` : '';

        // Calculate fulfilled values
        const itemsFulfilled = product.itemsFulfilled || 0;
        const fulfilledValue = itemsFulfilled * product.valuePerItem;

        // Hide action buttons if form has been submitted
        const actionButtons = isSubmitted ? '' : `
            <button class="btn-icon btn-edit" onclick="editProductQuantity(${index})" title="Edit Quantity">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M12.854 1.854a.5.5 0 0 0-.708 0L10.5 3.5l2 2 1.646-1.646a.5.5 0 0 0 0-.708l-1.292-1.292zM9.793 4.207L3.5 10.5V12h1.5l6.293-6.293-2-2z"/>
                </svg>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteProduct(${index})" title="Delete">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                    <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                </svg>
            </button>
        `;

        return `
            <tr data-product-index="${index}">
                ${checkboxColumn}
                <td>${product.warehouseId}</td>
                <td>${product.name}</td>
                <td class="editable-qty">
                    <span class="qty-display">${product.quantity}</span>
                    <input type="number" class="qty-input" value="${product.quantity}" min="1" style="display: none;">
                </td>
                <td>${product.itemsPer}</td>
                <td>${product.itemsRequested}</td>
                <td>$${product.valuePerItem.toFixed(2)}</td>
                <td>$${requestedValue.toFixed(2)}</td>
                <td>${itemsFulfilled > 0 ? itemsFulfilled : '-'}</td>
                <td>${fulfilledValue > 0 ? '$' + fulfilledValue.toFixed(2) : '-'}</td>
                <td>-</td>
                <td>-</td>
                <td>${productStatus}</td>
                <td class="actions-cell">
                    ${actionButtons}
                </td>
            </tr>
        `;
    }).join('');

    // Add event listeners to checkboxes after rendering
    if (showCheckboxes) {
        setTimeout(() => {
            document.querySelectorAll('.product-checkbox').forEach(checkbox => {
                checkbox.addEventListener('change', updatePickSelectedButton);
            });
        }, 0);
    }
}

function updatePickSelectedButton() {
    const requestStatus = document.getElementById('requestStatus').value;
    const pickSelectedBtn = document.getElementById('btnPickSelected');

    if (requestStatus !== 'Picking') {
        pickSelectedBtn.style.display = 'none';
        return;
    }

    const checkedBoxes = document.querySelectorAll('.product-checkbox:checked');
    pickSelectedBtn.style.display = checkedBoxes.length > 0 ? 'block' : 'none';
}

function handleSelectAll(e) {
    const isChecked = e.target.checked;
    document.querySelectorAll('.product-checkbox').forEach(checkbox => {
        checkbox.checked = isChecked;
    });
    updatePickSelectedButton();
}

function openPickingModal() {
    const checkedBoxes = document.querySelectorAll('.product-checkbox:checked');

    if (checkedBoxes.length === 0) {
        return;
    }

    const pickingProductsList = document.getElementById('pickingProductsList');

    // Build the list of selected products
    pickingProductsList.innerHTML = Array.from(checkedBoxes).map(checkbox => {
        const index = parseInt(checkbox.dataset.productIndex);
        const product = products[index];

        return `
            <div class="picking-product-item" data-product-index="${index}">
                <div class="picking-product-header">
                    <div>
                        <div class="picking-product-name">${product.name}</div>
                        <div class="picking-product-details">
                            Requested: ${product.quantity} (${product.itemsRequested} items)
                        </div>
                    </div>
                    <div class="picking-product-status">Picking</div>
                </div>
                <div class="picking-quantity-input">
                    <label>Quantity Fulfilled</label>
                    <div class="picking-quantity-controls">
                        <input type="number"
                               class="picking-qty-input"
                               value="${product.quantity}"
                               min="0"
                               max="${product.quantity}"
                               data-product-index="${index}">
                        <span class="picking-info-text">of ${product.quantity} requested</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Enable the Confirm Picking button
    document.getElementById('confirmPickingBtn').classList.add('active');

    // Show the modal
    document.getElementById('pickingModal').classList.add('show');
}

function closePickingModal() {
    document.getElementById('pickingModal').classList.remove('show');
}

function confirmPicking() {
    const pickingInputs = document.querySelectorAll('.picking-qty-input');

    // Update each product with the fulfilled quantity
    pickingInputs.forEach(input => {
        const index = parseInt(input.dataset.productIndex);
        const fulfilledQty = parseInt(input.value);

        if (fulfilledQty >= 0 && fulfilledQty <= products[index].quantity) {
            products[index].fulfilledQty = fulfilledQty;
            products[index].itemsFulfilled = fulfilledQty * products[index].itemsPer;
            products[index].status = 'Picked';
        }
    });

    // Close the modal
    closePickingModal();

    // Update the table and clear checkboxes
    renderProducts();
    updateTotalValues();
}

function editProductQuantity(index) {
    const row = document.querySelector(`tr[data-product-index="${index}"]`);
    const qtyCell = row.querySelector('.editable-qty');
    const display = qtyCell.querySelector('.qty-display');
    const input = qtyCell.querySelector('.qty-input');
    const editBtn = row.querySelector('.btn-edit');

    if (input.style.display === 'none') {
        // Enter edit mode
        display.style.display = 'none';
        input.style.display = 'inline-block';
        input.focus();
        input.select();
        editBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
            </svg>
        `;
        editBtn.title = 'Save';
        editBtn.classList.add('btn-save');

        // Handle Enter key
        input.onkeypress = function(e) {
            if (e.key === 'Enter') {
                saveQuantityEdit(index);
            }
        };
    } else {
        // Save edit
        saveQuantityEdit(index);
    }
}

function saveQuantityEdit(index) {
    const row = document.querySelector(`tr[data-product-index="${index}"]`);
    const qtyCell = row.querySelector('.editable-qty');
    const input = qtyCell.querySelector('.qty-input');
    const newQuantity = parseInt(input.value);

    if (newQuantity && newQuantity > 0) {
        products[index].quantity = newQuantity;
        products[index].itemsRequested = newQuantity * products[index].itemsPer;
        renderProducts();
        updateTotalValues();
    }
}

function deleteProduct(index) {
    products.splice(index, 1);
    renderProducts();
    updateTotalValues();
}

function updateTotalValues() {
    const totalItems = products.reduce((sum, p) => sum + p.itemsRequested, 0);
    const totalValue = products.reduce((sum, p) => sum + (p.itemsRequested * p.valuePerItem), 0);

    document.getElementById('requestedItems').textContent = totalItems;
    document.getElementById('requestedValue').textContent = `$${totalValue.toFixed(2)}`;

    // Calculate fulfilled totals
    const totalFulfilledItems = products.reduce((sum, p) => sum + (p.itemsFulfilled || 0), 0);
    const totalFulfilledValue = products.reduce((sum, p) => {
        const fulfilled = p.itemsFulfilled || 0;
        return sum + (fulfilled * p.valuePerItem);
    }, 0);

    // Update fulfilled items and value in the Transfer Value card
    const fulfilledItemsElement = document.querySelector('.transfer-value-column.fulfilled .value-number');
    const fulfilledValueElement = document.querySelector('.transfer-value-column.fulfilled .value-amount');

    if (fulfilledItemsElement) {
        fulfilledItemsElement.textContent = totalFulfilledItems > 0 ? totalFulfilledItems : '-';
    }
    if (fulfilledValueElement) {
        fulfilledValueElement.textContent = totalFulfilledValue > 0 ? `$${totalFulfilledValue.toFixed(2)}` : '-';
    }
}

function submitTransferRequest() {
    const receivingWarehouse = document.getElementById('receivingWarehouse').value;
    const fulfillmentWarehouse = document.getElementById('fulfillmentWarehouse').value;
    const currentStatus = document.getElementById('requestStatus').value;

    if (receivingWarehouse === 'Select warehouse' || fulfillmentWarehouse === 'Select warehouse') {
        return;
    }

    if (products.length === 0) {
        return;
    }

    // If current status is Picking, change to "Create Manifest"
    if (currentStatus === 'Picking') {
        document.getElementById('requestStatus').value = 'Create Manifest';

        // Trigger the status change handler to update UI
        handleRequestStatusChange();
        return;
    }

    // Change Request Status to "Requested"
    document.getElementById('requestStatus').value = 'Requested';

    // Save draft first (same behavior as Save Draft button)
    const draft = {
        receivingWarehouse: document.getElementById('receivingWarehouse').value,
        fulfillmentWarehouse: document.getElementById('fulfillmentWarehouse').value,
        requestName: document.getElementById('requestName').value,
        requestStatus: 'Requested',
        notes: document.getElementById('notes').value,
        products,
        isDraftMode: true,
        isSubmitted: true,
        savedAt: new Date().toISOString()
    };

    localStorage.setItem('transferRequestDraft', JSON.stringify(draft));

    // Switch to draft view mode
    enterDraftViewMode();

    // Hide the Add Product button
    document.querySelector('.btn-add-product').style.display = 'none';

    // Hide the Save Draft and Submit buttons
    document.querySelector('.btn-save-draft-main').style.display = 'none';
    document.querySelector('.btn-submit').style.display = 'none';

    console.log('Submitted transfer request:', {
        receivingWarehouse,
        fulfillmentWarehouse,
        requestName: document.getElementById('requestName').value,
        notes: document.getElementById('notes').value,
        products
    });
}

function printPage() {
    window.print();
}

function cancelForm() {
    // Clear localStorage
    localStorage.removeItem('transferRequestDraft');

    // Remove draft view mode
    document.body.classList.remove('draft-view');

    resetForm();
}

function saveDraft() {
    const draft = {
        receivingWarehouse: document.getElementById('receivingWarehouse').value,
        fulfillmentWarehouse: document.getElementById('fulfillmentWarehouse').value,
        requestName: document.getElementById('requestName').value,
        requestStatus: document.getElementById('requestStatus').value,
        notes: document.getElementById('notes').value,
        products,
        isDraftMode: true,
        savedAt: new Date().toISOString()
    };

    localStorage.setItem('transferRequestDraft', JSON.stringify(draft));

    // Switch to draft view mode
    enterDraftViewMode();
}

function enterDraftViewMode() {
    // Add draft-view class to body
    document.body.classList.add('draft-view');

    // Update display values
    const receivingWarehouse = document.getElementById('receivingWarehouse').value;
    const fulfillmentWarehouse = document.getElementById('fulfillmentWarehouse').value;
    const requestName = document.getElementById('requestName').value;

    document.getElementById('receivingWarehouseDisplay').textContent = receivingWarehouse;
    document.getElementById('fulfillmentWarehouseDisplay').textContent = fulfillmentWarehouse;
    document.getElementById('requestNameDisplay').textContent = requestName || '-';

    // Update display values in the top bar
    document.getElementById('receivingWarehouseDisplayTop').textContent = receivingWarehouse;
    document.getElementById('fulfillmentWarehouseDisplayTop').textContent = fulfillmentWarehouse;
    document.getElementById('requestNameDisplayTop').textContent = requestName || '-';
}

function resetForm() {
    document.getElementById('receivingWarehouse').value = 'Select warehouse';
    document.getElementById('fulfillmentWarehouse').value = 'Select warehouse';
    document.getElementById('requestName').value = '';
    document.getElementById('requestStatus').value = 'Open';
    document.getElementById('notes').value = '';
    products = [];
    productIdCounter = 1;
    renderProducts();
    updateTotalValues();

    // Show all buttons again
    document.querySelector('.btn-add-product').style.display = '';
    document.querySelector('.btn-save-draft-main').style.display = '';
    document.querySelector('.btn-submit').style.display = '';
}

// Clear draft on page load
window.addEventListener('load', function() {
    const draft = localStorage.getItem('transferRequestDraft');

    // If there's a submitted draft, load it and hide Add Product button
    if (draft) {
        const data = JSON.parse(draft);
        if (data.isSubmitted) {
            // Load the draft
            document.getElementById('receivingWarehouse').value = data.receivingWarehouse;
            document.getElementById('fulfillmentWarehouse').value = data.fulfillmentWarehouse;
            document.getElementById('requestName').value = data.requestName;
            document.getElementById('requestStatus').value = data.requestStatus || 'Requested';
            document.getElementById('notes').value = data.notes;
            products = data.products || [];
            renderProducts();
            updateTotalValues();

            // Enter draft view mode
            if (data.isDraftMode) {
                enterDraftViewMode();
            }

            // Hide Add Product button
            document.querySelector('.btn-add-product').style.display = 'none';

            // Hide Save Draft and Submit buttons
            document.querySelector('.btn-save-draft-main').style.display = 'none';
            document.querySelector('.btn-submit').style.display = 'none';
            return;
        }
    }

    // Remove any saved draft when page loads/refreshes (if not submitted)
    localStorage.removeItem('transferRequestDraft');
});
